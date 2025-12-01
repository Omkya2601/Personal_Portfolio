import React, { useState, useEffect } from "react";

// ----------------- FileUploader Component -----------------
function FileUploader({ token }) {
  const [resumeFile, setResumeFile] = useState(null);
  const [certFiles, setCertFiles] = useState([]);
  const [msg, setMsg] = useState("");
  const [resume, setResume] = useState(null);
  const [certs, setCerts] = useState([]);

  // Fetch resume & certs
  useEffect(() => {
    fetch("/api/public/resume")
      .then(r => r.json())
      .then(setResume)
      .catch(() => {});
    fetch("/api/public/certs")
      .then(r => r.json())
      .then(setCerts)
      .catch(() => {});
  }, []);

  // Upload resume
  const uploadResume = async (e) => {
    e.preventDefault();
    if (!resumeFile) return setMsg("Select resume PDF");

    const fd = new FormData();
    fd.append("resume", resumeFile);

    try {
      const res = await fetch("/api/uploads/resume", {
        method: "POST",
        headers: { "x-auth-token": token },
        body: fd
      });
      const data = await res.json();
      if (!res.ok) { setMsg(data.msg || "Upload failed ❌"); return; }
      setMsg("Resume uploaded ✅");
      setResume(data.resume || data);
      setResumeFile(null);
      e.target.reset();
    } catch (err) { console.error(err); setMsg("Upload failed ❌"); }
  };

  // Delete resume
  const deleteResume = async () => {
    if (!window.confirm("Are you sure you want to delete the resume?")) return;
    try {
      const res = await fetch("/api/uploads/resume", {
        method: "DELETE",
        headers: { "x-auth-token": token }
      });
      const data = await res.json();
      if (!res.ok) { alert(data.msg || "Delete failed ❌"); return; }
      setResume(null);
      setMsg("Resume deleted ✅");
    } catch (err) { console.error(err); setMsg("Delete failed ❌"); }
  };

  // Upload certificates
  const uploadCerts = async (e) => {
    e.preventDefault();
    if (!certFiles || certFiles.length === 0) return setMsg("Select cert files");

    const fd = new FormData();
    for (let i = 0; i < certFiles.length; i++) fd.append("certs", certFiles[i]);

    try {
      const res = await fetch("/api/uploads/certs", {
        method: "POST",
        headers: { "x-auth-token": token },
        body: fd
      });
      const data = await res.json();
      if (!res.ok) { setMsg(data.msg || "Upload failed ❌"); return; }
      setCerts([...certs, ...data.certs || data]);
      setMsg("Certificates uploaded ✅");
      setCertFiles([]);
      e.target.reset();
    } catch (err) { console.error(err); setMsg("Upload failed ❌"); }
  };

  // Delete certificate
  const deleteCert = async (id) => {
    if (!window.confirm("Delete this certificate?")) return;
    try {
      const res = await fetch(`/api/uploads/certs/${id}`, {
        method: "DELETE",
        headers: { "x-auth-token": token }
      });
      const data = await res.json();
      if (!res.ok) { alert(data.msg || "Delete failed ❌"); return; }
      setCerts(certs.filter(c => c._id !== id));
      setMsg("Certificate deleted ✅");
    } catch (err) { console.error(err); setMsg("Delete failed ❌"); }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      {/* Resume Form */}
      <form onSubmit={uploadResume} style={{ marginBottom: "20px", padding: "15px", borderRadius: "15px", backgroundColor: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", display: "flex", flexDirection: "column", gap: "12px" }}>
        <label style={{ fontWeight: "bold", color: "#fff" }}>Upload Resume (PDF)</label>
        <input type="file" accept="application/pdf" onChange={e => setResumeFile(e.target.files[0])} style={{ padding: "10px", borderRadius: "8px", backgroundColor: "transparent", color: "#fff" }} />
        <button style={{ padding: "10px", background: "rgba(0,0,0,0.5)", color: "#fff", borderRadius: "8px" }}>Upload Resume</button>
        {resume && (
          <div>
            <p style={{ color: "#fff" }}>Uploaded: {resume.originalName}</p>
            <button type="button" onClick={deleteResume} style={{ padding: "6px 12px", background: "red", color: "#fff", borderRadius: "6px" }}>Delete Resume</button>
          </div>
        )}
      </form>

      {/* Certificates Form */}
      <form onSubmit={uploadCerts} style={{ marginBottom: "20px", padding: "15px", borderRadius: "15px", backgroundColor: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)", display: "flex", flexDirection: "column", gap: "12px" }}>
        <label style={{ fontWeight: "bold", color: "#fff" }}>Upload Certificates (images/pdf)</label>
        <input type="file" accept="image/*,application/pdf" multiple onChange={e => setCertFiles(e.target.files)} style={{ padding: "10px", borderRadius: "8px", backgroundColor: "transparent", color: "#fff" }} />
        <button style={{ padding: "10px", background: "rgba(0,0,0,0.5)", color: "#fff", borderRadius: "8px" }}>Upload Certificates</button>
      </form>

      {/* Certificate List */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
        {certs.map(c => (
          <div key={c._id} style={{ borderRadius: "10px", padding: "8px", backgroundColor: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }}>
            <p style={{ color: "#fff" }}>{c.title}</p>
            <button onClick={() => deleteCert(c._id)} style={{ padding: "4px 8px", background: "red", color: "#fff", borderRadius: "6px" }}>Delete</button>
          </div>
        ))}
      </div>

      {/* Message */}
      {msg && <p style={{ color: msg.includes("uploaded") ? "lightgreen" : "red", fontWeight: "bold", marginTop: "10px" }}>{msg}</p>}
    </div>
  );
}

// ----------------- Admin Component -----------------
export default function Admin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [err, setErr] = useState("");

  // Projects states
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tech, setTech] = useState("");
  const [github, setGithub] = useState("");
  const [demo, setDemo] = useState("");
  const [img, setImg] = useState(null);

  // Fetch projects
  useEffect(() => {
    if (!token) return;
    fetch("/api/public/projects")
      .then(r => r.json())
      .then(setProjects)
      .catch(() => {});
  }, [token]);

  // Login
  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) { setToken(data.token); localStorage.setItem("token", data.token); setErr(""); } 
      else setErr(data.msg || "Login failed");
    } catch (err) { setErr("Login failed ❌"); console.error(err); }
  };

  const logout = () => { localStorage.removeItem("token"); setToken(null); };

  // Add project
  const handleAddProject = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("title", title);
    fd.append("desc", desc);
    fd.append("tech", tech);
    fd.append("github", github);
    fd.append("demo", demo);
    if (img) fd.append("img", img);

    try {
      const res = await fetch("/api/uploads/projects", { method: "POST", headers: { "x-auth-token": token }, body: fd });
      const data = await res.json();
      if (!res.ok) { alert(data.msg || "Add project failed ❌"); return; }
      setProjects([...projects, data]);
      setTitle(""); setDesc(""); setTech(""); setGithub(""); setDemo(""); setImg(null);
    } catch (err) { console.error(err); alert("Add project failed ❌"); }
  };

  // Delete project
  const handleDeleteProject = async (id) => {
    if (!window.confirm("Are you sure to delete this project?")) return;
    try {
      const res = await fetch(`/api/uploads/projects/${id}`, { method: "DELETE", headers: { "x-auth-token": token } });
      if (!res.ok) { const data = await res.json(); alert(data.msg || "Delete failed ❌"); return; }
      setProjects(projects.filter(p => p._id !== id));
    } catch (err) { console.error(err); alert("Delete failed ❌"); }
  };

  return (
    <section style={{ maxWidth: "700px", margin: "30px auto", padding: "25px", borderRadius: "15px", backdropFilter: "blur(15px)", backgroundColor: "rgba(255,255,255,0.1)", color: "#fff", fontFamily: "Arial, sans-serif", fontWeight: "bold" }}>
      <h2 style={{ textAlign: "center", fontSize: "26px", marginBottom: "25px" }}>Admin Panel</h2>

      {!token ? (
        <form onSubmit={login} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required style={{ padding: "12px", borderRadius: "8px", backgroundColor: "transparent", color: "#fff", border: "2px solid #fff" }} />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required style={{ padding: "12px", borderRadius: "8px", backgroundColor: "transparent", color: "#fff", border: "2px solid #fff" }} />
          <button type="submit" style={{ padding: "12px", background: "rgba(0,0,0,0.5)", color: "#fff", borderRadius: "8px" }}>Login</button>
          {err && <p style={{ color: "red", fontWeight: "bold", textAlign: "center" }}>{err}</p>}
        </form>
      ) : (
        <>
          <div style={{ marginBottom: "20px", textAlign: "center" }}>
            <p style={{ color: "lightgreen", fontWeight: "bold" }}>✅ Logged in</p>
            <button onClick={logout} style={{ padding: "10px", background: "rgba(0,0,0,0.5)", color: "#fff", borderRadius: "8px" }}>Logout</button>
          </div>

          {/* Resume & Certificates */}
          <FileUploader token={token} />

          {/* Projects Form */}
          <h3 style={{ marginTop: "25px" }}>Add New Project</h3>
          <form onSubmit={handleAddProject} style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
            <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required style={{ padding: "10px", borderRadius: "8px", backgroundColor: "transparent", color: "#fff", border: "2px solid #fff" }} />
            <textarea placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} required style={{ padding: "10px", borderRadius: "8px", backgroundColor: "transparent", color: "#fff", border: "2px solid #fff" }} />
            <input type="text" placeholder="Technologies (comma separated)" value={tech} onChange={e => setTech(e.target.value)} required style={{ padding: "10px", borderRadius: "8px", backgroundColor: "transparent", color: "#fff", border: "2px solid #fff" }} />
            <input type="url" placeholder="GitHub Link" value={github} onChange={e => setGithub(e.target.value)} required style={{ padding: "10px", borderRadius: "8px", backgroundColor: "transparent", color: "#fff", border: "2px solid #fff" }} />
            <input type="url" placeholder="Demo Link" value={demo} onChange={e => setDemo(e.target.value)} required style={{ padding: "10px", borderRadius: "8px", backgroundColor: "transparent", color: "#fff", border: "2px solid #fff" }} />
            <input type="file" onChange={e => setImg(e.target.files[0])} accept="image/*" style={{ padding: "10px", borderRadius: "8px", backgroundColor: "transparent", color: "#fff", border: "2px solid #fff" }} />
            <button type="submit" style={{ padding: "12px", background: "rgba(0,0,0,0.5)", color: "#fff", borderRadius: "8px" }}>Add Project</button>
          </form>

          {/* Projects List */}
          <h3>Manage Projects</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            {projects.map(p => (
              <div key={p._id} style={{ padding: "12px", borderRadius: "12px", backgroundColor: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }}>
                <strong>{p.title}</strong>
                <p>{p.desc}</p>
                {p.img && <img src={p.img} alt={p.title} style={{ width: "150px", borderRadius: "8px", marginBottom: "8px" }} />}
                <div style={{ display: "flex", gap: "10px" }}>
                  <a href={p.github} target="_blank" rel="noopener noreferrer" style={{ color: "#0af", fontWeight: "bold" }}>GitHub</a>
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" style={{ color: "#0af", fontWeight: "bold" }}>Demo</a>
                  <button onClick={() => handleDeleteProject(p._id)} style={{ padding: "4px 8px", background: "red", color: "#fff", borderRadius: "6px" }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
