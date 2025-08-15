// src/components/EventList/FilterBar/FilterBar.jsx
import React, { useState } from 'react';
import './FilterBar.css'; // Importa los estilos específicos de la barra de filtros

function FilterBar() {
  // Estado para controlar si el toggle de "Próximamente/Pasado" está activo (true = Próximamente)
  const [isUpcomingActive, setIsUpcomingActive] = useState(true);

  // Función para alternar el estado del toggle
  const handleToggle = () => {
    setIsUpcomingActive(!isUpcomingActive);
  };

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label htmlFor="filter-by" className="filter-label">FILTRAR POR</label>
        <select id="filter-by" className="filter-select">
          <option>Departamentos</option>
          <option>Argentina</option>
          <option>Gales</option>
          <option>Polonia</option>
          <option>Australia</option>
          <option>USA</option>
        </select>
        <select id="filter-discipline" className="filter-select">
          <option>Todas las disciplinas</option>
          <option>Padel</option>
          <option>Batalla</option>
          <option>Hardline</option>
          <option>Drifting</option>
          <option>Surf</option>
          <option>Ciclismo</option>
        </select>
      </div>

      <div className="filter-buttons">
        {/* Toggle Switch para "Próximamente" y "Pasado" */}
        <div className="toggle-switch-container">
          <button
            className={`toggle-btn ${isUpcomingActive ? 'active' : ''}`}
            onClick={handleToggle}
          >
            Próximamente
          </button>
          <button
            className={`toggle-btn ${!isUpcomingActive ? 'active' : ''}`}
            onClick={handleToggle}
          >
            Pasado
          </button>
        </div>
        
      </div>
    </div>
  );
}

export default FilterBar;
