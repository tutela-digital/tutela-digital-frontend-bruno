import axios from 'axios';

const protectedUserApi = axios.create({
  baseURL: import.meta.env.VITE_PROTECTED_USER_API_BASE_URL,
  timeout: 5000,
});

export default protectedUserApi;
