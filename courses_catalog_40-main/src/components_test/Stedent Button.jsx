function StudentButton(){
    function showStudent(name){
        console.log("Student:",name);
    }

    return (
        <button onClick={
                    ()=>showStudent("Anna")
                }>Show Student</button>
    );
}

export default StudentButton;