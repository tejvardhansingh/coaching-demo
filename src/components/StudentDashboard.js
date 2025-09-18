import React, { useState } from 'react';
import './StudentDashboard.css';

const StudentDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for enrolled courses
  const enrolledCourses = [
    {
      id: 1,
      title: 'CA Foundation Complete Course',
      progress: 75,
      totalLessons: 120,
      completedLessons: 90,
      nextLesson: 'Business Mathematics - Chapter 5',
      instructor: 'CA Rajesh Kumar',
      enrollmentDate: '2024-07-15',
      expiryDate: '2025-01-15'
    },
    {
      id: 2,
      title: 'CA Intermediate Group 1',
      progress: 45,
      totalLessons: 150,
      completedLessons: 68,
      nextLesson: 'Financial Reporting - IFRS Standards',
      instructor: 'CA Priya Sharma',
      enrollmentDate: '2024-08-01',
      expiryDate: '2025-02-01'
    }
  ];

  // Mock data for recent activities
  const recentActivities = [
    {
      id: 1,
      type: 'lesson_completed',
      title: 'Completed: Accounting Principles Chapter 4',
      date: '2024-09-10',
      course: 'CA Foundation'
    },
    {
      id: 2,
      type: 'test_taken',
      title: 'Mock Test: Business Laws - Score: 85%',
      date: '2024-09-09',
      course: 'CA Foundation'
    },
    {
      id: 3,
      type: 'material_downloaded',
      title: 'Downloaded: Financial Reporting Notes',
      date: '2024-09-08',
      course: 'CA Intermediate'
    },
    {
      id: 4,
      type: 'assignment_submitted',
      title: 'Submitted: Cost Accounting Assignment',
      date: '2024-09-07',
      course: 'CA Intermediate'
    }
  ];

  // Mock data for upcoming events
  const upcomingEvents = [
    {
      id: 1,
      title: 'Live Doubt Clearing Session',
      date: '2024-09-15',
      time: '6:00 PM',
      type: 'live_session',
      course: 'CA Foundation'
    },
    {
      id: 2,
      title: 'Mock Test: Financial Reporting',
      date: '2024-09-18',
      time: '10:00 AM',
      type: 'test',
      course: 'CA Intermediate'
    },
    {
      id: 3,
      title: 'Guest Lecture: Industry Trends',
      date: '2024-09-20',
      time: '2:00 PM',
      type: 'lecture',
      course: 'General'
    }
  ];

  // Mock data for notifications
  const notifications = [
    {
      id: 1,
      title: 'New Study Material Available',
      message: 'Updated notes for Financial Reporting chapter are now available',
      date: '2024-09-10',
      isRead: false,
      type: 'material'
    },
    {
      id: 2,
      title: 'Assignment Due Reminder',
      message: 'Cost Accounting assignment is due in 3 days',
      date: '2024-09-09',
      isRead: false,
      type: 'assignment'
    },
    {
      id: 3,
      title: 'Exam Registration Open',
      message: 'CA Foundation December 2024 exam registration is now open',
      date: '2024-09-08',
      isRead: true,
      type: 'exam'
    }
  ];

  const getActivityIcon = (type) => {
    switch(type) {
      case 'lesson_completed': return 'fas fa-check-circle';
      case 'test_taken': return 'fas fa-clipboard-check';
      case 'material_downloaded': return 'fas fa-download';
      case 'assignment_submitted': return 'fas fa-upload';
      default: return 'fas fa-info-circle';
    }
  };

  const getEventIcon = (type) => {
    switch(type) {
      case 'live_session': return 'fas fa-video';
      case 'test': return 'fas fa-clipboard-list';
      case 'lecture': return 'fas fa-chalkboard-teacher';
      default: return 'fas fa-calendar';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (!user) {
    return (
      <div className="dashboard-login-required">
        <div className="container">
          <div className="login-message">
            <i className="fas fa-lock"></i>
            <h2>Login Required</h2>
            <p>Please login to access your student dashboard</p>
            <button className="login-redirect-btn">
              <i className="fas fa-sign-in-alt"></i>
              Login Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="student-dashboard">
      <div className="dashboard-header">
        <div className="container">
          <div className="welcome-section">
            <div className="user-avatar">
              <i className="fas fa-user-circle"></i>
            </div>
            <div className="welcome-text">
              <h1>Welcome back, {user.name}!</h1>
              <p>Continue your CA journey and track your progress</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="dashboard-nav">
          <button
            className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <i className="fas fa-tachometer-alt"></i>
            Overview
          </button>
          <button
            className={`nav-tab ${activeTab === 'courses' ? 'active' : ''}`}
            onClick={() => setActiveTab('courses')}
          >
            <i className="fas fa-graduation-cap"></i>
            My Courses
          </button>
          <button
            className={`nav-tab ${activeTab === 'progress' ? 'active' : ''}`}
            onClick={() => setActiveTab('progress')}
          >
            <i className="fas fa-chart-line"></i>
            Progress
          </button>
          <button
            className={`nav-tab ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            <i className="fas fa-bell"></i>
            Notifications
          </button>
        </div>

        <div className="dashboard-content">
          {activeTab === 'overview' && (
            <div className="overview-tab">
              {/* Quick Stats */}
              <div className="quick-stats">
                <div className="stat-card">
                  <div className="stat-icon courses">
                    <i className="fas fa-graduation-cap"></i>
                  </div>
                  <div className="stat-content">
                    <h3>{enrolledCourses.length}</h3>
                    <p>Enrolled Courses</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon lessons">
                    <i className="fas fa-play-circle"></i>
                  </div>
                  <div className="stat-content">
                    <h3>{enrolledCourses.reduce((sum, course) => sum + course.completedLessons, 0)}</h3>
                    <p>Lessons Completed</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon progress">
                    <i className="fas fa-chart-pie"></i>
                  </div>
                  <div className="stat-content">
                    <h3>{Math.round(enrolledCourses.reduce((sum, course) => sum + course.progress, 0) / enrolledCourses.length)}%</h3>
                    <p>Average Progress</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon events">
                    <i className="fas fa-calendar-alt"></i>
                  </div>
                  <div className="stat-content">
                    <h3>{upcomingEvents.length}</h3>
                    <p>Upcoming Events</p>
                  </div>
                </div>
              </div>

              {/* Recent Activity and Upcoming Events */}
              <div className="overview-grid">
                <div className="activity-section">
                  <h3>Recent Activity</h3>
                  <div className="activity-list">
                    {recentActivities.slice(0, 5).map(activity => (
                      <div key={activity.id} className="activity-item">
                        <div className="activity-icon">
                          <i className={getActivityIcon(activity.type)}></i>
                        </div>
                        <div className="activity-content">
                          <h4>{activity.title}</h4>
                          <p>{activity.course} • {formatDate(activity.date)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="events-section">
                  <h3>Upcoming Events</h3>
                  <div className="events-list">
                    {upcomingEvents.map(event => (
                      <div key={event.id} className="event-item">
                        <div className="event-icon">
                          <i className={getEventIcon(event.type)}></i>
                        </div>
                        <div className="event-content">
                          <h4>{event.title}</h4>
                          <p>{formatDate(event.date)} at {event.time}</p>
                          <span className="event-course">{event.course}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="courses-tab">
              <h2>My Enrolled Courses</h2>
              <div className="enrolled-courses">
                {enrolledCourses.map(course => (
                  <div key={course.id} className="course-card">
                    <div className="course-header">
                      <h3>{course.title}</h3>
                      <div className="course-progress-circle">
                        <span>{course.progress}%</span>
                      </div>
                    </div>
                    
                    <div className="course-details">
                      <div className="detail-row">
                        <span>Instructor:</span>
                        <span>{course.instructor}</span>
                      </div>
                      <div className="detail-row">
                        <span>Progress:</span>
                        <span>{course.completedLessons}/{course.totalLessons} lessons</span>
                      </div>
                      <div className="detail-row">
                        <span>Next Lesson:</span>
                        <span>{course.nextLesson}</span>
                      </div>
                      <div className="detail-row">
                        <span>Expires:</span>
                        <span>{formatDate(course.expiryDate)}</span>
                      </div>
                    </div>

                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>

                    <div className="course-actions">
                      <button className="continue-btn">
                        <i className="fas fa-play"></i>
                        Continue Learning
                      </button>
                      <button className="materials-btn">
                        <i className="fas fa-download"></i>
                        Materials
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'progress' && (
            <div className="progress-tab">
              <h2>Learning Progress</h2>
              <div className="progress-overview">
                {enrolledCourses.map(course => (
                  <div key={course.id} className="progress-card">
                    <h3>{course.title}</h3>
                    <div className="progress-stats">
                      <div className="stat">
                        <span className="label">Completion</span>
                        <span className="value">{course.progress}%</span>
                      </div>
                      <div className="stat">
                        <span className="label">Lessons</span>
                        <span className="value">{course.completedLessons}/{course.totalLessons}</span>
                      </div>
                      <div className="stat">
                        <span className="label">Enrolled</span>
                        <span className="value">{formatDate(course.enrollmentDate)}</span>
                      </div>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="notifications-tab">
              <h2>Notifications</h2>
              <div className="notifications-list">
                {notifications.map(notification => (
                  <div key={notification.id} className={`notification-item ${!notification.isRead ? 'unread' : ''}`}>
                    <div className="notification-content">
                      <h4>{notification.title}</h4>
                      <p>{notification.message}</p>
                      <span className="notification-date">{formatDate(notification.date)}</span>
                    </div>
                    {!notification.isRead && <div className="unread-indicator"></div>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
