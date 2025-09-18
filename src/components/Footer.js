import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Courses', href: '#courses' },
    { name: 'Faculty', href: '#faculty' },
    { name: 'Admissions', href: '#admissions' },
    { name: 'Results', href: '#results' },
    { name: 'Career Guidance', href: '#career' }
  ];

  const courses = [
    { name: 'CA Foundation', href: '#foundation' },
    { name: 'CA Intermediate', href: '#intermediate' },
    { name: 'CA Final', href: '#final' },
    { name: 'Taxation Course', href: '#taxation' },
    { name: 'Online Classes', href: '#online' },
    { name: 'Mock Tests', href: '#tests' }
  ];

  const resources = [
    { name: 'Study Material', href: '#material' },
    { name: 'Practice Papers', href: '#papers' },
    { name: 'Video Lectures', href: '#videos' },
    { name: 'E-Books', href: '#ebooks' },
    { name: 'Mobile App', href: '#app' },
    { name: 'Student Portal', href: '#portal' }
  ];

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-content">
            {/* Company Info */}
            <div className="footer-section">
              <div className="footer-logo">
                <i className="fas fa-calculator"></i>
                <span>CA Excellence Academy</span>
              </div>
              <p className="footer-description">
                Leading CA coaching institute with over 15 years of experience in providing 
                quality education and achieving excellent results in CA examinations.
              </p>
              <div className="contact-info">
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>123 Education Street, Mumbai - 400001</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-phone"></i>
                  <span>+91 98765 43210</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <span>info@caexcellence.com</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Courses */}
            <div className="footer-section">
              <h4>Our Courses</h4>
              <ul className="footer-links">
                {courses.map((course, index) => (
                  <li key={index}>
                    <a href={course.href}>{course.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="footer-section">
              <h4>Resources</h4>
              <ul className="footer-links">
                {resources.map((resource, index) => (
                  <li key={index}>
                    <a href={resource.href}>{resource.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter & Social */}
            <div className="footer-section">
              <h4>Stay Connected</h4>
              <p>Subscribe to our newsletter for updates and exam alerts</p>
              <div className="newsletter-form">
                <input type="email" placeholder="Enter your email" />
                <button type="submit">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
              <div className="social-links">
                <a href="#" className="social-link facebook" title="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="social-link twitter" title="Twitter">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="social-link instagram" title="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="social-link linkedin" title="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="#" className="social-link youtube" title="YouTube">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; {currentYear} CA Excellence Academy. All rights reserved.</p>
            </div>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#refund">Refund Policy</a>
              <a href="#sitemap">Sitemap</a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="floating-actions">
        <button className="float-btn whatsapp" title="WhatsApp Support">
          <i className="fab fa-whatsapp"></i>
        </button>
        <button className="float-btn call" title="Call Us">
          <i className="fas fa-phone"></i>
        </button>
        <button className="float-btn chat" title="Live Chat">
          <i className="fas fa-comments"></i>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
