import StudyStatus from "./StatusBage.jsx";

function StudentCard({ student, onDelete, onToggleStatus }) {
    return (
        <div className="student-card">
            <div className="card-header">
                <h3>{student.name}</h3>
                <StudyStatus isActive={student.isActive} age={student.age} />
            </div>
            <p>Возраст: {student.age}</p>
            <p>Группа: {student.group}</p>

            {student.age < 18 && (
                <p className="student-warning">Несовершеннолетний студент</p>
            )}

            <div className="student-actions">
                <button className="btn btn-status"
                onClick={()=> onToggleStatus(student.id)}
                > Изменить статус
                </button>

            </div>

                <button className="btn btn-delete"
                        onClick={()=> onDelete(student.id)}
                > Удалить
                </button>
        </div>
    );
}

export default StudentCard;