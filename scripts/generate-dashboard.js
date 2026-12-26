
const fs = require('fs');
const path = require('path');

const resultsPath = path.join(
  process.cwd(),
  'test-results',
  'results.json'
);

const outputDir = path.join(process.cwd(), 'site');
const outputPath = path.join(outputDir, 'index.html');

if (!fs.existsSync(resultsPath)) {
  console.error('Playwright JSON report not found:', resultsPath);
  process.exit(1);
}

const report = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));

const categories = {
  'Authentication': 'auth.spec.ts',
  'Booking CRUD': 'bookings.spec.ts',
  'Booking Filters': 'filters.spec.ts',
  'Health Checks': 'health.spec.ts'
};

const counts = {
  passed: 0,
  failed: 0,
  skipped: 0,
  flaky: 0
};

const categoryStats = Object.fromEntries(
  Object.keys(categories).map(name => [
    name,
    { passed: 0, failed: 0, skipped: 0, flaky: 0, total: 0 }
  ])
);

function collectSpecs(suites, output = []) {
  for (const suite of suites || []) {
    output.push(...(suite.specs || []));
    collectSpecs(suite.suites, output);
  }
  return output;
}

const specs = collectSpecs(report.suites);

for (const spec of specs) {
  const file = path.basename(spec.file || '');
  const category = Object.entries(categories)
    .find(([, filename]) => filename === file)?.[0];

  for (const test of spec.tests || []) {
    const results = test.results || [];

    if (results.length === 0) {
      counts.skipped++;
      if (category) categoryStats[category].skipped++;
      continue;
    }

    const finalResult = results[results.length - 1];
    const status = finalResult.status;
    const wasRetried = results.length > 1;

    let outcome;

    if (status === 'passed' && wasRetried) {
      outcome = 'flaky';
    } else if (status === 'passed') {
      outcome = 'passed';
    } else if (status === 'skipped' || status === 'interrupted') {
      outcome = 'skipped';
    } else {
      outcome = 'failed';
    }

    counts[outcome]++;

    if (category) {
      categoryStats[category][outcome]++;
      categoryStats[category].total++;
    }
  }
}

const total = Object.values(counts).reduce((sum, value) => sum + value, 0);
const passRate = total
  ? ((counts.passed / total) * 100).toFixed(1)
  : '0.0';

const duration = ((report.stats?.duration || 0) / 1000).toFixed(2);
const startTime = report.stats?.startTime
  ? new Date(report.stats.startTime).toLocaleString()
  : 'Not available';

const categoryRows = Object.entries(categoryStats).map(([name, data]) => {
  const percentage = data.total
    ? (data.passed / data.total) * 100
    : 0;

  return `
    <tr>
      <td>${name}</td>
      <td>${data.total}</td>
      <td class="passed">${data.passed}</td>
      <td class="failed">${data.failed}</td>
      <td>${data.skipped}</td>
      <td>${data.flaky}</td>
      <td>
        <div class="bar"><span style="width:${percentage}%"></span></div>
        ${percentage.toFixed(1)}%
      </td>
    </tr>`;
}).join('');

