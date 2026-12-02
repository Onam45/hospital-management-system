import React, { useEffect, useState } from "react";
import axios from "axios";
import "./DepartmentManagement.css";

const API_URL = "http://localhost:2026/api/depart";

function Department() {
  const [departments, setDepartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ departmentName: "", floor: "", description: "", });
  const demoDepartments = [
    { departmentId: 1, departmentName: "Cardiology", floor: "2nd Floor", doctors: 1, description: "Heart & vascular care, ECG and stress testing.", },
    { departmentId: 2, departmentName: "General Medicine", floor: "1st Floor", doctors: 1, description: "Primary care, walk-ins, and general checkups.", },
    { departmentId: 3, departmentName: "Pediatrics", floor: "3rd Floor", doctors: 1, description: "Care for infants, children, and adolescents.", },
    { departmentId: 4, departmentName: "Orthopedics", floor: "1st Floor", doctors: 1, description: "Bones, joints, and sports injury care.", },
  ];

  useEffect(() => {
    getDepartments();
  }, []);

  const getDepartments = async () => {
    try {
      const response = await axios.get(`${API_URL}/getAlldepart`);
      if (Array.isArray(response.data) && response.data.length > 0) {
        const formattedDepartments = response.data.map((item) => ({
          ...item, floor: item.floor || "-", doctors: item.doctors ?? 1,
          description: item.description || "Department information available.",
        }));
        setDepartments(formattedDepartments);
      } else {
        setDepartments(demoDepartments);
      }
    } catch (error) {
      console.error("Department API Error:", error);
      setDepartments(demoDepartments);
    }
  };
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleAddDepartment = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        departmentName: formData.departmentName,
        floor: formData.floor,
        description: formData.description,
      };
      await axios.post(`${API_URL}/createdepart`, payload);
      alert("Department added successfully");
      setShowModal(false);
      setFormData({ departmentName: "", floor: "", description: "", });
      getDepartments();
    } catch (error) {
      console.error("Add Department Error:", error);
      console.error("Status:", error.response?.status);
      console.error("Backend Response:", error.response?.data);
      alert("Department add failed. Check Console.");
    }
  };
  return (
    <div className="department-page">
      <div className="department-top">
        <div>
          <h1>Departments</h1>
          <p>Hospital wards and units.</p>
        </div>
        <button className="add-department-btn" onClick={() => setShowModal(true)} >
          + Add department
        </button>
      </div>
      <div className="department-grid">
        {departments.map((department) => (
          <div className="department-card" key={department.departmentId} >
            <div className="department-card-top">
              <div className="department-icon">+</div>
              <div>
                <h3>{department.departmentName}</h3>
                <p>{department.floor}</p>
              </div>
            </div>
            <div className="department-doctor-count">
              {department.doctors} doctor
              {department.doctors !== 1 ? "s" : ""}
            </div>
            <div className="department-description">
              {department.description}
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="modal-overlay">
          <div className="department-modal">
            <div className="modal-header">
              <h2>Add department</h2>
              <button className="close-btn" onClick={() => setShowModal(false)} > × </button>
            </div>
            <form onSubmit={handleAddDepartment}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" name="departmentName" value={formData.departmentName} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Floor</label>
                <input type="text" name="floor" placeholder="e.g. 2nd Floor" value={formData.floor} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea name="description" value={formData.description} onChange={handleChange}
                  placeholder="Enter department description" rows="4" />
              </div>
              <div className="modal-footer">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)} > Cancel </button>
                <button type="submit" className="save-btn"> Add department </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
export default Department;