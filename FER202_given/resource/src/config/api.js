import axios from 'axios';

const API_URL = axios.create({ baseURL: 'http://localhost:9999' });

export const getDepartment = () => API_URL.get('/departments');
export const getEmployee = () => API_URL.get('/employees');
export const getProjects = () => API_URL.get('/projects');
export const getWorkons = () => API_URL.get('/workons');

