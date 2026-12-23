function SearchBar({ query, setQuery, onSearch, onClear }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit" className="btn btn-primary">
        Search
      </button>
      <button type="button" className="btn btn-secondary" onClick={onClear}>
        Clear
      </button>
    </form>
  );
}

export default SearchBar;

