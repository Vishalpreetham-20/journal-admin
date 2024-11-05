import axios, { AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import API_BASE_URL from '@/stores/constant';
import { toastFailed } from '@/stores/services/toats';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Content-Type': 'application/json' },
  });
  
  // Function to get a new access token using the refresh token
  const refreshToken = async (): Promise<string> => {
    const refresh_Token = localStorage.getItem('refreshToken');
    if (!refresh_Token) throw new Error('No refresh token available');
  
    const response = await axios.post(`${API_BASE_URL}/auth/token/refresh`, {refreshToken: refresh_Token });
    const { accessToken,refreshToken } = response.data.data;
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    return accessToken;
  };
  
  // Request interceptor to add access token
  apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken) {
      config.headers['Authorization'] = `Bearer ${accessToken}`;
    }
    return config;
  });
  
  // Response interceptor to handle 401 errors and retry requests
  apiClient.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error) => {
      const originalRequest = error.config;
  
      // If error is 401 and we haven’t already retried, attempt to refresh the token
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
          const newAccessToken = await refreshToken();
          originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
          return apiClient(originalRequest); // Retry the original request with new token
        } catch (refreshError) {
          // toastFailed('Session expired. Please log in again.');
          localStorage.removeItem("userData")
          window.location.href = "/";
          throw refreshError;
        }
      }
  
      // If another error occurs, throw it so it can be handled by the calling function
      return Promise.reject(error);
    }
  );
  
  export default apiClient;