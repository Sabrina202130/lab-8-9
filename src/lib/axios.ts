import axios, { type AxiosError } from 'axios';

const apiClient = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/v1`,
  headers: { 'Content-Type': 'application/json' },
});

const token = import.meta.env.VITE_API_AUTH_TOKEN;
if (token) {
  apiClient.defaults.headers.common['Authorization'] = token;
}

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    console.error('API Error:', error.response?.data ?? error.message);
    return Promise.reject(error);
  },
);

export default apiClient;