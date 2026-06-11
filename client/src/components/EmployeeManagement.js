import React, { useState } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import '../styles/EmployeeManagement.css';
import { employeeService } from '../services/api';

const EmployeeManagement = ({ employees, onEmployeeChange }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', position: '', email: '' });
  const [filter, setFilter] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.position || !formData.email) {
      alert('Please fill all fields');
      return;
    }

    try {
      if (editingId) {
        await employeeService.update(editingId, formData);
      } else {
        await employeeService.create(formData);
      }
      
      setFormData({ name: '', position: '', email: '' });
      setEditingId(null);
      setShowForm(false);
      onEmployeeChange();
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  };

  const handleEdit = (employee) => {
    setFormData({
      name: employee.name,
      position: employee.position,
      email: employee.email
    });
    setEditingId(employee.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await employeeService.delete(id);
        onEmployeeChange();
      } catch (error) {
        alert(`Error: ${error.message}`);
      }
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', position: '', email: '' });
    setEditingId(null);
    setShowForm(false);
  };

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(filter.toLowerCase()) ||
    emp.position.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="employee-management">
      <div className="management-header">
        <h2>Employee Management</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {showForm && (
        <div className="employee-form">
          <h3>{editingId ? 'Edit Employee' : 'Add New Employee'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Employee name"
              />
            </div>

            <div className="form-group">
              <label>Position</label>
              <input
                type="text"
                name="position"
                value={formData.position}
                onChange={handleInputChange}
                placeholder="Job position"
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email address"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update' : 'Add'} Employee
              </button>
              <button 
                type="button"
                className="btn btn-secondary"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name or position..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      <div className="employees-list">
        <table className="employees-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Position</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.position}</td>
                <td>{emp.email}</td>
                <td>
                  <div className="actions">
                    <button
                      className="btn-icon edit"
                      onClick={() => handleEdit(emp)}
                      title="Edit"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      className="btn-icon delete"
                      onClick={() => handleDelete(emp.id)}
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="employee-stats">
        <p>Total Employees: <strong>{employees.length}</strong></p>
        <p>Filtered Results: <strong>{filteredEmployees.length}</strong></p>
      </div>
    </div>
  );
};

export default EmployeeManagement;
