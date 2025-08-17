import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8888/",
});

// Add request interceptor
api.interceptors.request.use(
  (config) => {
    // Log request for debugging
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor
api.interceptors.response.use(
  (response) => {
    // Log successful response for debugging
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    // Handle different error types
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.status, error.response.data);
      
      // Handle 401 Unauthorized errors
      if (error.response.status === 401) {
        console.warn('Unauthorized request - user may not be logged in');
        // You can add redirect to login here if needed
        // window.location.href = '/login';
      }
    } else if (error.request) {
      // Request was made but no response received
      console.error('Network Error:', error.request);
    } else {
      // Something else happened
      console.error('Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

export default () => {
  return api;
};
