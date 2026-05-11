import { useState } from "react";

const categorias = {
    Limpieza: [
        "Limpieza de alcantarilla",
        "Limpieza de drenaje",
        "Limpieza de canal dren",
        "Limpieza de delineadores",
        "Limpieza de guardavía",
        "Limpieza de hitos",
        "Limpieza de pórticos informativos",
        "Limpieza de calzada (puentes)",
        "Limpieza de veredas",
        "Limpieza de material suelto en intercambiadores",
        "Limpieza de captafaros",
        "Limpieza de señales de tránsito",
        "Limpieza de giba",
        "Limpieza y Pintado de hitos",
        "Limpieza y Pintado de Portico",
        "Limpieza y Pintado de Delineadores",
        "Limpieza y Pintado de Señal",
    ],

    Vegetación: [
        "Corte de vegetación en bermas",
        "Corte de vegetación en talud",
        "Corte de vegetación en berma central",
        "Vegetación en entorno de guardavías",
        "Vegetación en entorno de hitos",
        "Vegetación en entorno de señales",
        "Vegetación en entorno de pórticos",
        "Corte de vegetación en contorno de alcantarillado",
        "Corte de vegetación en ovalo",
        "Vegetación en entorno de Delineadores",
        "Vegetación en entorno de captafaros",
    ],

    Residuos: [
        "Retiro de residuos en bermas",
        "Retiro de residuos en talud",
        "Retiro de residuos en derecho de vía",
        "Retiro de basura en entorno de hitos",
        "Retiro de basura en pórticos",
        "Limpieza de residuos en separadores",
        "Retiro de residuos en entorno de señales",
        "Retiro de residuos de giba",
        "Retiro de residuos en calzada",
        "Retiro de residuos en berma central",
        "Retiro de residuos en alcantarillado",
    ],

    Material_Suelto: [
        "Retiro de material suelto en berma",
        "Retiro de material suelto en calzada",
        "Retiro de material suelto en plataforma",
        "Retiro de material suelto en giba",
        "Retiro de material suelto en talud",
    ],

    Señalización: [
        "Reposición de tachas reflectivas",
        "Reposición de señal vertical",
        "Enderezado de hitos",
        "Enderezado de delineadores",
    ],

    Reparación: [
        "Reparación de huecos en calzada",
        "Reparación de peladuras en calzada",
        "Reparación de fisuras en calzada",
        "Reparación de cabezal de alcantarilla",
        "Resane de postes de señalización",
        "Reparación de huecos en berma",
        "Reposición de delineador",
        "Reparacion de hitos",
        "Reducción de berma",
    ]


};

