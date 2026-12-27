# Windows Launcher Guide

## End user startup

1. Extract `Atelier-House-Portable-Windows-x64.zip` to a writable folder.
2. Double-click `Atelier House Launcher.cmd`.
3. Choose **Start local website**, then **Open storefront** or **Open admin dashboard**.

The fixed address is `http://127.0.0.1:4173`. It binds to this computer only. The launcher does not install a browser or change browser settings.

Demo admin credentials:

- Email: `demo@atelier-house.local`
- Password: `demo-mode`

These credentials are for the local demonstration only and are not production credentials.

## Menu actions

The launcher provides start, storefront, admin, status, stop and exit actions. If port 4173 is occupied, it reports the conflict and never terminates the unrelated process. If the server was not started by this launcher, Stop leaves it untouched.

## Requirements and limitations

Supported Windows x64 systems with PowerShell and a supported modern browser are expected. The bundled Node runtime removes the need for a global Node installation. The package is unsigned; Windows SmartScreen may display an unfamiliar-app warning. Do not bypass security protections unless the package has been verified with its SHA-256 checksum.

This is a local demo, not a production server. It does not connect to Supabase and is not intended for multi-user network access.
