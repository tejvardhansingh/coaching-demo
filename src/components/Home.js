import React from 'react';
import './Home.css';

const Home = () => {
  const highlights = [
    {
      icon: 'fas fa-trophy',
      title: '95% Success Rate',
      description: 'Our students consistently achieve excellent results in CA exams'
    },
    {
      icon: 'fas fa-users',
      title: '5000+ Students',
      description: 'Successfully trained over 5000 CA aspirants'
    },
    {
      icon: 'fas fa-chalkboard-teacher',
      title: 'Expert Faculty',
      description: 'Learn from experienced CAs and industry professionals'
    },
    {
      icon: 'fas fa-laptop',
      title: 'Online & Offline',
      description: 'Flexible learning options to suit your schedule'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      course: 'CA Final',
      rating: 5,
      text: 'The faculty at CA Excellence Academy is outstanding. Their teaching methodology helped me clear CA Final in my first attempt.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Rahul Gupta',
      course: 'CA Intermediate',
      rating: 5,
      text: 'Excellent study material and regular mock tests. The doubt clearing sessions were extremely helpful.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Anjali Patel',
      course: 'CA Foundation',
      rating: 5,
      text: 'Great learning environment and supportive faculty. Highly recommend for CA preparation.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    }
  ];

  const features = [
    {
      icon: 'fas fa-video',
      title: 'Live Classes',
      description: 'Interactive live sessions with expert faculty'
    },
    {
      icon: 'fas fa-download',
      title: 'Study Material',
      description: 'Comprehensive notes and practice papers'
    },
    {
      icon: 'fas fa-question-circle',
      title: 'Doubt Support',
      description: '24/7 doubt clearing and academic support'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Progress Tracking',
      description: 'Monitor your performance and improvement'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Excel in Your CA Journey</h1>
            <p>Join India's premier CA coaching institute with proven results and expert guidance</p>
            <div className="hero-buttons">
              <button className="cta-primary">
                <i className="fas fa-play-circle"></i>
                Start Learning
              </button>
              <button className="cta-secondary">
                <i className="fas fa-phone"></i>
                Book Free Demo
              </button>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop" alt="Students studying" />
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="highlights">
        <div className="container">
          <h2>Why Choose CA Excellence Academy?</h2>
          <div className="highlights-grid">
            {highlights.map((highlight, index) => (
              <div key={index} className="highlight-card">
                <div className="highlight-icon">
                  <i className={highlight.icon}></i>
                </div>
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="features-content">
            <div className="features-text">
              <h2>Comprehensive CA Preparation</h2>
              <p>We provide end-to-end support for your CA journey with modern teaching methods and personalized attention.</p>
              <div className="features-list">
                {features.map((feature, index) => (
                  <div key={index} className="feature-item">
                    <div className="feature-icon">
                      <i className={feature.icon}></i>
                    </div>
                    <div className="feature-content">
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="features-image">
              <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=600&fit=crop" alt="Online learning" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2>What Our Students Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-header">
                  <img src={testimonial.image} alt={testimonial.name} />
                  <div className="testimonial-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.course}</p>
                    <div className="rating">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <i key={i} className="fas fa-star"></i>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your CA Journey?</h2>
            <p>Join thousands of successful CA students who trusted us with their preparation</p>
            <div className="cta-buttons">
              <button className="cta-primary">
                <i className="fas fa-graduation-cap"></i>
                View Courses
              </button>
              <button className="cta-secondary">
                <i className="fas fa-calendar-alt"></i>
                Schedule Counseling
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
