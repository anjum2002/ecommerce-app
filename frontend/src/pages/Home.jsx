import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ArrowRight, ShoppingCart, Zap, Shield, Truck } from 'lucide-react'
import CategorySection from '../components/CategorySection'
import './Home.css'


const Home = () => {
  const { user } = useAuth()

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content animate-fade-in">
            <span className="badge">New Collection 2026</span>
            <h1 className="hero-title">
              Elevate Your Style with <span className="text-gradient">LuxeCart</span>
            </h1>
            <p className="hero-description">
              Discover a curated collection of premium products designed for quality and style.
              Join over 10,000+ happy customers today.
            </p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary lg">
                Shop Now <ArrowRight size={20} />
              </Link>
              <Link to="/shop" className="btn btn-secondary lg">
                Browse Categories
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <span className="stat-value">5k+</span>
                <span className="stat-label">Products</span>
              </div>
              <div className="stat">
                <span className="stat-value">24h</span>
                <span className="stat-label">Shipping</span>
              </div>
              <div className="stat">
                <span className="stat-value">4.9</span>
                <span className="stat-label">Rating</span>
              </div>
            </div>
          </div>

          <div className="hero-image-container">
            <div className="hero-image-glow"></div>
            <img
              src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800"
              alt="Premium Shoes"
              className="hero-image"
            />
            <div className="floating-card top">
              <div className="card-icon"><Zap size={18} /></div>
              <div>
                <p className="card-text">Fast Delivery</p>
                <p className="card-subtext">Express Shipping</p>
              </div>
            </div>
            <div className="floating-card bottom">
              <div className="card-icon secondary"><ShoppingCart size={18} /></div>
              <div>
                <p className="card-text">Best Sellers</p>
                <p className="card-subtext">Top trending now</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon"><Truck /></div>
              <h3>Free Shipping</h3>
              <p>On all orders over ₹5000</p>

            </div>
            <div className="feature-item">
              <div className="feature-icon"><Shield /></div>
              <h3>Secure Payment</h3>
              <p>100% secure payment methods</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><Zap /></div>
              <h3>Fast Support</h3>
              <div className="p">24/7 dedicated support</div>
            </div>
          </div>
        </div>
      </section>

      <CategorySection />

      {/* Promotion Section */}

      <section className="promo">
        <div className="container">
          <div className="promo-card bg-gradient">
            <div className="promo-content">
              <h2>Get 20% Off Your First Order</h2>
              <p>Sign up now and use code WELCOME20 at checkout.</p>
              {!user && (
                <Link to="/register" className="btn btn-white">
                  Join LuxeCart Now
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
