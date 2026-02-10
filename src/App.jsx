import { useState, useEffect } from "react";
import Header from "./Header";
import EventList from "./EventList";

const initialEvents = [
  { id: 1, title: "Frontend Meetup", description: "React та JS", date: "2026-03-20", organizer: "KH Frontend" },
  { id: 2, title: "JS Conference", description: "Сучасний JS", date: "2026-04-12", organizer: "JS DE" },
  { id: 3, title: "Backend Meetup", description: "Node.js та бази даних", date: "2026-02-10", organizer: "Backend Hub" }
];

function App() {
  const [events] = useState(initialEvents);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("favorites"));
      if (Array.isArray(stored)) setFavorites(stored);
    } catch (e) {
      console.error("Помилка читання localStorage", e);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const filteredEvents = events.filter(e =>
    e.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Header search={search} setSearch={setSearch} />
      <EventList events={filteredEvents} favorites={favorites} onToggleFavorite={toggleFavorite} />
    </div>
  );
}

export default App;