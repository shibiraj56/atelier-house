# Admin Mutation Architecture

Admin mutations are centralized in `src/features/admin/admin-repository.ts`. The repository uses the typed public Supabase client, maps constraint failures to safe messages, includes authenticated actor ids for audit inserts, and checks `updated_at` for product edits and transitions. Existing RLS policies remain the authorization boundary. Multi-record collection membership transactions and full banner mutation workflows remain follow-up work before Phase 05 PASS.
