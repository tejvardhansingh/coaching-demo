import React, { useState } from 'react';
import './Header.css';

const Header = ({ currentPage, setCurrentPage, isLoggedIn, setIsLoggedIn, user, setUser }) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    // Mock login - in real app, this would connect to backend
    setUser({ name: 'John Doe', email: 'john@example.com', enrolledCourses: ['CA Foundation', 'CA Intermediate'] });
    setIsLoggedIn(true);
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    if (currentPage === 'dashboard') {
      setCurrentPage('home');
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: 'fas fa-home' },
    { id: 'courses', label: 'Courses', icon: 'fas fa-graduation-cap' },
    { id: 'faculty', label: 'Faculty', icon: 'fas fa-chalkboard-teacher' },
    { id: 'study-material', label: 'Study Material', icon: 'fas fa-book' },
    { id: 'gallery', label: 'Gallery', icon: 'fas fa-images' },
    { id: 'notifications', label: 'Updates', icon: 'fas fa-bell' },
    { id: 'contact', label: 'Contact', icon: 'fas fa-envelope' }
  ];

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <i className="fas fa-calculator"></i>
              <span>CA Excellence Academy</span>
            </div>

            <nav className={`nav ${showMobileMenu ? 'nav-open' : ''}`}>
              {navItems.map(item => (
                <button
                  key={item.id}
                  className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setShowMobileMenu(false);
                  }}
                >
                  <i className={item.icon}></i>
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="header-actions">
              {isLoggedIn ? (
                <div className="user-menu">
                  <button
                    className="dashboard-btn"
                    onClick={() => setCurrentPage('dashboard')}
                  >
                    <i className="fas fa-user-circle"></i>
                    Dashboard
                  </button>
                  <button className="logout-btn" onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt"></i>
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  className="login-btn"
                  onClick={() => setShowLoginModal(true)}
                >
                  <i className="fas fa-sign-in-alt"></i>
                  Login
                </button>
              )}

              <button
                className="mobile-menu-btn"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
              >
                <i className={`fas ${showMobileMenu ? 'fa-times' : 'fa-bars'}`}></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Student Login</h3>
              <button
                className="modal-close"
                onClick={() => setShowLoginModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleLogin} className="login-form">
              <div className="form-group">
                <label>Email</label>
                <input type="email" required placeholder="Enter your email" />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" required placeholder="Enter your password" />
              </div>
              <button type="submit" className="submit-btn">
                <i className="fas fa-sign-in-alt"></i>
                Login
              </button>
              <div className="form-footer">
                <a href="#forgot">Forgot Password?</a>
                <a href="#register">New Student? Register Here</a>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
