import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('lmsUser') || 'null');
  if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
  return config;
});

// AUTH
export const registerUser  = (data) => API.post('/auth/register', data);
export const loginUser     = (data) => API.post('/auth/login', data);
export const getProfile    = ()     => API.get('/auth/profile');
export const updateProfile = (data) => API.put('/auth/profile', data);

// COURSES
export const getCourses    = (keyword = '', category = '') => API.get(`/courses?keyword=${keyword}&category=${category}`);
export const getAllCourses  = ()     => API.get('/courses/all');
export const getCourseById = (id)   => API.get(`/courses/${id}`);
export const createCourse  = (data) => API.post('/courses', data);
export const updateCourse  = (id, data) => API.put(`/courses/${id}`, data);
export const deleteCourse  = (id)   => API.delete(`/courses/${id}`);

// LESSONS
export const createLesson        = (data)     => API.post('/lessons', data);
export const getLessonsByCourse  = (courseId) => API.get(`/lessons/course/${courseId}`);
export const getLessonById       = (id)       => API.get(`/lessons/${id}`);
export const updateLesson        = (id, data) => API.put(`/lessons/${id}`, data);
export const deleteLesson        = (id)       => API.delete(`/lessons/${id}`);

// QUIZZES
export const createQuiz         = (data)     => API.post('/quizzes', data);
export const getQuizzesByCourse = (courseId) => API.get(`/quizzes/course/${courseId}`);
export const getQuizById        = (id)       => API.get(`/quizzes/${id}`);
export const submitQuiz         = (id, data) => API.post(`/quizzes/${id}/submit`, data);
export const updateQuiz         = (id, data) => API.put(`/quizzes/${id}`, data);
export const deleteQuiz         = (id)       => API.delete(`/quizzes/${id}`);

// ENROLLMENTS
export const enrollCourse      = (courseId) => API.post('/enrollments', { courseId });
export const getMyEnrollments  = ()         => API.get('/enrollments/my');
export const getEnrollment     = (courseId) => API.get(`/enrollments/${courseId}`);
export const completeLesson    = (courseId, lessonId) => API.put(`/enrollments/${courseId}/complete-lesson`, { lessonId });
export const getAllEnrollments  = ()         => API.get('/enrollments/all');

// CERTIFICATES
export const generateCertificate = (courseId) => API.post('/certificates/generate', { courseId });
export const getMyCertificates   = ()          => API.get('/certificates/my');
export const verifyCertificate   = (certId)    => API.get(`/certificates/verify/${certId}`);
export const getAllCertificates   = ()          => API.get('/certificates/all');

// ADMIN
export const getDashboardStats = () => API.get('/admin/stats');
export const getAllStudents     = () => API.get('/admin/students');
