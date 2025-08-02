import axios from 'axios';

const API_URL = 'http://localhost:8080';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Employee APIs
export const getEmployees = () => api.get('/employees');
export const addEmployee = (employee) => api.post('/employees', employee);

// Template APIs
export const getTemplates = () => api.get('/templates');
export const addTemplate = (template) => api.post('/templates', template);

// Review APIs
export const getReviews = () => api.get('/reviews');
export const addReview = (review) => api.post('/reviews', review);
export const getEmployeeReviews = (employeeId) => api.get(`/reviews/employee/${employeeId}`);