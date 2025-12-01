import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Resume from './pages/Resume';
import Projects from './pages/Projects'
import Certs from './pages/Certs';
import Admin from './pages/Admin';
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function App() {
  const [view, setView] = useState('home');

  return (
    <>
      <div className='app'>
        <Navbar onNavigate={setView} />
        <main className='container'>
          {view === 'home' && <Home />}
          {view === 'resume' && <Resume />}
          {view === 'projects' && <Projects />}
          {view === 'certs' && <Certs />}
          {view === 'admin' && <Admin />}
        </main>
        <footer className='footer'>
          <p>Email: omkarjadhav2426@gmail.com | Phone: +91 9284313575</p>
          <p>© 2025 Omkar Jadhav Portfolio. All rights reserved.</p>
          <div className="social-links">
            <a href="https://github.com/Omkya2601" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/omkar-jadhav-b72516261" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
          </div>
        </footer>
      </div>

      {/* Inline CSS */}
      <style jsx>{`
        .app {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #f5f6fa;
          color: #333;
          background: url('/uploads/first.jpg') no-repeat center center;
          background-size: cover;
          background-attachment: fixed;
        }

        .container {
          flex: 1;
          padding: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .footer {
          text-align: center;
          padding: 1rem 0;
          background: rgba(0, 0, 0, 0.75);
          color: #fff;
          font-weight: 500;
          box-shadow: 0 -2px 6px rgba(0, 0, 0, 0.1);
        }

        .social-links {
          margin-top: 10px;
        }

        .social-links a {
          margin: 0 10px;
          color: #fff;
          font-size: 24px;
          transition: color 0.3s;
        }
           body {
            overflow-x: hidden;
          }

        .social-links a:hover {
          color: #0A66C2; /* LinkedIn blue on hover */
        }
          @media (max-width: 768px) {
          html {
            font-size: 16px;
            overflow-x: hidden;
          }

        /* Optional: smooth transitions for content */
        .container > * {
          transition: opacity 0.3s ease-in-out;
        }
      `}</style>
    </>
  );
}
