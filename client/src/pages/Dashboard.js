import React, { useState, useEffect } from 'react';
import '../styles/Dashboard.css';
import ScheduleGenerator from '../components/ScheduleGenerator';
import ScheduleView from '../components/ScheduleView';
import EmployeeManagement from '../components/EmployeeManagement';
import { scheduleService, employeeService } from '../services/api';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('schedule');
  const [schedule, setSchedule] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    loadEmployees();
    loadSchedule();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await employeeService.getAll();
      setEmployees(response.data);
    } catch (error) {
      console.error('Error loading employees:', error);
    }
  };

  const loadSchedule = async () => {
    try {
      const response = await scheduleService.getSchedule();
      setSchedule(response.data);
    } catch (error) {
      console.error('Error loading schedule:', error);
    }
  };

  const handleGenerateSchedule = async () => {
    setLoading(true);
    setMessage('');
    try {
      const response = await scheduleService.generateSchedule(month, year);
      setSchedule(response.data);
      setMessage('Schedule generated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(`Error: ${error.response?.data?.error || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async () => {
    try {
      const response = await scheduleService.exportToPDF();
      const link = document.createElement('a');
      link.href = `http://localhost:5000${response.data.downloadUrl}`;
      link.download = response.data.filename;
      link.click();
    } catch (error) {
      setMessage(`Error exporting PDF: ${error.message}`);
    }
  };

  const handleExportExcel = async () => {
    try {
      const response = await scheduleService.exportToExcel();
      const link = document.createElement('a');
      link.href = `http://localhost:5000${response.data.downloadUrl}`;
      link.download = response.data.filename;
      link.click();
    } catch (error) {
      setMessage(`Error exporting Excel: ${error.message}`);
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Employee Shift Scheduling System</h1>
        <p>Automated workforce management platform</p>
      </header>

      {message && (
        <div className={`message ${message.startsWith('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'schedule' ? 'active' : ''}`}
          onClick={() => setActiveTab('schedule')}
        >
          Schedule
        </button>
        <button 
          className={`tab ${activeTab === 'employees' ? 'active' : ''}`}
          onClick={() => setActiveTab('employees')}
        >
          Employees
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'schedule' && (
          <>
            <ScheduleGenerator 
              month={month}
              year={year}
              onMonthChange={setMonth}
              onYearChange={setYear}
              onGenerate={handleGenerateSchedule}
              onExportPDF={handleExportPDF}
              onExportExcel={handleExportExcel}
              loading={loading}
            />
            {schedule && (
              <ScheduleView 
                schedule={schedule.schedule} 
                employees={employees}
              />
            )}
          </>
        )}

        {activeTab === 'employees' && (
          <EmployeeManagement 
            employees={employees}
            onEmployeeChange={loadEmployees}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
