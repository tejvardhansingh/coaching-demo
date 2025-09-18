import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock form submission
    setTimeout(() => {
      alert('Thank you for your enquiry! We will get back to you within 24 hours.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        course: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Address',
      details: ['123 Education Street', 'Knowledge Park, Mumbai - 400001', 'Maharashtra, India']
    },
    {
      icon: 'fas fa-phone',
      title: 'Phone',
      details: ['+91 98765 43210', '+91 98765 43211', 'Mon-Sat: 9:00 AM - 7:00 PM']
    },
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      details: ['info@caexcellence.com', 'admissions@caexcellence.com', 'support@caexcellence.com']
    },
    {
      icon: 'fas fa-clock',
      title: 'Office Hours',
      details: ['Monday - Friday: 9:00 AM - 7:00 PM', 'Saturday: 9:00 AM - 5:00 PM', 'Sunday: Closed']
    }
  ];

  const branches = [
    {
      name: 'Mumbai Main Branch',
      address: '123 Education Street, Knowledge Park, Mumbai - 400001',
      phone: '+91 98765 43210',
      email: 'mumbai@caexcellence.com'
    },
    {
      name: 'Delhi Branch',
      address: '456 Learning Avenue, CP, New Delhi - 110001',
      phone: '+91 98765 43212',
      email: 'delhi@caexcellence.com'
    },
    {
      name: 'Bangalore Branch',
      address: '789 Study Road, MG Road, Bangalore - 560001',
      phone: '+91 98765 43213',
      email: 'bangalore@caexcellence.com'
    },
    {
      name: 'Pune Branch',
      address: '321 Academy Lane, FC Road, Pune - 411004',
      phone: '+91 98765 43214',
      email: 'pune@caexcellence.com'
    }
  ];

  const faqs = [
    {
      question: 'What are the admission requirements?',
      answer: 'For CA Foundation, you need to have completed 10+2. For Intermediate, you need to have cleared CA Foundation or be a graduate. For Final, you need to have cleared CA Intermediate.'
    },
    {
      question: 'Do you provide online classes?',
      answer: 'Yes, we offer both online and offline classes. Our online platform includes live interactive sessions, recorded lectures, and digital study materials.'
    },
    {
      question: 'What is the fee structure?',
      answer: 'Our fees vary by course level. CA Foundation courses start from ₹15,000, Intermediate from ₹25,000, and Final from ₹18,000. We also offer installment options.'
    },
    {
      question: 'Do you provide study materials?',
      answer: 'Yes, we provide comprehensive study materials including printed notes, digital resources, practice papers, and access to our online library.'
    },
    {
      question: 'What is your success rate?',
      answer: 'We maintain a 95% success rate across all CA levels. Our students consistently perform well in ICAI examinations.'
    }
  ];

  return (
    <div className="contact">
      <div className="contact-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch with us for admissions, course information, or any queries</p>
        </div>
      </div>

      <div className="container">
        {/* Contact Info and Form Section */}
        <div className="contact-main">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>We're here to help you with your CA journey. Reach out to us through any of the following channels.</p>
            
            <div className="contact-cards">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-card">
                  <div className="contact-icon">
                    <i className={info.icon}></i>
                  </div>
                  <div className="contact-details">
                    <h4>{info.title}</h4>
                    {info.details.map((detail, idx) => (
                      <p key={idx}>{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="social-links">
              <h4>Follow Us</h4>
              <div className="social-icons">
                <a href="#" className="social-link facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="social-link twitter">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="social-link instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="social-link linkedin">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="#" className="social-link youtube">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="enquiry-form">
            <h2>Send us an Enquiry</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your phone number"
                  />
                </div>
                <div className="form-group">
                  <label>Course Interest</label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                  >
                    <option value="">Select a course</option>
                    <option value="foundation">CA Foundation</option>
                    <option value="intermediate">CA Intermediate</option>
                    <option value="final">CA Final</option>
                    <option value="taxation">Taxation Course</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="5"
                  placeholder="Tell us about your requirements or any questions you have"
                ></textarea>
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Sending...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i>
                    Send Enquiry
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="map-section">
          <h2>Find Us</h2>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.9999999999995!2d72.8777!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA0JzMzLjYiTiA3MsKwNTInMzkuNyJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="CA Excellence Academy Location"
            ></iframe>
          </div>
        </div>

        {/* Branches Section */}
        <div className="branches-section">
          <h2>Our Branches</h2>
          <div className="branches-grid">
            {branches.map((branch, index) => (
              <div key={index} className="branch-card">
                <h4>{branch.name}</h4>
                <div className="branch-info">
                  <div className="branch-detail">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>{branch.address}</span>
                  </div>
                  <div className="branch-detail">
                    <i className="fas fa-phone"></i>
                    <span>{branch.phone}</span>
                  </div>
                  <div className="branch-detail">
                    <i className="fas fa-envelope"></i>
                    <span>{branch.email}</span>
                  </div>
                </div>
                <button className="directions-btn">
                  <i className="fas fa-directions"></i>
                  Get Directions
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <div className="faq-question">
                  <h4>{faq.question}</h4>
                  <i className="fas fa-chevron-down"></i>
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
