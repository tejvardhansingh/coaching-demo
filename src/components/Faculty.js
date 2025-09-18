import React from 'react';
import './Faculty.css';

const Faculty = () => {
  const facultyMembers = [
    {
      id: 1,
      name: 'CA Rajesh Kumar',
      designation: 'Senior Faculty - Foundation & Intermediate',
      experience: '15 Years',
      qualification: 'CA, CMA, CS',
      specialization: ['Accounting', 'Taxation', 'Auditing'],
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      bio: 'Expert in CA Foundation and Intermediate courses with over 15 years of teaching experience. Known for his simplified teaching methodology.',
      achievements: ['5000+ students trained', 'Author of 3 CA textbooks', '95% student success rate'],
      rating: 4.9,
      students: 1200
    },
    {
      id: 2,
      name: 'CA Priya Sharma',
      designation: 'Head of Academics - CA Final',
      experience: '12 Years',
      qualification: 'CA, MBA (Finance)',
      specialization: ['Strategic Financial Management', 'Advanced Auditing', 'Financial Reporting'],
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
      bio: 'Specializes in CA Final subjects with extensive industry experience in audit and financial consulting.',
      achievements: ['Ex-Senior Manager at Big 4', '3000+ students mentored', 'Guest lecturer at top universities'],
      rating: 4.8,
      students: 800
    },
    {
      id: 3,
      name: 'CA Amit Gupta',
      designation: 'Faculty - Strategic Financial Management',
      experience: '10 Years',
      qualification: 'CA, CFA, FRM',
      specialization: ['Financial Management', 'Risk Management', 'Corporate Finance'],
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      bio: 'Industry expert with practical experience in financial management and risk assessment.',
      achievements: ['CFA Charterholder', 'Ex-Investment Banker', '2500+ students guided'],
      rating: 4.7,
      students: 600
    },
    {
      id: 4,
      name: 'CA Neha Patel',
      designation: 'Faculty - Advanced Auditing',
      experience: '8 Years',
      qualification: 'CA, DISA',
      specialization: ['Auditing', 'Internal Control', 'IT Audit'],
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
      bio: 'Auditing specialist with expertise in traditional and IT auditing practices.',
      achievements: ['DISA Certified', 'Published researcher', '1800+ students trained'],
      rating: 4.6,
      students: 450
    },
    {
      id: 5,
      name: 'CA Vikash Singh',
      designation: 'Faculty - Taxation',
      experience: '14 Years',
      qualification: 'CA, LLB',
      specialization: ['Direct Tax', 'Indirect Tax', 'International Taxation'],
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face',
      bio: 'Taxation expert with comprehensive knowledge of direct and indirect tax laws.',
      achievements: ['Tax consultant for MNCs', 'Regular contributor to tax journals', '4000+ students mentored'],
      rating: 4.8,
      students: 900
    },
    {
      id: 6,
      name: 'CA Sunita Rao',
      designation: 'Faculty - Financial Reporting',
      experience: '11 Years',
      qualification: 'CA, ICWA',
      specialization: ['Financial Reporting', 'IFRS', 'Corporate Accounting'],
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face',
      bio: 'Financial reporting specialist with deep understanding of accounting standards and IFRS.',
      achievements: ['IFRS expert', 'Corporate trainer', '2200+ students guided'],
      rating: 4.7,
      students: 550
    }
  ];

  return (
    <div className="faculty">
      <div className="faculty-header">
        <div className="container">
          <h1>Meet Our Expert Faculty</h1>
          <p>Learn from industry professionals and experienced CAs who are committed to your success</p>
        </div>
      </div>

      <div className="container">
        <div className="faculty-grid">
          {facultyMembers.map(faculty => (
            <div key={faculty.id} className="faculty-card">
              <div className="faculty-image">
                <img src={faculty.image} alt={faculty.name} />
                <div className="faculty-rating">
                  <i className="fas fa-star"></i>
                  <span>{faculty.rating}</span>
                </div>
              </div>

              <div className="faculty-content">
                <div className="faculty-header-info">
                  <h3>{faculty.name}</h3>
                  <p className="designation">{faculty.designation}</p>
                  <div className="faculty-stats">
                    <div className="stat-item">
                      <i className="fas fa-clock"></i>
                      <span>{faculty.experience}</span>
                    </div>
                    <div className="stat-item">
                      <i className="fas fa-users"></i>
                      <span>{faculty.students} Students</span>
                    </div>
                  </div>
                </div>

                <div className="qualification">
                  <h5>Qualifications</h5>
                  <p>{faculty.qualification}</p>
                </div>

                <div className="specialization">
                  <h5>Specialization</h5>
                  <div className="specialization-tags">
                    {faculty.specialization.map((spec, index) => (
                      <span key={index} className="spec-tag">{spec}</span>
                    ))}
                  </div>
                </div>

                <div className="faculty-bio">
                  <p>{faculty.bio}</p>
                </div>

                <div className="achievements">
                  <h5>Key Achievements</h5>
                  <ul>
                    {faculty.achievements.map((achievement, index) => (
                      <li key={index}>
                        <i className="fas fa-check-circle"></i>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="faculty-actions">
                  <button className="contact-faculty-btn">
                    <i className="fas fa-envelope"></i>
                    Contact Faculty
                  </button>
                  <button className="view-courses-btn">
                    <i className="fas fa-graduation-cap"></i>
                    View Courses
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Faculty Stats Section */}
        <div className="faculty-stats-section">
          <h2>Our Faculty Excellence</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-chalkboard-teacher"></i>
              </div>
              <div className="stat-content">
                <h3>20+</h3>
                <p>Expert Faculty Members</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-award"></i>
              </div>
              <div className="stat-content">
                <h3>200+</h3>
                <p>Years Combined Experience</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-users-cog"></i>
              </div>
              <div className="stat-content">
                <h3>15000+</h3>
                <p>Students Mentored</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-star"></i>
              </div>
              <div className="stat-content">
                <h3>4.8/5</h3>
                <p>Average Faculty Rating</p>
              </div>
            </div>
          </div>
        </div>

        {/* Join Faculty Section */}
        <div className="join-faculty-section">
          <div className="join-faculty-content">
            <h2>Interested in Teaching with Us?</h2>
            <p>We're always looking for passionate and qualified professionals to join our faculty team</p>
            <button className="join-faculty-btn">
              <i className="fas fa-user-plus"></i>
              Apply to Join Faculty
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faculty;
