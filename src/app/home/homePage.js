'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/header/header'
import './home.css'

function HomePage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch('http://localhost:5000/api/products')
      const data = await res.json()
      setProducts(data)
      setLoading(false)
    }
    fetchProducts()
  }, [])

  const renderStars = (rating) => {
    const filled = Math.round(rating)
    return '★'.repeat(filled) + '☆'.repeat(5 - filled)
  }

  return (
    <>
      <Header />

      <main className="home-main">

        <div className="home-top">
          <div>
            <h1 className="home-title">All Products</h1>
            <p className="home-sub">{products.length} items available</p>
          </div>
        </div>

        {loading ? (
          <div className="loading-wrap">
            <p className="loading-text">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="empty-wrap">
            <div className="empty-icon">📦</div>
            <p className="empty-title">No products yet</p>
            <p className="empty-sub">Go to Dashboard to add your first product</p>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="card-img-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="card-img"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.nextSibling.style.display = 'flex'
                    }}
                  />
                  <div className="card-img-fallback">📦</div>
                </div>
                <div className="card-body">
                  <h3 className="card-name">{product.name}</h3>
                  <div className="card-rating">
                    <span className="card-stars">{renderStars(product.rating)}</span>
                    <span className="card-rating-num">{product.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </main>
    </>
  )
}

export default HomePage