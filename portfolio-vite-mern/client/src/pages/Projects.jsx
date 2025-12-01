import React, { useEffect, useState } from "react";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/public/projects");
        const data = await res.json();
        setProjects(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "50px 20px",
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(135deg, #6eb0caff, #0e222cff, #818586ff)",
        color: "#fff",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "36px",
          marginBottom: "40px",
          textShadow: "2px 2px 8px #000",
        }}
      >
        My Projects
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "25px",
          justifyContent: "center",
        }}
      >
        {projects.map((p) => (
          <div
            key={p._id}
            style={{
              background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(15px)",
              borderRadius: "30px",
              padding: "20px",
              width: "300px",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.5)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.7)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.5)";
            }}
          >
            {p.img && (
              <img
                src={p.img}
                alt={p.title}
                style={{
                  width: "100%",
                  borderRadius: "25px",
                  marginBottom: "15px",
                  objectFit: "cover",
                  height: "180px",
                  filter: "brightness(0.9)",
                }}
              />
            )}
            <h3
              style={{
                fontSize: "22px",
                marginBottom: "10px",
                textAlign: "center",
                textShadow: "1px 1px 4px #000",
              }}
            >
              {p.title}
            </h3>
            <p
              style={{
                fontSize: "14px",
                textAlign: "center",
                marginBottom: "10px",
              }}
            >
              {p.desc}
            </p>
            <p
              style={{
                fontSize: "12px",
                color: "#ccc",
                marginBottom: "10px",
                textAlign: "center",
              }}
            >
              Tech: {p.tech}
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "#0af",
                    fontWeight: "bold",
                    textDecoration: "none",
                  }}
                >
                  GitHub
                </a>
              )}
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "#0af",
                    fontWeight: "bold",
                    textDecoration: "none",
                  }}
                >
                  Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
