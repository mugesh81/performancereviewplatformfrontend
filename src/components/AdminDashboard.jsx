import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// import EmployeeList from './EmployeeList'; ❌ Removed to prevent build error
import TemplateList from './TemplateList';
import ReviewForm from './ReviewForm';
import ReviewList from './ReviewList';
import { getEmployees, getTemplates } from '../services/api';

function AdminDashboard() {
  const [employees, setEmployees] = useState([]);
  const [templates, setTemplates] = useState([]);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const employeesRes = await getEmployees();
        const templatesRes = await getTemplates();
        setEmployees(employeesRes.data);
        setTemplates(templatesRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <div className="user-info">
          <span>Welcome, {user?.username}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </header>

      {/* <div className="dashboard-section">
        <EmployeeList employees={employees} setEmployees={setEmployees} />
      </div> */}

      <div className="dashboard-section">
        <TemplateList templates={templates} setTemplates={setTemplates} />
      </div>

      <div className="dashboard-section">
        <ReviewForm employees={employees} templates={templates} />
      </div>

      <div className="dashboard-section">
        <ReviewList />
      </div>

      {/* Test Navigation Button */}
      <div className="dashboard-section">
        <button onClick={() => navigate('/employee')} className="test-btn">
          Go to Employee Dashboard
        </button>
      </div>
    </div>
  );
}

export default AdminDashboard;
