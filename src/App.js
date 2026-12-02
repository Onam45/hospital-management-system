import logo from './logo.svg';
import './App.css';
import DoctorManagement from './DoctorManagement/DoctorManagement.jsx';
import Overview from "./Overview.jsx";
import PatientManagement from "./PatientManagement/PatientManagement.jsx";
import DepartmentManagement from "./DepartmentManagement/DepartmentManagement.jsx";
function App() {
  return (
   <div>
     {/* <DoctorManagement />  */}
      <PatientManagement/> 
     {/* < DepartmentManagement /> */}
     
     <Overview />
   </div>



  );
}

export default App;
