import React, { useEffect, useState } from "react";
import axios from "axios";
import "./PatientManagement.css";

const API_URL = "http://localhost:2026/api/patient";

function PatientManagement() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    patientName: "", age: "", phoneno: "",
    email: "", bloodGroup: "", gender: "Female",
  });
  const demoPatients = [  
    {
      patientId: 1, patientName: "Sunita Deshmukh", age: 42, gender: "Female", bloodGroup: "B+",
      phoneno: "9021012121", email: "sunita.d@mail.com", reports: 1,
    },
    {
      patientId: 2, patientName: "Rohan Kulkarni", age: 29, gender: "Male", bloodGroup: "O+",
      phoneno: "9021023232", email: "rohan.k@mail.com", reports: 0,
    },
    {
      patientId: 3, patientName: "Meera Joshi", age: 65, gender: "Female", bloodGroup: "A-",
      phoneno: "9021034343", email: "meera.j@mail.com", reports: 0,
    },
  ];

  useEffect(() => {
    getPatients();
  }, []);

  const getPatients = async () => {
    try {
      const response = await axios.get(`${API_URL}/getAllpatient`);
      console.log("Patient API Response:", response.data);
      if (Array.isArray(response.data) && response.data.length > 0) {
        const formattedData = response.data
          .map((item, index) => ({
            patientId: item.id ?? index + 1,
            patientName: item.name ?? "",
            age: item.age ?? "",
            gender: item.gender ?? "Female",
            bloodGroup: item.bloodgroup ?? "-",
            phoneno: item.mobileno ?? "",
            email: item.email ?? "",
            reports: item.reports ?? 0,
          }))
          .filter((item) => item.patientName !== "");
        if (formattedData.length > 0) {
          setPatients(formattedData);
        } else {
          setPatients(demoPatients);
        }
      } else {
        setPatients(demoPatients);
      }
    } catch (error) {
      console.error("Patient API Error:", error);
      setPatients(demoPatients);
    }
  };
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value, });
  };
  const handleAddPatient = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.patientName,
        age: Number(formData.age),
        mobileno: Number(formData.phoneno.replace(/\D/g, "")),
        email: formData.email,
        gender: formData.gender,
        address: "",
        bloodgroup: formData.bloodGroup,
      };
      console.log("Sending Patient:", payload);
      const response = await axios.post(`${API_URL}/createpatient`, payload);
      console.log("Added Patient Response:", response.data);
      alert("Patient added successfully");
      setShowModal(false);
      setFormData({ patientName: "", age: "", phoneno: "", email: "", bloodGroup: "", gender: "Female", });
      await getPatients();
    } catch (error) {
      console.error("Add Patient Error:", error.response?.data || error);
      alert("Patient add failed");
    }
  };
  const filteredPatients = patients.filter((patient) =>
    patient.patientName?.toLowerCase()
      .includes(search.toLowerCase())
  );
  return (
    <div className="patient-page">
      <div className="patient-heading">
        <h1>Patients</h1>
        <p> Patient records and contact details. </p>
      </div>
      <div className="patient-toolbar">
        <div className="patient-search">
          <span className="search-icon"> ⌕ </span>
          <input type="text" placeholder="Search patients" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <button className="add-patient-btn" onClick={() => setShowModal(true)} > + Add patient </button>
      </div>
      <div className="patient-grid">
        {filteredPatients.map((patient) => (
          <div className="patient-card" key={patient.patientId} >
            <h3> {patient.patientName} </h3>
            <p className="patient-details">
              {patient.age} yrs · {patient.gender} ·{" "}
              {patient.bloodGroup || "-"}
            </p>
            <p className="patient-phone">
              <span>☎</span>
              {patient.phoneno}
            </p>
            <p className="patient-email">
              <span>✉</span>
              {patient.email}
            </p>
            <button className="reports-btn">
              Reports ({patient.reports ?? 0})
            </button>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="modal-overlay">
          <div className="patient-modal">
            <div className="modal-header">
              <h2> Add patient </h2>
              <button type="button" className="close-btn" onClick={() => setShowModal(false)} > × </button>
            </div>
            <form onSubmit={handleAddPatient}>
              <div className="form-group">
                <label> Name </label>
                <input type="text" name="patientName" value={formData.patientName}
                  onChange={handleChange} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label> Age </label>
                  <input type="number" name="age" value={formData.age}
                    onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label> Phone </label>
                  <input type="text" name="phoneno" value={formData.phoneno}
                    onChange={handleChange} required />
                </div>
              </div>
              <div className="form-group">
                <label> Email </label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label> Blood Group </label>
                  <input type="text" name="bloodGroup" placeholder="e.g. B+" value={formData.bloodGroup} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label> Gender </label>
                  <select name="gender" value={formData.gender} onChange={handleChange} >
                    <option value="Female"> Female </option>
                    <option value="Male"> Male </option>
                    <option value="Other"> Other </option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)} > Cancel </button>
                <button type="submit" className="save-btn" > Add patient </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
export default PatientManagement;