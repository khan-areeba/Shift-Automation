import React, { useState } from 'react';
import '../styles/Sidebar.css';
import { Menu, BarChart3, Users, Calendar, Settings } from 'lucide-react';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <button 
          className="sidebar-toggle"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Menu size={24} />
        </button>
        {isOpen && <h1>Shift Automation</h1>}
      </div>

      <nav className="sidebar-nav">
        <a href="#dashboard" className="nav-item active">
          <BarChart3 size={20} />
          {isOpen && <span>Dashboard</span>}
        </a>
        <a href="#schedule" className="nav-item">
          <Calendar size={20} />
          {isOpen && <span>Schedule</span>}
        </a>
        <a href="#employees" className="nav-item">
          <Users size={20} />
          {isOpen && <span>Employees</span>}
        </a>
        <a href="#settings" className="nav-item">
          <Settings size={20} />
          {isOpen && <span>Settings</span>}
        </a>
      </nav>

      <div className="sidebar-footer">
        {isOpen && (
          <p>© 2026 Shift Automation</p>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
