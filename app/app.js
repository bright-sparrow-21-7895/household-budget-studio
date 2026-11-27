// Hearth Budget — state, router and pages.
// State lives in localStorage under one key; the sample month is loaded on
// first run so every screen works immediately. Routes: #/ dashboard,
// #/transactions, #/budgets, #/tools, #/guide.

import { CATEGORIES, DEFAULT_BUDGETS, SAMPLE_BILLS, SAMPLE_HISTORY, SAMPLE_TRANSACTIONS, categoryByKey, money, money2 } from './data.js';
import { donutChart, groupedBars } from './charts.js';

const STORE_KEY = 'hearth-budget-v1';
const view = document.getElementById('view');

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* storage unavailable: fall through to samples */ }
  return { txs: SAMPLE_TRANSACTIONS.slice(), budgets: { ...DEFAULT_BUDGETS }, paidBills: {} };
}

let state = loadState();
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* read-only mode */ }
}

const income = () => state.txs.filter((t) => t.type === 'in').reduce((s, t) => s + t.amount, 0);
const spentTotal = () => state.txs.filter((t) => t.type === 'out').reduce((s, t) => s + t.amount, 0);
const spentByCat = (key) => state.txs.filter((t) => t.type === 'out' && t.cat === key).reduce((s, t) => s + t.amount, 0);

function budgetBars() {
  return CATEGORIES.map((c) => {
    const spent = spentByCat(c.key);
    const limit = state.budgets[c.key] || 0;
    const pct = limit > 0 ? Math.min(100, Math.round((spent / limit) * 100)) : 0;
    const over = limit > 0 && spent > limit;
    return `<div class="budget-row">
      <div class="budget-head"><span class="budget-name"><span class="legend-swatch" style="background:${c.color}"></span>${c.label}</span>
      <span class="budget-nums">${money(spent)} of ${money(limit)}${over ? ' — <strong class="over">over by ' + money(spent - limit) + '</strong>' : ''}</span></div>
      <div class="bar-track"><div class="bar-fill ${over ? 'fill-over' : ''}" style="width:${pct}%;background:${over ? '#c0392b' : c.color}"></div></div>
    </div>`;
  }).join('');
}

function renderHome() {
  document.title = 'Hearth Budget — this month';
  const inc = income(), out = spentTotal(), left = inc - out;
  const saveCat = spentByCat('savings');
  const rate = inc > 0 ? Math.round((saveCat / inc) * 100) : 0;
  const parts = CATEGORIES.map((c) => ({ label: c.label, value: spentByCat(c.key), color: c.color })).filter((p) => p.value > 0);
  view.innerHTML = `
    <section class="hero">
      <h1>November 2026, at a glance</h1>
      <p class="lede">One household, one month, every dollar accounted for. Add what you earn and spend,
      and this page, the budgets and the charts keep themselves up to date.</p>
    </section>
    <section class="kpi-row">
      <div class="kpi"><div class="kpi-big">${money(inc)}</div><div class="kpi-label">Income</div><div class="kpi-sub">${state.txs.filter((t) => t.type === 'in').length} payments in</div></div>
      <div class="kpi"><div class="kpi-big">${money(out)}</div><div class="kpi-label">Spent &amp; saved</div><div class="kpi-sub">${state.txs.filter((t) => t.type === 'out').length} entries out</div></div>
      <div class="kpi"><div class="kpi-big ${left < 0 ? 'over' : ''}">${money(left)}</div><div class="kpi-label">Left unallocated</div><div class="kpi-sub">Income minus everything out</div></div>
      <div class="kpi"><div class="kpi-big">${rate}%</div><div class="kpi-label">Savings rate</div><div class="kpi-sub">${money(saveCat)} moved to savings</div></div>
    </section>
    <section class="panel">
      <h2>Where the money went</h2>
      ${donutChart(parts, { title: 'Spending by category', centerTop: money(out), centerSub: 'out this month', format: money })}
    </section>
    <section class="panel">
      <h2>Budgets this month</h2>
      ${budgetBars()}
      <p class="panel-note"><a href="#/budgets">Adjust the limits</a> — bars turn red the moment a category goes over.</p>
    </section>
    <section class="panel">
      <h2>Six months of keeping more than you spend</h2>
      ${groupedBars(SAMPLE_HISTORY, { title: 'Income versus spending, June to November', format: money })}
      <p class="panel-note">Sample history for the same household. November is the live month above; the earlier months are fixed sample figures.</p>
    </section>`;
}

