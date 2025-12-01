import React from "react";

export default function Home() {
  const styles = {
    hero: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "40px",
      color: "white",
      background: "rgba(0, 0, 0, 0.55)",
      borderRadius: "16px",
      backdropFilter: "blur(8px)",
      margin: "20px",
    },
    imageWrapper: {
      background: "rgba(255,255,255,0.05)",
      borderRadius: "16px",
      padding: "12px",
      marginBottom: "25px",
      backdropFilter: "blur(5px)",
    },
    image: {
      width: "280px",
      height: "auto",
      borderRadius: "12px",
    },
    h1: { fontSize: "2.8rem", marginBottom: "10px", textAlign: "center" },
    highlight: {
      color: "#00f7ff",
      textShadow: "0px 0px 10px #00f7ff",
    },
    lead: {
      fontSize: "1.2rem",
      marginBottom: "20px",
      textAlign: "center",
      maxWidth: "700px",
    },
    stats: {
      display: "flex",
      gap: "20px",
      marginBottom: "25px",
      flexWrap: "wrap",
      justifyContent: "center",
    },
    statBox: {
      background: "rgba(255,255,255,0.08)",
      padding: "12px 18px",
      borderRadius: "10px",
      textAlign: "center",
      minWidth: "120px",
    },
    statNumber: {
      fontSize: "1.4rem",
      color: "#00f7ff",
      display: "block",
      marginBottom: "5px",
    },
    // Skills
    skills: { marginTop: "20px", width: "100%", maxWidth: "900px" },
    skillSection: {
      background: "rgba(255,255,255,0.05)",
      padding: "18px",
      borderRadius: "12px",
      marginBottom: "18px",
    },
    skillTitle: {
      fontSize: "1.3rem",
      fontWeight: "600",
      marginBottom: "12px",
      color: "#ffd700",
    },
    skillList: {
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
    },
    skill: {
      padding: "8px 14px",
      borderRadius: "8px",
      background: "rgba(255,255,255,0.08)",
      fontSize: "0.9rem",
      fontWeight: "500",
      border: "1px solid rgba(255,255,255,0.2)",
      cursor: "default",
      transition: "all 0.2s ease-in-out",
    },
  };

  const skillData = {
    Frontend: [
      "HTML",
      "CSS",
      "Tailwind",
      "Javascript",
      "React Js",
      "Next Js",
    ],
    Backend: [
      "Node Js",
      "Java",
      "PostgreSQL",
      "Web Sockets",
      "MongoDB",
    ],
    Clouds: ["AWS", "Azure", "GCP"],
    DevOps: [
      "Kubernetes",
      "Prometheus",
      "Docker",
      "Grafana",
      "Terraform",
      "Ansible",
      "Python",
    ],
  };

  return (
    <section style={styles.hero}>
      {/* Top Image */}
      <div style={styles.imageWrapper}>
        <img src="/uploads/myphoto.jpg" alt="hero" style={styles.image} />
      </div>

      {/* Intro */}
      <h1 style={styles.h1}>
        Hi, I'm <span style={styles.highlight}>Omkar</span>
      </h1>
      <p style={styles.lead}>
        🚀 Software/DevOps Developer — I build scalable, modern cloud and web
        experiences.
      </p>

      {/* Stats */}
      <div style={styles.stats}>
        <div style={styles.statBox}>
          <strong style={styles.statNumber}>Fresher</strong>
          <span>Open to Work</span>
        </div>
        <div style={styles.statBox}>
          <strong style={styles.statNumber}>10+</strong>
          <span>Projects</span>
        </div>
        <div style={styles.statBox}>
          <strong style={styles.statNumber}>2+</strong>
          <span>Certifications</span>
        </div>
      </div>

      {/* Skills */}
      <div style={styles.skills}>
        {Object.entries(skillData).map(([section, skills], i) => (
          <div key={i} style={styles.skillSection}>
            <h2 style={styles.skillTitle}>{section}</h2>
            <div style={styles.skillList}>
              {skills.map((s, idx) => (
                <span
                  key={idx}
                  style={styles.skill}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.08)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
