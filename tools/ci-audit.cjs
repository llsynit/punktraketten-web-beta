const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const mode = process.argv[2];
if (!['all', 'app'].includes(mode)) {
  throw new Error('Expected audit mode: all or app');
}

// npm_execpath is not set when this script runs directly under node.
const result = spawnSync('npm', [
  'audit', '--json', ...(mode === 'app' ? ['--omit=dev'] : [])
], { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 });

fs.mkdirSync('audit-results', { recursive: true });
fs.writeFileSync(path.join('audit-results', `${mode}.json`), result.stdout || '');
fs.writeFileSync(path.join('audit-results', `${mode}-stderr.txt`), result.stderr || '');
if (result.error) throw result.error;
if (result.status !== 0 && result.status !== 1) {
  throw new Error(`npm audit failed with exit code ${result.status}`);
}
const report = JSON.parse(result.stdout);
if (report.error || !report.metadata?.vulnerabilities) {
  throw new Error('npm audit returned no usable vulnerability report');
}
const counts = report.metadata.vulnerabilities;
const total = counts.total;
if (!Number.isInteger(total) || total < 0) {
  throw new Error('Invalid vulnerability count');
}
const summary = `### Dependency audit: ${mode}

| Level | Affected packages |
| --- | ---: |
| Critical | ${counts.critical} |
| High | ${counts.high} |
| Moderate | ${counts.moderate} |
| Low | ${counts.low} |
| Total | ${total} |

${mode === 'all' ? 'All-dependency findings are reported for follow-up and do not block this initial workflow.' : 'App dependencies must have zero reported findings.'}

`;
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
}
if (total > 0) {
  console.log(`::${mode === 'app' ? 'error' : 'warning'}::npm audit (${mode}): ${total} affected packages. See the audit report.`);
  if (mode === 'app') process.exitCode = 1;
}
