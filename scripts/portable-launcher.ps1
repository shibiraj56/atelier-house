$ErrorActionPreference = 'Stop'
$PackageRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$NodePath = Join-Path $PackageRoot 'runtime\node.exe'
$ServerPath = Join-Path $PackageRoot 'server\server.mjs'
$DistPath = Join-Path $PackageRoot 'app\dist'
$PidPath = Join-Path $PackageRoot 'server\atelier-house.pid'
$BaseUrl = 'http://127.0.0.1:4173'

function Get-Status {
  try { return Invoke-RestMethod -Uri "$BaseUrl/__atelier_house_status" -TimeoutSec 1 } catch { return $null }
}

function Start-Website {
  if (-not (Test-Path -LiteralPath $NodePath)) { Write-Host "Bundled runtime is missing: $NodePath" -ForegroundColor Red; return }
  if (-not (Test-Path -LiteralPath (Join-Path $DistPath 'index.html'))) { Write-Host "Application files are missing: $DistPath" -ForegroundColor Red; return }
  if (Get-Status) { Write-Host 'The Atelier House server is already running.' -ForegroundColor Yellow; return }
  try {
    $process = Start-Process -FilePath $NodePath -ArgumentList @($ServerPath, '--root', $DistPath, '--port', '4173') -WorkingDirectory $PackageRoot -WindowStyle Hidden -PassThru
    Set-Content -LiteralPath $PidPath -Value $process.Id -NoNewline
    for ($attempt = 0; $attempt -lt 20; $attempt++) {
      Start-Sleep -Milliseconds 250
      if (Get-Status) { Write-Host "Website ready at $BaseUrl" -ForegroundColor Green; Start-Process $BaseUrl; return }
      if ($process.HasExited) { Write-Host 'The local server exited. Port 4173 may already be in use.' -ForegroundColor Red; return }
    }
    Write-Host 'The server did not become ready. Check whether port 4173 is occupied.' -ForegroundColor Red
  } catch { Write-Host "Could not start the local server: $($_.Exception.Message)" -ForegroundColor Red }
}

function Stop-Website {
  $status = Get-Status
  if (-not $status) { Write-Host 'No Atelier House server is running.' -ForegroundColor Yellow; return }
  if (-not (Test-Path -LiteralPath $PidPath)) { Write-Host 'A server is running, but it was not started by this launcher; it was left untouched.' -ForegroundColor Yellow; return }
  $pid = [int](Get-Content -LiteralPath $PidPath)
  $process = Get-Process -Id $pid -ErrorAction SilentlyContinue
  if ($process) { Stop-Process -Id $pid -ErrorAction Stop; Write-Host 'Atelier House server stopped.' -ForegroundColor Green }
  Remove-Item -LiteralPath $PidPath -Force -ErrorAction SilentlyContinue
}

function Show-Status { if (Get-Status) { Write-Host "Running: $BaseUrl" -ForegroundColor Green } else { Write-Host 'Stopped.' -ForegroundColor Yellow } }
function Open-Page([string]$Path) { if (-not (Get-Status)) { Start-Website }; if (Get-Status) { Start-Process "$BaseUrl$Path" } }

Write-Host 'Atelier House — Offline Demo' -ForegroundColor DarkYellow
Write-Host 'Built by SR Code Labs' -ForegroundColor Gray
do {
  Write-Host "`n1. Start local website`n2. Open storefront`n3. Open admin dashboard`n4. Display server status`n5. Stop local server`n6. Exit"
  $choice = Read-Host 'Choose an action'
  switch ($choice) {
    '1' { Start-Website }
    '2' { Open-Page '/' }
    '3' { Open-Page '/admin/login' }
    '4' { Show-Status }
    '5' { Stop-Website }
    '6' { break }
    default { Write-Host 'Choose a number from 1 to 6.' -ForegroundColor Yellow }
  }
} while ($true)
