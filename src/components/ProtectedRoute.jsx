import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const userData = localStorage.getItem('user');
    
    if (!userData) {
        // Nếu chưa đăng nhập, trả về trang đăng nhập
        return <Navigate to="/dang-nhap" replace />;
    }

    const user = JSON.parse(userData);

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Nếu đăng nhập rồi nhưng sai quyền (ví dụ candidate vào admin), trả về trang chủ
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;