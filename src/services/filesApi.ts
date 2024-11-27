import axios from "axios";

const filesApi = axios.create({
  baseURL: import.meta.env.VITE_FILES_API_BASE_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default filesApi;