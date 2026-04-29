import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});


export const getTeachers = (page = 1, limit = 10) =>
  api.get('/teachers', { params: { page, limit } });

export const createTeacher = (data) => api.post('/teachers', data);


export const getTeacherPositions = () => api.get('/teacher-positions');

export const createTeacherPosition = (data) => api.post('/teacher-positions', data);