function renderTransactions() {
  document.title = 'Transactions — Hearth Budget';
  const sorted = state.txs.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  const catOptions = CATEGORIES.map((c) => `<option value="${c.key}">${c.label}</option>`).join('') +
    '<option value="salary">Salary</option><option value="freelance">Freelance</option><option value="other-in">Other income</option>';
  view.innerHTML = `
    <section class="page-head">
      <h1>Transactions</h1>
      <p class="lede">Everything in and out. Entries are kept on this device only.</p>
    </section>
    <section class="panel">
      <h2>Add an entry</h2>
      <form id="tx-form" class="tx-form">
        <label>Date <input type="date" id="f-date" required value="2026-11-27"></label>
        <label>Type <select id="f-type"><option value="out">Money out</option><option value="in">Money in</option></select></label>
        <label>Category <select id="f-cat">${catOptions}</select></label>
        <label>Note <input type="text" id="f-note" placeholder="What was it?" required maxlength="60"></label>
        <label>Amount $ <input type="number" id="f-amount" min="0.01" step="0.01" required placeholder="0.00"></label>
        <button class="btn" type="submit">Add entry</button>
      </form>
      <p class="form-msg" id="form-msg"></p>
    </section>
    <section class="panel">
      <div class="row-between"><h2>November 2026 ledger</h2>
      <span class="row-actions"><button class="btn btn-small" id="export-btn" type="button">Export CSV</button>
      <button class="btn btn-small btn-danger" id="reset-btn" type="button">Restore sample data</button></span></div>
      <div class="table-wrap"><table class="data-table">
        <tr><th class="left">Date</th><th class="left">Note</th><th class="left">Category</th><th>In</th><th>Out</th><th></th></tr>
        ${sorted.map((t) => `<tr>
          <td class="left">${t.date}</td><td class="left">${escapeHtml(t.note)}</td>
          <td class="left">${labelFor(t.cat)}</td>
          <td>${t.type === 'in' ? money2(t.amount) : ''}</td>
          <td>${t.type === 'out' ? money2(t.amount) : ''}</td>
          <td><button class="del-btn" data-del="${t.id}" type="button" aria-label="Delete entry">×</button></td></tr>`).join('')}
        <tr class="total-row"><td class="left" colspan="3">Totals</td><td>${money2(income())}</td><td>${money2(spentTotal())}</td><td></td></tr>
      </table></div>
    </section>`;

  document.getElementById('tx-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('f-amount').value);
    const note = document.getElementById('f-note').value.trim();
    if (!note || !(amount > 0)) {
      document.getElementById('form-msg').textContent = 'Give the entry a note and an amount above zero.';
      return;
    }
    state.txs.push({
      id: 'u' + Date.now().toString(36),
      date: document.getElementById('f-date').value || '2026-11-27',
      type: document.getElementById('f-type').value,
      cat: document.getElementById('f-cat').value,
      note, amount,
    });
    save(); renderTransactions();
  });
  view.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
    state.txs = state.txs.filter((t) => t.id !== b.getAttribute('data-del'));
    save(); renderTransactions();
  }));
  document.getElementById('reset-btn').addEventListener('click', () => {
    state = { txs: SAMPLE_TRANSACTIONS.slice(), budgets: { ...DEFAULT_BUDGETS }, paidBills: {} };
    save(); renderTransactions();
  });
  document.getElementById('export-btn').addEventListener('click', () => {
    const csv = 'date,type,category,note,amount\n' + state.txs.map((t) =>
      [t.date, t.type, labelFor(t.cat), '"' + t.note.replace(/"/g, '""') + '"', t.amount.toFixed(2)].join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'hearth-budget-transactions.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

function labelFor(cat) {
  if (cat === 'salary') return 'Salary';
  if (cat === 'freelance') return 'Freelance';
  if (cat === 'other-in') return 'Other income';
  return categoryByKey(cat).label;
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderBudgets() {
  document.title = 'Budgets — Hearth Budget';
  const billRows = SAMPLE_BILLS.map((b) => {
    const paid = !!state.paidBills[b.name];
    return `<tr><td class="left">${b.name}</td><td>${money(b.amount)}</td><td>Day ${b.dueDay}</td>
      <td>${paid ? '<span class="paid-tag">Paid</span>' : `<button class="btn btn-small" data-pay="${b.name}" type="button">Mark paid</button>`}</td></tr>`;
  }).join('');
  view.innerHTML = `
    <section class="page-head">
      <h1>Budgets</h1>
      <p class="lede">A monthly limit per category. Change a number and every bar on the site follows it.</p>
    </section>
    <section class="panel">
      <h2>Category limits</h2>
      <form id="budget-form">
        <div class="budget-form-grid">
        ${CATEGORIES.map((c) => `<label class="budget-field"><span><span class="legend-swatch" style="background:${c.color}"></span>${c.label}</span>
          <span class="budget-input">$ <input type="number" min="0" step="5" data-budget="${c.key}" value="${state.budgets[c.key] || 0}"></span>
          <span class="budget-spent">spent ${money(spentByCat(c.key))}</span></label>`).join('')}
        </div>
        <button class="btn" type="submit">Save limits</button>
        <span class="form-msg" id="budget-msg"></span>
      </form>
    </section>
    <section class="panel">
      <h2>Progress</h2>
      ${budgetBars()}
    </section>
    <section class="panel">
      <h2>Bills checklist — November</h2>
      <div class="table-wrap"><table class="data-table">
        <tr><th class="left">Bill</th><th>Amount</th><th>Due</th><th>Status</th></tr>
        ${billRows}
      </table></div>
      <p class="panel-note">Ticking a bill off is a checklist only — the money itself is already in the ledger as rent, insurance and utility entries.</p>
    </section>`;

  document.getElementById('budget-form').addEventListener('submit', (e) => {
    e.preventDefault();
    view.querySelectorAll('[data-budget]').forEach((inp) => {
      const v = parseFloat(inp.value);
      state.budgets[inp.getAttribute('data-budget')] = isNaN(v) || v < 0 ? 0 : v;
    });
    save();
    document.getElementById('budget-msg').textContent = 'Limits saved.';
    renderBudgets();
  });
  view.querySelectorAll('[data-pay]').forEach((b) => b.addEventListener('click', () => {
    state.paidBills[b.getAttribute('data-pay')] = true;
    save(); renderBudgets();
  }));
}

function renderTools() {
  document.title = 'Tools — Hearth Budget';
  const inc = income();
  const needs = CATEGORIES.filter((c) => c.kind === 'need').reduce((s, c) => s + spentByCat(c.key), 0);
  const wants = CATEGORIES.filter((c) => c.kind === 'want').reduce((s, c) => s + spentByCat(c.key), 0);
  const save = spentByCat('savings');
  const pct = (n) => (inc > 0 ? Math.round((n / inc) * 100) : 0);
  view.innerHTML = `
    <section class="page-head">
      <h1>Tools</h1>
      <p class="lede">Two small calculators that answer the questions a budget always raises.</p>
    </section>
    <section class="panel">
      <h2>The 50 / 30 / 20 check</h2>
      <p>The classic rule of thumb splits take-home pay into 50% needs, 30% wants and 20% savings.
      Here is this month against it, from the live ledger:</p>
      <div class="rule-grid">
        <div class="rule-cell"><div class="rule-big">${pct(needs)}%</div><div>Needs — target 50%</div><div class="kpi-sub">${money(needs)} of ${money(inc)}</div></div>
        <div class="rule-cell"><div class="rule-big">${pct(wants)}%</div><div>Wants — target 30%</div><div class="kpi-sub">${money(wants)} of ${money(inc)}</div></div>
        <div class="rule-cell"><div class="rule-big">${pct(save)}%</div><div>Savings — target 20%</div><div class="kpi-sub">${money(save)} of ${money(inc)}</div></div>
      </div>
      <p class="panel-note">${pct(save) >= 20 ? 'Savings are at or above the 20% mark this month — the rule is met.' : 'Savings sit below the 20% mark this month; the gap is ' + money(Math.max(0, Math.round(inc * 0.2) - save)) + ' against the rule.'}</p>
    </section>
    <section class="panel">
      <h2>Savings goal calculator</h2>
      <form id="goal-form" class="tx-form">
        <label>Goal $ <input type="number" id="g-target" min="1" step="50" value="6000" required></label>
        <label>Already saved $ <input type="number" id="g-have" min="0" step="50" value="1500" required></label>
        <label>Per month $ <input type="number" id="g-month" min="1" step="10" value="500" required></label>
        <label>Yearly interest % <input type="number" id="g-rate" min="0" step="0.1" value="3.5" required></label>
        <button class="btn" type="submit">Work it out</button>
      </form>
      <p class="goal-result" id="goal-result"></p>
    </section>`;

  document.getElementById('goal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const target = parseFloat(document.getElementById('g-target').value);
    const have = parseFloat(document.getElementById('g-have').value);
    const per = parseFloat(document.getElementById('g-month').value);
    const rate = parseFloat(document.getElementById('g-rate').value) / 100 / 12;
    let bal = have, months = 0;
    while (bal < target && months < 1200) { bal = bal * (1 + rate) + per; months++; }
    const el = document.getElementById('goal-result');
    if (months >= 1200) { el.textContent = 'That combination never reaches the goal — raise the monthly amount.'; return; }
    const when = new Date(2026, 10 + months, 1); // counting from November 2026
    const monthName = when.toLocaleString('en-US', { month: 'long', year: 'numeric' });
    el.textContent = `Saving ${money(per)} a month reaches ${money(target)} in ${months} months — by ${monthName} — with about ${money(bal - have - per * months)} of that from interest.`;
  });
}

function renderGuide() {
  document.title = 'Guide — Hearth Budget';
  view.innerHTML = `
    <section class="page-head"><h1>The Hearth Budget guide</h1></section>
    <section class="panel prose">
      <h2>Start with one honest month</h2>
      <p>Record everything for a single month before judging any of it. Most households are surprised
      twice: once by a category they barely think about (subscriptions and dining out are the usual
      pair) and once by how much of the month is already spoken for by fixed bills. The Transactions
      page is built for exactly this — fast entry, nothing fancy.</p>
      <h2>Give every category a limit you chose</h2>
      <p>A budget limit is a decision made once, calmly, instead of thirty small ones made at the
      till. Set the limit near what the honest month actually cost, then trim one category at a time.
      The bars on the Budgets page turn red only when a limit is passed, so a normal month stays calm.</p>
      <h2>Pay yourself on payday</h2>
      <p>Move the savings entry on the day income lands, not with whatever is left at the end. In this
      ledger savings is a category like any other, so the transfer shows in the donut and the savings
      rate on the home page. The 50 / 30 / 20 check on the Tools page shows whether the split is near
      the classic rule — a guide, not a grade.</p>
      <h2>Keep a bills checklist</h2>
      <p>Fixed bills fail silently: a missed due date costs more than most treats. The checklist on the
      Budgets page lists each recurring bill with its due day; tick it off when it is paid and the
      month stays honest.</p>
      <h2>Review in ten minutes a month</h2>
      <p>Export the ledger as CSV, look at the two biggest categories, and change one limit. Small,
      regular corrections beat annual overhauls — the six-month chart on the home page exists to make
      that progress visible.</p>
    </section>`;
}

function route() {
  const parts = (location.hash || '#/').replace(/^#\//, '').split('/');
  document.querySelectorAll('.site-nav a').forEach((a) =>
    a.classList.toggle('active', a.getAttribute('data-nav') === (parts[0] || 'home')));
  if (parts[0] === 'transactions') renderTransactions();
  else if (parts[0] === 'budgets') renderBudgets();
  else if (parts[0] === 'tools') renderTools();
  else if (parts[0] === 'guide') renderGuide();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
