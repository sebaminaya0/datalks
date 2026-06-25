# Datalks — Data Analytics Coaching

A single-page bilingual (EN/ES) waitlist landing page for **Datalks**, Sebastian Minaya's independent data analytics teaching and coaching effort.

This is a **lead-capture page**, not a sales page — there's no paid product live yet. It explains what the coaching is, who it's for, builds credibility, and captures interest via a short waitlist form for personal follow-up.

## Who it's for

The page speaks to three audiences with equal weight:

- **Breaking in** — no analytics background, going for a first role or foundation.
- **Leveling up** — already working in/around analytics, sharpening specific skills.
- **Transitioning** — moving into analytics from another career.

## Tech

Plain **HTML + CSS**, deliberately simple so it's easy to edit by hand:

- `frontend/index.html` — page structure and copy markers (`data-i18n`).
- `frontend/css/styles.css` — design system (teal/emerald) and all styles.
- `frontend/js/i18n.js` — the only JavaScript: the EN/ES language toggle. All copy lives in the dictionary at the top of this file.

The mobile menu and scroll-in animations use **no JavaScript** (CSS-only tricks).

## Before going live

1. **Waitlist form** — create a free form at [Tally](https://tally.so) with exactly three fields:
   - Name (short text)
   - Email (email)
   - "What are you trying to achieve?" (long text) — placeholder e.g.
     *"break into analytics, get better at SQL, switch careers into data..."*

   Set the post-submit message to something human (e.g. *"Thanks — I'll personally follow up."*), then replace the iframe `src` in `index.html` (search for `REPLACE_WITH_YOUR_FORM_ID`).
2. **LinkedIn link** — in the footer of `index.html`, replace `REPLACE_WITH_YOUR_HANDLE` or remove the link.
3. **Edit copy** — all text lives in `frontend/js/i18n.js` (English and Spanish side by side).

## Deployment

Static site on **Vercel** (`vercel.json` serves `frontend/**`). Connect the repo and Vercel auto-deploys on push.

## License

MIT — see `LICENSE`.

## Contact

Sebastian Minaya — sebastian.minaya1998@gmail.com
