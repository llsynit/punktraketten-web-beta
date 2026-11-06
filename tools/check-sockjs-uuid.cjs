const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');

async function main() {
  const builderRequire = createRequire(require.resolve('@angular-devkit/build-angular/package.json'));
  const serverRequire = createRequire(builderRequire.resolve('webpack-dev-server/package.json'));
  const sockjsPath = serverRequire.resolve('sockjs/package.json');
  const sockjsRequire = createRequire(sockjsPath);
  const uuidPath = sockjsRequire.resolve('uuid/package.json');
  const uuid = sockjsRequire('uuid');
  assert.equal(JSON.parse(fs.readFileSync(sockjsPath, 'utf8')).version, '0.3.24');
  assert.equal(JSON.parse(fs.readFileSync(uuidPath, 'utf8')).version, '11.1.1');
  assert.equal(uuid.version(uuid.v4()), 4);

  const sockjs = serverRequire('sockjs');
  const service = sockjs.createServer({ log: () => {} });
  let connection;
  let received;
  service.on('connection', current => {
    connection = current;
    current.on('data', message => {
      received = message;
      current.write('pong');
    });
  });
  const server = http.createServer((request, response) => {
    response.writeHead(404);
    response.end();
  });
  service.installHandlers(server, { prefix: '/sockjs' });
  const deadline = setTimeout(() => {
    console.error('SockJS compatibility check timed out.');
    process.exit(1);
  }, 15000);

  try {
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    });
    const base = `http://127.0.0.1:${server.address().port}/sockjs/000/uuid-check`;
    const opened = await fetch(`${base}/xhr`, { method: 'POST' });
    assert.equal(opened.status, 200);
    assert.equal((await opened.text()).trim(), 'o');
    assert.ok(connection, 'SockJS must create a real connection');
    assert.ok(uuid.validate(connection.id), 'Connection ID must be a valid UUID');
    assert.equal(uuid.version(connection.id), 4);

    const sent = await fetch(`${base}/xhr_send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(['ping'])
    });
    assert.equal(sent.status, 204);
    await sent.text();
    assert.equal(received, 'ping');
    const reply = await fetch(`${base}/xhr`, { method: 'POST' });
    assert.equal(reply.status, 200);
    assert.equal((await reply.text()).trim(), 'a["pong"]');
    console.log('SockJS UUID check passed: CommonJS, session ID and bidirectional XHR transport.');
  } finally {
    if (connection) connection.close();
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
    clearTimeout(deadline);
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
