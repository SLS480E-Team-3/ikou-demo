---
type: Overview
title: "Ikko!! demo (ikou-demo)"
description: "What the project is, who it is for, the stack, and where it stands"
tags: [overview]
generated: { by: claude-code, at: 2026-11-30T15:00:00-10:00 }
---

# Ikko!! demo

A Japanese-learning web game for English speakers who are just starting Japanese, built for SLS480E Team 3. The player walks around islands, talks to NPCs, and plays quests that teach kana, こそあど words, verbs and particles.

This repo is a bare-minimum copy of `../ikko`: see [Demo scope](decisions/demo-scope.md).

## Audience and platform
- Absolute beginners: plain language, romaji / furigana support.
- Mobile web first, played as a Home Screen app: [why and how](decisions/home-screen-app.md). Desktop comes later as a responsive extension.

## Stack
- Next.js (App Router) + React 19 + TypeScript, CSS Modules.
- Supabase for database and storage (no accounts: [no-accounts](decisions/no-accounts.md)): [schema](data/supabase-schema.md).
- Hosted on Vercel.

## Status
- Islands 1–5 exist as walkable scenes ([scenes](architecture/scenes/tropical-island.md)). Islands 2–5 run placeholder quests until each island's quests are planned in its GitHub issue ("Island 2" #2 … "Island 5" #5).
- Quest types built: dodge, shoot, left or right (door), matching, in-between, bridge ([quests and level-up](architecture/quests-and-levelup.md)).
- Dev tools: `/IslandEditor`, `/MobDev`, `/MobileTester`, `/Dev`.
- Current work is tracked in `docs/STATE.md`, not here.

## Where to start
- Code layout: [Source layout](architecture/source-layout.md)
- Routes and redirects: [Page relations](architecture/page-relations.md)
- Running it: [Run and check](playbooks/run-and-check.md)
