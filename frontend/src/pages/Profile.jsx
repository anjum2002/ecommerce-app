import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Package, Settings, LogOut, Loader2 } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5001/api/users/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProfile(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchProfile();
  }, [user]);

  if (!user) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
        <div className="auth-card">
          <h2 style={{ marginBottom: '20px' }}>Access Denied</h2>
          <p style={{ color: '#64748b', marginBottom: '30px' }}>Please login to view your profile.</p>
          <a href="/login" className="btn btn-primary">Login Now</a>
        </div>
      </div>
    );
  }

  return (
    <div className="container profile-container animate-fade-in">
      <div className="profile-grid">
        {/* Sidebar */}
        <div className="profile-sidebar">
          <div className="profile-card user-info-card">
            <div className="profile-avatar-large">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="user-name-display">{user.name}</h2>
            <p className="user-email-display">{user.email}</p>
            {user.isAdmin && <span className="admin-badge">Administrator</span>}

            <div className="profile-nav">
              <button className="profile-nav-item active"><User size={18} /> Overview</button>
              <button className="profile-nav-item"><Package size={18} /> My Orders</button>
              <button className="profile-nav-item"><Settings size={18} /> Settings</button>
              <button onClick={logout} className="profile-nav-item logout"><LogOut size={18} /> Logout</button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="profile-main">
          <div className="profile-card">
            <h3 className="section-title">Account Details</h3>
            {loading ? (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
                <Loader2 className="animate-spin" />
              </div>
            ) : profile ? (
              <div className="details-grid">
                <div className="detail-item">
                  <div className="detail-icon"><User size={20} /></div>
                  <div>
                    <p className="detail-label">Full Name</p>
                    <p className="detail-value">{profile.name}</p>
                  </div>
                </div>
                <div className="detail-item">
                  <div className="detail-icon"><Mail size={20} /></div>
                  <div>
                    <p className="detail-label">Email Address</p>
                    <p className="detail-value">{profile.email}</p>
                  </div>
                </div>
                <div className="detail-item">
                  <div className="detail-icon"><Shield size={20} /></div>
                  <div>
                    <p className="detail-label">Account Role</p>
                    <p className="detail-value">{profile.isAdmin ? 'Admin' : 'Customer'}</p>
                  </div>
                </div>
              </div>
            ) : (
              <p>Failed to load profile details.</p>
            )}
          </div>

          <div className="profile-card mt-24">
            <h3 className="section-title">Recent Activity</h3>
            <div className="empty-state">
              <Package size={48} className="empty-icon" />
              <p>No recent orders found.</p>
              <a href="/products" className="btn btn-secondary mt-16">Start Shopping</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
