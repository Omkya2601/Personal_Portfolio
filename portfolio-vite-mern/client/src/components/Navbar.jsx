import React from 'react';

export default function Navbar({ onNavigate }) {
  return (
    <>
      <nav className='nav'>
        <div className='brand' onClick={() => onNavigate('home')}><strong>Omkar Jadhav</strong></div>
        <div className='links'>
          <button onClick={() => onNavigate('home')}>Home</button>
          <button onClick={() => onNavigate('resume')}>Resume</button>
          <button onClick={() => onNavigate('projects')}>Projects</button>
          <button onClick={() => onNavigate('certs')}>Certifications</button>
          <button onClick={() => onNavigate('admin')}>Admin</button>
        </div>
      </nav>

      {/* Inline CSS */}
      <style jsx>{`
        .nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: #fff;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .nav .brand {
          font-size: 1.5rem;
          font-weight: bold;
          color:black;
          cursor: pointer;
          transition: transform 0.3s ease, color 0.3s ease;
        }

        .nav .brand:hover {
          color: #db4d0bff;
          transform: scale(1.05);
        }

        .nav .links {
          display: flex;
          gap: 1rem;
        }

        .nav .links button {
          background: transparent;
          border: 2px solid #fff;
          padding: 0.5rem 1rem;
          border-radius: 25px;
          color: #fff;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .nav .links button:hover {
          background: #fff;
          color: #764ba2;
          transform: translateY(-2px);
          box-shadow: 0 4px 6px rgba(0,0,0,0.2);
        }

        @media (max-width: 600px) {
          .nav {
            flex-direction: column;
            align-items: flex-start;
          }
          .nav .links {
            flex-direction: column;
            width: 100%;
          }
          .nav .links button {
            width: 100%;
            text-align: left;
          }
        }
      `}</style>
    </>
  );
}
