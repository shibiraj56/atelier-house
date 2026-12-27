# Concurrent Editing Verification

Product writes compare the loaded `updated_at` value atomically in the database and return a conflict message when the row has changed. Collection membership replacement uses the same timestamp guard inside the transactional RPC. A required two-browser-context end-to-end conflict workflow has not yet been executed, so concurrency acceptance remains open.
