import "./SearchFilter.css";

function SearchFilter() {
  return (
    <div className="search-filter">

      <input
        type="text"
        placeholder="Search by Location (NRT, Guntur...)"
      />

      <select>
        <option>All Types</option>
        <option>Villa</option>
        <option>Apartment</option>
        <option>House</option>
        <option>Plot</option>
      </select>

      <select>
        <option>Price Range</option>
        <option>Below 50 Lakhs</option>
        <option>50 Lakhs - 1 Cr</option>
        <option>1 Cr - 2 Cr</option>
        <option>Above 2 Cr</option>
      </select>

      <select>
        <option>Facing</option>
        <option>East</option>
        <option>West</option>
        <option>North</option>
        <option>South</option>
      </select>

      <button>
        Search
      </button>

    </div>
  );
}

export default SearchFilter;