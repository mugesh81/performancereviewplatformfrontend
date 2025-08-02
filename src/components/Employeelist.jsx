import React, { useState } from 'react';
import { addEmployee } from '../services/api';

function EmployeeList({ employees, setEmployees }) {
  const [newEmployee, setNewEmployee] = useState('');
  const [error, setError] = useState('');

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    
    if (!newEmployee.trim()) {
      setError('Employee name is required');
      return;
    }
    
    try {
      const res = await addEmployee({ name: newEmployee });
      setEmployees([...employees, res.data]);
      setNewEmployee('');
      setError('');
    } catch (error) {
      console.error('Error adding employee:', error);
      setError('Failed to add employee');
    }
  };

  return (
    <div className="employee-list">
      <h3>Employees</h3>
      
      <form onSubmit={handleAddEmployee} className="add-form">
        <input
          type="text"
          value={newEmployee}
          onChange={(e) => setNewEmployee(e.target.value)}
          placeholder="Enter employee name"
        />
        <button type="submit">Add Employee</button>
      </form>
      
      {error && <p className="error">{error}</p>}
      
      <ul className="list">
        {employees.map(employee => (
          <li key={employee.id}>{employee.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default EmployeeList;