function TaskList({ tasks, deleteTask }) {
    return (
        <div className="tasks-grid">
            <h2>Lista de Actividades</h2>

            {tasks.map((task, index) => (
                <div key={index} className="task-card">
                    <p>Grupo: {task.grupo}</p>
                    <p>Jefe: {task.jefe}</p>
                    <p>Km: {task.km} </p>
                    <p>Categoría: {task.categoria}</p>
                    <p>Subcategoría: {task.subcategoria}</p>
                    <p>Inicio: {task.inicio}</p>
                    <p>Fin: {task.fin}</p>
                    <p>Duracion: {task.duracion}</p>
                    <p>Segundos: {task.duracionSegundos}</p>

                    <button onClick={() => deleteTask(index)}>Eliminar</button>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default TaskList;