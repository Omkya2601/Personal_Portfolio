import React, { useEffect, useState } from 'react';

export default function Resume() {
  const [resume, setResume] = useState(null);
  const [msg, setMsg] = useState('');
  const token = localStorage.getItem('token'); // only admin has token

  useEffect(() => {
    fetch('/api/public/resume')
      .then(r => r.json())
      .then(setResume)
      .catch(() => {});
  }, []);

  const deleteResume = async () => {
    if (!window.confirm("Are you sure you want to delete your resume?")) return;
    const res = await fetch('/api/uploads/resume', {
      method: 'DELETE',
      headers: { 'x-auth-token': token }
    });
    const data = await res.json();
    if (res.ok) {
      setResume(null);
      setMsg("Resume deleted successfully ✅");
    } else {
      setMsg(data.msg || "Error deleting resume ❌");
    }
  };

  return (
    <section style={{ padding: '30px', maxWidth: '900px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: 'transparent' }}>
      <h2 style={{ textAlign: 'center', fontSize: '32px', fontWeight: 'bold', marginBottom: '25px', color: '#fff' }}>
        Resume
      </h2>

      {resume && resume.filename ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
          <iframe
            title="resume"
            src={resume.filename}
            style={{
              width: '80%',
              height: '700px',
              border: '2px solid rgba(255,255,255,0.5)',
              borderRadius: '10px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(5px)',
            }}
          ></iframe>

          <p style={{ color: '#fff', fontWeight: 'bold', display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a
              href={resume.filename}
              target="_blank"
              rel="noreferrer"
              style={{ color: '#00BFFF', textDecoration: 'none', fontWeight: 'bold' }}
            >
              Open in new tab
            </a>
            ·
            <a
              href={resume.filename}
              download
              style={{ color: '#00FF7F', textDecoration: 'none', fontWeight: 'bold' }}
            >
              Download
            </a>
            {token && (
              <>
                ·
                <button
                  onClick={deleteResume}
                  style={{
                    background: 'rgba(255,0,0,0.7)',
                    color: '#fff',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,0,0,0.9)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,0,0,0.7)')}
                >
                  Delete Resume
                </button>
              </>
            )}
          </p>

          {msg && (
            <p style={{ color: msg.includes('successfully') ? 'lightgreen' : 'red', fontWeight: 'bold' }}>
              {msg}
            </p>
          )}
        </div>
      ) : (
        <p style={{ color: '#fff', textAlign: 'center' }}>No resume uploaded yet. (Admin can upload)</p>
      )}
    </section>
  );
}
