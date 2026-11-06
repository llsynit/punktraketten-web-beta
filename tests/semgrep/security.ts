// Deliberate positive and negative samples; never imported into the app.
export function securityRuleExamples(value: string, element: HTMLElement, sanitizer: any) {
  // ruleid: browser-eval
  eval(value);
  // ruleid: browser-function-constructor
  new Function(value);
  // ruleid: browser-document-write
  document.write(value);
  // ruleid: angular-sanitizer-bypass
  sanitizer.bypassSecurityTrustHtml(value);
  // ruleid: browser-direct-html
  element.innerHTML = value;
  // ok: browser-direct-html
  element.textContent = value;
  // ok: browser-eval
  JSON.parse(value);
}