const status = counts.failed === 0 ? 'PASSED' : 'FAILED';

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>API Automation Dashboard | Pulkit Kansal</title>
<style>
:root {
  color-scheme: dark;
  --bg: #0b1120;
  --panel: #141e30;
  --border: #26344b;
  --text: #e8eef8;
  --muted: #93a4bd;
  --green: #27c58b;
  --red: #ff647c;
  --yellow: #f4c66a;
  --blue: #70a5ff;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  padding: 36px 20px;
  background: var(--bg);
  color: var(--text);
  font-family: Inter, Segoe UI, Arial, sans-serif;
}
main { max-width: 1120px; margin: auto; }
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 30px;
}
h1 { margin: 0 0 8px; font-size: 29px; }
h2 { font-size: 18px; margin: 0 0 20px; }
p { color: var(--muted); }
.status {
  border: 1px solid var(--green);
  color: var(--green);
  padding: 10px 16px;
  border-radius: 30px;
  font-weight: 700;
}
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 22px;
}
.card, section {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 13px;
  padding: 22px;
}
.metric { font-size: 31px; font-weight: 750; margin-top: 10px; }
.metric-label { color: var(--muted); font-size: 13px; }
.passed { color: var(--green); }
.failed { color: var(--red); }
.skipped { color: var(--yellow); }
.flaky { color: var(--blue); }
section { margin-bottom: 20px; }
table { width: 100%; border-collapse: collapse; }
th, td {
  text-align: left;
  padding: 14px 10px;
  border-bottom: 1px solid var(--border);
  font-size: 14px;
}
th { color: var(--muted); }
.bar {
  display: inline-block;
  width: 75px;
  height: 7px;
  background: #29374c;
  border-radius: 10px;
  margin-right: 8px;
  overflow: hidden;
}
.bar span {
  display: block;
  height: 100%;
  background: var(--green);
}
.links { display: flex; gap: 12px; flex-wrap: wrap; }
a {
  display: inline-block;
  color: var(--blue);
  text-decoration: none;
  border: 1px solid var(--border);
  padding: 11px 15px;
  border-radius: 8px;
}
a:hover { background: #1c2b43; }
footer {
  color: var(--muted);
  font-size: 12px;
  text-align: center;
  padding: 22px;
}
@media(max-width:750px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
  section { overflow-x: auto; }
  table { min-width: 650px; }
}
@media(max-width:420px) {
  body { padding: 20px 12px; }
  .grid { gap: 9px; }
  .card { padding: 15px; }
  .metric { font-size: 25px; }
}
</style>
</head>
<body>
<main>
<header>
  <div>
    <h1>API Automation Dashboard</h1>
    <p>Playwright · TypeScript · REST API Testing</p>
  </div>
  <div class="status">${status}</div>
</header>

<div class="grid">
  <div class="card">
    <div class="metric-label">Total tests</div>
    <div class="metric">${total}</div>
  </div>
  <div class="card">
    <div class="metric-label">Passed</div>
    <div class="metric passed">${counts.passed}</div>
  </div>
  <div class="card">
    <div class="metric-label">Failed</div>
    <div class="metric failed">${counts.failed}</div>
  </div>
  <div class="card">
    <div class="metric-label">Pass rate</div>
    <div class="metric">${passRate}%</div>
  </div>
</div>

<div class="grid">
  <div class="card">
    <div class="metric-label">Skipped</div>
    <div class="metric skipped">${counts.skipped}</div>
  </div>
  <div class="card">
    <div class="metric-label">Flaky</div>
    <div class="metric flaky">${counts.flaky}</div>
  </div>
  <div class="card">
    <div class="metric-label">Execution time</div>
    <div class="metric">${duration}s</div>
  </div>
  <div class="card">
    <div class="metric-label">Test suites</div>
    <div class="metric">${Object.keys(categories).length}</div>
  </div>
</div>

<section>
  <h2>Test Suite Breakdown</h2>
  <table>
    <thead>
      <tr>
        <th>Category</th><th>Total</th><th>Passed</th>
        <th>Failed</th><th>Skipped</th><th>Flaky</th><th>Pass rate</th>
      </tr>
    </thead>
    <tbody>${categoryRows}</tbody>
  </table>
</section>

<section>
  <h2>Latest Execution</h2>
  <p>Execution date: ${startTime}</p>
  <p>API environment: Restful-Booker</p>
  <p>Playwright project: api</p>
  <p>Framework: TypeScript + Playwright APIRequestContext</p>
</section>

<section>
  <h2>Detailed Test Reports</h2>
  <div class="links">
    <a href="./report/index.html">Open Playwright HTML Report</a>
    <a href="https://github.com/PulkitKansal/api-automation-playwright-typescript-framework/actions">
      GitHub Actions
    </a>
    <a href="https://github.com/PulkitKansal/api-automation-playwright-typescript-framework">
      GitHub Repository
    </a>
  </div>
</section>

<footer>
  API Automation Portfolio · Pulkit Kansal · Generated from Playwright JSON results
</footer>
</main>
</body>
</html>`;

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, html, 'utf8');

console.log('Dashboard generated:', outputPath);
console.log(`Tests: ${total} | Passed: ${counts.passed} | Failed: ${counts.failed}`);
console.log(`Skipped: ${counts.skipped} | Flaky: ${counts.flaky} | Pass rate: ${passRate}%`);
