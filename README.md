# Kigali Eats · Array & Object Manipulation Drills

Week 5 · Workshop 1 (SheCanCode): map, filter, reduce, grouping and immutable updates on one dataset, plus a mini dashboard.

## Structure

- `src/data.js` · the "Kigali Eats" orders
- `src/helpers.js` · reusable helpers (Station 2 and 3) and the Station 4 immutable update functions
- `drills.js` · every solution, numbered in comments. Run with `node drills.js`.
- `index.html` + `src/main.js` · Station 5 dashboard (Vite + Tailwind)

## Run it

```bash
node drills.js
npm install
npm run dev
```

## Screenshot

![Kigali Eats dashboard](screenshot.png)

## Score

| Station | Score |
| --- | --- |
| 1 · Warm-up | 8 / 8 |
| 2 · reduce | 12 / 12 |
| 3 · Grouping | 15 / 15 |
| 4 · Immutable | 18 / 18 |
| 5 · Dashboard | 10 / 10 |
| **Total** | **63 / 63** |

After every station, `JSON.stringify(orders) === ORIGINAL` prints `true`, so the original data is never mutated.

## Key results

- Delivered revenue: **34,500 RWF** · Average rating: **4.2** · Brochettes sold: **6**
- Most expensive order: **#103 (21,000 RWF)**
- Revenue per district: Gasabo 16,000 · Kicukiro 11,000 · Nyarugenge 7,500