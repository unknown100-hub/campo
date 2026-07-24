export default function FeedControls({ searchTerm, setSearchTerm, sortBy, setSortBy, onNewPost }) {
  return (
    <div className="feed-controls">
      <label className="search-box">
        <span>🔎</span>
        <input
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search projects or skills"
        />
      </label>
      <label className="filter-box">
        <span>Sort</span>
        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
          <option value="recent">Most recent</option>
          <option value="members">Most members</option>
          <option value="name">Name</option>
        </select>
      </label>
      <button type="button" className="primary-btn" onClick={onNewPost}>
        + New post
      </button>
    </div>
  )
}
