const request = require('supertest');
const app = require('../src/app');

beforeEach(() => { app.resetTasks(); });

describe('API de Tareas', () => {
  test('POST /api/tasks debe crear una tarea', async () => {
    const res = await request(app).post('/api/tasks').send({ titulo: 'Aprender DevOps' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
  });

  test('GET /api/tasks debe listar tareas', async () => {
    await request(app).post('/api/tasks').send({ titulo: 'Tarea 1' });
    const res = await request(app).get('/api/tasks');
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
  });

  test('PATCH /api/tasks/:id/status debe cambiar estado', async () => {
    const task = await request(app).post('/api/tasks').send({ titulo: 'Test' });
    const res = await request(app).patch(`/api/tasks/${task.body.id}/status`).send({ estado: 'completada' });
    expect(res.body.estado).toBe('completada');
  });

  test('DELETE debe eliminar', async () => {
    const task = await request(app).post('/api/tasks').send({ titulo: 'Eliminar' });
    const res = await request(app).delete(`/api/tasks/${task.body.id}`);
    expect(res.statusCode).toBe(204);
  });

  test('GET /api/tasks/:id inexistente debe dar 404', async () => {
    const res = await request(app).get('/api/tasks/12345');
    expect(res.statusCode).toBe(404);
  });
});