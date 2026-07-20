import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import StudentTable from "../../StudentTable/StudentTable";
import "./Student.css";
import api from "../../../api/api";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading,setLoading] = useState(true);
  const [search, setSearch] = useState("");
  
 
  
  async function fetchStudent(){
    try{
      setLoading(true)
      const response= await api.get("/students");
      setStudents(response.data.students);
    }catch(error){
      console.log(error)
    }
    finally{
      setLoading(false);
    }
    
  };
   useEffect(()=>{
    fetchStudent();
  },[])

  function deleteStudent(id) {

        const updatedStudents = students.filter(
            (student) => student.id !== id
        );

        setStudents(updatedStudents);

        localStorage.setItem(
            "students",
            JSON.stringify(updatedStudents)
        );
    }

    const filteredStudents = students.filter((student) =>
        student.studentName.toLowerCase().includes(search.toLowerCase()) ||
        student.rollNo.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase()) ||
        student.branch.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return <h2>Loading....</h2>;
    }

    return (
        <div className="student-page">

            <h1>Student Management</h1>

            <p>Manage all registered students here.</p>

            <div className="student-header">

                <Link to="/Register">
                    <button className="add-btn">
                        Add New Student
                    </button>
                </Link>

                <input
                    type="text"
                    placeholder="🔍 Search Student..."
                    className="search-bar"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <StudentTable
                students={students}
                deleteStudent={deleteStudent}
            />

        </div>
    );
}

export default Students;