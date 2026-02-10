function EventCard({ title, description, date, organizer, isFavorite, onToggleFavorite }) {
    return (
      <div style={{ border: "1px solid #ccc", padding: "10px", margin: "5px" }}>
        <h2>{title}</h2>
        <p>{description}</p>
        <p><strong>Дата:</strong> {date}</p>
        <p><strong>Організатор:</strong> {organizer}</p>
        <button onClick={onToggleFavorite}>
          {isFavorite ? "★ В збереженних" : "☆ В збережені"}
        </button>
      </div>
    );
  }
  
  export default EventCard;