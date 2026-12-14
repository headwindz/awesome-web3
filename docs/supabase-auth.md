# Supabase authentication

To enable Google and GitHub sign-in, configure both providers in Supabase Auth and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` as shown in [.env.example](../.env.example).

## How sign-in works

1. The [account component](../components/site-account.tsx) saves the current path, query, and fragment in the tab’s session storage. It starts OAuth with a return URL built from the browser’s current origin and language.
2. Google or GitHub sends the browser to the Supabase callback, typically `https://<project-ref>.supabase.co/auth/v1/callback`. Supabase then redirects the browser to the English or Chinese homepage with an authorization code.
3. The [auth client](../lib/auth/client.ts) recognizes `site-auth=1`, exchanges the code for a session using PKCE, and removes the OAuth parameters. The app then restores the saved page if it belongs to the same origin.

## When the site domain changes

In Supabase **Authentication → URL Configuration**, replace the example origin below with the new production origin. Keep the paths and query strings exactly as shown.

| Setting | Example |
| --- | --- |
| Site URL (default destination) | `https://awesomeweb3.vercel.app` |
| Redirect URLs (English) | `https://awesomeweb3.vercel.app/?site-auth=1` |
| Redirect URLs (Simplified Chinese) | `https://awesomeweb3.vercel.app/zh?site-auth=1` |

- Add both [allowed redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls) before switching traffic. Keep any localhost entries needed for development.
- If only the site domain changes, keep the Supabase project URL, publishable key, and provider callback URLs unchanged. The app reads `window.location.origin` for sign-in, so no Vercel site URL override is needed for auth.
- Start a fresh sign-in on the new domain. Browser sessions and pending PKCE exchanges do not transfer between origins. Test Google and GitHub from both `/learn` and `/zh/learn`. Confirm that each sign-in returns to the original page on the new domain, clears the OAuth parameters, and stays signed in after a reload.
- Remove the old domain’s redirect entries once it no longer serves sign-ins.
