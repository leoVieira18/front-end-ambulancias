import axios from "axios";
import { useBaseStore } from "@/stores/base";

const instance = axios.create({
  baseURL: "https://dev2.smsrio.org/ambulancias/api/",
  headers: {
    "Access-Control-Allow-Origin": "*",
  },
});

instance.interceptors.request.use(
  (config) => {
    try {
      const baseStore = useBaseStore();
      const token = baseStore?.usuario?.tokenAcesso;
      if (token && !config.headers?.Authorization) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (_) {
      // Pinia may not be initialized yet on very early calls
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default instance;
