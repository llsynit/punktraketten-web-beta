const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ESLint } = require('eslint');

async function main() {
  const root = path.resolve(__dirname, '..');
  const fixture = path.join(root, 'src', `eslint-deprecation-check-${process.pid}.ts`);
  // Create an isolated source file so the type checker sees the deprecated API.
  fs.writeFileSync(fixture, '/** @deprecated Replacement pending. */\nfunction oldApi(): void {}\noldApi();\n', { flag: 'wx' });
  try {
    const results = await new ESLint({ cwd: root }).lintFiles([fixture]);
    assert.equal(results.length, 1);
    assert.equal(results[0].fatalErrorCount, 0, JSON.stringify(results));
    const warnings = results[0].messages.filter(message => message.ruleId === '@typescript-eslint/no-deprecated');
    assert.equal(warnings.length, 1, JSON.stringify(results));
    assert.equal(warnings[0].severity, 1);
    console.log('Deprecated API check: warning verified with the TypeScript parser.');
  } finally {
    fs.unlinkSync(fixture);
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
