import React, { useState } from "react";
import "./Overview.css";

export function Overview() {
  return (
    <div className="overview-page">
      <div className="overview-heading">
        <div>
          <h1>Good morning, Tejaswini</h1>
          <p>Here's what's happening at the hospital today.</p>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">▣</div>
          <h2>1</h2>
          <p>Appointments today</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⌁</div>
          <h2>2</h2>
          <p>Active appointments</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">♧</div>
          <h2>3</h2>
          <p>Registered patients</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">♡</div>
          <h2>4</h2>
          <p>Doctors on staff</p>
        </div>
      </div>
      <div className="overview-charts">
        <div className="overview-card">
          <h3>Appointments this week</h3>
          <p className="sub-text"> Booked visits by day, last 7 days </p>
          <div className="bar-chart">
            <div>
              <span></span>
              <label>Mon</label>
            </div>
            <div>
              <span></span>
              <label>Tue</label>
            </div>
            <div>
              <span></span>
              <label>Wed</label>
            </div>
            <div>
              <span></span>
              <label>Thu</label>
            </div>
            <div>
              <span></span>
              <label>Fri</label>
            </div>
            <div>
              <span></span>
              <label>Sat</label>
            </div>
            <div>
              <span className="sun-bar"></span>
              <label>Sun</label>
            </div>
          </div>
        </div>
        <div className="overview-card">
          <h3>By department</h3>
          <p className="sub-text"> Active appointments per specialty </p>
          <div className="donut-area">
            <div className="donut-chart"></div>
            <div className="donut-legend">
              <p>
                <span className="legend-dot teal"></span>
                Cardiology (1)
              </p>
              <p>
                <span className="legend-dot navy"></span>
                General Medicine (1)
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="recent-card">
        <h3>Recent bookings</h3>
        <div className="booking-row">
          <span> Rohan Kulkarni → Dr. Vikram Shah </span>
          <span> 2026-09-27 · 11:00 AM </span>
        </div>
        <div className="booking-row">
          <span> Sunita Deshmukh → Dr. Anjali Rao </span>
          <span> 2026-09-27 · 10:00 AM </span>
        </div>
      </div>
      <div className="dashboard-bottom">
        <div className="dashboard-info-card">
          <div className="dashboard-card-heading">
            <div>
              <h3>Revenue Overview</h3>
              <p>Hospital revenue summary</p>
            </div>
            <div className="dashboard-card-icon"> ₹ </div>
          </div>
          <div className="revenue-list">
            <div className="revenue-item">
              <span>Today's Revenue</span>
              <strong>₹25,000</strong>
            </div>
            <div className="revenue-item">
              <span>This Week</span>
              <strong>₹1,45,000</strong>
            </div>
            <div className="revenue-item">
              <span>This Month</span>
              <strong>₹5,80,000</strong>
            </div>
          </div>
        </div>
        <div className="dashboard-info-card">
          <div className="dashboard-card-heading">
            <div>
              <h3>Notifications</h3>
              <p>Recent hospital notifications</p>
            </div>
            <div className="dashboard-card-icon"> 🔔 </div>
          </div>
          <div className="notification-list">
            <div className="notification-item">
              <span className="notification-icon"> 🔔 </span>
              <div>
                <strong>New appointment booked</strong>
                <p> Rohan booked an appointment with Dr. Vikram Shah. </p>
              </div>
            </div> <div className="notification-item">
              <span className="notification-icon"> 👤 </span>
              <div>
                <strong>New patient registered</strong>
                <p> Sunita Deshmukh registered as a new patient. </p>
              </div>
            </div>
            <div className="notification-item">
              <span className="notification-icon"> 📅 </span>
              <div>
                <strong>Appointment reminder</strong>
                <p> Upcoming appointment with Dr. Anjali Rao. </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BookAppointment() {
  const [selectedDoctor, setSelectedDoctor] =
    useState("Dr. Anjali Rao — Cardiology");
  const [selectedDate, setSelectedDate] =
    useState("Fri, Sep 11");
  const [bookedSlot, setBookedSlot] =
    useState("10:00 AM");
  const slots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM"];

  return (
    <div className="appointment-page">
      <div className="page-heading-row">
        <div>
          <h1>Book an appointment</h1>
          <p> Pick a doctor and an open slot to schedule a visit. </p>
        </div>
      </div>
      <div className="appointment-controls">
        <select value={selectedDoctor} onChange={(e) => setSelectedDoctor(e.target.value)} >
          <option> Dr. Anjali Rao — Cardiology </option>
          <option> Dr. Jethalal Gadha — Cardiology </option>
          <option> Dr. Mahadevi Bhide — Orthopedic </option>
          <option> Dr. Daya Gadha — General Medicin </option>
        </select>
        <button onClick={() => setSelectedDate("Thu, Sep 10")} > ← </button>
        <strong> {selectedDate} </strong>
        <button onClick={() => setSelectedDate("Sat, Sep 12")} > → </button>
        <button onClick={() => setSelectedDate("Fri, Sep 11")} > Today </button>
      </div>
      <div className="appointment-info">
        <span> Consultation fee: ₹800 </span>
        <span> Hours: 9:00 AM – 4:00 PM </span>
      </div>
      <div className="slots-container">
        {slots.map((slot) => {
          const isBooked = slot === bookedSlot;
          return (
            <div key={slot} className={isBooked
              ? "time-slot booked"
              : "time-slot"
            } >
              <div>
                <strong> {slot} </strong>
                {isBooked && (<small> Booked </small>
                )}
              </div>
              {isBooked ? (
                <span className="dash"> — </span>
              ) : (
                <button className="slot-book-button" onClick={() => {
                  setBookedSlot(slot);
                  alert(`${slot} appointment booked successfully!`);
                }} > Book </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
export function Appointments() {
  const [filter, setFilter] = useState("All statuses");
  const [rows, setRows] = useState([
    {
      id: 1, patient: "Rohan Kulkarni", doctor: "Dr. Vikram Shah", date: "2026-09-27 · 11:00 AM",
      reason: "Fever, cold", status: "booked"
    },
    {
      id: 2, patient: "Sunita Deshmukh", doctor: "Dr. Anjali Rao", date: "2026-09-27 · 10:00 AM",
      reason: "Routine checkup", status: "booked"
    }
  ]);
  const cancelAppointment = (id) => {
    setRows(rows.map((row) => row.id === id ? { ...row, status: "cancelled" }
      : row
    )
    );
  };
  const filteredRows = filter === "All statuses" ? rows : rows.filter(
    (row) => row.status === filter.toLowerCase()
  );
  return (
    <div className="appointments-page">
      <div className="page-heading-row">
        <div>
          <h1> Appointments </h1>
        </div>
        <p> All scheduled, completed, and cancelled visits. </p>
      </div>
      <div className="filter-row">
        <select value={filter} onChange={(e) => setFilter(e.target.value)} >
          <option> All statuses </option>
          <option> Booked </option>
          <option> Cancelled </option>
        </select>
      </div>
      <div className="appointments-table-card">
        <table>
          <thead>
            <tr>
              <th>PATIENT</th>
              <th>DOCTOR</th>
              <th>DATE & TIME</th>
              <th>REASON</th>
              <th>STATUS</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row) => (
              <tr key={row.id}>
                <td>
                  <strong>  {row.patient} </strong>
                </td>
                <td> {row.doctor} </td>
                <td> {row.date} </td>
                <td> {row.reason} </td>
                <td>
                  <span className={row.status === "booked"
                    ? "status booked-status"
                    : "status cancelled-status"
                  }>
                    {row.status}
                  </span>
                </td>
                <td>
                  {row.status === "booked" && (
                    <button className="cancel-button" onClick={() => cancelAppointment(row.id)
                    } > Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default Overview;