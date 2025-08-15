import React from "react";
import ImagenLogin from '../../assets/login-image.jpg';
import './AuthLayout.css';
function AuthLayout({ children }) {
  return (
    <div className="login-auth-container">
        <div className="login-auth-form">
            {children}
        </div>
        <div className="login-auth-image">
            <img src={ImagenLogin} alt="Authentication" />
        </div>
    </div>
  );
}
export default AuthLayout;