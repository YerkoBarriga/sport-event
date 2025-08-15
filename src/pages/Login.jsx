import React , {useState}from "react";
import AuthLayout from "../components/Login/AuthLayout";    
import InputField from "../components/Login/ImputField";
import SocialLogin from "../components/Login/SocialLogin";
import './Login.css';

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errorEmail, setErrorEmail] = useState("");
    const [errorPassword, setErrorPassword] = useState("");

    const handleLogin = () => {
        let hasError = false;

        if (!email) {
            setErrorEmail("Email is required.");
            hasError = true;
        } else {
            setErrorEmail("");
        }

        if (!password) {
            setErrorPassword("Password is required.");
            hasError = true;
        } else {
            setErrorPassword("");
        }

        if (hasError) return;

        // Aquí iría la lógica de login real
        console.log("Login successful");
        };


    

  return (
    <AuthLayout>
        <h2>welcome</h2>
        <p>today is new day</p>
        <InputField 
            label="Email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}     
        /> 


        {errorEmail && <p className="error">{errorEmail}</p>}
        <InputField 
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        />


        {errorPassword && <p className="error">{errorPassword}</p>}



        <div className="actions">
            <button onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? 'Hide' : 'Show'} Password
            </button>
            <a href="#">Forgot Password?</a>
        </div>

      

      <button className="login-btn" onClick={handleLogin}>Sign In</button>

      <SocialLogin />

      <p className="signup-link">
        Don't you have an account? <a href="#">Sign up</a>
      </p>

    </AuthLayout>   
  );
}
export default Login;