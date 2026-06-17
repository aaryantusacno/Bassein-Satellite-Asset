import axios, { InternalAxiosRequestConfig } from 'axios';

const BASE_URL = 'http://localhost:5000/api';

const axiosInstance = axios.create({
  baseURL: BASE_URL,
});

axiosInstance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('adminToken');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const api = {
  login: async (username: string, password: string): Promise<any> => {
    const res = await axiosInstance.post('/auth/login', { username, password });
    if (res.data.token) {
      localStorage.setItem('adminToken', res.data.token);
    }
    return res.data;
  },

  logout: () => {
    localStorage.removeItem('adminToken');
  },

  get: async (endpoint: string): Promise<any> => {
    const res = await axiosInstance.get(endpoint);
    return res.data;
  },

  submitForm: async (schemaKey: string, formData: FormData): Promise<any> => {
    const res = await axiosInstance.post(`/modules/${encodeURIComponent(schemaKey)}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return res.data;
  },

  deleteRecord: async (schemaKey: string, id: string | number): Promise<any> => {
    const res = await axiosInstance.delete(`/modules/${encodeURIComponent(schemaKey)}/${id}`);
    return res.data;
  }
};
