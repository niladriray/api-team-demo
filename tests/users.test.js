const request = require('supertest');
const app = require('../src/app');
const store = require('../src/store');

beforeEach(() => {
  store.clear();
});

// Helper to create a user
function createUser(data = { name: 'Alice', email: 'alice@example.com' }) {
  return request(app).post('/api/users').send(data);
}

describe('POST /api/users', () => {
  it('should create a user and return 201', async () => {
    const res = await createUser();
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ name: 'Alice', email: 'alice@example.com' });
    expect(res.body.id).toBeDefined();
    expect(res.body.createdAt).toBeDefined();
    expect(res.body.updatedAt).toBeDefined();
  });

  it('should return 400 when name is missing', async () => {
    const res = await createUser({ email: 'a@b.com' });
    expect(res.status).toBe(400);
    expect(res.body.errors).toBeDefined();
  });

  it('should return 400 when email is missing', async () => {
    const res = await createUser({ name: 'Bob' });
    expect(res.status).toBe(400);
    expect(res.body.errors).toBeDefined();
  });

  it('should return 400 for invalid email format', async () => {
    const res = await createUser({ name: 'Bob', email: 'not-an-email' });
    expect(res.status).toBe(400);
  });

  it('should return 400 for empty name string', async () => {
    const res = await createUser({ name: '   ', email: 'a@b.com' });
    expect(res.status).toBe(400);
  });
});

describe('GET /api/users', () => {
  it('should return empty array initially', async () => {
    const res = await request(app).get('/api/users');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('should return users after creation', async () => {
    await createUser();
    await createUser({ name: 'Bob', email: 'bob@example.com' });
    const res = await request(app).get('/api/users');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
  });
});

describe('GET /api/users/:id', () => {
  it('should return an existing user', async () => {
    const created = await createUser();
    const res = await request(app).get(`/api/users/${created.body.id}`);
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Alice');
  });

  it('should return 404 for non-existent ID', async () => {
    const res = await request(app).get('/api/users/nonexistent-id');
    expect(res.status).toBe(404);
  });
});

describe('PUT /api/users/:id', () => {
  it('should update name only', async () => {
    const created = await createUser();
    const res = await request(app)
      .put(`/api/users/${created.body.id}`)
      .send({ name: 'Alice Updated' });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Alice Updated');
    expect(res.body.email).toBe('alice@example.com');
  });

  it('should update email only', async () => {
    const created = await createUser();
    const res = await request(app)
      .put(`/api/users/${created.body.id}`)
      .send({ email: 'newalice@example.com' });
    expect(res.status).toBe(200);
    expect(res.body.email).toBe('newalice@example.com');
    expect(res.body.name).toBe('Alice');
  });

  it('should update both fields', async () => {
    const created = await createUser();
    const res = await request(app)
      .put(`/api/users/${created.body.id}`)
      .send({ name: 'Bob', email: 'bob@example.com' });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Bob');
    expect(res.body.email).toBe('bob@example.com');
  });

  it('should return 404 for non-existent user', async () => {
    const res = await request(app)
      .put('/api/users/nonexistent-id')
      .send({ name: 'Ghost' });
    expect(res.status).toBe(404);
  });

  it('should return 400 for invalid email format', async () => {
    const created = await createUser();
    const res = await request(app)
      .put(`/api/users/${created.body.id}`)
      .send({ email: 'bad-email' });
    expect(res.status).toBe(400);
  });

  it('should return 400 when no fields provided', async () => {
    const created = await createUser();
    const res = await request(app)
      .put(`/api/users/${created.body.id}`)
      .send({});
    expect(res.status).toBe(400);
  });
});

describe('DELETE /api/users/:id', () => {
  it('should delete an existing user and return 204', async () => {
    const created = await createUser();
    const res = await request(app).delete(`/api/users/${created.body.id}`);
    expect(res.status).toBe(204);

    const getRes = await request(app).get(`/api/users/${created.body.id}`);
    expect(getRes.status).toBe(404);
  });

  it('should return 404 for non-existent user', async () => {
    const res = await request(app).delete('/api/users/nonexistent-id');
    expect(res.status).toBe(404);
  });
});
