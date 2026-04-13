function ProductManageCard({ product, onEdit, onDelete }) {
  return (
    <div className="manage-card">
      <img src={product.image} alt={product.name} className="manage-card-image" />

      <div className="manage-card-body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <div className="manage-card-row">
          <span className="price">${product.price}</span>
          <span
            className={
              product.status === "Available"
                ? "status-badge available"
                : "status-badge unavailable"
            }
          >
            {product.status}
          </span>
        </div>

        <div className="manage-card-actions">
          <button className="btn edit-btn" onClick={() => onEdit(product)}>
            Edit
          </button>
          <button className="btn delete-btn" onClick={() => onDelete(product.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductManageCard;