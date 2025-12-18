import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../services/apiClient'; 
import './HomePage.css';

const HomePage = () => {
  const [news, setNews] = useState({
    hero: null,
    sidebar: [],
    grid: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await apiClient.get('/articles?limit=10'); 
        
        // Your backend returns { success: true, items: [...] }
        const articles = response.data.items || []; 

        if (articles && articles.length > 0) {
          setNews({
            hero: articles[0],
            sidebar: articles.slice(1, 5),
            grid: articles.slice(5)
          });
        }
      } catch (error) {
        console.error("Error loading news. Is the backend running on port 9000?", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading) return <div className="loading-container">Loading NewsCurate...</div>;
  if (!news.hero) return <div className="empty-state">No articles found. Check backend seed data.</div>;

  return (
    <div className="homepage-container">
      
      {/* 1. HERO SECTION */}
      {news.hero && (
        <section className="hero-wrapper">
          <div className="hero-main">
            <div className="hero-image-container">
              {/* Ensure null images show a fallback */}
              <img 
                src={news.hero.imageUrl || 'https://placehold.co/600x400?text=NewsCurate'} 
                alt={news.hero.title} 
              />
              <span className="category-tag">{news.hero.topic?.name || 'News'}</span>
            </div>
            <div className="hero-content">
              <h1 className="hero-title">{news.hero.title}</h1>
              <p className="hero-meta">
                Source: **{news.hero.sourceName}** • {new Date(news.hero.publishedAt).toDateString()}
              </p>
              <p className="hero-excerpt">{news.hero.summary}</p>
              {/* Link to view the full article */}
              <Link to={`/feed/${news.hero._id}`} className="read-more-btn">Read Full Story</Link>
            </div>
          </div>

          {/* 2. SIDEBAR SECTION */}
          <aside className="hero-sidebar">
            <h3 className="sidebar-header">Trending Now</h3>
            <ul className="sidebar-list">
              {news.sidebar.map(item => (
                <li key={item._id} className="sidebar-item">
                  <span className="sidebar-category">{item.topic?.name || 'General'}</span>
                  <Link to={`/feed/${item._id}`} className="sidebar-title">{item.title}</Link>
                </li>
              ))}
            </ul>
          </aside>
        </section>
      )}
    </div>
  );
};

export default HomePage;