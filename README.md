# Ludo Star – Independent Edition

An original, mobile-first Ludo game inspired by familiar classic Ludo gameplay. This project uses its own source code, visual assets, name and backend.

## Product decisions
- Ludo STAR-inspired colourful visual direction, with an original identity.
- Offline local play and online multiplayer.
- Virtual coins, rewards and optional purchases; no cash-out or real-money betting.
- Android-first responsive web app, with an Android package considered after testing.

## Delivery roadmap
1. Playable offline Ludo engine and four-player board.
2. Lobby, mode selection, profiles, animations and game results.
3. Online rooms, matchmaking, invitations and reconnection.
4. Friends, social features, rewards and optional coin purchases.
5. Security, mobile QA and Android release preparation.

## Planned stack
- React + TypeScript + Vite
- Cloudflare Workers for API/backend
- Cloudflare D1 for persistent data
- Cloudflare Durable Objects for real-time match coordination

## Development principles
- Validate all game moves on the authoritative game engine.
- Keep the offline game playable without an account.
- Never store payment card details; purchases must be verified server-side.
- Do not copy proprietary game code, private APIs, branding or assets.
- Keep secrets in environment bindings, never in source control.

## Status
Project foundation. The first milestone is a complete, testable offline Ludo game.
