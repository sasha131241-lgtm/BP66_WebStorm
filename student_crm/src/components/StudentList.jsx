import StudentCard from "./StudentCard";

// Компанент получает массив students.
// onDelete onToggleStatus
// Кго задача- отображать список студентов

function StudentsList({ students,onDelete, onToggleStatus }) {
    // 6. Сообщение при пустом списке
    if (!students || students.length === 0) {
        return <p className="empty-message">Список студентов пуст.</p>;
    }

    return (
        <section className="students-section">
            <h2>Наши студенты</h2>
            {/* 7. Количество студентов, вычисляемое из длины массива */}
            <p className="students-count">Всего студентов: {students.length}</p>

            <div className="students-list">
                {students.map((student) => (
                    <StudentCard
                        key={student.id}
                        student={student}
                        onDelete={onDelete}
                        onToggleStatus={onToggleStatus}/>
                ))}
            </div>
        </section>
    );
}

export default StudentsList;
