import React from 'react';
import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', color: '#444' }}>
      <h1 style={{ color: '#e84393' }}>About Live Flower Gallery</h1>
      <p>
        Welcome to the <strong>Live Flower Gallery</strong> 🌸 — a single page React app
        designed to display beautiful flower pictures with smooth navigation.
      </p>

      <p>
        Browse our Home page to view the gallery and enjoy vibrant colors of nature.
        The About page shares info about the project, and Contact lets you send feedback.
      </p>

      <div style={{ marginTop: 20, display: 'flex', justifyContent: 'center', gap: 12 }}>
        <button onClick={() => navigate('/')} style={btnStyle}>Back to Home</button>
        <button onClick={() => navigate('/contact')} style={btnStyle}>Go to Contact</button>
      </div>
    </div>
  );
}

const btnStyle = {
  background: '#ff6b81',
  border: 'none',
  padding: '10px 18px',
  borderRadius: 8,
  color: 'white',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: '0.3s',
};

export default About;
