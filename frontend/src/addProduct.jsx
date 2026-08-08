import { useState, useEffect } from 'react'
import './index.css'
import Products from './products.jsx'

const API_BASE = 'http://localhost:8000'

const api = {
  addProduct: async (productData) => {
    const response = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    })
    if (!response.ok) throw new Error('Failed to add product')
    return await response.json()
  },

  getAllProducts: async () => {
    const response = await fetch(`${API_BASE}/products`)
    if (!response.ok) throw new Error('Failed to fetch products')
    return await response.json()
  },

  updateProduct: async (productId, updatedData) => {
    const response = await fetch(`${API_BASE}/products?product_id=${productId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData),
    })
    if (!response.ok) throw new Error('Failed to update product')
    return await response.json()
  },

  deleteProduct: async (productId) => {
    const response = await fetch(`${API_BASE}/products?product_id=${productId}`, {
      method: 'DELETE',
    })
    if (!response.ok) throw new Error('Failed to delete product')
  },
}

function AddProduct() {
  const [productList, setProductList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [toasts, setToasts] = useState([])

  // Form fields — match the backend Pydantic model (id, name, description, price, quantity)
  const [productId, setProductId] = useState('')
  const [productName, setProductName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')

  useEffect(() => {
    async function fetchProducts() {
      try {
        const products = await api.getAllProducts()
        if (products) setProductList(products)
      } catch (err) {
        showToast('Failed to load products', 'error')
      } finally {
        setIsLoading(false)
      }
    }
    fetchProducts()
  }, [])

  function showToast(message, type = 'success') {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3000)
  }

  function resetForm() {
    setProductId('')
    setProductName('')
    setDescription('')
    setPrice('')
    setQuantity('')
    setIsEditing(false)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const productData = {
      id: Number(productId),
      name: productName,
      description,
      price: Number(price),
      quantity: Number(quantity),
    }

    try {
      if (isEditing) {
        await api.updateProduct(productId, productData)
        setProductList((prev) =>
          prev.map((p) => (p.id === Number(productId) ? productData : p))
        )
        showToast('Product updated successfully')
      } else {
        const newProduct = await api.addProduct(productData)
        setProductList((prev) => [...prev, newProduct || productData])
        showToast('Product added successfully')
      }
      resetForm()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  async function handleDelete(id) {
    try {
      await api.deleteProduct(id)
      setProductList((prev) => prev.filter((p) => p.id !== id))
      showToast('Product deleted')
    } catch (err) {
      showToast('Failed to delete product', 'error')
    }
  }

  function handleEdit(id) {
    const product = productList.find((p) => p.id === id)
    if (product) {
      setProductId(String(product.id))
      setProductName(product.name)
      setDescription(product.description)
      setPrice(String(product.price))
      setQuantity(String(product.quantity))
      setIsEditing(true)
    }
  }

  // Filter products by search query
  const displayedProducts = searchQuery
    ? productList.filter(
        (p) =>
          String(p.id).includes(searchQuery) ||
          p.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : productList

  const totalValue = productList.reduce(
    (sum, p) => sum + (Number(p.price) || 0) * (Number(p.quantity) || 0),
    0
  )

  return (
    <div className="app-container">
      {/* Toast Notifications */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            <span>{toast.type === 'success' ? '✓' : '✕'}</span>
            {toast.message}
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="app-header">
        <div className="app-logo">
          <div className="app-logo-icon">📦</div>
          <h1>ProductVault</h1>
        </div>
        <div className="header-stats">
          <div className="stat-chip">
            <span className="stat-icon">📊</span>
            <span>Items</span>
            <span className="stat-value">{productList.length}</span>
          </div>
          <div className="stat-chip">
            <span className="stat-icon">💰</span>
            <span>Total Value</span>
            <span className="stat-value">
              ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="main-grid">
        {/* Sidebar */}
        <aside className="sidebar">
          {/* Add / Edit Form Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <span className="icon">{isEditing ? '✏️' : '➕'}</span>
                {isEditing ? 'Edit Product' : 'Add Product'}
              </h2>
              <span className={`card-badge ${isEditing ? 'badge-edit' : 'badge-add'}`}>
                {isEditing ? 'Editing' : 'New'}
              </span>
            </div>
            <form onSubmit={handleSubmit} className="form-group">
              <div className="input-wrapper">
                <input
                  id="input-product-id"
                  className="form-input"
                  type="number"
                  placeholder="Product ID"
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  disabled={isEditing}
                  required
                />
                <span className="input-icon">#</span>
              </div>
              <div className="input-wrapper">
                <input
                  id="input-product-name"
                  className="form-input"
                  type="text"
                  placeholder="Product Name"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  required
                />
                <span className="input-icon">🏷</span>
              </div>
              <div className="input-wrapper">
                <input
                  id="input-description"
                  className="form-input"
                  type="text"
                  placeholder="Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                <span className="input-icon">📝</span>
              </div>
              <div className="form-row">
                <div className="input-wrapper">
                  <input
                    id="input-price"
                    className="form-input"
                    type="number"
                    step="0.01"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                  <span className="input-icon">$</span>
                </div>
                <div className="input-wrapper">
                  <input
                    id="input-quantity"
                    className="form-input"
                    type="number"
                    placeholder="Qty"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                  <span className="input-icon">📦</span>
                </div>
              </div>
              <div className="form-actions">
                <button id="btn-submit" className="btn btn-primary" type="submit">
                  {isEditing ? '✓ Update' : '+ Add Product'}
                </button>
                {isEditing && (
                  <button
                    id="btn-cancel"
                    className="btn btn-cancel"
                    type="button"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Search Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <span className="icon">🔍</span>
                Search
              </h2>
            </div>
            <div className="search-input-wrapper">
              <input
                id="input-search"
                className="search-input"
                type="text"
                placeholder="Search by ID or name…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span className="search-icon">⌕</span>
            </div>
          </div>
        </aside>

        {/* Products Section */}
        <Products
          productList={displayedProducts}
          deleteItem={handleDelete}
          editItem={handleEdit}
          isLoading={isLoading}
          totalCount={productList.length}
        />
      </div>
    </div>
  )
}

export default AddProduct
