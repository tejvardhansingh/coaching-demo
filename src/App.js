import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Home from './components/Home';
import Notifications from './components/Notifications';
import Gallery from './components/Gallery';
import Courses from './components/Courses';
import Faculty from './components/Faculty';
import StudyMaterial from './components/StudyMaterial';
import Contact from './components/Contact';
import StudentDashboard from './components/StudentDashboard';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home />;
      case 'notifications':
        return <Notifications />;
      case 'gallery':
        return <Gallery />;
      case 'courses':
        return <Courses isLoggedIn={isLoggedIn} user={user} />;
      case 'faculty':
        return <Faculty />;
      case 'study-material':
        return <StudyMaterial isLoggedIn={isLoggedIn} />;
      case 'contact':
        return <Contact />;
      case 'dashboard':
        return <StudentDashboard user={user} />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="App">
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        user={user}
        setUser={setUser}
      />
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
