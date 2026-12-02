import React, { useState } from "react";
import "./Reports.css";

function Reports() {
  const [selectedReport, setSelectedReport] = useState("");
  const handleViewReport = (reportName) => {
    setSelectedReport(reportName);
  };
  return (
    <div className="reports-page">
      <div className="reports-heading">
        <h1>Reports</h1>
        <p> View and manage hospital reports. </p>
      </div>
      <div className="reports-grid">
        <div className="report-card">
          <div className="report-icon"> 📅 </div>
          <div>
            <h2>Daily Reports</h2>
            <p> View daily appointments and hospital activities. </p>
            <button className="report-button" onClick={() => handleViewReport("Daily Reports")} > View Report </button>
          </div>
        </div>
        <div className="report-card">
          <div className="report-icon"> 📊
          </div>
          <div>
            <h2>Monthly Reports</h2>
            <p> View monthly hospital activities and performance. </p>
            <button className="report-button" onClick={() => handleViewReport("Monthly Reports")} > View Report </button>
          </div>
        </div>
        <div className="report-card">
          <div className="report-icon"> ₹ </div>
          <div>
            <h2>Revenue Reports</h2>
            <p> View hospital revenue and payment details. </p>
            <button className="report-button" onClick={() => handleViewReport("Revenue Reports")} > View Report </button>
          </div>
        </div>
        <div className="report-card">
          <div className="report-icon"> 👤 </div>
          <div>
            <h2>Patient Reports</h2>
            <p> View patient registration and patient information. </p>
            <button className="report-button" onClick={() => handleViewReport("Patient Reports")} > View Report </button>
          </div>
        </div>
        <div className="report-card">
          <div className="report-icon"> 👨‍⚕️
          </div>
          <div>
            <h2>Doctor Reports</h2>
            <p> View doctor details and appointment information. </p>
            <button className="report-button" onClick={() => handleViewReport("Doctor Reports")} > View Report </button>
          </div>
        </div>
      </div>
      {selectedReport && (
        <div className="selected-report">
          <div className="selected-report-heading">
            <div>
              <h2>{selectedReport}</h2>
              <p> Report details </p>
            </div>
            <button className="close-report" onClick={() => setSelectedReport("")} > × </button>
          </div>
          {selectedReport === "Daily Reports" && (
            <div className="report-details-grid">
              <div className="detail-box">
                <span>Today's Appointments</span>
                <strong>2</strong>
              </div>
              <div className="detail-box">
                <span>New Patients</span>
                <strong>3</strong>
              </div>
              <div className="detail-box">
                <span>Available Doctors</span>
                <strong>4</strong>
              </div>
              <div className="detail-box">
                <span>Completed Appointments</span>
                <strong>2</strong>
              </div>
            </div>
          )}
          {selectedReport === "Monthly Reports" && (
            <div className="report-details-grid">
              <div className="detail-box">
                <span>Total Appointments</span>
                <strong>48</strong>
              </div>
              <div className="detail-box">
                <span>New Patients</span>
                <strong>32</strong>
              </div>
              <div className="detail-box">
                <span>Doctors</span>
                <strong>4</strong>
              </div>
              <div className="detail-box">
                <span>Completed Appointments</span>
                <strong>43</strong>
              </div>
            </div>
          )}
          {selectedReport === "Revenue Reports" && (
            <div className="report-details-grid">
              <div className="detail-box">
                <span>Today's Revenue</span>
                <strong>₹8,500</strong>
              </div>
              <div className="detail-box">
                <span>This Month</span>
                <strong>₹2,00,000</strong>
              </div>
              <div className="detail-box">
                <span>Paid Bills</span>
                <strong>45</strong>
              </div>
              <div className="detail-box">
                <span>Pending Bills</span>
                <strong>5</strong>
              </div>
            </div>
          )}
          {selectedReport === "Patient Reports" && (
            <div className="report-details-grid">
              <div className="detail-box">
                <span>Total Patients</span>
                <strong>3</strong>
              </div>
              <div className="detail-box">
                <span>New Patients</span>
                <strong>3</strong>
              </div>
              <div className="detail-box">
                <span>Male Patients</span>
                <strong>1</strong>
              </div>
              <div className="detail-box">
                <span>Female Patients</span>
                <strong>2</strong>
              </div>
            </div>
          )}
          {selectedReport === "Doctor Reports" && (
            <div className="report-details-grid">
              <div className="detail-box">
                <span>Total Doctors</span>
                <strong>4</strong>
              </div>
              <div className="detail-box">
                <span>Available Doctors</span>
                <strong>4</strong>
              </div>
              <div className="detail-box">
                <span>Appointments</span>
                <strong>2</strong>
              </div>
              <div className="detail-box">
                <span>Departments</span>
                <strong>4</strong>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
export default Reports;