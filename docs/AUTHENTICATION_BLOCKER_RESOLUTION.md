# Authentication blocker resolution

## Finding

The skipped denial cases were not caused by a Supabase Auth, PostgreSQL trigger, RLS policy or account-provisioning defect. A direct API reproduction against local Supabase Auth v2.200.0 successfully created and signed in owner, ordinary and suspended users in sequence. The local stack used Supabase CLI 3.8.0, PostgreSQL 17.12.0.012 and PostgREST v16.8.

The browser failure had two contributing conditions:

1. The login form was enabled while `AuthProvider` was still running its initial `getSession()` call. A click could race initialization and produce GoTrue `couldn't start a new transaction: context canceled` responses.
2. Failed test runs left orphaned `admin_profiles` fixtures. Those stale active-owner rows made last-owner tests depend on previous execution history.

## Resolution

- The login form now remains disabled until AuthProvider initialization completes.
- Browser fixtures are deterministic, serial, uniquely named and cleaned before provisioning.
- Fixture cleanup removes profile rows for failed runs while preserving the last-owner guard under test.
- Real password authentication remains in use; no mocks, RLS bypasses or authorization changes were introduced.

## Result

The configured authentication browser suite now passes 10/10 across desktop and mobile:

- active owner login, session restoration and logout;
- authenticated non-admin denial;
- suspended administrator denial;
- invalid credentials;
- expired stored session;
- direct protected-route handling.

The no-Supabase configuration path remains covered by the storefront smoke suite.
