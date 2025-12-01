import React, { useEffect, useState } from 'react';

export default function Certs() {
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    fetch('/api/public/certs')
      .then(r => r.json())
      .then(setCerts)
      .catch(() => {});
  }, []);

  return (
    <section style={{ padding: '30px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: 'transparent' }}>
      <h2 style={{ textAlign: 'center', fontSize: '32px', fontWeight: 'bold', marginBottom: '25px', color: '#09c7e9ff' }}>
        Certifications
      </h2>

      <div
        className="cert-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
        }}
      >
        {certs.length === 0 && (
          <p style={{ gridColumn: '1/-1', textAlign: 'center', fontSize: '18px', color: '#555' }}>
            No certifications yet.
          </p>
        )}

        {certs.map(c => (
          <div
            className="cert-card"
            key={c._id}
            style={{
              border: '2px solid rgba(0,0,0,0.5)',
              borderRadius: '12px',
              padding: '15px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: 'rgba(255,255,255,0.1)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
            }}
          >
            {c.mimeType && c.mimeType.startsWith('image') ? (
              <img
                src={c.filename}
                alt={c.title}
                style={{
                  width: '100%',
                  height: '150px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  marginBottom: '12px',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                }}
              />
            ) : (
              <div
                className="pdf-placeholder"
                style={{
                  width: '100%',
                  height: '150px',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontWeight: 'bold',
                  fontSize: '16px',
                  borderRadius: '8px',
                  marginBottom: '12px',
                  textAlign: 'center',
                  padding: '10px',
                  backdropFilter: 'blur(5px)',
                }}
              >
                PDF File
              </div>
            )}

            <div
              className="cert-title"
              style={{ fontWeight: 'bold', fontSize: '18px', marginBottom: '12px', textAlign: 'center', color: '#fff' }}
            >
              {c.title}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <a
                href={c.filename}
                download
                style={{
                  padding: '8px 16px',
                  backgroundColor: 'rgba(0,0,0,0.7)',
                  color: '#fff',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: 'bold',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.9)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.7)')}
              >
                Download
              </a>

              <a
                href={c.filename}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '8px 16px',
                  backgroundColor: 'rgba(0,123,255,0.7)',
                  color: '#fff',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: 'bold',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(0,123,255,0.9)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'rgba(0,123,255,0.7)')}
              >
                View
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
