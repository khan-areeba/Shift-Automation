const express = require('express');
const router = express.Router();
const ShiftScheduler = require('../utils/shiftScheduler');
const ExportService = require('../utils/exportService');
const { employees: sampleEmployees } = require('../models/sampleData');

let currentSchedule = null;
let currentEmployees = sampleEmployees;

/**
 * Generate schedule
 * POST /api/schedule/generate
 */
router.post('/generate', (req, res) => {
  try {
    const { month, year } = req.body;

    if (!month || !year) {
      return res.status(400).json({ 
        error: 'Month and year are required' 
      });
    }

    const scheduler = new ShiftScheduler(currentEmployees, month, year);
    const schedule = scheduler.generateSchedule();
    const stats = scheduler.getScheduleStats();
    const validation = scheduler.validateSchedule();

    currentSchedule = {
      schedule,
      stats,
      validation,
      generatedAt: new Date(),
      month,
      year
    };

    res.json({
      success: true,
      schedule,
      stats,
      validation,
      message: 'Schedule generated successfully'
    });
  } catch (error) {
    console.error('Error generating schedule:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Get current schedule
 * GET /api/schedule
 */
router.get('/', (req, res) => {
  if (!currentSchedule) {
    return res.status(404).json({ error: 'No schedule generated yet' });
  }

  res.json(currentSchedule);
});

/**
 * Get schedule by date range
 * GET /api/schedule/range?startDay=1&endDay=7&month=5&year=2024
 */
router.get('/range', (req, res) => {
  if (!currentSchedule) {
    return res.status(404).json({ error: 'No schedule generated yet' });
  }

  const { startDay, endDay } = req.query;
  const filteredSchedule = {};

  for (let day = parseInt(startDay); day <= parseInt(endDay); day++) {
    if (currentSchedule.schedule[day]) {
      filteredSchedule[day] = currentSchedule.schedule[day];
    }
  }

  res.json(filteredSchedule);
});

/**
 * Get schedule by week
 * GET /api/schedule/week?week=1&month=5&year=2026
 */
router.get('/week/:week', (req, res) => {
  if (!currentSchedule) {
    return res.status(404).json({ error: 'No schedule generated yet' });
  }

  const week = parseInt(req.params.week);
  const weekSchedule = {};

  for (const [day, dayData] of Object.entries(currentSchedule.schedule)) {
    if (dayData.week === week) {
      weekSchedule[day] = dayData;
    }
  }

  res.json(weekSchedule);
});

/**
 * Get employee schedule
 * GET /api/schedule/employee/:employeeId
 */
router.get('/employee/:employeeId', (req, res) => {
  if (!currentSchedule) {
    return res.status(404).json({ error: 'No schedule generated yet' });
  }

  const employeeId = parseInt(req.params.employeeId);
  const employeeSchedule = {};

  for (const [day, dayData] of Object.entries(currentSchedule.schedule)) {
    const shifts = [];
    let hasShift = false;

    if (dayData.shifts.A.find(e => e.employeeId === employeeId)) {
      shifts.push('A');
      hasShift = true;
    }
    if (dayData.shifts.B.find(e => e.employeeId === employeeId)) {
      shifts.push('B');
      hasShift = true;
    }
    if (dayData.shifts.C.find(e => e.employeeId === employeeId)) {
      shifts.push('C');
      hasShift = true;
    }

    const isOffDay = dayData.offDays.find(e => e.employeeId === employeeId);

    if (hasShift || isOffDay) {
      employeeSchedule[day] = {
        ...dayData,
        employeeShifts: shifts,
        isOffDay: !!isOffDay
      };
    }
  }

  res.json(employeeSchedule);
});

/**
 * Export schedule to PDF
 * GET /api/schedule/export/pdf
 */
router.get('/export/pdf', async (req, res) => {
  try {
    if (!currentSchedule) {
      return res.status(404).json({ error: 'No schedule generated yet' });
    }

    const result = await ExportService.exportToPDF(
      currentSchedule.schedule,
      currentEmployees,
      currentSchedule.month,
      currentSchedule.year
    );

    res.json({
      success: true,
      filename: result.filename,
      downloadUrl: `/downloads/${result.filename}`
    });
  } catch (error) {
    console.error('Error exporting to PDF:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Export schedule to Excel
 * GET /api/schedule/export/excel
 */
router.get('/export/excel', async (req, res) => {
  try {
    if (!currentSchedule) {
      return res.status(404).json({ error: 'No schedule generated yet' });
    }

    const result = await ExportService.exportToExcel(
      currentSchedule.schedule,
      currentEmployees,
      currentSchedule.month,
      currentSchedule.year
    );

    res.json({
      success: true,
      filename: result.filename,
      downloadUrl: `/downloads/${result.filename}`
    });
  } catch (error) {
    console.error('Error exporting to Excel:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
