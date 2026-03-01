import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, Heart, Star, Plus, Minus, ShieldCheck, Truck, RotateCcw, Share2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [activeImg, setActiveImg] = useState(0);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`http://localhost:5001/api/products/${id}`);
                setProduct(res.data);
            } catch (err) {
                console.error("Error fetching product", err);
                // Fallback for demo
                setProduct({
                    _id: id,
                    title: 'Premium Silk Collection Dress',
                    price: 4500,
                    description: 'Luxury meets comfort in our signature silk collection. This piece features high-quality mulberry silk, meticulously tailored for a perfect silhouette. Perfect for evening soirées or high-end events.',
                    image: 'https://images.unsplash.com/photo-1539008835279-43467450823c',
                    images: [
                        'https://images.unsplash.com/photo-1539008835279-43467450823c',
                        'https://images.unsplash.com/photo-1595777457583-95e059d581b8',
                        'https://images.unsplash.com/photo-1566174053879-31528523f8ae'
                    ],
                    category: 'Dresses',
                    ratings: { rate: 4.8, count: 124 },
                    stock: 12
                });
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) return <div className="container pt-100 text-center"><div className="loader"></div></div>;
    if (!product) return <div className="container pt-100 text-center"><h2>Product not found</h2><button onClick={() => navigate('/shop')} className="btn btn-primary mt-16">Back to Shop</button></div>;

    const images = product.images || [product.image];

    return (
        <div className="product-details-page container pt-100">
            <div className="breadcrumb">
                <span onClick={() => navigate('/')}>Home</span> /
                <span onClick={() => navigate('/shop')}>Shop</span> /
                <span className="current">{product.title}</span>
            </div>

            <div className="product-details-grid">
                {/* Gallery */}
                <div className="product-gallery">
                    <div className="main-image-container">
                        <img src={images[activeImg]} alt={product.title} className="main-image" />
                        <button className={`wishlist-float ${isInWishlist(product._id) ? 'active' : ''}`} onClick={() => toggleWishlist(product)}>
                            <Heart size={24} fill={isInWishlist(product._id) ? "currentColor" : "none"} />
                        </button>
                    </div>
                    <div className="thumbnails-grid">
                        {images.map((img, idx) => (
                            <div
                                key={idx}
                                className={`thumbnail ${activeImg === idx ? 'active' : ''}`}
                                onClick={() => setActiveImg(idx)}
                            >
                                <img src={img} alt="" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Info */}
                <div className="product-info-main">
                    <span className="category-label">{product.category}</span>
                    <h1 className="product-title-large">{product.title}</h1>

                    <div className="rating-row">
                        <div className="stars">
                            <Star size={18} fill="#f59e0b" color="#f59e0b" />
                            <Star size={18} fill="#f59e0b" color="#f59e0b" />
                            <Star size={18} fill="#f59e0b" color="#f59e0b" />
                            <Star size={18} fill="#f59e0b" color="#f59e0b" />
                            <Star size={18} fill="#e2e8f0" color="#e2e8f0" />
                        </div>
                        <span className="rating-text">{product.ratings.rate} ({product.ratings.count} reviews)</span>
                    </div>

                    <div className="price-tag-large">₹{product.price}</div>

                    <p className="description-text">{product.description}</p>

                    <div className="stock-status">
                        <div className={`status-indicator ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}></div>
                        {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                    </div>

                    <div className="purchase-controls">
                        <div className="quantity-selector">
                            <button onClick={() => setQuantity(q => Math.max(1, q - 1))}><Minus size={18} /></button>
                            <span>{quantity}</span>
                            <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}><Plus size={18} /></button>
                        </div>
                        <button className="btn btn-primary lg flex-1" onClick={() => addToCart(product, quantity)}>
                            <ShoppingCart size={20} /> Add to Cart
                        </button>
                    </div>

                    <div className="product-features-mini">
                        <div className="p-feature"><Truck size={20} /> Free global delivery</div>
                        <div className="p-feature"><RotateCcw size={20} /> 30-day easy returns</div>
                        <div className="p-feature"><ShieldCheck size={20} /> 2-year brand warranty</div>
                    </div>

                    <div className="share-row">
                        <span>Share this product:</span>
                        <div className="share-btns">
                            <button className="share-btn"><Share2 size={16} /></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
