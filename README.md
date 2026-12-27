# SME Cashflow Forecaster — Baki and Cash Risk for Small Shops in Bangladesh

Forecast 30-day cashflow for a small shop from 14 days of sales and expenses, with baki (customer credit) risk, cash-gap warning and plain Banglish insights.

[![Portfolio](https://img.shields.io/badge/yeasinahammed.com-0A2540?style=for-the-badge)](https://yeasinahammed.com)
[![Consulting](https://img.shields.io/badge/Product_consulting-1F7A5C?style=for-the-badge)](https://yeasinahammed.com/consulting/)

> Screenshot/GIF: add `docs/screenshot.png` (1280x640) showing the main screen, then embed it here with descriptive alt text.

## What it does
- Moving-average + weekday seasonality forecast, projected cash chart for 30 days
- Average daily profit, 30-day forecast profit, minimum balance, cash-gap day
- Baki risk: how many days of sales are stuck in customer credit
- Plain-language insights a shop owner can act on

## Run
Open `index.html` in a browser. No build step, no API key, works offline. Sample data is preloaded; your input never leaves your browser.

## Tests
`node test.js` — pure logic in `logic.js`, tested in Node and reused by the page.

## Honest limits
Statistical moving-average forecast, not trained ML. It does not know Eid, hartal, weather, supplier shocks or one big order. Sample numbers are illustrative; decisions need the owner's own records.

## Next step to production
Connect real sales/baki records (e.g. DokaanAI orders), add festival calendar and supplier payment dates, validate forecast error with 5-10 pilot shops before charging.

Built by Yeasin Ahammed — https://yeasinahammed.com/consulting/

## Keywords
sme cashflow, small business bangladesh, baki khata, cashflow forecast, shop finance, working capital, bangla fintech, credit risk

## Related
- More AI projects: https://github.com/MrProbeM
- Insights articles: https://yeasinahammed.com/insights/
- Consulting: https://yeasinahammed.com/consulting/
