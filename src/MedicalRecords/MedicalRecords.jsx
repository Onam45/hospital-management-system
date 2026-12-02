import React, { useState } from "react";
import "./MedicalRecords.css";

function MedicalRecords() {
  const [reportForm, setReportForm] = useState({ patientName: "", reportName: "", reportType: "Lab Report", file: null });
  const [uploadedReports, setUploadedReports] = useState([
    {
      id: 1, patient: "Rohan Kulkarni", reportName: "Blood Test", type: "Lab Report",
      date: "2026-09-27", fileName: "blood-test.pdf"
    },
    {
      id: 2, patient: "Sunita Deshmukh", reportName: "ECG Report", type: "Medical Report",
      date: "2026-09-26", fileName: "ecg-report.pdf"
    }
  ]);
  const [prescriptions] = useState([
    {
      id: 1, patient: "Rohan Kulkarni", doctor: "Dr. Vikram Shah", date: "2026-09-27",
      medicines: "Paracetamol, Azithromycin", dosage: "1 tablet twice daily"
    },
    {
      id: 2, patient: "Sunita Deshmukh", doctor: "Dr. Anjali Rao", date: "2026-09-26",
      medicines: "Vitamin D, Calcium", dosage: "1 tablet once daily"
    }
  ]);
  const [labReports] = useState([
    {
      id: 1, patient: "Rohan Kulkarni", test: "Complete Blood Count", date: "2026-09-27",
      result: "Normal", status: "Completed"
    },
    {
      id: 2, patient: "Sunita Deshmukh", test: "Blood Sugar", date: "2026-09-26",
      result: "110 mg/dL", status: "Completed"
    }
  ]);
  const [medicalHistory] = useState([
    {
      id: 1, patient: "Rohan Kulkarni", age: 32, bloodGroup: "B+", allergies: "None",
      previousDisease: "Seasonal allergy", treatment: "Medication"
    },
    {
      id: 2, patient: "Sunita Deshmukh", age: 45, bloodGroup: "O+", allergies: "Penicillin",
      previousDisease: "Hypertension", treatment: "Regular medication"
    }
  ]);
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setReportForm({
      ...reportForm, [name]: name === "file" ? files[0] : value
    });
  };
  const handleUpload = (e) => {
    e.preventDefault();
    if (
      !reportForm.patientName ||
      !reportForm.reportName ||
      !reportForm.file
    ) {
      alert("Please fill all report details.");
      return;
    }
    const newReport = {
      id: uploadedReports.length + 1, patient: reportForm.patientName, reportName: reportForm.reportName,
      type: reportForm.reportType, date: new Date().toISOString().split("T")[0], fileName: reportForm.file.name
    };
    setUploadedReports([newReport, ...uploadedReports]);
    setReportForm({ patientName: "", reportName: "", reportType: "Lab Report", file: null });
    document.getElementById("report-file").value = "";
    alert("Report uploaded successfully.");
  };
  return (
    <div className="medical-records-page">
      <div className="medical-heading">
        <div>
          <h1>Medical Records</h1>
          <p> Manage patient reports, prescriptions, lab reports and medical history. </p>
        </div>
      </div>
      <div className="medical-card">
        <div className="medical-card-heading">
          <div>
            <h2>Upload Reports</h2>
            <p> Upload and manage patient medical reports. </p>
          </div>
          <div className="medical-card-icon"> ↑ </div>
        </div>
        <form className="report-form" onSubmit={handleUpload} >
          <div className="medical-field">
            <label> Patient Name </label>
            <input type="text" name="patientName" placeholder="Enter patient name"
              value={reportForm.patientName} onChange={handleChange} />
          </div>
          <div className="medical-field">
            <label> Report Name </label>
            <input type="text" name="reportName" placeholder="Enter report name"
              value={reportForm.reportName} onChange={handleChange} />
          </div>
          <div className="medical-field">
            <label> Report Type </label>
            <select name="reportType" value={reportForm.reportType} onChange={handleChange} >
              <option value="Lab Report"> Lab Report </option>
              <option value="Medical Report"> Medical Report </option>
              <option value="Scan Report"> Scan Report </option>
              <option value="Other"> Other </option>
            </select>
          </div>
          <div className="medical-field">
            <label> Select Report </label>
            <input id="report-file" type="file" name="file" onChange={handleChange} />
          </div>
          <button type="submit" className="upload-report-button" > Upload Report </button>
        </form>
      </div>
      <div className="medical-card">
        <div className="section-heading">
          <div>
            <h2>Uploaded Reports</h2>
            <p> Recently uploaded medical documents. </p>
          </div>
          <span className="record-count">
            {uploadedReports.length} Reports
          </span>
        </div>
        <div className="medical-table-wrapper">
          <table className="medical-table">
            <thead>
              <tr>
                <th>PATIENT</th>
                <th>REPORT</th>
                <th>TYPE</th>
                <th>DATE</th>
                <th>FILE</th>
              </tr>
            </thead>
            <tbody>
              {uploadedReports.map((report) => (
                <tr key={report.id}>
                  <td> <strong> {report.patient} </strong> </td>
                  <td> {report.reportName} </td>
                  <td> {report.type} </td>
                  <td> {report.date} </td>
                  <td>
                    <span className="file-name"> 📄 {report.fileName} </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="medical-card">
        <div className="section-heading">
          <div>
            <h2>Prescription History</h2>
            <p> Previous prescriptions issued to patients. </p>
          </div>
          <div className="medical-section-icon"> Rx </div>
        </div>
        <div className="medical-table-wrapper">
          <table className="medical-table">
            <thead>
              <tr>
                <th>PATIENT</th>
                <th>DOCTOR</th>
                <th>DATE</th>
                <th>MEDICINES</th>
                <th>DOSAGE</th>
              </tr>
            </thead>
            <tbody>
              {prescriptions.map((prescription) => (
                <tr key={prescription.id}>
                  <td>
                    <strong>
                      {prescription.patient}
                    </strong>
                  </td>
                  <td> {prescription.doctor} </td>
                  <td> {prescription.date} </td>
                  <td> {prescription.medicines} </td>
                  <td> {prescription.dosage} </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="medical-card">
        <div className="section-heading">
          <div> <h2>Lab Reports</h2>
            <p> Patient laboratory test results. </p>
          </div>
          <div className="medical-section-icon"> 🧪 </div>
        </div>
        <div className="medical-table-wrapper">
          <table className="medical-table">
            <thead>
              <tr>
                <th>PATIENT</th>
                <th>TEST NAME</th>
                <th>DATE</th>
                <th>RESULT</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {labReports.map((report) => (
                <tr key={report.id}>
                  <td>
                    <strong> {report.patient} </strong>
                  </td>
                  <td> {report.test} </td>
                  <td> {report.date} </td>
                  <td> {report.result} </td>
                  <td>
                    <span className="completed-status">
                      {report.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="medical-card">
        <div className="section-heading">
          <div>
            <h2>Patient Medical History</h2>
            <p> Previous diseases, allergies and treatments. </p>
          </div>
          <div className="medical-section-icon"> ♡ </div>
        </div>
        <div className="medical-table-wrapper">
          <table className="medical-table">
            <thead>
              <tr>
                <th>PATIENT</th>
                <th>AGE</th>
                <th>BLOOD GROUP</th>
                <th>ALLERGIES</th>
                <th>PREVIOUS DISEASE</th>
                <th>TREATMENT</th>
              </tr>
            </thead>
            <tbody>
              {medicalHistory.map((patient) => (
                <tr key={patient.id}>
                  <td>
                    <strong> {patient.patient} </strong>
                  </td>
                  <td> {patient.age} </td>
                  <td> {patient.bloodGroup} </td>
                  <td> {patient.allergies} </td>
                  <td> {patient.previousDisease} </td>
                  <td> {patient.treatment} </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
export default MedicalRecords;