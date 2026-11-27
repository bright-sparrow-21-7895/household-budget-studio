// Hearth Budget — categories, sample month and sample history.
// The sample figures are one fictional household's November 2026, included so
// every screen shows a working budget the moment the site opens. Visitors can
// delete them and record their own; nothing here claims to be anyone's real
// finances.

export const CATEGORIES = [
  { key: 'housing',       label: 'Housing',       color: '#2f6db3', kind: 'need' },
  { key: 'utilities',     label: 'Utilities',     color: '#4d8fc2', kind: 'need' },
  { key: 'groceries',     label: 'Groceries',     color: '#2e9e6b', kind: 'need' },
  { key: 'transport',     label: 'Transport',     color: '#7ab648', kind: 'need' },
  { key: 'health',        label: 'Health',        color: '#39a7a0', kind: 'need' },
  { key: 'insurance',     label: 'Insurance',     color: '#5b7fb9', kind: 'need' },
  { key: 'dining',        label: 'Dining out',    color: '#e08a2e', kind: 'want' },
  { key: 'fun',           label: 'Fun & hobbies', color: '#d95f76', kind: 'want' },
  { key: 'subscriptions', label: 'Subscriptions', color: '#9b59b6', kind: 'want' },
  { key: 'shopping',      label: 'Shopping',      color: '#c2540a', kind: 'want' },
  { key: 'savings',       label: 'Savings',       color: '#b9973a', kind: 'save' },
  { key: 'other',         label: 'Other',         color: '#8a8f98', kind: 'need' },
];

export function categoryByKey(key) {
  return CATEGORIES.find((c) => c.key === key) || CATEGORIES[CATEGORIES.length - 1];
}

// Default monthly limits for the sample household (USD).
export const DEFAULT_BUDGETS = {
  housing: 1500, utilities: 220, groceries: 650, transport: 260, health: 150,
  insurance: 210, dining: 200, fun: 180, subscriptions: 70, shopping: 220,
  savings: 600, other: 100,
};

// One fictional household, November 2026. type: 'in' income, 'out' expense.
export const SAMPLE_TRANSACTIONS = [
  { id: 's1',  date: '2026-11-01', type: 'in',  cat: 'salary',    note: 'Salary — Alex',        amount: 3250 },
  { id: 's2',  date: '2026-11-01', type: 'in',  cat: 'salary',    note: 'Salary — Sam',         amount: 2140 },
  { id: 's3',  date: '2026-11-14', type: 'in',  cat: 'freelance', note: 'Freelance design job', amount: 420 },
  { id: 's4',  date: '2026-11-01', type: 'out', cat: 'housing',   note: 'Rent',                 amount: 1450 },
  { id: 's5',  date: '2026-11-03', type: 'out', cat: 'utilities', note: 'Electricity bill',     amount: 86 },
  { id: 's6',  date: '2026-11-09', type: 'out', cat: 'utilities', note: 'Water bill',           amount: 42 },
  { id: 's7',  date: '2026-11-12', type: 'out', cat: 'utilities', note: 'Internet',             amount: 58 },
  { id: 's8',  date: '2026-11-02', type: 'out', cat: 'groceries', note: 'Weekly shop — market', amount: 164 },
  { id: 's9',  date: '2026-11-09', type: 'out', cat: 'groceries', note: 'Weekly shop — market', amount: 152 },
  { id: 's10', date: '2026-11-16', type: 'out', cat: 'groceries', note: 'Weekly shop — market', amount: 171 },
  { id: 's11', date: '2026-11-23', type: 'out', cat: 'groceries', note: 'Weekly shop — market', amount: 125 },
  { id: 's12', date: '2026-11-05', type: 'out', cat: 'transport', note: 'Fuel',                 amount: 74 },
  { id: 's13', date: '2026-11-18', type: 'out', cat: 'transport', note: 'Fuel + parking',       amount: 88 },
  { id: 's14', date: '2026-11-20', type: 'out', cat: 'transport', note: 'Bus passes',           amount: 60 },
  { id: 's15', date: '2026-11-07', type: 'out', cat: 'dining',    note: 'Dinner with friends',  amount: 96 },
  { id: 's16', date: '2026-11-21', type: 'out', cat: 'dining',    note: 'Takeaway Friday',      amount: 47 },
  { id: 's17', date: '2026-11-11', type: 'out', cat: 'health',    note: 'Pharmacy',             amount: 38 },
  { id: 's18', date: '2026-11-25', type: 'out', cat: 'health',    note: 'Dentist check-up',     amount: 85 },
  { id: 's19', date: '2026-11-04', type: 'out', cat: 'insurance', note: 'Car insurance',        amount: 132 },
  { id: 's20', date: '2026-11-04', type: 'out', cat: 'insurance', note: 'Home insurance',       amount: 78 },
  { id: 's21', date: '2026-11-06', type: 'out', cat: 'subscriptions', note: 'Music + streaming', amount: 27 },
  { id: 's22', date: '2026-11-15', type: 'out', cat: 'subscriptions', note: 'Cloud storage',    amount: 12 },
  { id: 's23', date: '2026-11-13', type: 'out', cat: 'fun',       note: 'Cinema tickets',       amount: 34 },
  { id: 's24', date: '2026-11-19', type: 'out', cat: 'fun',       note: 'Board game',           amount: 45 },
  { id: 's25', date: '2026-11-08', type: 'out', cat: 'shopping',  note: 'Winter shoes',         amount: 89 },
  { id: 's26', date: '2026-11-22', type: 'out', cat: 'shopping',  note: 'Household bits',       amount: 41 },
  { id: 's27', date: '2026-11-15', type: 'out', cat: 'savings',   note: 'To emergency fund',    amount: 500 },
  { id: 's28', date: '2026-11-26', type: 'out', cat: 'other',     note: 'Gift for Mum',         amount: 60 },
];

// Six months of the same sample household, for the trend chart (USD).
export const SAMPLE_HISTORY = [
  { month: 'Jun', income: 5710, spent: 5120 },
  { month: 'Jul', income: 5710, spent: 5385 },
  { month: 'Aug', income: 6130, spent: 5602 },
  { month: 'Sep', income: 5810, spent: 4990 },
  { month: 'Oct', income: 5810, spent: 5215 },
  { month: 'Nov', income: 5810, spent: 3754 },
];

// Recurring bills for the checklist, with the day of the month each is due.
export const SAMPLE_BILLS = [
  { name: 'Rent', amount: 1450, dueDay: 1 },
  { name: 'Car insurance', amount: 132, dueDay: 4 },
  { name: 'Home insurance', amount: 78, dueDay: 4 },
  { name: 'Internet', amount: 58, dueDay: 12 },
  { name: 'Electricity', amount: 86, dueDay: 18 },
  { name: 'Water', amount: 42, dueDay: 24 },
];

export const money = (n) => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
export const money2 = (n) => '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
