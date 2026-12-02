import React, { useState } from "react";
import "./Profile.css";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [profile, setProfile] = useState({ name: "Tejaswini Patil", email: "tejaswini@gmail.com", phone: "9876543210", role: "Hospital Admin", });
  const [passwordData, setPasswordData] = useState({ currentPassword: "", newPassword: "", confirmPassword: "", });
  const handleProfileChange = (e) => {
    setProfile({
      ...profile, [e.target.name]: e.target.value,
    });
  };
  const handleProfileSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    alert("Profile updated successfully.");
  };
  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };
  const handleChangePassword = (e) => {
    e.preventDefault();
    const savedPassword = localStorage.getItem("userPassword");
    if (
      savedPassword &&
      passwordData.currentPassword !== savedPassword
    ) {
      alert("Current password is incorrect.");
      return;
    }
    if (passwordData.newPassword.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }
    if (
      passwordData.newPassword !== passwordData.confirmPassword
    ) {
      alert("New password and confirm password do not match.");
      return;
    }
    localStorage.setItem("userPassword", passwordData.newPassword);
    alert("Password changed successfully.");
    setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "", });
    setShowPassword(false);
  };
  return (
    <div className="profile-page">
      <div className="profile-heading">
        <h1>Profile Management</h1>
        <p>View and manage your profile information.</p>
      </div>
      <div className="profile-card">
        <div className="profile-top">
          <div className="profile-avatar">
            {profile.name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase()}
          </div>
          <div className="profile-basic">
            <h2>{profile.name}</h2>
            <p>{profile.role}</p>
          </div>
        </div>
        <div className="profile-section">
          <div className="section-heading">
            <div>
              <h2>Personal Information</h2>
              <p>Your personal and contact details</p>
            </div>
            {!isEditing && (
              <button type="button" className="edit-profile-button" onClick={() => setIsEditing(true)} > Edit Profil </button>
            )}
          </div>
          {!isEditing ? (
            <div className="profile-details">
              <div className="profile-detail">
                <span>Full Name</span>
                <strong>{profile.name}</strong>
              </div>
              <div className="profile-detail">
                <span>Email</span>
                <strong>{profile.email}</strong>
              </div>
              <div className="profile-detail">
                <span>Phone</span>
                <strong>{profile.phone}</strong>
              </div>
              <div className="profile-detail">
                <span>Role</span>
                <strong>{profile.role}</strong>
              </div>
            </div>
          ) : (
            <form className="profile-form" onSubmit={handleProfileSave} >
              <div className="profile-field">
                <label>Full Name</label>
                <input type="text" name="name" value={profile.name} onChange={handleProfileChange} required />
              </div>
              <div className="profile-field">
                <label>Email</label>
                <input type="email" name="email" value={profile.email}
                  onChange={handleProfileChange} required />
              </div>
              <div className="profile-field">
                <label>Phone</label>
                <input type="tel" name="phone" value={profile.phone}
                  onChange={handleProfileChange} required />
              </div>
              <div className="profile-field">
                <label>Role</label>
                <input type="text" name="role" value={profile.role} disabled />
              </div>
              <div className="profile-actions">
                <button type="submit" className="save-profile-button" > Save Changes </button>
                <button type="button" className="cancel-profile-button" onClick={() => setIsEditing(false)} > Cancel </button>
              </div>
            </form>
          )}
        </div>
        <div className="profile-section password-section">
          <div className="section-heading">
            <div>
              <h2>Security</h2>
              <p>Change your account password</p>
            </div>
            <button type="button" className="change-password-button" onClick={() => setShowPassword(!showPassword)} >
              {showPassword ? "Close" : "Change Password"}
            </button>
          </div>
          {showPassword && (
            <form className="password-form" onSubmit={handleChangePassword} >
              <div className="profile-field">
                <label>Current Password</label>
                <input type="password" name="currentPassword"
                  placeholder="Enter current password" value={passwordData.currentPassword}
                  onChange={handlePasswordChange} required />
              </div>
              <div className="profile-field">
                <label>New Password</label>
                <input type="password" name="newPassword"
                  placeholder="Enter new password" value={passwordData.newPassword}
                  onChange={handlePasswordChange} required />
              </div>
              <div className="profile-field">
                <label>Confirm Password</label>
                <input type="password" name="confirmPassword"
                  placeholder="Confirm new password" value={passwordData.confirmPassword}
                  onChange={handlePasswordChange} required />
              </div>
              <button type="submit" className="save-password-button" > Change Password </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
export default Profile;