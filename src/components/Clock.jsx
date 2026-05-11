import { useEffect, useState } from "react";

function Clock() {

    const [timeData, setTimeData] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchTime = async () => {

            try {

                const response = await fetch(
                    "https://timeapi.io/api/Time/current/zone?timeZone=America/Lima"
                );

                const data = await response.json();

                setTimeData(data);

            } catch (error) {

                console.log(error);

            } finally {

                setLoading(false);
            }
        };

        fetchTime();

    }, []);

    if (loading) {
        return <p>Cargando hora...</p>;
    }

    if (!timeData) {
        return <p>No se pudo cargar la hora.</p>;
    }

    return (
        <div className="task-card">

            <h2>Hora Oficial</h2>

            <p>
                Fecha:
                {" "}
                {timeData.date}
            </p>

            <p>
                Hora:
                {" "}
                {timeData.time}
            </p>

            <p>
                Zona:
                {" "}
                America/Lima
            </p>

        </div>
    );
}

export default Clock;