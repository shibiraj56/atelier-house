# Offline Demo Phase 6 — Portable Windows Distribution

## Implementation

The production Vite build is packaged with a lightweight loopback-only Node HTTP server. The package runs from its extracted folder and does not require Docker, Supabase, PostgreSQL, Git, pnpm or a globally installed Node.js runtime.

The current supported launcher is `Atelier House Launcher.cmd`, which opens a branded PowerShell menu for starting the server, opening the storefront/admin routes, checking status and stopping only the server process started by that launcher. A native `.exe` was not generated because no supported executable-wrapper tool is available in this workspace; the command-script launcher is functional and is not disguised as an executable.

Build:

```text
pnpm build:portable
```

Acceptance:

```text
pnpm acceptance:portable
```

The build produces `portable/Atelier-House-Portable-Windows-x64.zip` and a SHA-256 sidecar file. The package bundles the available official Windows Node runtime and includes its license notice. No development `node_modules`, secrets, Git metadata or test fixtures are copied.

The current archive is approximately 288 MiB (302,108,547 bytes), primarily due to the bundled optimized furniture photographs and Windows runtime.

Performance remains the approved Phase 07 deferral. Phase 6 does not mark performance acceptance PASS or modify its targets.
