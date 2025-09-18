import React, { useState } from 'react';
import './Gallery.css';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState(null);

  const mediaItems = [
    {
      id: 1,
      type: 'image',
      category: 'classroom',
      title: 'Interactive Classroom Session',
      description: 'Students engaging in an interactive CA Foundation class',
      thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop',
      fullSize: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
      date: '2024-08-15'
    },
    {
      id: 2,
      type: 'image',
      category: 'events',
      title: 'Annual Achievement Ceremony',
      description: 'Celebrating our top performers of the year',
      thumbnail: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop',
      fullSize: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop',
      date: '2024-07-20'
    },
    {
      id: 3,
      type: 'video',
      category: 'lectures',
      title: 'CA Final SFM - Risk Management',
      description: 'Complete lecture on Risk Management concepts',
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '45:30',
      date: '2024-08-10'
    },
    {
      id: 4,
      type: 'image',
      category: 'faculty',
      title: 'Faculty Development Program',
      description: 'Our expert faculty in a training session',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
      fullSize: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop',
      date: '2024-08-05'
    },
    {
      id: 5,
      type: 'image',
      category: 'achievements',
      title: 'CA Final Toppers 2024',
      description: 'Our proud students who topped CA Final examination',
      thumbnail: 'https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=400&h=300&fit=crop',
      fullSize: 'https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=800&h=600&fit=crop',
      date: '2024-07-15'
    },
    {
      id: 6,
      type: 'video',
      category: 'lectures',
      title: 'CA Foundation - Accounting Basics',
      description: 'Introduction to fundamental accounting principles',
      thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '38:15',
      date: '2024-08-01'
    },
    {
      id: 7,
      type: 'image',
      category: 'classroom',
      title: 'Group Study Session',
      description: 'Students collaborating in group study',
      thumbnail: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop',
      fullSize: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=600&fit=crop',
      date: '2024-07-28'
    },
    {
      id: 8,
      type: 'image',
      category: 'events',
      title: 'Guest Lecture Series',
      description: 'Industry expert sharing practical insights',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      fullSize: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
      date: '2024-07-25'
    },
    {
      id: 9,
      type: 'video',
      category: 'lectures',
      title: 'Taxation - GST Compliance',
      description: 'Comprehensive guide to GST compliance and filing',
      thumbnail: 'https://images.unsplash.com/photo-1554224154-26032fced8bd?w=400&h=300&fit=crop',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '52:20',
      date: '2024-07-20'
    },
    {
      id: 10,
      type: 'image',
      category: 'achievements',
      title: 'Merit Certificate Distribution',
      description: 'Recognizing outstanding academic performance',
      thumbnail: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop',
      fullSize: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop',
      date: '2024-07-10'
    },
    {
      id: 11,
      type: 'image',
      category: 'faculty',
      title: 'Faculty Meeting',
      description: 'Monthly faculty coordination meeting',
      thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
      fullSize: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
      date: '2024-07-05'
    },
    {
      id: 12,
      type: 'video',
      category: 'lectures',
      title: 'Advanced Auditing Techniques',
      description: 'Modern auditing practices and procedures',
      thumbnail: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=300&fit=crop',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '41:45',
      date: '2024-06-30'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Media', icon: 'fas fa-th-large' },
    { id: 'classroom', label: 'Classroom', icon: 'fas fa-chalkboard' },
    { id: 'events', label: 'Events', icon: 'fas fa-calendar-alt' },
    { id: 'lectures', label: 'Video Lectures', icon: 'fas fa-play-circle' },
    { id: 'achievements', label: 'Achievements', icon: 'fas fa-trophy' },
    { id: 'faculty', label: 'Faculty', icon: 'fas fa-user-tie' }
  ];

  const filteredMedia = selectedCategory === 'all' 
    ? mediaItems 
    : mediaItems.filter(item => item.category === selectedCategory);

  const openModal = (media) => {
    setSelectedMedia(media);
  };

  const closeModal = () => {
    setSelectedMedia(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="gallery">
      <div className="gallery-header">
        <div className="container">
          <h1>Gallery</h1>
          <p>Explore our vibrant campus life, achievements, and learning experiences</p>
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

        {/* Media Grid */}
        <div className="media-grid">
          {filteredMedia.map(media => (
            <div key={media.id} className="media-card" onClick={() => openModal(media)}>
              <div className="media-thumbnail">
                <img src={media.thumbnail} alt={media.title} />
                <div className="media-overlay">
                  <div className="media-type">
                    {media.type === 'video' ? (
                      <>
                        <i className="fas fa-play"></i>
                        <span>{media.duration}</span>
                      </>
                    ) : (
                      <i className="fas fa-expand"></i>
                    )}
                  </div>
                </div>
              </div>
              <div className="media-info">
                <h3>{media.title}</h3>
                <p>{media.description}</p>
                <div className="media-meta">
                  <span className="media-date">{formatDate(media.date)}</span>
                  <span className="media-category">{categories.find(cat => cat.id === media.category)?.label || media.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="gallery-stats">
          <div className="stats-grid">
            <div className="stat-item">
              <i className="fas fa-images"></i>
              <div>
                <h3>500+</h3>
                <p>Photos</p>
              </div>
            </div>
            <div className="stat-item">
              <i className="fas fa-video"></i>
              <div>
                <h3>100+</h3>
                <p>Videos</p>
              </div>
            </div>
            <div className="stat-item">
              <i className="fas fa-calendar-alt"></i>
              <div>
                <h3>50+</h3>
                <p>Events Covered</p>
              </div>
            </div>
            <div className="stat-item">
              <i className="fas fa-trophy"></i>
              <div>
                <h3>200+</h3>
                <p>Achievements</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Media Modal */}
      {selectedMedia && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content media-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedMedia.title}</h3>
              <button className="modal-close" onClick={closeModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="modal-body">
              {selectedMedia.type === 'video' ? (
                <div className="video-container">
                  <iframe
                    src={selectedMedia.videoUrl}
                    title={selectedMedia.title}
                    frameBorder="0"
                    allowFullScreen
                  ></iframe>
                </div>
              ) : (
                <div className="image-container">
                  <img src={selectedMedia.fullSize} alt={selectedMedia.title} />
                </div>
              )}
              
              <div className="media-details">
                <p>{selectedMedia.description}</p>
                <div className="media-meta">
                  <span>Date: {formatDate(selectedMedia.date)}</span>
                  {selectedMedia.duration && (
                    <span>Duration: {selectedMedia.duration}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
