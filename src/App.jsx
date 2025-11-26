import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import News from './pages/News';
import Practices from './pages/Practices';
import Goods from './pages/Goods';
import Contacts from './pages/Contacts';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <Router>
      <div className="page-container">
        <Header />
        <Navigation />
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news" element={<News />} />
            <Route path="/practices" element={<Practices />} />
            <Route path="/goods" element={<Goods />} />
            <Route path="/contacts" element={<Contacts />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;