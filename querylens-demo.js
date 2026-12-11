const orders = [
  [1, 'North', '2025-07-14', 230], [2, 'North', '2025-08-03', 410],
  [3, 'West', '2025-08-15', 830], [4, 'South', '2025-09-23', 115],
  [5, 'South', '2025-10-02', 580], [6, 'West', '2025-10-03', 400],
  [7, 'North', '2025-11-20', 260], [8, 'South', '2025-12-18', 315],
  [9, 'South', '2025-12-22', 450], [10, 'West', '2025-12-30', 120],
];
const periods = {
  q3: ['2025-07-01', '2025-10-01'],
  q4: ['2025-10-01', '2026-01-01'],
};
const form = document.querySelector('#clarify');
const button = document.querySelector('#start-replay');
const notice = document.querySelector('#demo-status');
button.addEventListener('click', () => {
  form.hidden = false;
  form.querySelector('select').focus();
  notice.textContent = 'Choose how to measure performance and which period to use.';
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const period = periods[data.get('period')];
  const metric = data.get('metric');
  if (!period || !['amount', 'count'].includes(metric)) return;
  const [start, end] = period;
  const grouped = new Map();
  for (const [, region, date, amount] of orders) {
    if (date >= start && date < end) grouped.set(region, (grouped.get(region) || 0) + (metric === 'amount' ? amount : 1));
  }
  const result = Array.from(grouped).sort(([leftName, leftValue], [rightName, rightValue]) => rightValue - leftValue || leftName.localeCompare(rightName));
  const table = document.querySelector('#demo-table');
  table.replaceChildren();
  for (const [region, value] of result) {
    const row = table.insertRow();
    row.insertCell().textContent = region;
    row.insertCell().textContent = metric === 'amount' ? `${value} USD` : String(value);
  }
  const expression = metric === 'amount' ? 'SUM(total_usd)' : 'COUNT(*)';
  document.querySelector('#demo-sql').textContent =
    `SELECT region, ${expression} AS metric\nFROM orders\nWHERE ordered_on >= ? AND ordered_on < ?\nGROUP BY region\nORDER BY metric DESC, region;`;
  document.querySelector('#demo-bindings').textContent = JSON.stringify(period);
  document.querySelector('#demo-result').hidden = false;
  notice.textContent = `Computed ${result.length} region totals from the ten synthetic orders.`;
});
