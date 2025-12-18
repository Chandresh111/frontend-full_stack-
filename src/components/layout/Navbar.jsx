import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom'; // <-- ADD useSearchParams
import useAuth from '../../hooks/useAuth'; 
import ThemeToggle from './ThemeToggle'; 
import { getTopics } from '../../services/topicsApi'; 
import './Navbar.css'; 

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth(); 
  const navigate = useNavigate(); 
  const [topics, setTopics] = useState([]);
  
  // 1. Hook to read the topic parameter from the URL
  const [searchParams] = useSearchParams();
  const activeTopicSlug = searchParams.get('topic') || 'all'; // Default to 'all' if no topic is set

  // Helper for date display in the top bar
  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
  });

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const response = await getTopics();
        setTopics(response.data.topics || []); 
      } catch (error) {
        console.error("Failed to load topics for navbar:", error);
      }
    };
    fetchTopics();
  }, []);

  const handleLogout = () => { 
    logout();
    navigate('/');
  };

  // 2. OVERHAULED: Helper function to determine active state based on topic slug
  const getNavLinkClass = (linkTopicSlug) => ({ isActive }) => {
    let classes = 'nav-link'; // Use 'nav-link' as defined in your CSS/original structure
    
    // Logic for Topic Links: Check if the link's topic matches the URL's topic
    if (linkTopicSlug) {
      if (linkTopicSlug === activeTopicSlug) {
        classes += ' active';
      }
    } 
    // Logic for Home/Saved/Admin links that don't use query params
    else if (isActive) {
        classes += ' active';
    }

    return classes;
  };

  return (
    <header className="news-header">
      
      {/* --- LEVEL 1: UTILITY TOP BAR (Date, Theme, Auth) --- */}
      <div className="top-bar">
        <span className="current-date">{currentDate}</span>
        
        <div className="top-links">
          {/* Theme Toggle */}
          <ThemeToggle /> 

          {isAuthenticated ? (
            <>
              <span className="user-welcome">
                Hello, <strong>{user?.name || 'Reader'}</strong>
              </span>
              <span className="divider">|</span>
              <button 
                type="button" 
                className="text-btn logout-btn" 
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="top-link">Login</Link>
              <span className="divider">|</span>
              <Link to="/register" className="top-link">Sign Up</Link>
            </>
          )}
        </div>
      </div>

      {/* --- LEVEL 2: BRANDING (Centered Logo) --- */}
      <div className="brand-container">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h1 className="brand-logo">News<span className="brand-highlight">Curate</span></h1>
        </Link>
        <p className="brand-tagline">OBJECTIVE . TIMELY . PERSONALIZED</p>
      </div>

      {/* --- LEVEL 3: MAIN CATEGORY NAVIGATION (Dynamic Links) --- */}
      <nav className="main-nav">
        <div className="nav-wrapper">
          
          {/* 1. Home Link (No slug needed, relies on default 'isActive' on the root path) */}
          <NavLink to="/" className={getNavLinkClass(null)}> 
            Home
          </NavLink>
          
          {/* 2. All News Link (Use 'all' slug, active when no query param is present) */}
          <NavLink 
            to="/feed" 
            end 
            className={getNavLinkClass('all')}
          >
            All News
          </NavLink>

          {/* 3. Dynamic Topic Links */}
          {topics.map(topic => (
            <NavLink 
              key={topic.slug}
              // Link structure: /feed?topic=finance.
              to={`/feed?topic=${topic.slug}`} 
              // Pass the topic's slug to the helper
              className={getNavLinkClass(topic.slug)}
            >
              {topic.name}
            </NavLink>
          ))}

          {/* 4. Protected Links */}
          {isAuthenticated && (
            <NavLink to="/reading-list" className={getNavLinkClass(null)}>
              Saved
            </NavLink>
          )}

          {isAuthenticated && user?.role === 'admin' && (
            <NavLink to="/admin" className={getNavLinkClass(null)}>
              Admin
            </NavLink>
          )}
        </div>
      </nav>

      {/* --- LEVEL 4: BREAKING NEWS/AD --- */}
      <div className="breaking-news">
        <span className="breaking-label">HEADLINE:</span>
        <span className="breaking-text">
          Market analysis shows strong growth in Q1 earnings; new climate pact ratified by G20 nations.
        </span>
      </div>
    </header>
  );
};

export default Navbar;