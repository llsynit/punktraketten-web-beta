const assert = require('node:assert/strict');
const { Linter } = require('eslint');
const { parser } = require('typescript-eslint');
const plugin = require('./eslint-legacy-angular.cjs');
const cases = [
  ["import {Component} from '@angular/core'; @Component({host: {}}) class X {}", 1],
  ["import {Component as C} from '@angular/core'; @C({'host': {}}) class X {}", 1],
  ["import * as ng from '@angular/core'; @ng.Directive({host: {}}) class X {}", 1],
  ["import {Directive} from '@angular/core'; @Directive({['host']: {}}) class X {}", 1],
  ["import {Component} from '@angular/core'; @Component({selector: 'app-x'}) class X {}", 0],
  ["import {Component} from 'another-library'; @Component({host: {}}) class X {}", 0]
];
for (const [code, count] of cases) {
  const messages = new Linter().verify(code, [{
    files: ['**/*.ts'], languageOptions: { parser },
    plugins: { 'legacy-angular': plugin },
    rules: { 'legacy-angular/no-host-metadata-property': 'error' }
  }], { filename: 'test.ts' });
  assert.equal(messages.filter(message => message.fatal).length, 0, JSON.stringify(messages));
  assert.equal(messages.length, count, code);
}
console.log('Legacy Angular rule: 6 parser-based checks passed.');
