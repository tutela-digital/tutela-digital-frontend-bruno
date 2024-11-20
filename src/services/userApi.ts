import axios from "axios";

const userApi = axios.create({
  baseURL: import.meta.env.VITE_USER_API_BASE_URL,
  timeout: 5000,
});

export default userApi;
