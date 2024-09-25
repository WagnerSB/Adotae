import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

//TODO http client tratando status de resposta, auth
export default api;
