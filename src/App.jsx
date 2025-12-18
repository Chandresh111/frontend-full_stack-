import React from 'react'; 
import Navbar from './components/layout/Navbar';
import AppRoutes from './routes/AppRoutes';
import Footer from './components/layout/footer.jsx';
import ArticlePage from './pages/ArticlePage.jsx';

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <AppRoutes />
      </main>
      <Footer /> {/* <-- ADDED: Render the Footer component here */}
    </div>
  );
}

export default App;