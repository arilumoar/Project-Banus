import {
    createContext,
    useState,
    useEffect,
} from "react";

export const TaskContext = createContext();

export function TaskProvider({ children }) {

    const [tasks, setTasks] = useState(
        JSON.parse(localStorage.getItem("tasks")) || []
    );

    useEffect(() => {
        localStorage.setItem(
            "tasks",
            JSON.stringify(tasks)
        );
    }, [tasks]);

    const addTask = (newTask) => {
        setTasks([...tasks, newTask]);
    };

    const deleteTask = (index) => {
        const nuevasTareas = tasks.filter(
            (_, i) => i !== index
        );

        setTasks(nuevasTareas);
    };

    return (
        <TaskContext.Provider
            value={{
                tasks,
                addTask,
                deleteTask,
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}