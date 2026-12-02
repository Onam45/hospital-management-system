import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
  const navigate = useNavigate();
  const [passwordData, setPasswordData] = useState({ newPassword: "", confirmPassword: "" });
  const handleChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New Password and Confirm Password do not match.");
      return;
    }
    if (passwordData.newPassword.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }
    localStorage.setItem(
      "userPassword",
      passwordData.newPassword
    );
    alert("Password changed successfully.");
    navigate("/");
  };

  return (
    <div className="forgot-container">
      <div className="forgot-box">
        <div className="forgot-icon"> 🔐 </div>
        <h1>Hospital Management</h1>
        <p className="forgot-heading"> Change Password </p>
        <p className="forgot-subtitle"> Enter your new password </p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>New Password</label>
            <input type="password" name="newPassword" placeholder="Enter new password"
              value={passwordData.newPassword} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label>Confirm Password</label>
            <input type="password" name="confirmPassword" placeholder="Confirm new password"
              value={passwordData.confirmPassword} onChange={handleChange} required />
          </div>
          <button type="submit" className="reset-button" > Change Password </button>
        </form>
        <button type="button" className="back-login" onClick={() => navigate("/")} > ← Back to Login </button>
      </div>
    </div>
  );
}
export default ForgotPassword;