import React, { useState, useMemo } from 'react';
import '../styles/ScheduleView.css';

const ScheduleView = ({ schedule, employees }) => {
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [viewMode, setViewMode] = useState('calendar');

  const weeks = useMemo(() => {
    const result = {};
    if (!schedule) return result;

    Object.values(schedule).forEach(day => {
      if (!result[day.week]) {
        result[day.week] = [];
      }
      result[day.week].push(day);
    });

    return result;
  }, [schedule]);

  const currentWeekDays = weeks[selectedWeek] || [];

  const getShiftColor = (shift) => {
    const colors = {
      'A': '#FF6B6B',
      'B': '#4ECDC4',
      'C': '#45B7D1'
    };
    return colors[shift] || '#999';
  };

  const renderCalendarView = () => (
    <div className="calendar-container">
      <div className="calendar-header">
        <button onClick={() => setSelectedWeek(Math.max(1, selectedWeek - 1))}>←</button>
        <h2>Week {selectedWeek}</h2>
        <button onClick={() => setSelectedWeek(selectedWeek + 1)}>→</button>
      </div>

      <div className="calendar-grid">
        {currentWeekDays.map((day, idx) => (
          <div key={idx} className="day-card">
            <div className="day-header">
              <span className="day-name">{day.dayName}</span>
              <span className="day-date">{day.date}</span>
            </div>

            <div className="shifts-container">
              {['A', 'B', 'C'].map(shift => (
                <div 
                  key={shift} 
                  className="shift-box"
                  style={{ borderColor: getShiftColor(shift) }}
                >
                  <div className="shift-label" style={{ backgroundColor: getShiftColor(shift) }}>
                    Shift {shift}
                  </div>
                  <div className="employees-list">
                    {day.shifts[shift]?.map((emp, i) => (
                      <div key={i} className="employee-tag">
                        {emp.employeeName.split(' ')[0]}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {day.offDays.length > 0 && (
              <div className="off-days">
                <strong>Off Days:</strong>
                <div className="off-days-list">
                  {day.offDays.map((emp, i) => (
                    <span key={i} className="off-day-tag">{emp.employeeName.split(' ')[0]}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderTableView = () => {
    const allDays = Object.values(schedule || {});
    const daysByWeek = {};
    allDays.forEach(day => {
      if (!daysByWeek[day.week]) daysByWeek[day.week] = [];
      daysByWeek[day.week].push(day);
    });

    return (
      <div className="table-container">
        <table className="schedule-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Day</th>
              <th>Shift A</th>
              <th>Shift B</th>
              <th>Shift C</th>
              <th>Off Days</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(daysByWeek).map(([week, days]) => (
              <React.Fragment key={week}>
                <tr className="week-separator-row">
                  <td colSpan="6">Week {week}</td>
                </tr>
                {days.map((day, idx) => (
                  <tr key={idx} className={day.dayOfWeek === 0 || day.dayOfWeek === 6 ? 'weekend-row' : ''}>
                    <td className="date-cell">{day.date}</td>
                    <td className="day-cell">{day.dayName}</td>
                    <td>
                      <div className="employee-list">
                        {day.shifts.A?.map((emp, i) => (
                          <span key={i} className="employee-badge shift-a">
                            {emp.employeeName}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <div className="employee-list">
                        {day.shifts.B?.map((emp, i) => (
                          <span key={i} className="employee-badge shift-b">
                            {emp.employeeName}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <div className="employee-list">
                        {day.shifts.C?.map((emp, i) => (
                          <span key={i} className="employee-badge shift-c">
                            {emp.employeeName}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <div className="employee-list">
                        {day.offDays?.map((emp, i) => (
                          <span key={i} className="employee-badge off-day">
                            {emp.employeeName}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="schedule-view">
      <div className="view-controls">
        <button 
          className={`view-btn ${viewMode === 'calendar' ? 'active' : ''}`}
          onClick={() => setViewMode('calendar')}
        >
          Calendar View
        </button>
        <button 
          className={`view-btn ${viewMode === 'table' ? 'active' : ''}`}
          onClick={() => setViewMode('table')}
        >
          Table View
        </button>
      </div>

      <div className="week-selector">
        {Object.keys(weeks).map(week => (
          <button
            key={week}
            className={`week-btn ${selectedWeek === parseInt(week) ? 'active' : ''}`}
            onClick={() => setSelectedWeek(parseInt(week))}
          >
            Week {week}
          </button>
        ))}
      </div>

      {viewMode === 'calendar' ? renderCalendarView() : renderTableView()}
    </div>
  );
};

export default ScheduleView;
