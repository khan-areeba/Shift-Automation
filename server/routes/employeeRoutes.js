const express = require('express');
const router = express.Router();
const { employees: sampleEmployees } = require('../models/sampleData');

let employees = JSON.parse(JSON.stringify(sampleEmployees));

/**
 * Get all employees
 * GET /api/employees
 */
router.get('/', (req, res) => {
  res.json(employees);
});

/**
 * Get employee by ID
 * GET /api/employees/:id
 */
router.get('/:id', (req, res) => {
  const employee = employees.find(e => e.id === parseInt(req.params.id));
  if (!employee) {
    return res.status(404).json({ error: 'Employee not found' });
  }
  res.json(employee);
});

/**
 * Add new employee
 * POST /api/employees
 */
router.post('/', (req, res) => {
  try {
    const { name, position, email } = req.body;

    if (!name || !position || !email) {
      return res.status(400).json({ error: 'Name, position, and email are required' });
    }

    const newEmployee = {
      id: Math.max(...employees.map(e => e.id), 0) + 1,
      name,
      position,
      email
    };

    employees.push(newEmployee);
    res.status(201).json(newEmployee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Update employee
 * PUT /api/employees/:id
 */
router.put('/:id', (req, res) => {
  try {
    const employee = employees.find(e => e.id === parseInt(req.params.id));
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    const { name, position, email } = req.body;
    if (name) employee.name = name;
    if (position) employee.position = position;
    if (email) employee.email = email;

    res.json(employee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Delete employee
 * DELETE /api/employees/:id
 */
router.delete('/:id', (req, res) => {
  try {
    const index = employees.findIndex(e => e.id === parseInt(req.params.id));
    if (index === -1) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    const deleted = employees.splice(index, 1);
    res.json(deleted[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
