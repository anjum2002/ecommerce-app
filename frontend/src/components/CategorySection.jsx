import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CategorySection.css';

const categories = [
    { name: 'Dresses', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=400', slug: 'dresses' },
    { name: 'Makeup', image: 'https://images.unsplash.com/photo-1512496011931-a2c38827c4c5?auto=format&fit=crop&q=80&w=400', slug: 'makeup' },
    { name: 'Shoes', image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=400', slug: 'shoes' },
    { name: 'Bags', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=400', slug: 'bags' },
    { name: 'Accessories', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400', slug: 'accessories' }
];

const CategorySection = () => {
    const navigate = useNavigate();

    return (
        <section className="categories-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Shop by Category</h2>
                    <p className="section-subtitle">Find exactly what you're looking for</p>
                </div>

                <div className="categories-grid">
                    {categories.map((cat, idx) => (
                        <div
                            key={idx}
                            className="category-card"
                            onClick={() => navigate(`/shop?category=${cat.slug}`)}
                        >
                            <img src={cat.image} alt={cat.name} className="category-img" />
                            <div className="category-overlay">
                                <h3 className="category-name">{cat.name}</h3>
                                <span className="category-count">Explore Now</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategorySection;
