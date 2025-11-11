import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 20,
          padding: 16,
          background: 'linear-gradient(90deg, #ff6b6b, #ff9f43)',
          boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
        }}
      >
        <NavLink
          to="/"
          end
          style={({ isActive }) => ({
            color: isActive ? '#fff' : '#ffe',
            background: isActive ? '#ff4757' : 'transparent',
            padding: '8px 16px',
            borderRadius: 10,
            textDecoration: 'none',
            fontWeight: 'bold',
            transition: '0.3s',
          })}
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          style={({ isActive }) => ({
            color: isActive ? '#fff' : '#ffe',
            background: isActive ? '#ff4757' : 'transparent',
            padding: '8px 16px',
            borderRadius: 10,
            textDecoration: 'none',
            fontWeight: 'bold',
            transition: '0.3s',
          })}
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          style={({ isActive }) => ({
            color: isActive ? '#fff' : '#ffe',
            background: isActive ? '#ff4757' : 'transparent',
            padding: '8px 16px',
            borderRadius: 10,
            textDecoration: 'none',
            fontWeight: 'bold',
            transition: '0.3s',
          })}
        >
          Contact
        </NavLink>
      </nav>

      <div className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<div style={{ padding: 20 }}>404 Not Found</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
