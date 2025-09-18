import React, { useState } from 'react';
import './Notifications.css';

const Notifications = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const notifications = [
    {
      id: 1,
      title: 'CA Foundation December 2024 Exam Registration Open',
      category: 'exam-alert',
      date: '2024-09-10',
      priority: 'high',
      content: 'ICAI has announced the registration for CA Foundation December 2024 examination. Last date for registration is October 15, 2024. Students are advised to complete their registration at the earliest.',
      link: 'https://icai.org',
      isNew: true
    },
    {
      id: 2,
      title: 'New Batch Starting - CA Intermediate Group 1',
      category: 'announcement',
      date: '2024-09-08',
      priority: 'medium',
      content: 'We are starting a new batch for CA Intermediate Group 1 from September 20, 2024. Limited seats available. Contact our admission team for enrollment.',
      link: null,
      isNew: true
    },
    {
      id: 3,
      title: 'Updated Study Material Available',
      category: 'study-material',
      date: '2024-09-05',
      priority: 'medium',
      content: 'Updated study material for CA Final Strategic Financial Management is now available for download. All enrolled students can access the material from their dashboard.',
      link: null,
      isNew: false
    },
    {
      id: 4,
      title: 'Mock Test Series for CA Foundation',
      category: 'announcement',
      date: '2024-09-03',
      priority: 'high',
      content: 'Comprehensive mock test series for CA Foundation students is now live. Practice with real exam pattern questions and get detailed performance analysis.',
      link: null,
      isNew: false
    },
    {
      id: 5,
      title: 'Holiday Notice - Ganesh Chaturthi',
      category: 'holiday',
      date: '2024-09-01',
      priority: 'low',
      content: 'Our institute will remain closed on September 7, 2024, on account of Ganesh Chaturthi. Regular classes will resume from September 8, 2024.',
      link: null,
      isNew: false
    },
    {
      id: 6,
      title: 'CA Final May 2024 Results Declared',
      category: 'exam-alert',
      date: '2024-08-28',
      priority: 'high',
      content: 'ICAI has declared CA Final May 2024 examination results. Congratulations to all our students who have cleared the examination. Result analysis session scheduled for August 30.',
      link: 'https://icai.org/results',
      isNew: false
    },
    {
      id: 7,
      title: 'Guest Lecture by Industry Expert',
      category: 'event',
      date: '2024-08-25',
      priority: 'medium',
      content: 'Special guest lecture on "Emerging Trends in Financial Reporting" by CA Suresh Patel, Partner at ABC & Associates. Date: September 15, 2024, Time: 2:00 PM.',
      link: null,
      isNew: false
    },
    {
      id: 8,
      title: 'Fee Payment Reminder',
      category: 'announcement',
      date: '2024-08-20',
      priority: 'medium',
      content: 'Reminder for students to clear their pending course fees by August 31, 2024. Late payment charges will be applicable after the due date.',
      link: null,
      isNew: false
    }
  ];

  const categories = [
    { id: 'all', label: 'All Updates', icon: 'fas fa-list', color: '#2a5298' },
    { id: 'exam-alert', label: 'Exam Alerts', icon: 'fas fa-exclamation-triangle', color: '#e74c3c' },
    { id: 'announcement', label: 'Announcements', icon: 'fas fa-bullhorn', color: '#f39c12' },
    { id: 'study-material', label: 'Study Material', icon: 'fas fa-book', color: '#27ae60' },
    { id: 'event', label: 'Events', icon: 'fas fa-calendar-alt', color: '#9b59b6' },
    { id: 'holiday', label: 'Holidays', icon: 'fas fa-calendar-times', color: '#34495e' }
  ];

  const filteredNotifications = selectedCategory === 'all' 
    ? notifications 
    : notifications.filter(notification => notification.category === selectedCategory);

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#e74c3c';
      case 'medium': return '#f39c12';
      case 'low': return '#27ae60';
      default: return '#2a5298';
    }
  };

  const getCategoryColor = (category) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.color : '#2a5298';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="notifications">
      <div className="notifications-header">
        <div className="container">
          <h1>Notifications & Updates</h1>
          <p>Stay updated with the latest announcements, exam alerts, and important information</p>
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
              style={{
                '--category-color': category.color
              }}
            >
              <i className={category.icon}></i>
              {category.label}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="notifications-list">
          {filteredNotifications.map(notification => (
            <div key={notification.id} className="notification-card">
              {notification.isNew && <div className="new-badge">New</div>}
              
              <div className="notification-header">
                <div className="notification-meta">
                  <div 
                    className="category-indicator"
                    style={{ backgroundColor: getCategoryColor(notification.category) }}
                  ></div>
                  <span className="notification-date">{formatDate(notification.date)}</span>
                  <div 
                    className="priority-indicator"
                    style={{ backgroundColor: getPriorityColor(notification.priority) }}
                    title={`${notification.priority} priority`}
                  ></div>
                </div>
                <div className="notification-actions">
                  <button className="bookmark-btn" title="Bookmark">
                    <i className="far fa-bookmark"></i>
                  </button>
                  <button className="share-btn" title="Share">
                    <i className="fas fa-share-alt"></i>
                  </button>
                </div>
              </div>

              <div className="notification-content">
                <h3>{notification.title}</h3>
                <p>{notification.content}</p>
                
                {notification.link && (
                  <div className="notification-link">
                    <a href={notification.link} target="_blank" rel="noopener noreferrer">
                      <i className="fas fa-external-link-alt"></i>
                      Read More
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Subscribe Section */}
        <div className="subscribe-section">
          <div className="subscribe-content">
            <div className="subscribe-text">
              <h2>Never Miss an Update</h2>
              <p>Subscribe to our notifications to get instant alerts about exam dates, new courses, and important announcements</p>
            </div>
            <div className="subscribe-form">
              <div className="form-group">
                <input type="email" placeholder="Enter your email address" />
                <button className="subscribe-btn">
                  <i className="fas fa-bell"></i>
                  Subscribe
                </button>
              </div>
              <div className="notification-preferences">
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  <span className="checkmark"></span>
                  Exam Alerts
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  <span className="checkmark"></span>
                  Course Updates
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                  Event Notifications
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Important Links */}
        <div className="important-links">
          <h2>Important Links</h2>
          <div className="links-grid">
            <a href="https://icai.org" target="_blank" rel="noopener noreferrer" className="link-card">
              <i className="fas fa-external-link-alt"></i>
              <div>
                <h4>ICAI Official Website</h4>
                <p>Latest updates from Institute of Chartered Accountants of India</p>
              </div>
            </a>
            <a href="https://icai.org/examinations" target="_blank" rel="noopener noreferrer" className="link-card">
              <i className="fas fa-clipboard-list"></i>
              <div>
                <h4>Exam Schedule</h4>
                <p>Check upcoming CA examination dates and schedules</p>
              </div>
            </a>
            <a href="https://icai.org/results" target="_blank" rel="noopener noreferrer" className="link-card">
              <i className="fas fa-chart-bar"></i>
              <div>
                <h4>Results</h4>
                <p>View CA examination results and merit lists</p>
              </div>
            </a>
            <a href="https://icai.org/syllabus" target="_blank" rel="noopener noreferrer" className="link-card">
              <i className="fas fa-book-open"></i>
              <div>
                <h4>Syllabus</h4>
                <p>Download latest CA course syllabus and study material</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
