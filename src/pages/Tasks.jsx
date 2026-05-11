import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

import { TaskForm } from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Tasks() {
    const {
        tasks,
        addTask,
        deleteTask,
    } = useContext(TaskContext);

    return (
        <div className="container">
            <h1>Actividades</h1>

            <TaskForm addTask={addTask} />

            <TaskList tasks={tasks} deleteTask={deleteTask}/>

            <button onClick={() => localStorage.clear()}>
                Borrar datos
            </button>
        </div>
    );
}

export default Tasks;