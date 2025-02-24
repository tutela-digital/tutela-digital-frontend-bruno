import useAuth from '@/features/Register/hooks/useAuth';
import axios from 'axios';

const filesApi = axios.create({
  baseURL: import.meta.env.VITE_FILES_API_BASE_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

filesApi.interceptors.request.use(
  config => {
    config.headers['Authorization'] = `Bearer ${useAuth.getState().token}`;
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

export default filesApi;
