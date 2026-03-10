const { randomUUID } = require('crypto');

const tasks = new Map();

// Seed some demo data
const seedData = [
  { title: 'Set up CI pipeline', description: 'Configure GitHub Actions for automated testing', status: 'done' },
  { title: 'Write API documentation', description: 'OpenAPI spec for all endpoints', status: 'in_progress' },
  { title: 'Fix login timeout bug', description: 'Session expires too early on mobile', status: 'in_progress' },
  { title: 'Database migration plan', description: 'Plan migration from Postgres 14 to 16', status: 'todo' },
  { title: 'Update dependencies', description: 'Review and update outdated npm packages', status: 'todo' },
  { title: 'Add rate limiting', description: 'Implement rate limiting on public endpoints', status: 'todo' },
  { title: 'Refactor auth middleware', description: 'Extract token validation into shared module', status: 'in_progress' },
  { title: 'Load testing', description: 'Run k6 load tests against staging', status: 'todo' },
];

seedData.forEach((data) => {
  const id = randomUUID();
  tasks.set(id, {
    id,
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
});

const Task = {
  findAll(filters = {}) {
    let results = Array.from(tasks.values());

    if (filters.status) {
      results = results.filter((t) => t.status === filters.status);
    }

    return results;
  },

  findById(id) {
    return tasks.get(id) || null;
  },

  create(data) {
    const id = randomUUID();
    const task = {
      id,
      title: data.title,
      description: data.description || '',
      status: data.status || 'todo',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tasks.set(id, task);
    return task;
  },

  update(id, data) {
    const task = tasks.get(id);
    if (!task) return null;

    const updated = {
      ...task,
      ...data,
      id, // prevent id overwrite
      updatedAt: new Date().toISOString(),
    };
    tasks.set(id, updated);
    return updated;
  },

  delete(id) {
    return tasks.delete(id);
  },

  // Expose for testing
  _clear() {
    tasks.clear();
  },

  _count() {
    return tasks.size;
  },
};

module.exports = Task;
