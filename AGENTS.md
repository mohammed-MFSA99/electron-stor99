# Elektron

## UI
- Build responsive Arabic layouts, fully RTL. Use logical spacing and alignment. Cart opens at the inline end (left).
- Use local Thmanyah Sans (400/700), with zero letter spacing.
- Use the official tokens: `--paper: #F2EFE9`, `--canvas: #FFFFFF`, `--ink: #14213D`, `--orange: #FF6B1A`, `--rule: 1px solid #14213d31`.
- Alternate full-bleed sections with 0px radius. Cards use an 18px radius and the rule border. Primary buttons use a 9999px radius.

## Hybrid AI assembler
- Ground recommendations strictly in the 20 rows in `products`. Validate IDs server-side. Never invent parts, prices, or availability.
- Clearly flag unavailable or missing components. Exclude them from the purchasable total and WhatsApp draft.
- Attach a reviewed `wiring_map` only to a verified preset. Every free-text result shows "يحتاج إلى مراجعة". Never generate or attach wiring for free-text prompts.

## Store
- Show explicit USD ($) prices and calculate line totals and the BOM total from catalog prices and quantities.
- Allow guests to browse the catalog, generate AI projects, and add parts to the cart.
- Require sign-in for profile access, "حفظ المشروع", and WhatsApp order confirmation from the cart or a project. Log each order draft with the signed-in user's ID. Support Google and email/password.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