export function TaskForm({ addTask }) {
    const [task, setTask] = useState({
        grupo: "",
        jefe: "",
        km: "",
        categoria: "",
        subcategoria: "",
        inicio: "",
        fin: "",
        estado: "Correcta",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !task.grupo ||
            !task.jefe ||
            !task.km ||
            !task.categoria ||
            !task.subcategoria ||
            !task.inicio ||
            !task.fin
        ) {
            alert("Todos los campos son obligatorios");
            return;
        }

        const inicio = new Date(`1970-01-01T${task.inicio}`);
        const fin = new Date(`1970-01-01T${task.fin}`);

        const diferencia = (fin - inicio) / 1000;

        const horas = Math.floor(diferencia / 3600);

        const minutos = Math.floor((diferencia % 3600) / 60);

        const segundos = Math.floor(diferencia % 60);

        const duracion = `${horas}:${minutos}:${segundos}`;

        const duracionSegundos = diferencia;

        addTask({
            ...task,
            duracion,
            duracionSegundos,
        });

        setTask({
            grupo: "",
            jefe: "",
            km: "",
            categoria: "",
            subcategoria: "",
            inicio: "",
            fin: "",
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <select
                value={task.grupo}
                onChange={(e) =>
                    setTask({ ...task, grupo: e.target.value })
                }
            >
                <option value="">Selecciona un grupo</option>

                <option value="Grupo 1">Grupo 1</option>
                <option value="Grupo 2">Grupo 2</option>
                <option value="Grupo 3">Grupo 3</option>
                <option value="Grupo 4">Grupo 4</option>
                <option value="Grupo 5">Grupo 5</option>
                <option value="Grupo 6">Grupo 6</option>
                <option value="Grupo 7">Grupo 7</option>
                <option value="Grupo 8">Grupo 8</option>
                <option value="Grupo 9">Grupo 9</option>
                <option value="Grupo 10">Grupo 10</option>
                <option value="Grupo 11">Grupo 11</option>
                <option value="Grupo 12">Grupo 12</option>
                <option value="Grupo 13">Grupo 13</option>
                <option value="Grupo 14">Grupo 14</option>
                <option value="Grupo 15">Grupo 15</option>
                <option value="Grupo 16">Grupo 16</option>
            </select>

            <select
                value={task.jefe}
                onChange={(e) =>
                    setTask({ ...task, jefe: e.target.value })
                }
            >
                <option value="">Selecciona un Jefe</option>

                <option value="DIAZ CIEZA CHARLES RUBEN">DIAZ CIEZA CHARLES RUBEN</option>
                <option value="DIAZ HUANTAGARI JEAN">DIAZ HUANTAGARI JEAN</option>
                <option value="DIAZ CIEZA RUDY LEONARDO">DIAZ CIEZA RUDY LEONARDO</option>
                <option value="CARMEN MONTAÑO JAIRO">CARMEN MONTAÑO JAIRO</option>
                <option value="TEJADA VALLEJOS ULISES">TEJADA VALLEJOS ULISES</option>
                <option value="CHAVEZ PASTOR SANTOS">CHAVEZ PASTOR SANTOS</option>
                <option value="CALVAY GARCIA CESAR">CALVAY GARCIA CESAR</option>
                <option value="MARIN GONZALES ERNESTO">MARIN GONZALES ERNESTO</option>
                <option value="DIAZ VEGAS DENILSON">DIAZ VEGAS DENILSON</option>
                <option value="CHINGUEL GUERRERO YOLBIN">CHINGUEL GUERRERO YOLBIN</option>
                <option value="CRUZ RISCO CARLOS">CRUZ RISCO CARLOS</option>
                <option value="YONEL CALVAY GARCIA">YONEL CALVAY GARCIA</option>
                <option value="JUAN DIAZ QUEVEDO">JUAN DIAZ QUEVEDO</option>
                <option value="ERINSON SALDIVAR AREVALO">ERINSON SALDIVAR AREVALO</option>
                <option value="RUBEN ANTONIO TEJADA VALDERA">RUBEN ANTONIO TEJADA VALDERA</option>
                <option value="BUSTAMANTE DE LA CRUZ SEGUNDO RAFAEL">BUSTAMANTE DE LA CRUZ SEGUNDO RAFAEL</option>
            </select>

            <input
                type="number"
                placeholder="Kilometro"
                value={task.km}
                onChange={(e) =>
                    setTask({...task, km: e.target.value})
                }
            />

            <select
                value={task.categoria}
                onChange={(e) =>
                    setTask({
                    ...task,
                    categoria: e.target.value,
                    subcategoria: "",
                })
            }
            >
                <option value="">Selecciona categoría</option>

                <option value="Limpieza">Limpieza</option>
                <option value="Vegetación">Vegetación</option>
                <option value="Residuos">Residuos</option>
                <option value="Material_Suelto">Material Suelto</option>
                <option value="Señalización">Señalización</option>
                <option value="Reparación">Reparación</option>
            </select>

            <select
                value={task.subcategoria}
                onChange={(e) =>
                    setTask({
                        ...task,
                        subcategoria: e.target.value,
                    })
                }
            >
                <option value="">Selecciona subcategoría</option>

                {task.categoria &&
                    categorias[task.categoria].map((sub, index) => (
                        <option key={index} value={sub}>
                            {sub}
                        </option>
                    ))}
            </select>

            <input
                type="time"
                step="1"
                value={task.inicio}
                onChange={(e) =>
                setTask({ ...task, inicio: e.target.value })
                }
            />

            <input
                type="time"
                step="1"
                value={task.fin}
                onChange={(e) =>
                setTask({ ...task, fin: e.target.value })
                }
            />

            <select
                value={task.estado}
                onChange={(e) =>
                    setTask({ ...task, estado: e.target.value })
                }
            >
                <option value="Correcta">Correcta</option>
                <option value="Demorada">Demorada</option>
                <option value="Falta de foto">Falta de foto</option>
            </select>

            <button type="submit">Guardar</button>
        </form>
    );
}