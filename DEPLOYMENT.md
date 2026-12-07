# Manik deployment

## Apply the database migrations

In your Supabase project open **SQL Editor → New query**. Run these files in order:

1. `supabase/migrations/202612070001_workspace.sql`
2. `supabase/migrations/202612070002_public_catalogue.sql`

Run each once. They create account-owned workspaces, revision-safe saves, private
attachments, public listings/posters, and a shared quota for AI requests. No
service-role key is required in the app. Policies isolate private records by
`auth.uid()`. Full screenplay snapshots are excluded from public listing records.
Guest data is retained locally and imported only through Account → Import.

In **Authentication → URL Configuration**, add the local and deployed origins
and `/account` and `/account?reset=1` redirect URLs. Set Site URL to the production
origin. Email/password login and confirmation use Supabase Auth. Configure an
SMTP sender before inviting a larger audience.

## Vercel

Import `RKRJ7/manik`, choose Vite, root directory `.`, build `npm run build`,
output `dist`. `vercel.json` contains application rewrites and a serverless AI
function. Set these environment variables in Vercel, then deploy:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `OPENAI_API_KEY` (server only)
- `GEMINI_API_KEY` (server only, used alone or when OpenAI reports exhausted credits or a rate limit)
- `GEMINI_MODEL` (optional model override)
- `OPENAI_MODEL` (default `gpt-4.1-mini`)

Never commit `.env.local`. Restart the local server after editing it. Changing
VITE_ values on Vercel requires a fresh build. Add the deployed origin to Supabase
Auth redirect settings before testing email links.

## Verification

Live anonymous access checks passed after migration: public catalogue is readable; private records, saves and AI quota calls require authentication. Signed-in isolation still needs verification with two test accounts.

Create two test accounts. Verify that account B cannot load account A's drafts,
production records, attachments or sets. Test a second-tab stale save, password
reset, guest import, public poster publication, and one signed-in OpenAI request.
The AI route requires a verified session and consumes a database quota before
calling the provider (20 attempts/user/day, including failed provider calls).

## Product boundaries

Payments and rights assignments remain demonstrations for seeded sample listings;
live listing checkout is disabled. Institute awards and learning certificates are
sample completion records, not independently verified qualifications. Rank and
sample profile data remain fixtures. Do not advertise these workflows as real
commerce or accredited certification until the services and issuer controls are
implemented. Workspace access and saves require sign-in. Earlier IndexedDB records can be imported from their original browser and origin.
No real-time collaboration is included.

Cloud attachments use content-addressed paths in a private bucket. They are
hydrated on load to preserve existing editor/export workflows. Unreferenced
uploads are retained; storage cleanup and account-export/deletion administration
are operational follow-ups. Large media streaming should use a dedicated media
pipeline as the catalogue grows.

Studio story posters use the same owner-only `workspace-assets` bucket. The
story stores a private object path and the Studio requests temporary signed URLs
for display. The existing workspace migration covers these uploads. Publishing
a Marketplace listing uses the separate public `listing-posters` bucket.
