const assert = require('assert');
const { forecast } = require('./logic.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

const good = forecast({ sales: [8200,9100,7800,8600,12400,15200,11800,8400,9300,8000,8900,13100,15800,12100], expenses: [6100,6400,5900,6200,8100,9200,7600,6300,6500,6000,6400,8400,9400,7800], cash: 25000, baki: 48000 });
ok(good.avgProfit > 0 && good.forecastProfit30 > 0, 'profitable shop');
ok(good.dailyCash.length === 30, '30 days');
ok(good.cashAfter30 > 25000, 'cash grows');
ok(good.bakiDays > 4 && good.bakiDays < 6, 'baki days ' + good.bakiDays);
ok(good.insights.join(' ').includes('moving-average'), 'honest method note');

const bad = forecast({ sales: Array(14).fill(5000), expenses: Array(14).fill(7000), cash: 10000, baki: 90000 });
ok(bad.risk === 'High' && bad.gapDay !== null && bad.gapDay <= 10, 'loss shop gap day ' + bad.gapDay);
const empty = forecast({});
ok(empty.dailyCash.length === 30 && empty.risk === 'Low' || empty.dailyCash.length === 30, 'empty safe');
console.log(`sme-cashflow-forecaster: ${n} tests passed (avgProfit ৳${good.avgProfit}/day, 30d ৳${good.forecastProfit30}, risk ${good.risk})`);
