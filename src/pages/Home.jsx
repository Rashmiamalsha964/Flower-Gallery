import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const flowerImages = [
  
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzQxswMd1yYLpgZyKjfii9qZuQGM87xtNyD8huJD46ODw15wl0wNr2wtc&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMZM3DH7uSmNh0GWOdxxXKQLITmcuk8rAm38FyQFb3jaQia7wDrh5YEMY&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEuMhZBLpac90j_pXQLvLBPA6gnKBlduOK1VUh-9Z2g-wJXV8ohvMYHPSjucLWvHvNgkk&usqp=CAU',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRsPqPV3rhpbwLibsZOTL2tbJneDE6FsPgdw&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWojXHf2zllVA9btEatIZ2ShFfjIPKLk8wH_9CkJr6vTehjzHA0HNgpypTE_wkNKJlLTA&usqp=CAU',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM8QB9HSpjo1QLgJZNodSXl-4407SMZOdR8Q&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtuD190At4CxMhkdHFCEKhqS_LXM_9iWeunA&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiPkN70sFa2rqQ8EOAvaO6aJUo9tXq7Ym2Cg&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy1eF20bDLAyU1qBnwxnSr8xucyFro9RxpfQ&s',

];

function Home() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ textAlign: 'center', color: '#2d3436' }}>
      <h1 style={{ color: '#e84393' }}>🌸 Live Flower Gallery 🌸</h1>
      <p>Enjoy the beauty of nature! Click any image to view it larger.</p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginTop: '20px',
        }}
      >
        {flowerImages.map((src, index) => (
          <img
            key={index}
            src={`${src}?w=400&auto=format&fit=crop`}
            alt={`Flower ${index + 1}`}
            onClick={() => setSelected(src)}
            style={{
              width: '100%',
              height: '200px',
              objectFit: 'cover',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'transform 0.3s, box-shadow 0.3s',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          />
        ))}
      </div>

      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            cursor: 'zoom-out',
          }}
        >
          <img
            src={`${selected}?w=900&auto=format&fit=crop`}
            alt="Selected Flower"
            style={{
              maxWidth: '90%',
              maxHeight: '80%',
              borderRadius: '12px',
              boxShadow: '0 4px 15px rgba(255,255,255,0.3)',
              border: '4px solid #ff6b81',
            }}
          />
        </div>
      )}

      <div style={{ marginTop: 30, display: 'flex', justifyContent: 'center', gap: 10 }}>
        <button onClick={() => navigate('/about')} style={btnStyle}>
          About
        </button>
        <button onClick={() => navigate('/contact')} style={btnStyle}>
          Contact
        </button>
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

export default Home;
