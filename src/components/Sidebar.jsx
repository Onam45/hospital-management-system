import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate("/");
  };
  return (
    <aside className="sidebar">
      <div className="logo-section">
        <div className="logo-icon">+</div>
        <div>
          <h2>Meridian Care</h2>
          <span>HOSPITAL ADMIN</span>
        </div>
      </div>
      <div className="menu-section">
        <p className="menu-title">General</p>
        <NavLink to="/overview" end className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        } >
          <span className="menu-icon">▦</span>
          <span>Overview</span>
        </NavLink>
        <p className="menu-title">Scheduling</p>
        <NavLink to="/book-appointment" className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        } >
          <span className="menu-icon">📅</span>
          <span>Book appointment</span>
        </NavLink>
        <NavLink to="/appointments" className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        } >
          <span className="menu-icon">◷</span>
          <span>Appointments</span>
          <b>2</b>
        </NavLink>
        <p className="menu-title">Records</p>
        <NavLink to="/patients" className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        } >
          <span className="menu-icon">♙</span>
          <span>Patients</span>
        </NavLink>
        <NavLink to="/doctors" className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        } >
          <span className="menu-icon">♡</span>
          <span>Doctors</span>
        </NavLink>
        <NavLink to="/departments" className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        } >
          <span className="menu-icon">♜</span>
          <span>Departments</span>
        </NavLink>
        <NavLink to="/medical-records" className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        } >
          <span className="menu-icon">📋</span>
          <span>Medical Records</span>
        </NavLink>
        <NavLink to="/reports" className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        } >
          <span className="menu-icon">📊</span>
          <span>Reports</span>
        </NavLink>
        <p className="menu-title">Finance</p>
        <NavLink to="/billing" className={({ isActive }) =>
          isActive ? "menu-link active" : "menu-link"
        } >
          <span className="menu-icon">▭</span>
          <span>Billing</span>
        </NavLink>
      </div>
      <div className="sidebar-user">
        <div className="avatar">TP</div>
        <div className="user-info">
          <strong>Tejaswini Patil</strong>
          <small>Hospital Admin</small>
        </div>
      </div>
    </aside>
  );
}
export default Sidebar;