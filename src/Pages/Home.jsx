import React from 'react';

const Home = () => {
  const features = [
    { id: 1, title: 'Fast Performance', description: 'Optimized for speed and responsiveness.' },
    { id: 2, title: 'Modern UI', description: 'Clean and intuitive user interfaces.' },
    { id: 3, title: 'Easy Routing', description: 'Seamless navigation using React Router.' },
  ];

  return (
    <div style={{ padding: '2rem' }}>
      <h1>🏠 Welcome to Our React App</h1>
      <p style={{ fontSize: '1.1rem' }}>This app demonstrates a basic React Router setup with advanced component structure.</p>
      <h2 style={{ marginTop: '2rem' }}>🚀 Features</h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {features.map((feature) => (
          <div key={feature.id} style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '1rem',
            width: '250px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
          }}>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
