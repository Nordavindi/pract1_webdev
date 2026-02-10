import EventCard from "./EventCard";

function EventList({ events, favorites, onToggleFavorite }) {
  return (
    <div>
      {events.length === 0 && <p>Івенти не знайдені</p>}
      {events.map(event => (
        <EventCard
          key={event.id}
          {...event}
          isFavorite={favorites.includes(event.id)}
          onToggleFavorite={() => onToggleFavorite(event.id)}
        />
      ))}
    </div>
  );
}

export default EventList;