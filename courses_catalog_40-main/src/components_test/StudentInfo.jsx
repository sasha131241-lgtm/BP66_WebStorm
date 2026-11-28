import {useState} from "react";

function StudentInfo(){
    const [student,setStudent] = useState({
        name:"Anna",
        age: 20,
        group:"React Basics",
    });

    // function increaseAge(){ //Error
    //     student.age +=1;
    //     setStudent(student);
    // }

    function increaseAge() {
        setStudent((prevStudent) => ({
            ...prevStudent, age: prevStudent.age + 1}))
    }

    function changeName() {
        setStudent((prevStudent) =>({
            ...prevStudent,name:"Vasya"
            })
        );
    }

    function changeGroup() {
        setStudent((prevStudent) =>({
            ...prevStudent,group: "Python",
            })
        );
    }


    return (
        <div>
            <h2>{student.name}</h2>
            <p>age: {student.age}</p>
            <p>group: {student.group}</p>
            <button onClick={increaseAge}>Increase Age</button>
             <button onClick={changeName}>Change Name</button>
             <button onClick={changeGroup}>Change Age</button>
        </div>
    )
}

export default StudentInfo;