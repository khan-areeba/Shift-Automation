import React from 'react';
import { RefreshCw, Download, FileText } from 'lucide-react';
import '../styles/ScheduleGenerator.css';

const ScheduleGenerator = ({
  month,
  year,
  onMonthChange,
  onYearChange,
  onGenerate,
  onExportPDF,
  onExportExcel,
  loading
}) => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const years = Array.from({ length: 3 }, (_, i) => new Date().getFullYear() + i - 1);

  return (
    <div className="schedule-generator">
      <div className="generator-header">
        <h2>Schedule Generator</h2>
        <p>Generate automated shift schedules with fair distribution</p>
      </div>

      <div className="generator-controls">
        <div className="control-group">
          <label>Month</label>
          <select value={month} onChange={(e) => onMonthChange(parseInt(e.target.value))}>
            {months.map((m, i) => (
              <option key={i} value={i + 1}>{m}</option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label>Year</label>
          <select value={year} onChange={(e) => onYearChange(parseInt(e.target.value))}>
            {years.map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>

        <div className="button-group">
          <button 
            className="btn btn-primary"
            onClick={onGenerate}
            disabled={loading}
          >
            <RefreshCw size={18} />
            {loading ? 'Generating...' : 'Generate Schedule'}
          </button>

          <button 
            className="btn btn-secondary"
            onClick={onExportPDF}
            disabled={loading}
          >
            <FileText size={18} />
            Export PDF
          </button>

          <button 
            className="btn btn-secondary"
            onClick={onExportExcel}
            disabled={loading}
          >
            <Download size={18} />
            Export Excel
          </button>
        </div>
      </div>

      <div className="generator-info">
        <div className="info-card">
          <h3>📋 Scheduling Rules</h3>
          <ul>
            <li>20 total employees</li>
            <li>3 shifts per day (A, B, C)</li>
            <li>Min. 4 employees per shift</li>
            <li>2 consecutive days off per week</li>
            <li>Fair workload distribution</li>
          </ul>
        </div>

        <div className="info-card">
          <h3>✅ Features</h3>
          <ul>
            <li>Automatic conflict detection</li>
            <li>Weekend/weekday balancing</li>
            <li>Employee availability tracking</li>
            <li>Export to PDF & Excel</li>
            <li>Real-time schedule updates</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ScheduleGenerator;
