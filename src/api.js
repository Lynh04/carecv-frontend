import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000', // Đổi thành URL thật khi deploy
});

// Interceptor: Gắn Access Token và Header cho mọi request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

// Interceptor: Xử lý lỗi 401 và Refresh Token tự động
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('refresh_token');
      
      if (refreshToken) {
        try {
          const res = await axios.post('http://localhost:8000/api/auth/refresh', 
            new URLSearchParams({ refresh_token: refreshToken }),
            { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
          );
          
          if (res.status === 200) {
            const { access_token } = res.data;
            localStorage.setItem('access_token', access_token);
            originalRequest.headers['Authorization'] = `Bearer ${access_token}`;
            return api(originalRequest);
          }
        } catch (refreshError) {
          console.error("Phiên đăng nhập hết hạn, vui lòng đăng nhập lại.");
          localStorage.clear();
          window.location.href = '/dang-nhap';
          return Promise.reject(refreshError);
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
