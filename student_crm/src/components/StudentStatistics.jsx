// Компонент отображает статистику студентов
// Получает через пропсы totalCount and activeCount

function StudentStatistics(totalCount, activeCount) {
    return (
        <div className="student-statistics">
            <p>Всего Студентов:{totalCount}</p>
            <p>Активных студентов:{activeCount}</p>
        </div>
    )
}

export default StudentStatistics;