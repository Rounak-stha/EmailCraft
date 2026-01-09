# Email Editor POC

This is a small proof-of-concept email editor I built while exploring how tools like Loops work under the hood.  
It’s very much an experiment / playground, focused on ideas rather than polish.

The goal was to see how far I could get with a block-based editor, themes, and email-safe output without over-engineering things.

---

## What’s in here

- A block-based email editor (text, buttons, images, layout blocks, etc.)
- A simple theme system (colors, fonts, spacing, button styles)
- Global themes that apply across the whole email
- Optional per-block overrides
- Live-ish preview of what the email would look like

This is editor-only — no sending, no SMTP, no automation.

---

## Why this exists

No Reason. I just like block based editors.

---

## What this is not

- Not production ready
- Not optimized for all email clients
- Not a full clone of anything
- Not trying to solve deliverability or infrastructure

If something feels rough, it probably is 🙂

---

## Current state

- Things work just enough to prove the concept
- Code favors clarity over perfection
- data models will likely change

---

## Ideas for next steps

- Cleaner document schema
- Better mobile preview
- Reusable components / blocks
- Variable support ({{first_name}})
- More guardrails around email-safe styles

---

## Running it

```bash
pnpm install
pnpm run dev
```
