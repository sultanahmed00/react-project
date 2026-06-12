function SearchBar({ searchTerm, onSearchChange, department, departments, onDepartmentChange, onToggleTheme, darkMode }) {
  return (
    <section className="panel controls-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Discover</p>
          <h2>Search and filter</h2>
        </div>
        <button
          type="button"
          className="theme-button"
          onClick={onToggleTheme}
          aria-label="Toggle dark mode"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      <div className="search-grid">
        <label>
          Search by name
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search employee name"
          />
        </label>

        <label>
          Filter by department
          <select value={department} onChange={(event) => onDepartmentChange(event.target.value)}>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept === "All" ? "All departments" : dept}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}

export default SearchBar;
