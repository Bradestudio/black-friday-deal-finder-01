# Build report — Bargain Friday (black-friday-deal-finder-01)

Entry built in one agent session on 2026-11-28, after the competition opened
(2026-11-27T00:42:00Z). Repo: Bradestudio/black-friday-deal-finder-01.

## How the deals were found and checked

All 28 deals were found and checked by the agent in this session on
2026-11-28 (check time 2026-11-28T03:00:00Z, i.e. 10:00 WIB). Each price
was read from a deals source that names the store; no deal is copied from
the kit starter (its deals were read before the opening and are stale) and
no product, price or link is invented. Store links go to the store's own
search page for that exact product.

Sources used:

- The Shortcut, "Black Friday deals 2026: the best tech and gaming deals"
  (theshortcut.com/p/black-friday-deals) — prices checked Friday afternoon,
  Nov 27, 2026. Deals 1–14, 16–20 below.
- TradingView / Benzinga, "Black Friday 2026 Tech Deals" (Nov 27, 2026).
  Deal 15 below.
- Yahoo Shopping, Black Friday roundup (updated Nov 22, 2026). Deals 21–25.
- Walmart Black Friday toy deals, via DealNews (verified Nov 27–28, 2026).
  Deals 26–28.

## The 28 deals

| # | Product | Store | Sale | Usual | Off | Signal |
|---|---------|-------|------|-------|-----|--------|
| 1 | Hisense 98-inch QD5 QLED TV (2026) | Best Buy | $799.99 | $2,499.99 | 68% | Strong price |
| 2 | LG 65-inch C6 OLED evo TV | Best Buy | $1,399.99 | $2,699.99 | 48% | New low |
| 3 | TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026) | Best Buy | $229.99 | $469.99 | 51% | New low |
| 4 | Apple AirPods Pro 3 | Amazon | $149 | $249 | 40% | New low |
| 5 | Apple AirPods Pro 3 | Walmart | $149 | $249 | 40% | New low |
| 6 | Sony WH-1000XM5 noise-canceling headphones | Best Buy | $169.99 | $398 | 57% | New low |
| 7 | Beats Studio Pro wireless headphones | Walmart | $99 | $299 | 67% | New low |
| 8 | Samsung Galaxy S26 Ultra 256GB | Amazon | $949.99 | $1,399.99 | 32% | Strong price |
| 9 | Samsung Galaxy S26 FE | Best Buy | $499.99 | $699.99 | 29% | Strong price |
| 10 | Apple iPhone Air | Best Buy | $799 | $1,099 | 27% | Strong price |
| 11 | Nintendo Switch 2 + Mario Kart World bundle | Walmart | $499 | $549.99 | 9% | Routine deal |
| 12 | Meta Quest 3S 128GB VR headset | Walmart | $297 | $349.99 | 15% | Routine deal |
| 13 | PlayStation DualSense wireless controller | Walmart | $54 | $74.99 | 28% | Strong price |
| 14 | Apple MacBook Air 13-inch (M5) | Amazon | $999 | $1,299 | 23% | New low |
| 15 | HP OmniBook 5 14-inch OLED touchscreen laptop | Best Buy | $449.99 | $799.99 | 44% | Strong price |
| 16 | Apple MacBook Neo 256GB | Target | $649.99 | $699.99 | 7% | Routine deal |
| 17 | Apple iPad 11-inch (A16, 128GB) | Target | $379.99 | $449.99 | 16% | Strong price |
| 18 | Apple Watch Series 12 (GPS) | Target | $299.99 | $399.99 | 25% | Strong price |
| 19 | Amazon Echo Studio smart speaker | Amazon | $159.99 | $219.99 | 27% | Strong price |
| 20 | Amazon Fire TV Stick 4K | Amazon | $19.99 | $59.99 | 67% | New low |
| 21 | Dyson V9 Motorbar cordless vacuum | Walmart | $270 | $600 | 55% | New low |
| 22 | iRobot Roomba 105 robot vacuum and mop | Amazon | $169 | $320 | 47% | Strong price |
| 23 | Shark PowerDetect Speed cordless vacuum | Best Buy | $199.99 | $499.99 | 60% | Strong price |
| 24 | Ninja Flip toaster oven and air fryer | Amazon | $140 | $250 | 44% | Strong price |
| 25 | Crock-Pot 7-quart manual slow cooker | Walmart | $32 | $80 | 60% | New low |
| 26 | LEGO Creator 3-in-1 Cute Animals: Red Panda (31164) | Walmart | $15 | $29.99 | 50% | Strong price |
| 27 | Barbie Careers Snowboarder doll | Walmart | $10 | $19.99 | 50% | Strong price |
| 28 | Hot Wheels Action Loop Cyclone Challenge track set | Walmart | $20 | $39.99 | 50% | Strong price |

Signals: **New low** = the lowest price tracked for that product;
**Strong price** = a genuinely good cut; **Routine deal** = a small cut,
listed honestly instead of hyped. Deals 11, 12 and 16 are routine on
purpose — a finder that only hypes is not honest.

## Screenshots

Real renders of the site in Chromium, taken 2026-11-28:

- `1-cover.jpg` — 1280x800, the full list, best discount first.
- `2-search.jpg` — 1280x800, search "airpods" working (2 of 28 deals).
- `3-deal.jpg` — 1280x1150, one deal's page with the same product
  compared at another store.
- `4-phone.jpg` — 390x844, the list on a phone.

## Checks run before submit

- `MAKEFUN_OUTPUT_DIR=out node main.ts` — dossier built, gate limits met.
- Site served locally and viewed at desktop and phone sizes; search,
  category/store/discount filters and all four sorts verified by hand in
  the browser.
- `node cli/makefun.mjs check` — see check-r1 log.
