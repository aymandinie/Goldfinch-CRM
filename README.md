# Goldfinch — Loyalty Platform (Prototype)

A static, front-end prototype of a jewellery-retail loyalty platform, built by ZAC.

- **[index.html](index.html)** — landing page (links to both apps)
- **[admin.html](admin.html)** — the CRM (staff): membership, sales & installments, outlets, design codes, vouchers, referrals, broadcasts, reports, settings
- **[member.html](member.html)** — the member portal (customer, mobile): digital card, points & tiers, vouchers/rewards, referrals, installments

Everything runs client-side from seeded demo data (no backend). All figures derive from a single
in-memory ledger, so the numbers stay consistent across every screen.

## View it

It's a static site — open `index.html` in a browser, or host the folder as-is (e.g. GitHub Pages).

## Demo notes

- Demo clock is pinned to **15 May 2026**.
- Data is generated/seeded and fictional.
- Some actions (sending messages, connecting integrations, exports) are simulated for the prototype.

## Dev

Quality gates (need Chrome; `CHROME=/path/to/chrome`):

```bash
node docs/acceptance.js     # spec assertions
node docs/visual-check.js   # per-route visual scan
node docs/strict-audit.js   # strict design/logic audit
```
