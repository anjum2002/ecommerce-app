import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import './Cart.css';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="container pt-100 text-center empty-cart-view">
                <div className="empty-cart-icon">
                    <ShoppingBag size={80} strokeWidth={1} />
                </div>
                <h1>Your cart is empty</h1>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <Link to="/shop" className="btn btn-primary lg">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="cart-page container pt-100">
            <h1 className="page-title">Shopping Cart ({cartItems.length} items)</h1>

            <div className="cart-grid">
                <div className="cart-items-list">
                    {cartItems.map((item) => (
                        <div key={item._id} className="cart-item-card">
                            <div className="cart-item-image" onClick={() => navigate(`/product/${item._id}`)}>
                                <img src={item.image} alt={item.title} />
                            </div>

                            <div className="cart-item-info">
                                <div className="item-header">
                                    <h3 onClick={() => navigate(`/product/${item._id}`)}>{item.title}</h3>
                                    <button className="remove-btn" onClick={() => removeFromCart(item._id)}>
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                                <p className="item-category">{item.category}</p>

                                <div className="item-footer">
                                    <div className="quantity-controls-mini">
                                        <button onClick={() => updateQuantity(item._id, item.quantity - 1)}><Minus size={14} /></button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item._id, item.quantity + 1)}><Plus size={14} /></button>
                                    </div>
                                    <div className="item-price-col">
                                        <span className="unit-price">₹{item.price}</span>
                                        <span className="total-item-price">₹{(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="cart-benefits">
                        <div className="benefit-item">
                            <Truck size={24} />
                            <div>
                                <h4>Free Shipping</h4>
                                <p>On all orders over ₹5000</p>
                            </div>
                        </div>
                        <div className="benefit-item">
                            <ShieldCheck size={24} />
                            <div>
                                <h4>Secure Payment</h4>
                                <p>100% secure checkout</p>
                            </div>
                        </div>
                        <div className="benefit-item">
                            <RefreshCw size={24} />
                            <div>
                                <h4>Easy Returns</h4>
                                <p>30-day money back guarantee</p>
                            </div>
                        </div>
                    </div>
                </div>

                <aside className="checkout-sidebar">
                    <div className="summary-card">
                        <h3>Order Summary</h3>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>₹{cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span className="free">FREE</span>
                        </div>
                        <div className="summary-row">
                            <span>Discount (10%)</span>
                            <span className="discount">-₹{(cartTotal * 0.1).toFixed(2)}</span>
                        </div>
                        <div className="summary-total">
                            <span>Total</span>
                            <span>₹{(cartTotal * 0.9).toFixed(2)}</span>
                        </div>


                        <button className="btn btn-primary lg w-100" onClick={() => alert('Proceeding to checkout...')}>
                            Checkout Now <ArrowRight size={20} />
                        </button>
                        <Link to="/shop" className="btn btn-secondary w-100 mt-16">Continue Shopping</Link>
                    </div>

                    <div className="promo-code-card">
                        <label>Have a promo code?</label>
                        <div className="promo-input">
                            <input type="text" placeholder="Enter code" />
                            <button>Apply</button>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default Cart;
