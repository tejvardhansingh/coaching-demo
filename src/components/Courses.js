import React, { useState } from 'react';
import './Courses.css';

const Courses = ({ isLoggedIn, user }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const courses = [
    {
      id: 1,
      title: 'CA Foundation Complete Course',
      category: 'foundation',
      level: 'Beginner',
      duration: '6 Months',
      price: '₹15,000',
      originalPrice: '₹20,000',
      rating: 4.8,
      students: 1200,
      instructor: 'CA Rajesh Kumar',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop',
      features: ['Live Classes', 'Recorded Videos', 'Study Material', 'Mock Tests', 'Doubt Support'],
      description: 'Comprehensive foundation course covering all subjects with expert guidance.',
      subjects: ['Accounting', 'Law', 'Mathematics', 'Economics']
    },
    {
      id: 2,
      title: 'CA Intermediate Group 1',
      category: 'intermediate',
      level: 'Intermediate',
      duration: '8 Months',
      price: '₹25,000',
      originalPrice: '₹30,000',
      rating: 4.9,
      students: 800,
      instructor: 'CA Priya Sharma',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop',
      features: ['Live Classes', 'Case Studies', 'Practical Training', 'Industry Exposure', '24/7 Support'],
      description: 'Advanced intermediate course with practical applications and real-world scenarios.',
      subjects: ['Financial Reporting', 'Laws & Ethics', 'Cost & Management Accounting', 'Taxation']
    },
    {
      id: 3,
      title: 'CA Final Strategic Financial Management',
      category: 'final',
      level: 'Advanced',
      duration: '4 Months',
      price: '₹18,000',
      originalPrice: '₹22,000',
      rating: 4.7,
      students: 600,
      instructor: 'CA Amit Gupta',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
      features: ['Expert Faculty', 'Case Study Analysis', 'Practice Papers', 'One-on-One Mentoring'],
      description: 'Specialized course for CA Final SFM with focus on practical problem solving.',
      subjects: ['Financial Management', 'Strategic Management', 'Risk Management', 'Corporate Finance']
    },
    {
      id: 4,
      title: 'CA Final Advanced Auditing',
      category: 'final',
      level: 'Advanced',
      duration: '3 Months',
      price: '₹16,000',
      originalPrice: '₹20,000',
      rating: 4.6,
      students: 450,
      instructor: 'CA Neha Patel',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=250&fit=crop',
      features: ['Practical Auditing', 'Case Studies', 'Industry Standards', 'Professional Ethics'],
      description: 'Comprehensive auditing course with emphasis on practical applications.',
      subjects: ['Advanced Auditing', 'Professional Ethics', 'Quality Control', 'Reporting Standards']
    },
    {
      id: 5,
      title: 'Taxation Masterclass',
      category: 'specialization',
      level: 'All Levels',
      duration: '2 Months',
      price: '₹12,000',
      originalPrice: '₹15,000',
      rating: 4.8,
      students: 900,
      instructor: 'CA Vikash Singh',
      image: 'https://images.unsplash.com/photo-1554224154-26032fced8bd?w=400&h=250&fit=crop',
      features: ['Latest Updates', 'Practical Cases', 'Return Filing', 'GST Compliance'],
      description: 'Complete taxation course covering direct and indirect taxes.',
      subjects: ['Income Tax', 'GST', 'Corporate Tax', 'International Taxation']
    },
    {
      id: 6,
      title: 'Financial Reporting & Analysis',
      category: 'specialization',
      level: 'Intermediate',
      duration: '3 Months',
      price: '₹14,000',
      originalPrice: '₹18,000',
      rating: 4.7,
      students: 550,
      instructor: 'CA Sunita Rao',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
      features: ['Financial Analysis', 'Ratio Analysis', 'Cash Flow', 'Valuation Methods'],
      description: 'Master financial reporting and analysis techniques for better decision making.',
      subjects: ['Financial Statements', 'Ratio Analysis', 'Cash Flow Analysis', 'Valuation']
    }
  ];

  const categories = [
    { id: 'all', label: 'All Courses', icon: 'fas fa-th-large' },
    { id: 'foundation', label: 'Foundation', icon: 'fas fa-seedling' },
    { id: 'intermediate', label: 'Intermediate', icon: 'fas fa-chart-line' },
    { id: 'final', label: 'Final', icon: 'fas fa-crown' },
    { id: 'specialization', label: 'Specialization', icon: 'fas fa-star' }
  ];

  const filteredCourses = selectedCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === selectedCategory);

  const handleEnroll = (course) => {
    setSelectedCourse(course);
    setShowEnrollModal(true);
  };

  const handleEnrollConfirm = () => {
    if (!isLoggedIn) {
      alert('Please login to enroll in courses');
      return;
    }
    // Mock enrollment logic
    alert(`Successfully enrolled in ${selectedCourse.title}!`);
    setShowEnrollModal(false);
  };

  return (
    <div className="courses">
      <div className="courses-header">
        <div className="container">
          <h1>Our Courses</h1>
          <p>Choose from our comprehensive range of CA courses designed for success</p>
        </div>
      </div>

      <div className="container">
        {/* Category Filter */}
        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <i className={category.icon}></i>
              {category.label}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="courses-grid">
          {filteredCourses.map(course => (
            <div key={course.id} className="course-card">
              <div className="course-image">
                <img src={course.image} alt={course.title} />
                <div className="course-level">{course.level}</div>
              </div>
              
              <div className="course-content">
                <div className="course-header">
                  <h3>{course.title}</h3>
                  <div className="course-rating">
                    <i className="fas fa-star"></i>
                    <span>{course.rating}</span>
                    <span className="students">({course.students} students)</span>
                  </div>
                </div>

                <p className="course-description">{course.description}</p>

                <div className="course-details">
                  <div className="detail-item">
                    <i className="fas fa-user-tie"></i>
                    <span>{course.instructor}</span>
                  </div>
                  <div className="detail-item">
                    <i className="fas fa-clock"></i>
                    <span>{course.duration}</span>
                  </div>
                </div>

                <div className="course-subjects">
                  {course.subjects.map((subject, index) => (
                    <span key={index} className="subject-tag">{subject}</span>
                  ))}
                </div>

                <div className="course-features">
                  {course.features.slice(0, 3).map((feature, index) => (
                    <div key={index} className="feature-item">
                      <i className="fas fa-check"></i>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="course-footer">
                  <div className="course-price">
                    <span className="current-price">{course.price}</span>
                    <span className="original-price">{course.originalPrice}</span>
                  </div>
                  <div className="course-actions">
                    <button className="demo-btn">
                      <i className="fas fa-play"></i>
                      Demo
                    </button>
                    <button 
                      className="enroll-btn"
                      onClick={() => handleEnroll(course)}
                    >
                      <i className="fas fa-shopping-cart"></i>
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enrollment Modal */}
      {showEnrollModal && selectedCourse && (
        <div className="modal-overlay" onClick={() => setShowEnrollModal(false)}>
          <div className="modal-content enrollment-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Enroll in Course</h3>
              <button
                className="modal-close"
                onClick={() => setShowEnrollModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="enrollment-details">
              <div className="course-summary">
                <img src={selectedCourse.image} alt={selectedCourse.title} />
                <div className="summary-content">
                  <h4>{selectedCourse.title}</h4>
                  <p>Instructor: {selectedCourse.instructor}</p>
                  <p>Duration: {selectedCourse.duration}</p>
                  <div className="price-summary">
                    <span className="final-price">{selectedCourse.price}</span>
                    <span className="original-price">{selectedCourse.originalPrice}</span>
                  </div>
                </div>
              </div>

              <div className="features-included">
                <h5>What's Included:</h5>
                <ul>
                  {selectedCourse.features.map((feature, index) => (
                    <li key={index}>
                      <i className="fas fa-check"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="enrollment-actions">
                <button className="cancel-btn" onClick={() => setShowEnrollModal(false)}>
                  Cancel
                </button>
                <button className="confirm-enroll-btn" onClick={handleEnrollConfirm}>
                  <i className="fas fa-credit-card"></i>
                  Proceed to Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;
