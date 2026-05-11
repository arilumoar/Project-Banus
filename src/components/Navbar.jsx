import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">
                Control Banús
            </div>

            <div className="nav-links">
                <Link to="/">Dashboard</Link>
                <Link to="/tasks">Tareas</Link>
                <Link to="/stats">Estadísticas</Link>
            </div>
        </nav>
    );
}

export default Navbar;