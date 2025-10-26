// src/lib/axios.ts
import axios from 'axios';

const baseURL = 'http://localhost:4000';

const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Інтерцептор відповіді
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    // Тут можна викликати toast або global error handler
  }
);

export default apiClient;
