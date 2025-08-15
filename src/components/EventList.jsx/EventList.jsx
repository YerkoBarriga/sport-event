import React from 'react';
import EventCard from './EventCard';
import FilterBar from './FilterBar';

import './EventList.css';

function EventList({ events }) {
  return (
    <section className="event-list-section">
      <h2 className="section-title">Buscar Eventos por interés</h2>
      <FilterBar /> {/* Incluye la barra de filtros */}
      <div className="event-cards-grid">
        {/* Mapea los datos de los eventos para renderizar una EventCard por cada uno */}
        {events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}
export default EventList;