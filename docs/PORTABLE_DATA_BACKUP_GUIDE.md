# Portable Demo Data and Backup Guide

The portable application stores catalogue edits and uploaded demo media in browser IndexedDB. That data does not travel with the extracted application folder automatically.

## Transfer data

1. Open the admin dashboard at `/admin/login`.
2. Go to **Public settings**.
3. Choose **Download complete ZIP backup** and save it outside the portable folder.
4. On the destination computer or browser profile, start the portable package and sign in to the demo admin.
5. Choose **Restore ZIP backup**, confirm the record and image counts, and wait for the reload.

The JSON export contains catalogue/settings data; the complete ZIP also contains uploaded demo image blobs. Keep backups outside the package so replacing the application does not remove them. Browser, browser profile, hostname and port changes can create a separate IndexedDB database.

Reset is available only from the demo settings screen and affects the current browser database. It never resets Supabase records.
