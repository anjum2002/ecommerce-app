import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { Filter, SlidersHorizontal, ChevronDown, Star, Search, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);

    // Filter States
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [priceRange, setPriceRange] = useState(10000);
    const [rating, setRating] = useState(0);
    const [sortBy, setSortBy] = useState('newest');

    const location = useLocation();

    // Constant Mock Data for Demo
    const mockData = [
        // Dresses (Ethnic & Western) - 10 items
        { _id: '1', title: 'Elegant Silk Saree', price: 4500, image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600', category: 'dresses', ratings: { rate: 4.7, count: 240 }, stock: 15 },
        { _id: '2', title: 'Anarkali Suit Set', price: 3200, image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&q=80&w=600', category: 'dresses', ratings: { rate: 4.5, count: 180 }, stock: 10 },
        { _id: '11', title: 'Floral Maxi Dress', price: 1800, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600', category: 'dresses', ratings: { rate: 4.3, count: 120 }, stock: 20 },
        { _id: '12', title: 'Designer Lehenga Choli', price: 8500, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=600', category: 'dresses', ratings: { rate: 4.9, count: 85 }, stock: 5 },
        { _id: '21', title: 'Velvet Evening Gown', price: 5600, image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&q=80&w=600', category: 'dresses', ratings: { rate: 4.8, count: 42 }, stock: 12 },
        { _id: '22', title: 'Cotton Kurta Set', price: 1500, image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&q=80&w=600', category: 'dresses', ratings: { rate: 4.4, count: 310 }, stock: 50 },
        { _id: '31', title: 'Summer Sundress', price: 1200, image: 'https://images.unsplash.com/photo-1539008835279-43467450823c?auto=format&fit=crop&q=80&w=600', category: 'dresses', ratings: { rate: 4.2, count: 95 }, stock: 25 },
        { _id: '32', title: 'Cocktail Party Dress', price: 4200, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=600', category: 'dresses', ratings: { rate: 4.6, count: 68 }, stock: 8 },
        { _id: '33', title: 'Bridal Kanjeevaram', price: 12000, image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600', category: 'dresses', ratings: { rate: 4.9, count: 32 }, stock: 3 },
        { _id: '34', title: 'Modern Prom Gown', price: 6500, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600', category: 'dresses', ratings: { rate: 4.7, count: 54 }, stock: 7 },

        // Makeup (Beauty & Cosmetics) - 10 items
        { _id: '3', title: 'Matte Liquid Lipstick', price: 950, image: 'https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=600', category: 'makeup', ratings: { rate: 4.8, count: 320 }, stock: 50 },
        { _id: '4', title: 'Luxury Eyeshadow Palette', price: 2100, image: 'https://images.unsplash.com/photo-1512496011931-a2c38827c4c5?auto=format&fit=crop&q=80&w=600', category: 'makeup', ratings: { rate: 4.9, count: 150 }, stock: 25 },
        { _id: '13', title: 'Glow Foundation', price: 1200, image: 'https://images.unsplash.com/photo-1596462502278-27bfac4033c8?auto=format&fit=crop&q=80&w=600', category: 'makeup', ratings: { rate: 4.6, count: 210 }, stock: 40 },
        { _id: '14', title: 'Pro Makeup Brush Set', price: 2500, image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600', category: 'makeup', ratings: { rate: 4.7, count: 180 }, stock: 15 },
        { _id: '23', title: 'Hydrating Face Primer', price: 850, image: 'https://images.unsplash.com/photo-1557202229-42b7bfc8cf91?auto=format&fit=crop&q=80&w=600', category: 'makeup', ratings: { rate: 4.5, count: 95 }, stock: 60 },
        { _id: '24', title: 'Waterproof Mascara', price: 700, image: 'https://images.unsplash.com/photo-1512496011931-a2c38827c4c5?auto=format&fit=crop&q=80&w=600', category: 'makeup', ratings: { rate: 4.3, count: 240 }, stock: 100 },
        { _id: '35', title: 'Nail Polish Collection', price: 1500, image: 'https://images.unsplash.com/photo-1604654894610-df4906689794?auto=format&fit=crop&q=80&w=600', category: 'makeup', ratings: { rate: 4.4, count: 110 }, stock: 35 },
        { _id: '36', title: 'Blush & Highlighter', price: 1800, image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600', category: 'makeup', ratings: { rate: 4.6, count: 75 }, stock: 20 },
        { _id: '37', title: 'Eye Liner Pencil', price: 450, image: 'https://images.unsplash.com/photo-1512496011931-a2c38827c4c5?auto=format&fit=crop&q=80&w=600', category: 'makeup', ratings: { rate: 4.2, count: 180 }, stock: 80 },
        { _id: '38', title: 'Complete Beauty Kit', price: 4500, image: 'https://images.unsplash.com/photo-1596462502278-27bfac4033c8?auto=format&fit=crop&q=80&w=600', category: 'makeup', ratings: { rate: 4.9, count: 45 }, stock: 10 },

        // Shoes (Sports & Fashion) - 10 items
        { _id: '5', title: 'Running Sports Shoes', price: 3500, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600', category: 'shoes', ratings: { rate: 4.4, count: 422 }, stock: 30 },
        { _id: '6', title: 'Casual White Sneakers', price: 1800, image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=600', category: 'shoes', ratings: { rate: 4.2, count: 560 }, stock: 45 },
        { _id: '15', title: 'Classic Leather Loafers', price: 4200, image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=600', category: 'shoes', ratings: { rate: 4.5, count: 130 }, stock: 12 },
        { _id: '16', title: 'Strappy Evening Heels', price: 3800, image: 'https://images.unsplash.com/photo-1596702994270-9c2da09dd2fc?auto=format&fit=crop&q=80&w=600', category: 'shoes', ratings: { rate: 4.4, count: 95 }, stock: 18 },
        { _id: '25', title: 'Chunky Sole Boots', price: 4800, image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=600', category: 'shoes', ratings: { rate: 4.7, count: 52 }, stock: 10 },
        { _id: '26', title: 'Slip-on Canvas Shoes', price: 1200, image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600', category: 'shoes', ratings: { rate: 4.1, count: 185 }, stock: 40 },
        { _id: '39', title: 'Retro High-Tops', price: 3200, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600', category: 'shoes', ratings: { rate: 4.3, count: 140 }, stock: 22 },
        { _id: '40', title: 'Professional Oxfords', price: 5500, image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=600', category: 'shoes', ratings: { rate: 4.8, count: 35 }, stock: 15 },
        { _id: '41', title: 'Glitter Party Pumps', price: 4600, image: 'https://images.unsplash.com/photo-1596702994270-9c2da09dd2fc?auto=format&fit=crop&q=80&w=600', category: 'shoes', ratings: { rate: 4.5, count: 62 }, stock: 12 },
        { _id: '42', title: 'Outdoor Trekking Boots', price: 7200, image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=600', category: 'shoes', ratings: { rate: 4.9, count: 28 }, stock: 6 },

        // Bags (Handbags & Backpacks) - 10 items
        { _id: '7', title: 'Leather Handbag', price: 5400, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600', category: 'bags', ratings: { rate: 4.6, count: 95 }, stock: 12 },
        { _id: '8', title: 'Designer Clutch', price: 2800, image: 'https://images.unsplash.com/photo-1566150905458-1bf1fd113f0d?auto=format&fit=crop&q=80&w=600', category: 'bags', ratings: { rate: 4.7, count: 64 }, stock: 8 },
        { _id: '17', title: 'Urban Travel Backpack', price: 3200, image: 'https://images.unsplash.com/photo-1553062407-98eeb94c6a62?auto=format&fit=crop&q=80&w=600', category: 'bags', ratings: { rate: 4.8, count: 156 }, stock: 25 },
        { _id: '18', title: 'Mini Crossbody Bag', price: 2200, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600', category: 'bags', ratings: { rate: 4.5, count: 88 }, stock: 30 },
        { _id: '27', title: 'Tote Canvas Bag', price: 800, image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600', category: 'bags', ratings: { rate: 4.2, count: 210 }, stock: 100 },
        { _id: '28', title: 'Leather Messenger Bag', price: 4500, image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=600', category: 'bags', ratings: { rate: 4.6, count: 45 }, stock: 15 },
        { _id: '43', title: 'Glam Evening Bag', price: 3500, image: 'https://images.unsplash.com/photo-1566150905458-1bf1fd113f0d?auto=format&fit=crop&q=80&w=600', category: 'bags', ratings: { rate: 4.7, count: 32 }, stock: 10 },
        { _id: '44', title: 'Vintage Satchel', price: 5200, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600', category: 'bags', ratings: { rate: 4.8, count: 18 }, stock: 5 },
        { _id: '45', title: 'Sports Duffel Bag', price: 2400, image: 'https://images.unsplash.com/photo-1553062407-98eeb94c6a62?auto=format&fit=crop&q=80&w=600', category: 'bags', ratings: { rate: 4.4, count: 90 }, stock: 40 },
        { _id: '46', title: 'Luxury Shoulder Bag', price: 8900, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600', category: 'bags', ratings: { rate: 4.9, count: 12 }, stock: 4 },

        // Accessories (Watches & Jewelry) - 10 items
        { _id: '9', title: 'Smart Quartz Watch', price: 7500, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600', category: 'accessories', ratings: { rate: 4.9, count: 110 }, stock: 5 },
        { _id: '10', title: 'Gold Plated Necklace', price: 1200, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600', category: 'accessories', ratings: { rate: 4.3, count: 88 }, stock: 20 },
        { _id: '19', title: 'Classic Wayfarer Sunglasses', price: 2900, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=600', category: 'accessories', ratings: { rate: 4.6, count: 210 }, stock: 15 },
        { _id: '20', title: 'Premium Silk Scarf', price: 1500, image: 'https://images.unsplash.com/photo-1582234053912-32b7194f4f34?auto=format&fit=crop&q=80&w=600', category: 'accessories', ratings: { rate: 4.4, count: 65 }, stock: 25 },
        { _id: '29', title: 'Leather Card Holder', price: 600, image: 'https://images.unsplash.com/photo-1598075702139-497743cd3400?auto=format&fit=crop&q=80&w=600', category: 'accessories', ratings: { rate: 4.2, count: 120 }, stock: 40 },
        { _id: '30', title: 'Silver Hoop Earrings', price: 900, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600', category: 'accessories', ratings: { rate: 4.5, count: 75 }, stock: 30 },
        { _id: '47', title: 'Rose Gold Bracelet', price: 3200, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=600', category: 'accessories', ratings: { rate: 4.8, count: 42 }, stock: 18 },
        { _id: '48', title: 'Luxury Aviation Watch', price: 15000, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600', category: 'accessories', ratings: { rate: 4.9, count: 24 }, stock: 2 },
        { _id: '49', title: 'Diamond Stud Earrings', price: 25000, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600', category: 'accessories', ratings: { rate: 5.0, count: 15 }, stock: 5 },
        { _id: '50', title: 'Fashion Belt Set', price: 1800, image: 'https://images.unsplash.com/photo-1598075702139-497743cd3400?auto=format&fit=crop&q=80&w=600', category: 'accessories', ratings: { rate: 4.3, count: 110 }, stock: 45 },
    ];



    useEffect(() => {

        const fetchProducts = async () => {
            setLoading(true);
            try {
                const res = await axios.get('http://localhost:5001/api/products');
                if (res.data && res.data.length > 0) {
                    setProducts(res.data);
                } else {
                    setProducts(mockData);
                }
            } catch (err) {
                console.error("Error fetching products", err);
                setProducts(mockData);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    // Sync URL params to State (with cleanup)
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const catParam = params.get('category');
        const searchParam = params.get('search');

        setCategory(catParam || 'all');
        setSearch(searchParam || '');
    }, [location]);

    // Robust Multi-Term Search & Filtering
    useEffect(() => {
        if (!products.length && !loading) return;

        let result = [...products];

        // Search Filter (checks title and category, supports multi-word)
        if (search.trim()) {
            const terms = search.toLowerCase().split(' ').filter(t => t.length > 0);
            result = result.filter(p => {
                const searchableText = `${p.title} ${p.category}`.toLowerCase();
                return terms.every(term => searchableText.includes(term));
            });
        }

        // Category Filter
        if (category !== 'all') {
            result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
        }

        // Price Filter
        result = result.filter(p => p.price <= priceRange);

        // Rating Filter
        if (rating > 0) {
            result = result.filter(p => (p.ratings?.rate || 0) >= rating);
        }

        // Sorting
        if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
        if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
        if (sortBy === 'rating') result.sort((a, b) => (b.ratings?.rate || 0) - (a.ratings?.rate || 0));

        setFilteredProducts(result);
    }, [search, category, priceRange, rating, sortBy, products, loading]);

    const resetFilters = () => {
        setCategory('all');
        setPriceRange(10000);
        setRating(0);
        setSortBy('newest');
        setSearch('');
    };

    return (
        <div className="shop-page container pt-100">
            <div className="shop-layout">
                {/* Sidebar Filters */}
                <aside className={`shop-sidebar ${showFilters ? 'show' : ''}`}>
                    <div className="sidebar-header">
                        <h3>Filters</h3>
                        <button className="reset-btn" onClick={resetFilters}>Reset All</button>
                        <button className="close-filters md-hide" onClick={() => setShowFilters(false)}><X /></button>
                    </div>

                    <div className="filter-group">
                        <h4>Search</h4>
                        <div className="search-box">
                            <Search size={18} />
                            <input
                                type="text"
                                placeholder="Find a product..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="filter-group">
                        <h4>Categories</h4>
                        <div className="category-list">
                            {['all', 'dresses', 'makeup', 'shoes', 'bags', 'accessories'].map(cat => (
                                <label key={cat} className="category-item">
                                    <input
                                        type="radio"
                                        name="category"
                                        checked={category === cat}
                                        onChange={() => setCategory(cat)}
                                    />
                                    <span className="capitalize">{cat}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="filter-group">
                        <h4>Price Range: ₹{priceRange}</h4>
                        <input
                            type="range"
                            min="0"
                            max="10000"
                            step="100"
                            value={priceRange}
                            onChange={(e) => setPriceRange(parseInt(e.target.value))}
                            className="price-slider"
                        />
                    </div>

                    <div className="filter-group">
                        <h4>Minimum Rating</h4>
                        <div className="rating-filter">
                            {[4, 3, 2, 1].map(num => (
                                <button
                                    key={num}
                                    className={`rating-btn ${rating === num ? 'active' : ''}`}
                                    onClick={() => setRating(num === rating ? 0 : num)}
                                >
                                    {num}+ <Star size={14} fill={num <= rating ? "currentColor" : "none"} />
                                </button>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="shop-content">
                    <div className="shop-header">
                        <div className="results-count">
                            Showing <strong>{filteredProducts.length}</strong> products
                        </div>

                        <div className="shop-controls">
                            <button className="mobile-filter-btn" onClick={() => setShowFilters(true)}>
                                <Filter size={18} /> Filters
                            </button>

                            <div className="sort-box">
                                <SlidersHorizontal size={18} />
                                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                                    <option value="newest">Newest Arrivals</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="rating">Top Rated</option>
                                </select>
                                <ChevronDown size={14} className="select-arrow" />
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading-state">
                            <div className="loader"></div>
                            <p>Fetching premium products...</p>
                        </div>
                    ) : (filteredProducts.length > 0) ? (
                        <div className="product-grid">
                            {filteredProducts.map(product => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">
                            <Search size={48} />
                            <h3>No products found</h3>
                            <p>Try adjusting your filters or searching for "{search}".</p>
                            <button className="btn btn-secondary" onClick={resetFilters}>Clear Filters</button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Shop;
