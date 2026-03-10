const { describe, it, before, beforeEach, after } = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const app = require('../src/index');
const Task = require('../src/models/task');

let server;
let baseUrl;

async function request(method, path, body = null) {
  const url = new URL(path, baseUrl);
  const options = {
    method,
    hostname: url.hostname,
    port: url.port,
    path: url.pathname + url.search,
    headers: { 'Content-Type': 'application/json' },
  };

  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          body: data ? JSON.parse(data) : null,
        });
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

describe('task-api', () => {
  before((_, done) => {
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://localhost:${port}`;
      done();
    });
  });

  after((_, done) => {
    server.close(done);
  });

  describe('GET /health', () => {
    it('returns ok status', async () => {
      const res = await request('GET', '/health');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body.status, 'ok');
      assert.strictEqual(res.body.service, 'task-api');
    });
  });

  describe('GET /tasks', () => {
    it('returns an array of tasks', async () => {
      const res = await request('GET', '/tasks');
      assert.strictEqual(res.status, 200);
      assert.ok(Array.isArray(res.body));
      assert.ok(res.body.length > 0);
    });

    it('filters by status', async () => {
      const res = await request('GET', '/tasks?status=done');
      assert.strictEqual(res.status, 200);
      assert.ok(res.body.every((t) => t.status === 'done'));
    });
  });

  describe('POST /tasks', () => {
    it('creates a task with valid data', async () => {
      const res = await request('POST', '/tasks', {
        title: 'Test task',
        description: 'A task for testing',
      });
      assert.strictEqual(res.status, 201);
      assert.strictEqual(res.body.title, 'Test task');
      assert.strictEqual(res.body.status, 'todo');
      assert.ok(res.body.id);
    });

    it('rejects missing title', async () => {
      const res = await request('POST', '/tasks', { description: 'No title' });
      assert.strictEqual(res.status, 400);
      assert.ok(res.body.error.includes('title'));
    });

    it('rejects invalid status', async () => {
      const res = await request('POST', '/tasks', {
        title: 'Bad status',
        status: 'invalid',
      });
      assert.strictEqual(res.status, 400);
      assert.ok(res.body.error.includes('Invalid status'));
    });
  });

  describe('PATCH /tasks/:id', () => {
    it('updates task fields', async () => {
      // Create a task first
      const created = await request('POST', '/tasks', { title: 'To update' });
      const res = await request('PATCH', `/tasks/${created.body.id}`, {
        status: 'in_progress',
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body.status, 'in_progress');
    });

    it('returns 404 for missing task', async () => {
      const res = await request('PATCH', '/tasks/nonexistent', { title: 'Nope' });
      assert.strictEqual(res.status, 404);
    });
  });

  describe('DELETE /tasks/:id', () => {
    it('deletes an existing task', async () => {
      const created = await request('POST', '/tasks', { title: 'To delete' });
      const res = await request('DELETE', `/tasks/${created.body.id}`);
      assert.strictEqual(res.status, 204);
    });

    it('returns 404 for missing task', async () => {
      const res = await request('DELETE', '/tasks/nonexistent');
      assert.strictEqual(res.status, 404);
    });
  });
});
