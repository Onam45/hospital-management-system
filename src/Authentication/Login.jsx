import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const savedPassword = localStorage.getItem("userPassword");
    if (!savedPassword) {
      localStorage.setItem("userPassword", loginData.password);
      navigate("/overview");
      return;
    }
    if (loginData.password === savedPassword) {
      navigate("/overview");
    } else {
      alert("Invalid Password");
    }
  };
  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-icon"> 🏥 </div>
        <h1>Hospital Management</h1>
        <p className="login-heading"> Welcome Back</p>
        <p className="login-subtitle"> Please login to your account </p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input type="email" name="email" placeholder="Enter your email" value={loginData.email}
              onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" name="password" placeholder="Enter your password" value={loginData.password}
              onChange={handleChange} required />
          </div>
          <div className="forgot-password">
            <a href="/forgot-password"> Forgot Password? </a>
          </div>
          <button type="submit" className="login-button" > Login </button>
        </form>
      </div>
    </div>
  );
}
export default Login;