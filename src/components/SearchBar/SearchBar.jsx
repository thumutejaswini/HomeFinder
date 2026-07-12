import "./SearchBar.css";

function SearchBar() {
  return (
    <div className="search-container">

      <div className="search-box">

        <div className="search-field">
          <label>Location</label>
          <input
            type="text"
            placeholder="NRT, Guntur, Amaravati"
          />
        </div>

        <div className="search-field">
          <label>Property Type</label>

          <select>
            <option>All</option>
            <option>Villa</option>
            <option>Apartment</option>
            <option>Plot</option>
            <option>House</option>
          </select>
        </div>

        <div className="search-field">
          <label>Min Price</label>
          <input type="text" placeholder="₹10 Lakh" />
        </div>

        <div className="search-field">
          <label>Max Price</label>
          <input type="text" placeholder="₹2 Crore" />
        </div>

        <button className="search-btn">
          Search
        </button>

      </div>

    </div>
  );
}

export default SearchBar;