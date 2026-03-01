import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import './Wishlist.css';

const Wishlist = () => {
    const { wishlistItems, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();
    const navigate = useNavigate();

    if (wishlistItems.length === 0) {
        return (
            <div className="container pt-100 text-center empty-wishlist-view">
                <div className="empty-wishlist-icon">
                    <Heart size={80} strokeWidth={1} />
                </div>
                <h1>Your wishlist is empty</h1>
                <p>Save items you love here and they'll be waiting for you.</p>
                <Link to="/shop" className="btn btn-primary lg">Discover Products</Link>
            </div>
        );
    }

    return (
        <div className="wishlist-page container pt-100">
            <div className="wishlist-header">
                <h1 className="page-title">My Wishlist</h1>
                <p>You have {wishlistItems.length} items saved in your wishlist.</p>
            </div>

            <div className="wishlist-grid">
                {wishlistItems.map((item) => (
                    <div key={item._id} className="wishlist-card">
                        <div className="wishlist-image-wrapper" onClick={() => navigate(`/product/${item._id}`)}>
                            <img src={item.image} alt={item.title} />
                            <button
                                className="remove-wishlist-btn"
                                onClick={(e) => { e.stopPropagation(); removeFromWishlist(item._id); }}
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>

                        <div className="wishlist-info">
                            <span className="item-category">{item.category}</span>
                            <h3 onClick={() => navigate(`/product/${item._id}`)}>{item.title}</h3>
                            <p className="item-price">₹{item.price}</p>


                            <div className="wishlist-actions">
                                <button
                                    className="btn btn-primary w-100"
                                    onClick={() => addToCart(item)}
                                >
                                    <ShoppingCart size={18} /> Add to Cart
                                </button>
                                <button
                                    className="btn btn-secondary w-100"
                                    onClick={() => navigate(`/product/${item._id}`)}
                                >
                                    View Details <ArrowRight size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Wishlist;
