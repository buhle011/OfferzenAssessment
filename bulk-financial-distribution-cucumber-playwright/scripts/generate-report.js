const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const reportsDir = path.join(__dirname, '..', 'reports');
const jsonPath = path.join(reportsDir, 'cucumber.json');
const htmlPath = path.join(reportsDir, 'cucumber-report.html');

if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir, { recursive: true });
}

console.log('Running cucumber-js to generate JSON report...');
exec(`npx cucumber-js --format json:${jsonPath}`, (err, stdout, stderr) => {
  if (err) {
    console.error('Failed to run cucumber-js:', stderr || err.message);
    process.exit(1);
  }

  try {
    const raw = fs.readFileSync(jsonPath, 'utf8');
    const data = JSON.parse(raw);

    let totalScenarios = 0;
    let passed = 0;
    let failed = 0;
    const rows = [];

    data.forEach(feature => {
      const featureName = feature.name || 'Unnamed feature';
      (feature.elements || []).forEach(element => {
        if (element.type === 'scenario' || element.type === 'scenario_outline') {
          totalScenarios++;
          const name = element.name || 'Unnamed scenario';
          const steps = element.steps || [];
          const status = steps.every(s => s.result && s.result.status === 'passed') ? 'passed' : 'failed';
          if (status === 'passed') passed++; else failed++;
          rows.push({ feature: featureName, scenario: name, status });
        }
      });
    });

    const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Cucumber Report</title>
  <style>
    body{font-family: Arial, sans-serif;padding:20px}
    table{border-collapse:collapse;width:100%}
    th,td{border:1px solid #ddd;padding:8px}
    th{background:#f4f4f4}
    .passed{color:green}
    .failed{color:red}
  </style>
</head>
<body>
  <h1>Cucumber Report</h1>
  <p>Total scenarios: ${totalScenarios} — <span class="passed">Passed: ${passed}</span> — <span class="failed">Failed: ${failed}</span></p>
  <table>
    <thead><tr><th>Feature</th><th>Scenario</th><th>Status</th></tr></thead>
    <tbody>
      ${rows.map(r => `<tr><td>${escapeHtml(r.feature)}</td><td>${escapeHtml(r.scenario)}</td><td class="${r.status}">${r.status}</td></tr>`).join('')}
    </tbody>
  </table>
</body>
</html>`;

    fs.writeFileSync(htmlPath, html, 'utf8');
    console.log('Report generated at', htmlPath);
  } catch (e) {
    console.error('Failed to generate report:', e.message);
    process.exit(1);
  }
});

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
