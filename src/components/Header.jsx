import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const titles = {
    "/overview": "Overview",
    "/book-appointment": "Book Appointment",
    "/appointments": "Appointments",
    "/patients": "Patients",
    "/doctors": "Doctors",
    "/departments": "Departments",
    "/billing": "Billing",
    "/medical-records": "Medical Records",
    "/reports": "Reports",
    "/profile": "Profile Management"
  };

  const title = titles[location.pathname] || "Overview";
  const handleProfileClick = () => { navigate("/profile"); };
  const handleLogout = () => { navigate("/"); };
  return (
    <header className="top-header">
      <h2>{title}</h2>
      <div className="header-right">
        <div className="search-box">
          <span>⌕</span>
          <input type="text" placeholder="Search patients, doctors..." />
        </div>
        <div className="notification"> ♧
          <span>2</span>
        </div>
        <button type="button" onClick={handleProfileClick} className="profile-button" >
          <div className="avatar"> TP </div>
          <div className="profile-info">
            <strong>Tejaswini Patil</strong>
            <small>Administrator</small>
          </div>
        </button>
        <button type="button" onClick={handleLogout} className="header-logout" > Logout </button>
      </div>
    </header>
  );
}
export default Header;