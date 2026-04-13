import { useState } from "react";

function ManageProducts({ products, deleteProduct }) {
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="page">
      <div className="products-hero">
        <div>
          <h1>Manage Products</h1>
          <p>Edit or delete gym products easily.</p>
        </div>

        <input
          type="text"
          placeholder="Search..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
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

              <div className="manage-actions">
                <button className="edit-btn">Edit</button>
                <button
                  className="delete-btn"
                  onClick={() => deleteProduct(p.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ManageProducts;