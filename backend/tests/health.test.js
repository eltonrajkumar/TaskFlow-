const request = require('supertest');
const app = require('../src/app');
describe('TaskFlow API', () => {
  test('health endpoint returns service status', async () => {
    const response = await request(app).get('/api/health');
    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('ok');
  });
  test('unknown endpoint returns 404', async () => {
    const response = await request(app).get('/api/not-a-route');
    expect(response.statusCode).toBe(404);
  });
});
