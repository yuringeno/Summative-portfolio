import './SearchBar.css'

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search projects by title, description, or technology..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
      {searchTerm && (
        <button
          onClick={() => onSearchChange('')}
          className="clear-btn"
          aria-label="Clear search"
        >
          Clear
        </button>
      )}
    </div>
  )
}

export default SearchBar
