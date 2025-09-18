import React, { useState } from 'react';
import './StudyMaterial.css';

const StudyMaterial = ({ isLoggedIn }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const materials = [
    {
      id: 1,
      title: 'CA Foundation - Accounting Principles',
      category: 'foundation',
      type: 'pdf',
      size: '2.5 MB',
      pages: 45,
      description: 'Comprehensive notes on fundamental accounting principles and concepts',
      downloadUrl: '#',
      isPremium: false,
      uploadDate: '2024-09-01',
      downloads: 1250
    },
    {
      id: 2,
      title: 'CA Intermediate - Financial Reporting Standards',
      category: 'intermediate',
      type: 'pdf',
      size: '4.2 MB',
      pages: 78,
      description: 'Detailed study material on Indian Accounting Standards and IFRS',
      downloadUrl: '#',
      isPremium: true,
      uploadDate: '2024-08-28',
      downloads: 890
    },
    {
      id: 3,
      title: 'CA Final - Strategic Financial Management Practice Papers',
      category: 'final',
      type: 'pdf',
      size: '3.8 MB',
      pages: 65,
      description: 'Previous year questions and practice papers with detailed solutions',
      downloadUrl: '#',
      isPremium: true,
      uploadDate: '2024-08-25',
      downloads: 650
    },
    {
      id: 4,
      title: 'Taxation - GST Compliance Guide',
      category: 'taxation',
      type: 'pdf',
      size: '1.9 MB',
      pages: 32,
      description: 'Step-by-step guide for GST registration, filing, and compliance',
      downloadUrl: '#',
      isPremium: false,
      uploadDate: '2024-08-20',
      downloads: 1100
    },
    {
      id: 5,
      title: 'CA Foundation - Business Laws Summary',
      category: 'foundation',
      type: 'pdf',
      size: '2.1 MB',
      pages: 38,
      description: 'Concise summary of important business law concepts and cases',
      downloadUrl: '#',
      isPremium: false,
      uploadDate: '2024-08-15',
      downloads: 980
    },
    {
      id: 6,
      title: 'Advanced Auditing - Case Studies',
      category: 'final',
      type: 'pdf',
      size: '5.1 MB',
      pages: 95,
      description: 'Real-world auditing case studies with practical solutions',
      downloadUrl: '#',
      isPremium: true,
      uploadDate: '2024-08-10',
      downloads: 420
    },
    {
      id: 7,
      title: 'CA Intermediate - Cost Accounting Formulas',
      category: 'intermediate',
      type: 'pdf',
      size: '1.2 MB',
      pages: 18,
      description: 'Quick reference guide for all important cost accounting formulas',
      downloadUrl: '#',
      isPremium: false,
      uploadDate: '2024-08-05',
      downloads: 1350
    },
    {
      id: 8,
      title: 'Financial Management - Ratio Analysis Worksheet',
      category: 'final',
      type: 'excel',
      size: '850 KB',
      pages: null,
      description: 'Interactive Excel worksheet for financial ratio calculations',
      downloadUrl: '#',
      isPremium: true,
      uploadDate: '2024-08-01',
      downloads: 320
    },
    {
      id: 9,
      title: 'CA Foundation - Mathematics Quick Notes',
      category: 'foundation',
      type: 'pdf',
      size: '1.8 MB',
      pages: 28,
      description: 'Essential mathematics concepts and formulas for CA Foundation',
      downloadUrl: '#',
      isPremium: false,
      uploadDate: '2024-07-28',
      downloads: 890
    },
    {
      id: 10,
      title: 'Direct Tax - Income Tax Calculator',
      category: 'taxation',
      type: 'excel',
      size: '650 KB',
      pages: null,
      description: 'Automated income tax calculation tool for AY 2024-25',
      downloadUrl: '#',
      isPremium: false,
      uploadDate: '2024-07-25',
      downloads: 750
    }
  ];

  const categories = [
    { id: 'all', label: 'All Materials', icon: 'fas fa-th-large' },
    { id: 'foundation', label: 'Foundation', icon: 'fas fa-seedling' },
    { id: 'intermediate', label: 'Intermediate', icon: 'fas fa-chart-line' },
    { id: 'final', label: 'Final', icon: 'fas fa-crown' },
    { id: 'taxation', label: 'Taxation', icon: 'fas fa-calculator' }
  ];

  const filteredMaterials = materials.filter(material => {
    const matchesCategory = selectedCategory === 'all' || material.category === selectedCategory;
    const matchesSearch = material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getFileIcon = (type) => {
    switch(type) {
      case 'pdf': return 'fas fa-file-pdf';
      case 'excel': return 'fas fa-file-excel';
      case 'word': return 'fas fa-file-word';
      default: return 'fas fa-file';
    }
  };

  const getFileColor = (type) => {
    switch(type) {
      case 'pdf': return '#e74c3c';
      case 'excel': return '#27ae60';
      case 'word': return '#3498db';
      default: return '#95a5a6';
    }
  };

  const handleDownload = (material) => {
    if (material.isPremium && !isLoggedIn) {
      alert('Please login to download premium materials');
      return;
    }
    // Mock download functionality
    alert(`Downloading ${material.title}...`);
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
    <div className="study-material">
      <div className="study-material-header">
        <div className="container">
          <h1>Study Material & Downloads</h1>
          <p>Access comprehensive study materials, practice papers, and resources for your CA preparation</p>
        </div>
      </div>

      <div className="container">
        {/* Search and Filter Section */}
        <div className="controls-section">
          <div className="search-bar">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Search study materials..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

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
        </div>

        {/* Materials Grid */}
        <div className="materials-grid">
          {filteredMaterials.map(material => (
            <div key={material.id} className="material-card">
              {material.isPremium && <div className="premium-badge">Premium</div>}
              
              <div className="material-header">
                <div 
                  className="file-icon"
                  style={{ color: getFileColor(material.type) }}
                >
                  <i className={getFileIcon(material.type)}></i>
                </div>
                <div className="material-meta">
                  <span className="file-size">{material.size}</span>
                  {material.pages && <span className="page-count">{material.pages} pages</span>}
                </div>
              </div>

              <div className="material-content">
                <h3>{material.title}</h3>
                <p>{material.description}</p>

                <div className="material-stats">
                  <div className="stat-item">
                    <i className="fas fa-calendar-alt"></i>
                    <span>{formatDate(material.uploadDate)}</span>
                  </div>
                  <div className="stat-item">
                    <i className="fas fa-download"></i>
                    <span>{material.downloads} downloads</span>
                  </div>
                </div>

                <div className="material-actions">
                  <button className="preview-btn">
                    <i className="fas fa-eye"></i>
                    Preview
                  </button>
                  <button 
                    className="download-btn"
                    onClick={() => handleDownload(material)}
                  >
                    <i className="fas fa-download"></i>
                    Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Study Tips Section */}
        <div className="study-tips-section">
          <h2>Study Tips & Guidelines</h2>
          <div className="tips-grid">
            <div className="tip-card">
              <div className="tip-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h4>Time Management</h4>
              <p>Create a structured study schedule and allocate specific time slots for each subject</p>
            </div>
            <div className="tip-card">
              <div className="tip-icon">
                <i className="fas fa-repeat"></i>
              </div>
              <h4>Regular Revision</h4>
              <p>Review previously studied topics regularly to reinforce your understanding</p>
            </div>
            <div className="tip-card">
              <div className="tip-icon">
                <i className="fas fa-pencil-alt"></i>
              </div>
              <h4>Practice Papers</h4>
              <p>Solve practice papers and previous year questions to improve your exam technique</p>
            </div>
            <div className="tip-card">
              <div className="tip-icon">
                <i className="fas fa-users"></i>
              </div>
              <h4>Group Study</h4>
              <p>Participate in group discussions to gain different perspectives on complex topics</p>
            </div>
          </div>
        </div>

        {/* Upload Request Section */}
        <div className="upload-request-section">
          <div className="upload-content">
            <h2>Need Specific Study Material?</h2>
            <p>Can't find what you're looking for? Request specific study materials and we'll try to provide them</p>
            <button className="request-btn">
              <i className="fas fa-plus-circle"></i>
              Request Material
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyMaterial;
