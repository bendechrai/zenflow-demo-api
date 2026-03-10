const VALID_STATUSES = ['todo', 'in_progress', 'done'];

function validateTaskCreate(req, res, next) {
  const { title, status } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ error: 'title is required and must be a non-empty string' });
  }

  if (status && !VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      error: `Invalid status: "${status}". Must be one of: ${VALID_STATUSES.join(', ')}`,
    });
  }

  next();
}

function validateTaskUpdate(req, res, next) {
  const { status, title } = req.body;

  if (title !== undefined && (typeof title !== 'string' || title.trim().length === 0)) {
    return res.status(400).json({ error: 'title must be a non-empty string' });
  }

  if (status && !VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      error: `Invalid status: "${status}". Must be one of: ${VALID_STATUSES.join(', ')}`,
    });
  }

  next();
}

module.exports = { validateTaskCreate, validateTaskUpdate, VALID_STATUSES };
