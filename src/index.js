const express = require('express');
const taskRoutes = require('./routes/tasks');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    service: 'task-api',
    version: '1.0.0',
    endpoints: [
      'GET  /health',
      'GET  /tasks',
      'GET  /tasks/:id',
      'POST /tasks',
      'PATCH /tasks/:id',
      'DELETE /tasks/:id',
    ],
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'task-api' });
});

app.use('/tasks', taskRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 8881;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`task-api running on port ${PORT}`);
  });
}

module.exports = app;
