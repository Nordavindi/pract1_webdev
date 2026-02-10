function Header({ search, setSearch }) {
    return (
      <header>
        <h1>Конференціх та meetups</h1>
        <input
          type="text"
          placeholder="Пошук по назві..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>
    );
  }
  
  export default Header;