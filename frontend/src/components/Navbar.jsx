import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ShoppingBag, User, LogOut, Menu, X, ShoppingCart, Search, Heart } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const { wishlistItems } = useWishlist();
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/shop?search=${searchQuery}`);
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <div className="flex items-center gap-16">
                    <Link to="/" className="nav-logo">
                        <div className="logo-icon">
                            <ShoppingBag size={24} />
                        </div>
                        <span className="logo-text">LuxeCart</span>
                    </Link>

                    <div className="nav-links">
                        <Link to="/" className="nav-link">Home</Link>
                        <Link to="/shop" className="nav-link">Shop</Link>
                    </div>
                </div>

                <form className="nav-search" onSubmit={handleSearch}>
                    <Search size={18} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </form>

                <div className="nav-actions">
                    <Link to="/wishlist" className="cart-icon-btn">
                        <Heart size={22} />
                        {wishlistItems.length > 0 && <span className="cart-badge bg-pink">{wishlistItems.length}</span>}
                    </Link>
                    <Link to="/cart" className="cart-icon-btn">
                        <ShoppingCart size={22} />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </Link>
                    {user ? (
                        <>
                            <Link to="/profile" className="user-profile-btn">
                                <div className="user-avatar">
                                    <User size={18} />
                                </div>
                                <span className="user-name">{user.name || 'Account'}</span>
                            </Link>
                            <button onClick={handleLogout} className="logout-btn">
                                <LogOut size={18} />
                            </button>
                        </>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <Link to="/login" className="login-link">Login</Link>
                            <Link to="/register" className="signup-btn">Sign Up</Link>
                        </div>
                    )}
                </div>

                <button className="menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
