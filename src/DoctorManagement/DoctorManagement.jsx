import React, { useEffect, useState } from "react";
import axios from "axios";
import "./DoctorManagement.css";

const API_URL = "http://localhost:2026/api/doctor";
const CREATE_URL = "http://localhost:2026/api/doctor/createdoctor";

function Doctor() {
  const [doctors, setDoctors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ doctorName: "", specialization: "", consultationFee: "", phoneno: "", email: "", workingDays: [], startHour: 9, endHour: 16, });
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun",];
  const demoDoctors = [{
    doctorId: 1, doctorName: "Dr. Anjali Rao", specialization: "Cardiology",
    consultationFee: 800, phoneno: "+91 90210 11111", email: "anjali.rao@mail.com",
    workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri"], startHour: 9, endHour: 16, upcoming: 1,
  },
  {
    doctorId: 2, doctorName: "Dr. Vikram Shah", specialization: "General Medicine", consultationFee: 500,
    phoneno: "+91 90210 22222", email: "vikram.shah@mail.com", workingDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    startHour: 10, endHour: 18, upcoming: 1,
  },
  {
    doctorId: 3, doctorName: "Dr. Priya Nair", specialization: "Pediatrics", consultationFee: 600,
    phoneno: "+91 90210 33333", email: "priya.nair@mail.com", workingDays: ["Mon", "Wed", "Fri"],
    startHour: 9, endHour: 14, upcoming: 0,
  },
  {
    doctorId: 4, doctorName: "Dr. Karan Mehta", specialization: "Orthopedics", consultationFee: 750,
    phoneno: "+91 90210 44444", email: "karan.mehta@mail.com", workingDays: ["Tue", "Thu", "Sat"], startHour: 11,
    endHour: 17, upcoming: 0,
  },];

  useEffect(() => {
    getDoctors();
  }, []);

  const getDoctors = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/getAlldoctor`
      );
      console.log("Doctor GET Response:", response.data);
      if (
        Array.isArray(response.data) &&
        response.data.length > 0
      ) {
        const formattedDoctors = response.data.map(
          (doctor) => ({
            ...doctor,
            doctorName: doctor.doctorName || "Doctor",
            specialization: doctor.specialization || doctor.speciality || "-",

            consultationFee: doctor.consultationFee ?? doctor.fee ?? 0,

            phoneno: doctor.phoneno || doctor.phone || "",

            email: doctor.email || "",

            workingDays: Array.isArray(doctor.workingDays)
              ? doctor.workingDays
              : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],

            startHour: doctor.startHour ?? 9,
            endHour: doctor.endHour ?? 16,
            upcoming: doctor.upcoming ?? 0,
          })
        );

        setDoctors(formattedDoctors);
      } else {
        setDoctors(demoDoctors);
      }
    } catch (error) {
      console.error(
        "Doctor GET API Error:",
        error
      );
      setDoctors(demoDoctors);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value, }));
  };

  const handleDayChange = (day) => {
    setFormData((prev) => {
      const alreadySelected =
        prev.workingDays.includes(day);
      if (alreadySelected) {
        return {
          ...prev, workingDays: prev.workingDays.filter((item) => item !== day),
        };
      }

      return {
        ...prev, workingDays: [...prev.workingDays, day,],
      };
    });
  };

  const formatHour = (hour) => {
    const h = Number(hour);

    if (Number.isNaN(h)) { return "-"; }
    if (h === 0) { return "12:00 AM"; }
    if (h < 12) { return `${h}:00 AM`; }
    if (h === 12) { return "12:00 PM"; }
    return `${h - 12}:00 PM`;
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();

    if (Number(formData.startHour) > Number(formData.endHour)) {
      alert("Start hour should be less than End hour.");
      return;
    } try {
      const payload = {
        doctorName: formData.doctorName, specialization: formData.specialization,
        consultationFee: Number(formData.consultationFee),
        phoneno: formData.phoneno,
        email: formData.email,
        workingDays: formData.workingDays,
        startHour: Number(formData.startHour),
        endHour: Number(formData.endHour),
      };
      console.log("Doctor POST Payload:", payload);
      await axios.post(CREATE_URL, payload);
      alert("Doctor added successfully");
      setShowModal(false);
      setFormData({ doctorName: "", specialization: "", consultationFee: "", phoneno: "", email: "", workingDays: [], startHour: 9, endHour: 16, });
      getDoctors();
    }
    catch (error) {
      console.error("Doctor POST API Error:", error);
      console.error("Backend Error Response:", error.response?.data);
      alert("Doctor add failed. Please check DoctorController POST API.");
    }
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="doctor-page">
      <div className="doctor-top">
        <div>
          <h1>Doctors</h1>
          <p> Staff schedules and specialties. </p>
        </div>
        <button className="add-doctor-btn" onClick={() => setShowModal(true)}> + Add doctor </button>
      </div>
      <div className="doctor-grid">
        {doctors.map((doctor) => (
          <div className="doctor-card" key={doctor.doctorId}>
            <div className="doctor-card-top">
              <div className="doctor-avatar">
                {doctor.doctorName?.replace("Dr. ", "").split(" ").map(
                  (word) => word[0]).join("").slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h3>{doctor.doctorName}</h3>
                <p> {doctor.specialization} </p>
              </div>
            </div>
            <div className="doctor-info">
              <p>
                <strong> ₹{doctor.consultationFee}
                </strong>{" "}
                consultation
              </p>
              <p>
                {formatHour(doctor.startHour)}{" "} –{" "}
                {formatHour(doctor.endHour)}
              </p>
              <p>
                <span className="doctor-label"> Works:
                </span>{" "} {doctor.workingDays?.join(", ")}
              </p>
            </div>
            <div className="doctor-bottom">
              {doctor.upcoming ?? 0}{" "} upcoming appointments
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="doctor-modal">
            <div className="modal-header">
              <h2> Add doctor </h2>
              <button type="button" className="close-btn" onClick={closeModal} > ×
              </button>
            </div>
            <form onSubmit={handleAddDoctor} >
              <div className="form-group">
                <label> Name </label>
                <input type="text" name="doctorName" value={formData.doctorName}
                  onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label> Specialty </label>
                <input type="text" name="specialization" value={formData.specialization}
                  onChange={handleChange} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label> Consultation fee (₹) </label>
                  <input type="number" name="consultationFee" min="0" value={formData.consultationFee}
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
                <input type="email" name="email" value={formData.email}
                  onChange={handleChange} />
              </div>
              <div className="form-group">
                <label> Working days </label>
                <div className="days-container">
                  {days.map((day) => (
                    <label className="day-option" key={day} >
                      <input type="checkbox" checked={formData.workingDays.includes(day)}
                        onChange={() => handleDayChange(day)} />
                      <span> {day} </span>
                    </label>
                  )
                  )}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label> Start hour (0-23) </label>
                  <input type="number" name="startHour" min="0" max="23"
                    value={formData.startHour}
                    onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label> End hour (0-23) </label>
                  <input type="number" name="endHour" min="0" max="23"
                    value={formData.endHour}
                    onChange={handleChange} required />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="cancel-btn" onClick={closeModal} > Cancel </button>
                <button type="submit" className="save-btn" > Add doctor </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
export default Doctor;