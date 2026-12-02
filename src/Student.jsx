import React ,{ useState} from "react"; 


function Student(){
    const [student, setStudent] = useState ({
        name :"",
        email:"",
        mobile :"",
    });

    const handleChange =(e) => {
        setStudent ({
            student, [e.target.name] : e.target.value,
        });

    }

    const handleSubmit =(e) => {
        e.preventDefault();

        console.log(student);
        alert("Student Addes Successfully...!");

        setStudent ({
            name :"",
            email : "",
            mobile : "",
        });
    }
    return (
        <div className ="student-page">
            <div className ="student-card">
                <div classname ="student-header">
                    <h2>Add Student</h2>
                    <p>Enetr student details</p>

                </div>
                <form onSubmit={handleSubmit}>
                    <div className = "form-group">
                        <lable>Name</lable>
                        <input type="text" name ="name" placeholder="Enter student name"
                        value={student.name} onChange={handleChange}required />


                    </div>

                     <div className = "form-group">
                        <lable>Email</lable>
                        <input type="email" name ="email" placeholder="Enter student email"
                        value={student.email} onChange={handleChange}required />


                    </div>

                     <div className = "form-group">
                        <lable>Mobile no</lable>
                        <input type="phone" name ="mobile" placeholder="Enter student mobile no"
                        value={student.mobile} onChange={handleChange}required />


                    </div>

                    <button type="submit" className="student-btn">
                        Add Student
                    </button>


                </form>
            </div>
        </div>
    )
}

export default Student;