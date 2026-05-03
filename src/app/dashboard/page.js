'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/header/header'
import './dashbord.css'

function Dashboard() {
  const [products, setProducts] = useState([])
  const [name, setName] = useState('')
  const [image, setImage] = useState('')
  const [rating, setRating] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  // Fetch all products from backend
  const fetchProducts = async () => {
    const res = await fetch('http://localhost:5000/api/products')
    const data = await res.json()
    setProducts(data)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // Add product
  const handleAdd = async () => {
    if (!name || !image || !rating) {
      setMessage('Please fill in all fields.')
      return
    }
    setLoading(true)
    await fetch('http://localhost:5000/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, image, rating: parseFloat(rating) })
    })
    setName('')
    setImage('')
    setRating('')
    setMessage('Product added successfully!')
    setLoading(false)
    fetchProducts()
    setTimeout(() => setMessage(''), 3000)
  }

  // Delete product
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/products/${id}`, { method: 'DELETE' })
    fetchProducts()
  }

  // Render stars
  const renderStars = (rating) => {
    const filled = Math.round(rating)
    return '★'.repeat(filled) + '☆'.repeat(5 - filled)
  }

  // Average rating
  const avgRating = products.length
    ? (products.reduce((sum, p) => sum + parseFloat(p.rating), 0) / products.length).toFixed(1)
    : '—'

  // Top rated
  const topRated = products.length
    ? products.reduce((max, p) => parseFloat(p.rating) > parseFloat(max.rating) ? p : max, products[0])
    : null

  return (
    <>
      <Header />

      <main className="dashboard-main">

        {/* Stat Cards */}
        <div className="stat-grid">
          <div className="stat-card">
            <p className="stat-label">Total Products</p>
            <p className="stat-value">{products.length}</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Average Rating</p>
            <p className="stat-value">{avgRating} <span className="star-accent">★</span></p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Top Rated</p>
            <p className="stat-value-sm">{topRated ? topRated.name : '—'}</p>
          </div>
        </div>

        {/* Add Product Form */}
        <div className="section">
          <h2 className="section-title">Add New Product</h2>
          <div className="form-card">
            <div className="form-row">
              <div className="form-group">
                <label>Product Name</label>
                <input type="text" placeholder="e.g. Nike Air Max 90" value={name} onChange={(e) => setName(e.target.value)}/>
              </div>
              <div className="form-group">
                <label>Rating (0.0 – 5.0)</label>
                <input type="number" placeholder="4.5" min="0" max="5" step="0.1" value={rating} onChange={(e) => setRating(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Image URL</label>
              <input type="text" placeholder="https://example.com/image.jpg" value={image} onChange={(e) => setImage(e.target.value)}/>
            </div>
            {message && (
              <p className={`form-message ${message.includes('success') ? 'success' : 'error'}`}>
                {message}
              </p>
            )}
            <div className="form-footer">
              <button className="btn-primary" onClick={handleAdd} disabled={loading}>
                {loading ? 'Adding...' : '+ Add Product'}
              </button>
            </div>
          </div>
        </div>

        {/* Products Table */}
        <div className="section">
          <div className="section-header">
            <h2 className="section-title">All Products</h2>
            <span className="record-count">{products.length} records in database</span>
          </div>
          <div className="table-wrap">
            <table className="products-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Rating</th>
                  <th>Added</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-row">No products yet. Add one above!</td>
                  </tr>
                ) : (
                  products.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="table-img"
                          onError={(e) => e.target.style.background = '#f1f5f9'}
                        />
                      </td>
                      <td className="product-name">{product.name}</td>
                      <td>
                        <span className="stars-filled">{renderStars(product.rating)}</span>
                        <span className="rating-num">{product.rating}</span>
                      </td>
                      <td className="date-cell">
                        {new Date(product.created_at).toLocaleDateString('en-US', {
                          month: 'short', day: 'numeric'
                        })}
                      </td>
                      <td>
                        <button className="btn-delete" onClick={() => handleDelete(product.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </>
  )
}

export default Dashboard