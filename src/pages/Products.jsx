import { useState } from "react";

function Products({ products }) {
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="page">
      <div className="products-hero">
        <div>
          <h1>Gym Products</h1>
          <p>Browse all fitness equipment in a modern card view.</p>
        </div>

        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="products-grid">
        {filtered.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image} alt={p.name} />

            <div className="card-body">
              <h3>{p.name}</h3>
              <p>{p.description}</p>

              <div className="card-bottom">
                <span className="price">${p.price}</span>

                <span
                  className={
                    p.status === "Available"
                      ? "status available"
                      : "status unavailable"
                  }
                >
                  {p.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;