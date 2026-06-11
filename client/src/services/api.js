import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const scheduleService = {
  generateSchedule: (month, year) => 
    api.post('/schedule/generate', { month, year }),
  
  getSchedule: () => 
    api.get('/schedule'),
  
  getScheduleByWeek: (week, month, year) => 
    api.get(`/schedule/week/${week}`, { params: { month, year } }),
  
  getEmployeeSchedule: (employeeId) => 
    api.get(`/schedule/employee/${employeeId}`),
  
  exportToPDF: () => 
    api.get('/schedule/export/pdf'),
  
  exportToExcel: () => 
    api.get('/schedule/export/excel')
};

export const employeeService = {
  getAll: () => 
    api.get('/employees'),
  
  getById: (id) => 
    api.get(`/employees/${id}`),
  
  create: (data) => 
    api.post('/employees', data),
  
  update: (id, data) => 
    api.put(`/employees/${id}`, data),
  
  delete: (id) => 
    api.delete(`/employees/${id}`)
};

export default api;
