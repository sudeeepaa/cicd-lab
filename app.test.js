const request = require('supertest');
const app = require('./app');

test('GET / returns 200', async () => {
  const res = await request(app).get('/');
  expect(res.statusCode).toBe(200);
});

test('GET / contains greeting', async () => {
  const res = await request(app).get('/');
  expect(res.text).toContain('Hello from CI/CD pipeline');
});
