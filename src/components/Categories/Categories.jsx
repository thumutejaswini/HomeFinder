import "./Categories.css";

const categories = [
  {
    title: "Plots",
    count: "120+ Properties",
    icon: "🏞️",
  },
  {
    title: "Apartments",
    count: "80+ Properties",
    icon: "🏢",
  },
  {
    title: "Villas",
    count: "50+ Properties",
    icon: "🏡",
  },
  {
    title: "Houses",
    count: "100+ Properties",
    icon: "🏠",
  },
];

function Categories() {
  return (
    <section className="categories">
      <h2>Browse By Property Type</h2>

      <div className="category-grid">
        {categories.map((item, index) => (
          <div className="category-card" key={index}>
            <div className="category-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.count}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;