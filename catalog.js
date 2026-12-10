const parts = [
  {sku:"DEMO-101", name:"Oil filter", category:"Maintenance"},
  {sku:"DEMO-102", name:"Drive belt", category:"Engine"},
  {sku:"DEMO-103", name:"Brake pad set", category:"Brakes"},
  {sku:"DEMO-104", name:"Air filter", category:"Maintenance"}
];
const query = document.querySelector('#part-search');
const list = document.querySelector('#part-list');
const status = document.querySelector('#quote-status');
const download = document.querySelector('#download-quote');
const selected = new Set();
function render() {
  list.replaceChildren();
  const matches = parts.filter(part => Object.values(part).join(' ').toLowerCase().includes(query.value.trim().toLowerCase()));
  for (const part of matches) {
    const item = document.createElement('li');
    const label = document.createElement('label');
    const control = document.createElement('input');
    control.type = 'checkbox';
    control.checked = selected.has(part.sku);
    control.addEventListener('change', () => {
      if (control.checked) selected.add(part.sku);
      else selected.delete(part.sku);
      updateStatus();
    });
    label.append(control, document.createTextNode(` ${part.name} · ${part.sku} · ${part.category}`));
    item.append(label);
    list.append(item);
  }
  if (!matches.length) {
    const item = document.createElement('li');
    item.textContent = 'No parts match that search.';
    list.append(item);
  }
}
function updateStatus() {
  status.textContent = `${selected.size} parts selected for the sample quote.`;
  download.disabled = !selected.size;
}
query.addEventListener('input', render);
download.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({prototype:true, parts:parts.filter(part => selected.has(part.sku))}, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'sample-quote.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
render();
updateStatus();
