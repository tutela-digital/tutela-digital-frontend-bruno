import axios from 'axios';

const userCertApi = axios.create({
  baseURL: import.meta.env.VITE_USERS_CERT_API_BASE_URL,
  timeout: 5000,
});

export default userCertApi;
