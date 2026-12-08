const express = require('express');

const router = express.Router();

// NOTE: Placeholder handlers only.
// Controllers, services and validation will replace these in the next tasks.

// GET /api/loan - fetch all loan applications
router.get('/', (req, res) => {
  res.status(200).json({ message: 'Get all loan applications (placeholder)' });
});

// POST /api/loan - create a new loan application
router.post('/', (req, res) => {
  res.status(201).json({ message: 'Create loan application (placeholder)', data: req.body });
});

// GET /api/loan/:id - fetch a single loan application
router.get('/:id', (req, res) => {
  res.status(200).json({ message: `Get loan application ${req.params.id} (placeholder)` });
});

// PUT /api/loan/:id - update a loan application
router.put('/:id', (req, res) => {
  res.status(200).json({
    message: `Update loan application ${req.params.id} (placeholder)`,
    data: req.body,
  });
});

// DELETE /api/loan/:id - delete a loan application
router.delete('/:id', (req, res) => {
  res.status(200).json({ message: `Delete loan application ${req.params.id} (placeholder)` });
});

module.exports = router;
