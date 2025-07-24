import axios from "axios";

import { API_BASE_URL } from "../infra/env";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
});

export default api;