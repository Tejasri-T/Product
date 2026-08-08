import './index.css'

function Products({ productList, deleteItem, editItem, isLoading, totalCount }) {
  return (
    <section className="products-section">
      <div className="products-header">
        <h2 className="products-title">
          <span>📋</span> Inventory
        </h2>
        <span className="products-count">
          {totalCount} {totalCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      {isLoading ? (
        <div className="products-grid">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton-line" />
              <div className="skeleton-line" />
              <div className="skeleton-line" />
            </div>
          ))}
        </div>
      ) : productList.length > 0 ? (
        <div className="products-grid">
          {productList.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-card-header">
                <h3 className="product-card-title">{product.name}</h3>
                <span className="product-card-id">ID: {product.id}</span>
              </div>
              {product.description && (
                <p className="product-card-desc">{product.description}</p>
              )}
              <div className="product-card-meta">
                <div className="meta-item">
                  <span className="meta-label">Price</span>
                  <span className="meta-value price">
                    ${Number(product.price).toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="meta-divider" />
                <div className="meta-item">
                  <span className="meta-label">Quantity</span>
                  <span className="meta-value">{product.quantity}</span>
                </div>
              </div>
              <div className="product-card-actions">
                <button
                  className="btn-icon btn-edit"
                  onClick={() => editItem(product.id)}
                  aria-label={`Edit ${product.name}`}
                >
                  ✏️ Edit
                </button>
                <button
                  className="btn-icon btn-delete"
                  onClick={() => deleteItem(product.id)}
                  aria-label={`Delete ${product.name}`}
                >
                  🗑 Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">📦</div>
          <h3>No products found</h3>
          <p>Add your first product using the form on the left.</p>
        </div>
      )}
    </section>
  )
}

export default Products