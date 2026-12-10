/*
# Restrict admin_users to read-only for client roles

1. Purpose
- The admin allowlist must never be writable through the Data API by the browser.
- Supabase default privileges grant INSERT/UPDATE/DELETE to anon and authenticated on new tables; RLS already blocks writes (no write policies exist), but least privilege requires removing the grants too.
2. Security changes
- REVOKE INSERT, UPDATE, DELETE on admin_users from anon and authenticated.
- SELECT stays granted to authenticated only.
*/

REVOKE INSERT, UPDATE, DELETE ON admin_users FROM anon, authenticated;
