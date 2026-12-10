/*
# Create admin_users table (admin allowlist for the /admin panel)

1. New Tables
- `admin_users`
  - `id` (uuid, primary key, references auth.users — same id as the auth user)
  - `email` (text, unique, not null — for reference/audit)
  - `created_at` (timestamp, default now)
2. Purpose
- Acts as an allowlist: only users with a row here may access the administrative panel.
- The panel currently has no sign-up screen, so accounts are created by the project owner in the Supabase dashboard.
3. Security
- Enable Row Level Security on `admin_users`.
- Grant SELECT to `authenticated` only (no `anon` grant: unauthenticated visitors cannot even attempt to read).
- Policy: an authenticated user can read only their own row (`auth.uid() = id`). This is exactly what the app needs to answer "am I an administrator?" — a user who is not an admin sees zero rows.
- No INSERT/UPDATE/DELETE policies: only server-side (service role) can manage the allowlist.
*/

CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON admin_users TO authenticated;

DROP POLICY IF EXISTS "Admins can read own allowlist row" ON admin_users;

CREATE POLICY "Admins can read own allowlist row"
ON admin_users FOR SELECT
TO authenticated
USING (auth.uid() = id);
