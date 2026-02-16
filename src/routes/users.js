const express = require('express');
const store = require('../store');

const router = express.Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateUserInput(body, isUpdate = false) {
  const errors = [];

  if (isUpdate) {
    if (body.name !== undefined && typeof body.name !== 'string') {
      errors.push('name must be a string');
    } else if (body.name !== undefined && body.name.trim() === '') {
      errors.push('name cannot be empty');
    }

    if (body.email !== undefined && !EMAIL_REGEX.test(body.email)) {
      errors.push('email must be a valid format');
    }

    if (body.name === undefined && body.email === undefined) {
      errors.push('at least one field (name or email) is required');
    }
  } else {
    if (!body.name || typeof body.name !== 'string' || body.name.trim() === '') {
      errors.push('name is required');
    }

    if (!body.email || !EMAIL_REGEX.test(body.email)) {
      errors.push('email must be a valid format');
    }
  }

  return errors;
}

// POST /api/users
router.post('/', (req, res) => {
  try {
    const errors = validateUserInput(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    const user = store.createUser({
      name: req.body.name.trim(),
      email: req.body.email,
    });

    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/users
router.get('/', (req, res) => {
  try {
    const users = store.getAllUsers();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/users/:id
router.get('/:id', (req, res) => {
  try {
    const user = store.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/users/:id
router.put('/:id', (req, res) => {
  try {
    const errors = validateUserInput(req.body, true);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    const updates = {};
    if (req.body.name !== undefined) updates.name = req.body.name.trim();
    if (req.body.email !== undefined) updates.email = req.body.email;

    const user = store.updateUser(req.params.id, updates);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/users/:id
router.delete('/:id', (req, res) => {
  try {
    const deleted = store.deleteUser(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
