# Promptwatch kill switch

Turns Promptwatch off on desertrecoverycenters.com without a code change.
Takes effect when the production redeploy finishes (about 2 to 4 minutes).

## When to use

- The owner or counsel asks for it to be turned off.
- Promptwatch changes terms, the BAA lapses, or a privacy concern comes up.
- Anything about the vendor looks wrong. Turn it off first, investigate second.

## How it works

`src/app/layout.tsx` renders `PromptwatchScript` only when
`isPromptwatchEnabled(VERCEL_ENV, PROMPTWATCH_ENABLED)` is true. In production
that requires the Vercel env var `PROMPTWATCH_ENABLED=true`. Remove the var and
redeploy, and the script is no longer rendered on any page.

## Steps (Vercel CLI, needs a token scoped to the drc-nextjs project)

```bash
# From a checkout of drc-nextjs linked to the Vercel project (vercel link)
vercel env rm PROMPTWATCH_ENABLED production --yes --token "$VERCEL_TOKEN"
vercel redeploy "$(vercel ls --prod --token "$VERCEL_TOKEN" | awk 'NR==2{print $2}')" --prod --token "$VERCEL_TOKEN"
```

Keep `VERCEL_TOKEN` in the server env file, never in this repo.

## Steps (dashboard)

1. Vercel, drc-nextjs, Settings, Environment Variables.
2. Delete `PROMPTWATCH_ENABLED` (Production).
3. Deployments, latest Production deployment, Redeploy.

## Verify it is off

Open any blog page on production, then in DevTools Network filter for
`promptwatch`. Expected: no request to `/vendor/promptwatch/` and none to
`ingest.promptwatch.com`.

## Turning it back on

Re-add `PROMPTWATCH_ENABLED=true` for Production and redeploy.
Scope rules live in `src/lib/promptwatchScope.ts`.
