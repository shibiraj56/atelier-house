/* eslint-disable no-undef */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { spawn, spawnSync } from 'node:child_process'

const root = resolve(import.meta.dirname, '..')
const reportDir = join(root, 'tests', 'evidence', 'performance')
const port = 4174
const baseUrl = `http://127.0.0.1:${port}`
const target = {
  mobilePerformance: 90,
  desktopPerformance: 95,
  lcp: 2500,
  tbt: 200,
  cls: 0.1,
  quality: 95,
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    ...options,
  })
  if (result.status !== 0)
    throw new Error(`${command} ${args.join(' ')} failed with exit code ${result.status}`)
}

function findChrome() {
  const localAppData = process.env.LOCALAPPDATA
  const candidates = [
    localAppData &&
      join(localAppData, 'ms-playwright', 'chromium-1260', 'chrome-win64', 'chrome.exe'),
    localAppData &&
      join(localAppData, 'ms-playwright', 'chromium-1259', 'chrome-win64', 'chrome.exe'),
  ].filter(Boolean)
  for (const candidate of candidates) if (existsSync(candidate)) return candidate
  if (localAppData) {
    const rootPath = join(localAppData, 'ms-playwright')
    if (existsSync(rootPath)) {
      for (const directory of readdirSync(rootPath)) {
        const candidate = join(rootPath, directory, 'chrome-win64', 'chrome.exe')
        if (existsSync(candidate)) return candidate
      }
    }
  }
  return undefined
}

async function waitForPreview() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(`${baseUrl}/`)
      if (response.ok) return
    } catch {
      // Preview is still starting.
    }
    await new Promise((resolvePromise) => setTimeout(resolvePromise, 500))
  }
  throw new Error(`Preview did not become ready at ${baseUrl}`)
}

function readReport(path) {
  const report = JSON.parse(readFileSync(path, 'utf8'))
  const audit = (id) => report.audits?.[id]?.numericValue ?? null
  const scripts = report.audits?.['resource-summary']?.details?.items?.find(
    (item) => item.resourceType === 'script',
  )
  return {
    performance: (report.categories.performance?.score ?? 0) * 100,
    accessibility: (report.categories.accessibility?.score ?? 0) * 100,
    bestPractices: (report.categories['best-practices']?.score ?? 0) * 100,
    seo: (report.categories.seo?.score ?? 0) * 100,
    lcp: audit('largest-contentful-paint'),
    tbt: audit('total-blocking-time'),
    cls: audit('cumulative-layout-shift'),
    fcp: audit('first-contentful-paint'),
    speedIndex: audit('speed-index'),
    jsTransfer: scripts?.transferSize ?? null,
    requestCount: report.audits?.['network-requests']?.details?.items?.length ?? null,
    lcpElement: report.audits?.['largest-contentful-paint-element']?.details?.items ?? [],
    longTasks: report.audits?.['long-tasks']?.details?.items ?? [],
  }
}

function median(values) {
  const sorted = values.filter((value) => typeof value === 'number').sort((a, b) => a - b)
  return sorted.length ? sorted[Math.floor(sorted.length / 2)] : null
}

function aggregate(rows) {
  return Object.fromEntries(
    [
      'performance',
      'accessibility',
      'bestPractices',
      'seo',
      'lcp',
      'tbt',
      'cls',
      'fcp',
      'speedIndex',
      'jsTransfer',
      'requestCount',
    ].map((key) => [key, median(rows.map((row) => row[key]))]),
  )
}

mkdirSync(reportDir, { recursive: true })
run(process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm', ['build'])
const preview =
  process.platform === 'win32'
    ? spawn('cmd.exe', ['/d', '/s', '/c', `pnpm preview --host 127.0.0.1 --port ${port}`], {
        cwd: root,
        stdio: 'ignore',
        windowsHide: true,
      })
    : spawn('pnpm', ['preview', '--host', '127.0.0.1', '--port', String(port)], {
        cwd: root,
        stdio: 'ignore',
      })

try {
  await waitForPreview()
  const chrome = findChrome()
  if (!chrome) throw new Error('No Playwright Chromium executable was found for Lighthouse.')
  const env = { ...process.env, CHROME_PATH: chrome }
  const runs = { mobile: [], desktop: [] }
  const lighthouse = (url, output, preset) => {
    const args = [
      'exec',
      'lighthouse',
      url,
      '--output=json',
      `--output-path=${output}`,
      '--chrome-flags=--headless --no-sandbox',
      '--quiet',
    ]
    if (preset) args.push(`--preset=${preset}`)
    run(process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm', args, { env })
    return readReport(output)
  }
  for (let index = 1; index <= 3; index += 1) {
    runs.mobile.push(lighthouse(`${baseUrl}/`, join(reportDir, `homepage-mobile-${index}.json`)))
    runs.desktop.push(
      lighthouse(`${baseUrl}/`, join(reportDir, `homepage-desktop-${index}.json`), 'desktop'),
    )
  }

  const routeReports = {}
  for (const route of [
    '/',
    '/shop',
    '/product/marlow-sofa',
    '/category/living-room',
    '/collections',
    '/gallery',
    '/admin/login',
    '/admin',
  ]) {
    const name = route === '/' ? 'home' : route.replaceAll('/', '-').replace(/^-/, '')
    routeReports[route] = lighthouse(`${baseUrl}${route}`, join(reportDir, `route-${name}.json`))
  }

  const mobile = aggregate(runs.mobile)
  const desktop = aggregate(runs.desktop)
  const checks = {
    mobilePerformance: mobile.performance >= target.mobilePerformance,
    desktopPerformance: desktop.performance >= target.desktopPerformance,
    mobileLcp: mobile.lcp <= target.lcp,
    desktopLcp: desktop.lcp <= target.lcp,
    mobileTbt: mobile.tbt <= target.tbt,
    desktopTbt: desktop.tbt <= target.tbt,
    mobileCls: mobile.cls <= target.cls,
    desktopCls: desktop.cls <= target.cls,
    mobileAccessibility: mobile.accessibility >= target.quality,
    desktopAccessibility: desktop.accessibility >= target.quality,
    mobileBestPractices: mobile.bestPractices >= target.quality,
    desktopBestPractices: desktop.bestPractices >= target.quality,
  }
  const summary = {
    generatedAt: new Date().toISOString(),
    target,
    chrome,
    runs,
    medians: { mobile, desktop },
    routeReports,
    checks,
    pass: Object.values(checks).every(Boolean),
  }
  writeFileSync(
    join(root, 'tests', 'evidence', 'performance-phase04-summary.json'),
    `${JSON.stringify(summary, null, 2)}\n`,
  )
  console.log(JSON.stringify({ medians: summary.medians, checks, pass: summary.pass }, null, 2))
  if (!summary.pass) process.exitCode = 1
} finally {
  preview.kill()
}
