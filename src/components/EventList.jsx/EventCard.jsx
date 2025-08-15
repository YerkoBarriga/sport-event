import React from 'react';
import './EventCard.css';
function EventCard({ event }) {
  return (
    <div className="event-card">
      <img src={event.image} alt={event.title} className="event-card-image" />
      <div className="event-card-content">
        <span className="event-card-category">{event.category}</span>
        <h3 className="event-card-title">{event.title}</h3>
        <p className="event-card-date">{event.date}</p>
        <p className="event-card-location">{event.location}</p>
         <button className="event-card-details-btn">Ver más información</button>
      </div>
    </div>
  );
}
export default EventCard;