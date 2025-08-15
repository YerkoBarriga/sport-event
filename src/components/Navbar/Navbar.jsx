import { Link } from "react-router-dom";
import React, { useState } from "react";
import SearchBar from "./SearchBar"; // Asegúrate de que la ruta sea correcta si SearchBar está en la misma carpeta que Navbar
//importamos los estilos de navbar
import './Navbar.css';



function Navbar() {

  //estado para el menu
    const [isOpen, setIsOpen] = useState(false);

    //funcion para abrir y cerrar el menu
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    // Función para manejar la búsqueda desde el componente SearchBar
    const handleMobileSearch = (searchTerm) => {
        console.log("Búsqueda móvil:", searchTerm);
        // Aquí integrarías la lógica real de búsqueda, por ejemplo,
        // actualizando un estado global, haciendo una llamada a una API,
        // o navegando a una página de resultados con el searchTerm.
    }

  return (
    <nav className="navbar">
        <div className="navbar-brand">
            {/* Corrección: Añadir src y alt para la imagen del logo */}
            <img src="https://w7.pngwing.com/pngs/758/454/png-transparent-red-bull-logo-red-bull-music-academy-energy-drink-red-bull-tv-bull-mammal-animals-cat-like-mammal-thumbnail.png" alt="Red Bull Logo" className="navbar-logo" />
            <span className="navbar-title">Sport</span>
        </div>
        <button className="navbar-toggler" onClick={toggleMenu}>
            <i className="fas fa-bars"></i>
        </button>
        <div className={`navbar-menu ${isOpen ? 'is-open' : ''}`}>
            
            <Link to="#" className="navbar-link" >Bebidas </Link>
            <Link to="/" className="navbar-link" >Eventos</Link>
            <Link to="atletas" className="navbar-link" >Atleticas</Link>
            {/* Corrección: Cambiar "Contacto" por "Red Bull TV" */}
            <Link to="#" className="navbar-link" >Red Bull TV</Link>   
        </div>
        <div className="navbar-icons">
            
            <Link to="login"  className="navbar-icon-btn">
                <i className="fas fa-user-circle"></i>
            </Link>
            
        </div>

    </nav>
  );
}
export default Navbar;
