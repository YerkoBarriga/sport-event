import React from 'react';
import AthleteCard from './AthleteCard';
import './AthleteList.css'; // Asegúrate de importar los estilos
function ListAtletas({ athletes }) {

  
  return (
    <section className="athlete-list-section">
        <h2 className="athlete-section-title">Atletas Destacados</h2>
        <div className="athlete-cards-grid">
            {athletes.map(atleta => (
                
                <AthleteCard key={atleta.id} atleta={atleta} />
            ))}
        </div>
      
    </section>
  );
}
export default ListAtletas;