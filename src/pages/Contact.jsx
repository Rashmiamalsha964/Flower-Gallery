import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  const handleSend = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 2500);
    setName('');
    setMessage('');
  };

  return (
    <div style={{ textAlign: 'center', color: '#2d3436' }}>
      <h1 style={{ color: '#ff7675' }}>Contact Us 🌼</h1>
      <p>We’d love to hear from you! Send us your thoughts about the flower gallery.</p>

      <form onSubmit={handleSend} style={{ display: 'grid', gap: 10, maxWidth: 400, margin: '20px auto' }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          required
          style={inputStyle}
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Your message"
          rows={5}
          required
          style={inputStyle}
        />
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          <button type="submit" style={btnStyle}>Send</button>
          <button type="button" onClick={() => { setName(''); setMessage(''); }} style={btnStyle}>
            Clear
          </button>
        </div>
        {sent && <p style={{ color: 'green', marginTop: 10 }}>Message sent successfully 💌</p>}
      </form>

      <div style={{ marginTop: 20, display: 'flex', justifyContent: 'center', gap: 10 }}>
        <button onClick={() => navigate('/')} style={btnStyle}>Back to Home</button>
        <button onClick={() => navigate('/about')} style={btnStyle}>About</button>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: '10px',
  borderRadius: '8px',
  border: '1px solid #ccc',
  fontSize: '15px',
  textAlign: 'center',
};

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

export default Contact;
