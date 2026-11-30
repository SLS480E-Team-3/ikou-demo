---
type: Playbook
title: "Run and check"
description: "Install, run the dev server, type-check, build, and the env vars the app needs"
resource: package.json
tags: [dev, build]
generated: { by: claude-code, at: 2026-11-29T22:04:48-10:00 }
---

# Run and check

| Step | Command |
| --- | --- |
| Install | `npm install` |
| Dev server (port 3000) | `npm run dev` |
| Type-check (there are no tests) | `npx tsc --noEmit` |
| Build | `npm run build` |

## Env
`.env` (see `sample.env`) needs `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and `SUPABASE_SECRET_KEY`. On Vercel the same three go under Settings → Environments → Production, followed by a redeploy without build cache; without them every Supabase route and proxied page returns 500.

## Looking at screens without logging in
- `/Dev`: dev nav. `/MobileTester`: phone-frame viewer on a desktop.
- `/MobDev` and `/MobDev/<ScreenType>`: one screen full-screen on a phone ([manual](mobile-testing-manual.md), [how it works](../architecture/mobile-testing.md)).
- `/IslandEditor`: island layout editor ([editor UI](../architecture/island-editor/editor-ui.md)).

## Database
A fresh Supabase project: [Supabase schema](../data/supabase-schema.md). Auth settings before real players: [Enable auth](enable-auth.md).
