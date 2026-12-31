import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

test('main SQLite server enforces exact Origin and configured aliases on POST routes', async () => {
  process.env.NO_LISTEN = '1';
  process.env.DB_PATH = ':memory:';
  process.env.ADMIN_PASSWORD = 'IntegrationOnlyAdminPassword123';
  const { server } = await import('../server.js');
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  const base = 'http://127.0.0.1:' + server.address().port;
  process.env.PUBLIC_ORIGIN = base;
  process.env.PUBLIC_ORIGIN_ALIASES = 'https://www.taskharbor.example';
  try {
    const post = (email, origin) => fetch(base + '/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(origin ? { Origin: origin } : {}) },
      body: JSON.stringify({ email, password: 'WorkerPassword123', username: email.split('@')[0] })
    });
    const valid = await post('valid@test.example', base);
    assert.equal(valid.status, 200, await valid.text());
    const missing = await post('missing@test.example', undefined);
    assert.equal(missing.status, 403);
    const hostile = await post('hostile@test.example', 'https://attacker.example');
    assert.equal(hostile.status, 403);

    const alias = await new Promise((resolve, reject) => {
      const body = JSON.stringify({ email: 'alias@test.example', password: 'WorkerPassword123', username: 'aliasworker' });
      const req = http.request({
        hostname: '127.0.0.1', port: server.address().port, path: '/api/register', method: 'POST',
        headers: { Host: 'www.taskharbor.example', Origin: 'https://www.taskharbor.example', 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }
      }, response => {
        const chunks = [];
        response.on('data', chunk => chunks.push(chunk));
        response.on('end', () => resolve({ status: response.statusCode, body: Buffer.concat(chunks).toString('utf8') }));
      });
      req.on('error', reject);
      req.end(body);
    });
    assert.equal(alias.status, 200, alias.body);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
