const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createRequire } = require('node:module');
const { spawnSync } = require('node:child_process');

const mode = process.argv[2];
const snapshotFile = process.argv[3];
assert.ok(mode === undefined || ['--record', '--compare'].includes(mode), 'Unknown mode');
if (mode) assert.ok(snapshotFile, 'Snapshot path required');
const root = path.resolve(__dirname, '..');
const lock = JSON.parse(fs.readFileSync(path.join(root, 'package-lock.json'), 'utf8'));

function lintSignature(name, bin, args, validExitCodes) {
  const packageFile = require.resolve(`${name}/package.json`);
  const result = spawnSync(process.execPath, [path.join(path.dirname(packageFile), bin), ...args], {
    cwd: root, encoding: 'utf8', maxBuffer: 50 * 1024 * 1024
  });
  if (result.error) throw result.error;
  assert.ok(validExitCodes.includes(result.status), `${name} failed: ${result.stderr}`);
  assert.equal((result.stderr || '').trim(), '', `${name} reported an analysis error`);
  const report = JSON.parse(result.stdout);
  assert.ok(Array.isArray(report), `${name} did not return a report`);
  if (name === 'eslint') {
    assert.ok(report.length > 0, 'ESLint scanned no files');
    assert.ok(report.every(file => file.fatalErrorCount === 0), 'Fatal ESLint error');
    return report.map(file => ({
      file: path.relative(root, file.filePath).split(path.sep).join('/'),
      messages: file.messages.map(message => ({
        rule: message.ruleId, severity: message.severity, line: message.line,
        column: message.column, message: message.message
      }))
    })).sort((a, b) => a.file.localeCompare(b.file));
  }
  return report.map(item => ({
    file: path.relative(root, item.name).split(path.sep).join('/'),
    rule: item.ruleName, severity: item.ruleSeverity,
    position: item.startPosition, failure: item.failure
  })).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
}

async function main() {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'punktraketten-glob-'));
  try {
    const files = ['a.ts', 'nested/b.ts', 'nested/c.js', '.hidden.ts', 'norsk-æøå.ts'];
    for (const file of files) {
      const target = path.join(temporary, file);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, 'test\n');
    }
    let globCount = 0;
    let minimatchCount = 0;
    for (const [location, pkg] of Object.entries(lock.packages)) {
      const name = location.endsWith('/node_modules/glob') || location === 'node_modules/glob'
        ? 'glob' : location.endsWith('/node_modules/minimatch') || location === 'node_modules/minimatch'
          ? 'minimatch' : null;
      if (!name || Number(pkg.version.split('.')[0]) < 9) continue;
      if (mode !== '--record') {
        if (name === 'glob') assert.equal(pkg.version, '14.0.2', location);
        else {
          const [major, minor, patch] = pkg.version.split('.').map(Number);
          assert.ok(major === 11 && (minor > 0 || patch >= 1), location);
        }
      }
      const requireHere = createRequire(path.join(root, location, 'package.json'));
      const api = requireHere(name);
      if (name === 'glob') {
        ++globCount;
        const options = { cwd: temporary, nodir: true };
        const expected = ['a.ts', 'nested/b.ts', 'norsk-æøå.ts'];
        assert.deepStrictEqual((await api.glob('**/*.ts', options)).map(file => file.split(path.sep).join('/')).sort(), expected);
        assert.deepStrictEqual(api.globSync('**/*.ts', options).map(file => file.split(path.sep).join('/')).sort(), expected);
        assert.deepStrictEqual((await api.glob('**/*.{ts,js}', {
          ...options, ignore: ['nested/**']
        })).map(file => file.split(path.sep).join('/')).sort(), ['a.ts', 'norsk-æøå.ts']);
        assert.deepStrictEqual((await api.glob('**/*.ts', {
          ...options, dot: true
        })).map(file => file.split(path.sep).join('/')).sort(), ['.hidden.ts', ...expected]);
        if (mode !== '--record') {
          await assert.rejects(api.glob('**/*', {
            ...options, signal: AbortSignal.abort()
          }), 'An already cancelled traversal must not complete successfully');
        }
      } else {
        ++minimatchCount;
        for (const optimizationLevel of [0, 1, 2]) {
          const options = { optimizationLevel };
          assert.equal(api.minimatch('src/a.ts', 'src/**/*.ts', options), true);
          assert.equal(api.minimatch('src/a.js', 'src/**/*.ts', options), false);
          assert.equal(api.minimatch('src/a.js', 'src/**/*.{ts,js}', options), true);
          assert.equal(api.minimatch('src/.hidden.ts', 'src/**/*.ts', options), false);
          assert.equal(new api.Minimatch('src/**/*.ts', options).match('src/a.ts'), true);
          assert.deepStrictEqual(api.match(['a.ts', 'b.js'], '*.ts', options), ['a.ts']);
        }
      }
    }
    assert.ok(globCount > 0 && minimatchCount > 0, 'Expected dependency copies not found');
    const signature = {
      eslint: lintSignature('eslint', 'bin/eslint.js', ['src/**/*.ts', 'src/**/*.html', '--format', 'json'], [0, 1]),
      tslint: lintSignature('tslint', 'bin/tslint', ['--project', 'tsconfig.app.json', '--format', 'json'], [0, 2])
    };
    if (mode === '--record') {
      fs.writeFileSync(snapshotFile, JSON.stringify(signature, null, 2), 'utf8');
      console.log(`Recorded existing lint results: ${snapshotFile}`);
    } else if (mode === '--compare') {
      assert.deepStrictEqual(signature, JSON.parse(fs.readFileSync(snapshotFile, 'utf8')),
        'File discovery or lint results changed after dependency overrides');
      console.log('ESLint and TSLint reports match the baseline exactly.');
    }
    console.log(`Glob/minimatch checks passed for ${globCount} glob and ${minimatchCount} minimatch copies.`);
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
