import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

api.interceptors.request.use(
  (config) => {
    const auth = JSON.parse(localStorage.getItem("auth"));

    if (auth?.userId) {
      config.headers["x-user-id"] = auth.userId;
    }

    if (auth?.role) {
      config.headers["x-user-role"] = auth.role;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
