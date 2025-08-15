import React from 'react';
import './SocialLogin.css';
function SocialLogin() {
  return (
    <div className="login-social-login">
        <button className="google-login-btn">
            <i class="fa-brands fa-google"></i>
            Sign in with Google
        </button>
        <button className="facebook-login-btn"><i class="fa-brands fa-facebook"></i>
            Sign in with Facebook
        </button>
    </div>
  );
}
export default SocialLogin;