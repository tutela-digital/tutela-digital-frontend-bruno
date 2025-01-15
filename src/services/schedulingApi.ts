import axios from 'axios';

const schedulingApi = axios.create({
  baseURL: import.meta.env.VITE_SCHEDULING_API_BASE_URL,
  timeout: 5000,
});

export default schedulingApi;
