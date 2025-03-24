import axios from 'axios';

const paymentApi = axios.create({
  baseURL: import.meta.env.VITE_PAYMENT_API_BASE_URL,
  timeout: 5000,
});

export default paymentApi;
