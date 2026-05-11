import {
    PieChart,
    Pie,
    Tooltip,
    Cell,
    Legend,
} from "recharts";

import { useState, useContext, useMemo } from "react";
import { TaskContext } from "../context/TaskContext";


function Stats() {
    const { tasks } = useContext(TaskContext);

    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");

    const [subcategoriaSeleccionada, setSubcategoriaSeleccionada] = useState("");

    const [grupoSeleccionado, setGrupoSeleccionado] = useState("");

    const categorias = [
        ...new Set(
            tasks
                .filter((task) =>
                    grupoSeleccionado
                        ? task.grupo === grupoSeleccionado
                        : true
                )
                .map((task) => task.categoria)
        ),
    ];

    const grupos = [
        ...new Set(tasks.map((task) => task.grupo)),
    ];

    const subcategorias = [
        ...new Set(
            tasks
                .filter((task) =>
                    categoriaSeleccionada
                        ? task.categoria === categoriaSeleccionada
                        : true
                )
                .map((task) => task.subcategoria)
        ),
    ];

    const tareasFiltradas = tasks.filter((task) => {
        const coincideGrupo = grupoSeleccionado
            ? task.grupo === grupoSeleccionado
            : true;

        const coincideCategoria = categoriaSeleccionada
            ? task.categoria === categoriaSeleccionada
            : true;

        const coincideSubcategoria =
            subcategoriaSeleccionada
                ? task.subcategoria ===
                    subcategoriaSeleccionada
                : true;

        return (
            coincideGrupo &&
            coincideCategoria &&
            coincideSubcategoria
        );
    });

    const correctas = tareasFiltradas.filter(
        (task) => task.estado === "Correcta"
    ).length;

    const demoradas = tareasFiltradas.filter(
        (task) => task.estado === "Demorada"
    ).length;

    const faltaFoto = tareasFiltradas.filter(
        (task) => task.estado === "Falta de foto"
    ).length;

    const data = [
        { name: "Correctas", value: correctas },
        { name: "Demoradas", value: demoradas },
        { name: "Falta de foto", value: faltaFoto },
    ];

    const COLORS = ["#22c55e", "#ef4444", "#f59e0b"];

    const estadisticasSubcategorias = useMemo(() => {

        return subcategorias.map((sub) => {

            const tareasSub = tareasFiltradas.filter(
                (task) => task.subcategoria === sub
            );

            const tiempos = tareasSub.map(
                (task) => task.duracionSegundos || 0
            );

            const promedio =
                tiempos.reduce((a, b) => a + b, 0) /
                (tiempos.length || 1);

            const minimo =
                tiempos.length > 0
                    ? Math.min(...tiempos)
                    : 0;

            const maximo =
                tiempos.length > 0
                    ? Math.max(...tiempos)
                    : 0;

            return {
                subcategoria: sub,
                promedio,
                minimo,
                maximo,
            };
        });

}, [subcategorias, tareasFiltradas]);

    const formatearTiempo = (segundos) => {
        const horas = Math.floor(segundos / 3600);

        const minutos = Math.floor(
            (segundos % 3600) / 60
        );

        const segs = Math.floor(segundos % 60);

        return `${horas}:${String(minutos).padStart(2, "0")}:${String(segs).padStart(2, "0")}`;
    };

    return (
        <div className="container">
            <h1>Estadísticas</h1>

            <select
                value={grupoSeleccionado}
                onChange={(e) => {
                    setGrupoSeleccionado(e.target.value);
                    setCategoriaSeleccionada("");
                    setSubcategoriaSeleccionada("");
                }}
            >
                <option value="">Todos los grupos</option>

                {grupos.map((grupo, index) => (
                    <option key={index} value={grupo}>
                        {grupo}
                    </option>
                ))}
            </select>

            <select
                value={categoriaSeleccionada}
                onChange={(e) => {
                    setCategoriaSeleccionada(e.target.value);
                    setSubcategoriaSeleccionada("");
                }}
            >
                <option value="">Todas las categorías</option>

                {categorias.map((cat, index) => (
                    <option key={index} value={cat}>
                        {cat}
                    </option>
                ))}
            </select>

            <select
                value={subcategoriaSeleccionada}
                onChange={(e) =>
                    setSubcategoriaSeleccionada(e.target.value)
                }
            >
                <option value="">
                    Todas las subcategorías
                </option>

                {subcategorias.map((sub, index) => (
                    <option key={index} value={sub}>
                        {sub}
                    </option>
                ))}
            </select>

            <div className="cards-container">
                <h2>Total de tareas</h2>
                <p>{tareasFiltradas.length}</p>
            </div>

            <div className="cards-container">
                <h2>Correctas</h2>
                <p>{correctas}</p>
            </div>

            <div className="cards-container">
                <h2>Demoradas</h2>
                <p>{demoradas}</p>
            </div>

            <div className="cards-container">
                <h2>Falta de foto</h2>
                <p>{faltaFoto}</p>
            </div>

            <div className="chart-container">

                <PieChart width={400} height={400}>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        outerRadius={120}
                        dataKey="value"
                        label
                    >
                        {data.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                            />
                        ))}
                    </Pie>

                

                    <Tooltip />
                    <Legend />
                </PieChart>
            </div>

            {categoriaSeleccionada && (
                <table>
                    <thead>
                        <tr>
                            <th>Subcategoría</th>
                            <th>Tiempo medio</th>
                            <th>Tiempo mínimo</th>
                            <th>Tiempo máximo</th>
                        </tr>
                    </thead>

                    <tbody>
                        {estadisticasSubcategorias.map(
                            (stat, index) => (
                                <tr key={index}>
                                    <td>{stat.subcategoria}</td>

                                    <td>
                                        {formatearTiempo(
                                            stat.promedio
                                        )}
                                    </td>

                                    <td>
                                        {formatearTiempo(
                                            stat.minimo
                                        )}
                                    </td>

                                    <td>
                                        {formatearTiempo(
                                            stat.maximo
                                        )}
                                    </td>
                                </tr>
                            )
                        )}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default Stats;