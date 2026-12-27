// SME Cashflow Forecaster. Moving-average + weekday seasonality statistics, NOT trained ML.
(function (root) {
  function avg(a) { return a.length ? a.reduce(function (s, x) { return s + x; }, 0) / a.length : 0; }
  function round(x) { return Math.round(x); }

  function forecast(input) {
    input = input || {};
    var sales = (input.sales || []).filter(function (x) { return isFinite(x) && x >= 0; });
    var expenses = (input.expenses || []).filter(function (x) { return isFinite(x) && x >= 0; });
    var cash = +input.cash || 0, baki = +input.baki || 0;
    if (!sales.length) sales = [0]; if (!expenses.length) expenses = [0];
    var avgSales = avg(sales), avgExp = avg(expenses), avgProfit = avgSales - avgExp;
    // weekday seasonality: last entry assumed today; factor per position mod 7
    var factors = [];
    for (var d = 0; d < 7; d++) {
      var vals = sales.filter(function (_, i) { return (sales.length - 1 - i) % 7 === d; });
      factors.push(avgSales ? (avg(vals) / avgSales || 1) : 1);
    }
    var expRatio = avgSales ? avgExp / avgSales : 0;
    var dailyCash = [], bal = cash, forecastProfit30 = 0, minBal = cash, gapDay = null;
    for (var day = 1; day <= 30; day++) {
      var s = avgSales * factors[day % 7];
      var p = s - s * expRatio;
      forecastProfit30 += p; bal += p; dailyCash.push(round(bal));
      if (bal < minBal) minBal = bal;
      if (bal < 0 && gapDay === null) gapDay = day;
    }
    var bakiDays = avgSales ? baki / avgSales : 0;
    var risk = (gapDay !== null || avgProfit < 0) ? 'High' : (bakiDays > 7 || minBal < avgExp * 3 ? 'Medium' : 'Low');
    var insights = [];
    insights.push(avgProfit >= 0
      ? 'Prottek din garh labh pray ৳' + round(avgProfit) + '. 30 dine forecast labh ৳' + round(forecastProfit30) + '.'
      : 'Sabdhan: prottek din garh khoti ৳' + round(-avgProfit) + '. Khorocho komano ba bikri barano chara cash sesh hoye jabe.');
    if (gapDay !== null) insights.push('Cash gap warning: ei hare cholle pray ' + gapDay + ' diner moddhe cash negative hobe. Baki aday ba khoroch pichano lagbe.');
    else insights.push('30 dine cash negative howar sombhabona nai, sorbonimno balance pray ৳' + round(minBal) + '.');
    if (baki > 0) insights.push('Baki ৳' + round(baki) + ' mane pray ' + bakiDays.toFixed(1) + ' diner bikri atke ache.' + (bakiDays > 7 ? ' 7 diner beshi baki bipodjonok, purano baki age aday korun.' : ''));
    insights.push('Weekend bikri beshi hole oi diner age stock ready rakhun, weekday te khoroch control korun.');
    insights.push('Note: moving-average forecast, weather/eid/hartal/boro order dhore na. Sidhanto newar age nijer obhiggota miliye nin.');
    return {
      avgSales: round(avgSales), avgExpenses: round(avgExp), avgProfit: round(avgProfit),
      forecastProfit30: round(forecastProfit30), cashAfter30: round(bal), minBalance: round(minBal),
      gapDay: gapDay, bakiDays: Math.round(bakiDays * 10) / 10, risk: risk, dailyCash: dailyCash, insights: insights
    };
  }
  var api = { forecast: forecast };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Cashflow = api;
})(typeof window !== 'undefined' ? window : globalThis);
