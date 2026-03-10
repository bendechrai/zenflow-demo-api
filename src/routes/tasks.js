const { Router } = require('express');
const Task = require('../models/task');
const { validateTaskCreate, validateTaskUpdate } = require('../middleware/validate');

const router = Router();

// GET /tasks — list all tasks, optional ?status= filter
router.get('/', (req, res) => {
  const filters = {};
  if (req.query.status) {
    filters.status = req.query.status;
  }

  const tasks = Task.findAll(filters);
  res.json(tasks);
});

// GET /tasks/:id — get a single task
router.get('/:id', (req, res) => {
  const task = Task.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(task);
});

// POST /tasks — create a new task
router.post('/', validateTaskCreate, (req, res) => {
  const task = Task.create(req.body);
  res.status(201).json(task);
});

// PATCH /tasks/:id — update a task
router.patch('/:id', validateTaskUpdate, (req, res) => {
  const task = Task.update(req.params.id, req.body);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(task);
});

// DELETE /tasks/:id — delete a task
router.delete('/:id', (req, res) => {
  const deleted = Task.delete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.status(204).send();
});

module.exports = router;
