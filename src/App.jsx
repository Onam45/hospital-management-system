import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Components/Layout";
import Login from "./Authentication/Login";
import ForgotPassword from "./Authentication/ForgotPassword";
import Overview, { BookAppointment, Appointments } from "./Overview/Overview";
import PatientManagement from "./PatientManagement/PatientManagement";
import DoctorManagement from "./DoctorManagement/DoctorManagement";
import DepartmentManagement from "./DepartmentManagement/DepartmentManagement";
import Billing from "./Billing/Billing";
import MedicalRecords from "./MedicalRecords/MedicalRecords";
import Reports from "./Reports/Reports";
import Profile from "./Profile/Profile";

function App() {
  return (   
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route element={<Layout />}>
          <Route path="/overview" element={<Overview />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/patients" element={<PatientManagement />} />
          <Route path="/doctors" element={<DoctorManagement />} />
          <Route path="/departments" element={<DepartmentManagement />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/medical-records" element={<MedicalRecords />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;