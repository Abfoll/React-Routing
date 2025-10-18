import React from 'react';

const team = [
  { name: 'Alice', role: 'Frontend Developer', bio: 'Passionate about UI/UX and clean code.' },
  { name: 'Bob', role: 'Backend Developer', bio: 'Loves building scalable APIs and databases.' },
  { name: 'Carol', role: 'Project Manager', bio: 'Ensures timely delivery and quality control.' },
];

const About = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>👥 About Us</h1>
      <p style={{ fontSize: '1.1rem' }}>We are a small team of developers building amazing web experiences.</p>
      <h2 style={{ marginTop: '2rem' }}>Meet the Team</h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {team.map((member, index) => (
          <div key={index} style={{
            border: '1px solid #ddd',
            padding: '1rem',
            borderRadius: '8px',
            width: '220px',
            background: '#f9f9f9',
          }}>
            <h3>{member.name}</h3>
            <strong>{member.role}</strong>
            <p>{member.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
