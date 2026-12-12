import {useState} from "react";
import Header from "./components/Header";
import StudentsList from "./components/StudentList";
import StudentStatistics from "./components/StudentStatistics.jsx";
import Footer from "./components/Footer";
import {initialstudents} from "./data/students";
import "./App.css";

function App() {

    const [students, setStudents] = useState(initialtudents);

    function addStudent(student) {
        const newStudent = {
            id: crypto.randomUUID(),
            name: "New Student",
            age: 20,
            group: "React",
            isActive: true,
        };
        setStudents((previousStudents) =>
            [...previousStudents, newStudent]);
    }

    function deleteStudent(id) {
        setStudents((previousStudents) =>
            previousStudents.filter(student => student.id !== id));
    }

    function toggleStudentStatus(id) {
        setStudents((previousStudents) => {
                previousStudents.map((student) => {
                    if (student.id !== id) {
                        return {
                            ...student,
                            isActive: !student.isActive,
                        };
                    }
                    return student;
                })
            }
        )
    }

    function clearStudents() {
        setStudents([]);
    }

    const studentCount = students.length;
    const activeCount = students.filter(
        student => student.isActive
    ).length;

    return (
        <div className = "app-container">
      <Header/>
      <main>
        <StudentsList students = {students}/>
      </main>
      <Footer/>
    </div>
    );
}

export default App;