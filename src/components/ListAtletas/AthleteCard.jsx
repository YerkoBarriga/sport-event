import './AthleteCard.css';
function AthleteCard({ atleta }) {
 
  return (
    <div className="athlete-card-container">
        <div className="athlete-card-front">
            <img src={atleta.imagen} alt="" className="athlete-image" />
            <div className="athlete-front-bottom-section">
                <span className="athlete-name">{atleta.nombre} || {atleta.pais}</span>

            </div>
        </div>
        <div className="athlete-card-back">
            <h3 className="athlete-back-name">{atleta.nombre}</h3>
            <p className="athlete--back-description">{atleta.descripcion}</p>
            <p className="athlete-back-sport">Deporte: {atleta.disciplina}</p>
            <button className="athlete-details-btn">Ver más información</button>
        </div>

    </div>


  );
}
export default AthleteCard;