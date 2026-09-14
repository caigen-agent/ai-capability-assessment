const $ = id => document.getElementById(id);
let records = [];

function formatTime(value) {
  if (!value) return '暂无记录';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(date);
}

function appendCell(row, text, className = '') {
  const cell = document.createElement('td');
  cell.textContent = text;
  if (className) cell.className = className;
  row.append(cell);
}

function renderRecords() {
  const keyword = $('searchInput').value.trim().toLocaleLowerCase('zh-CN');
  const visibleRecords = keyword
    ? records.filter(record => record.name.toLocaleLowerCase('zh-CN').includes(keyword))
    : records;
  const body = $('recordsBody');
  body.replaceChildren();

  visibleRecords.forEach(record => {
    const row = document.createElement('tr');
    appendCell(row, record.name, 'record-name');
    appendCell(row, formatTime(record.created_at));
    appendCell(row, `Lv.${record.level_index} ${record.level_name}`, 'record-level');
    appendCell(row, Number(record.score).toFixed(1), 'record-score');
    appendCell(row, Number(record.clarity).toFixed(1));
    appendCell(row, Number(record.application).toFixed(1));
    appendCell(row, Number(record.execution).toFixed(1));
    appendCell(row, Number(record.system).toFixed(1));
    body.append(row);
  });

  $('recordsEmpty').hidden = visibleRecords.length > 0;
  $('recordCount').textContent = keyword
    ? `筛选到 ${visibleRecords.length} 条，共 ${records.length} 条`
    : `共 ${records.length} 条`;
}

async function loadRecords() {
  $('adminStatus').className = 'admin-status is-loading';
  $('adminStatus').textContent = '正在加载…';
  try {
    const response = await fetch('/api/results', { cache: 'no-store' });
    if (response.status === 401) {
      window.location.replace('/admin-login.html');
      return;
    }
    if (!response.ok) throw new Error('load failed');
    const data = await response.json();
    records = data.records;
    $('totalValue').textContent = String(data.summary.total);
    $('averageValue').textContent = data.summary.averageScore === null ? '—' : Number(data.summary.averageScore).toFixed(1);
    $('latestValue').textContent = formatTime(data.summary.latestAt);
    renderRecords();
    $('adminStatus').className = 'admin-status is-success';
    $('adminStatus').textContent = '已更新';
  } catch {
    $('adminStatus').className = 'admin-status is-error';
    $('adminStatus').textContent = '加载失败，请确认记录服务正在运行。';
  }
}

function csvValue(value) {
  return `"${String(value ?? '').replace(/"/g, '""')}"`;
}

function exportCsv() {
  if (!records.length) return;
  const headers = ['姓名', '完成时间', '最终等级', '综合分', '可控力', '应用广度', '协作形态', '主导角色'];
  const rows = records.map(record => [
    record.name,
    record.created_at,
    `Lv.${record.level_index} ${record.level_name}`,
    record.score,
    record.clarity,
    record.application,
    record.execution,
    record.system,
  ]);
  const csv = `\uFEFF${[headers, ...rows].map(row => row.map(csvValue).join(',')).join('\n')}`;
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `AI能力测评记录-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

$('refreshButton').addEventListener('click', loadRecords);
$('exportButton').addEventListener('click', exportCsv);
$('logoutButton').addEventListener('click', async () => {
  $('logoutButton').disabled = true;
  try { await fetch('/api/admin/logout', { method: 'POST' }); }
  finally { window.location.replace('/admin-login.html'); }
});
$('searchInput').addEventListener('input', renderRecords);
loadRecords();
