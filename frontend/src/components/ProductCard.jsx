import React from 'react';
import { ShoppingCart, Star, Eye, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { _id, title, price, image, category, ratings } = product;
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const navigate = useNavigate();

    const handleAddToCart = (e) => {
        e.stopPropagation();
        addToCart(product);
    };

    const handleToggleWishlist = (e) => {
        e.stopPropagation();
        toggleWishlist(product);
    };

    return (
        <div className="product-card" onClick={() => navigate(`/product/${_id}`)}>
            <div className="product-image-wrapper">
                <img src={image || 'https://via.placeholder.com/300'} alt={title} className="product-image" />
                <div className="product-overlay">
                    <button className="overlay-btn icon-btn" onClick={(e) => { e.stopPropagation(); navigate(`/product/${_id}`); }}>
                        <Eye size={20} />
                    </button>
                    <button className="overlay-btn cart-btn" onClick={handleAddToCart}>
                        <ShoppingCart size={18} /> Add to Cart
                    </button>
                </div>
                {category && <span className="category-tag">{category}</span>}
                <button
                    className={`wishlist-badge ${isInWishlist(_id) ? 'active' : ''}`}
                    onClick={handleToggleWishlist}
                >
                    <Heart size={18} fill={isInWishlist(_id) ? "currentColor" : "none"} />
                </button>
            </div>

            <div className="product-info">
                <div className="product-header">
                    <h3 className="product-title">{title}</h3>
                    <p className="product-price">₹{price}</p>

                </div>

                <div className="product-footer">
                    <div className="product-rating">
                        <Star size={14} className="star-icon" fill="currentColor" />
                        <span>{ratings?.rate || 0}</span>
                        <span className="rating-count">({ratings?.count || 0})</span>
                    </div>
                    <button className="mobile-cart-btn" onClick={handleAddToCart}>
                        <ShoppingCart size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
