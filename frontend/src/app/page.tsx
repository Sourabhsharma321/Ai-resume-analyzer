import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "4rem", minHeight: "calc(100vh - 80px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <div className="animate-fade-in" style={{ maxWidth: "800px", zIndex: 10 }}>
        <h1 style={{ fontSize: "4.5rem", lineHeight: 1.1, marginBottom: "1.5rem" }}>
          Master Your Career with <br />
          <span className="text-gradient">AI Precision</span>
        </h1>

        <p style={{ fontSize: "1.25rem", color: "var(--text-muted)", marginBottom: "3rem", fontWeight: 400 }}>
          Upload your resume, match against job descriptions using advanced cosine similarity, uncover missing skills, and prep with dynamic AI voice interviews.
        </p>

        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center" }}>
          <Link href="/register">
            <button className="btn-primary" style={{ fontSize: "1.2rem", padding: "1.2rem 3rem" }}>
              Start for Free
            </button>
          </Link>
          <Link href="/login">
            <button className="btn-secondary" style={{ fontSize: "1.2rem", padding: "1.2rem 3rem" }}>
              Admin Portal
            </button>
          </Link>
        </div>
      </div>

      {/* Decorative Blur Orbs */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '400px',
        height: '400px',
        background: 'var(--primary-glow)',
        filter: 'blur(100px)',
        borderRadius: '50%',
        zIndex: 1,
        pointerEvents: 'none'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '10%',
        width: '500px',
        height: '500px',
        background: 'var(--secondary-glow)',
        filter: 'blur(120px)',
        borderRadius: '50%',
        zIndex: 1,
        pointerEvents: 'none'
      }}></div>

      <div className="glass-panel animate-fade-in" style={{ marginTop: "5rem", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2rem", animationDelay: "0.2s", zIndex: 10, textAlign: "left" }}>
        <div>
          <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>📝 Smart NLP Analysis</h3>
          <p style={{ color: "var(--text-muted)" }}>We use advanced TF-IDF cosine similarity to rank your resume instantly against specific Job Descriptions.</p>
        </div>
        <div>
          <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>🎯 Skill Gap Detection</h3>
          <p style={{ color: "var(--text-muted)" }}>Identify the exact keywords and top skills you're missing to beat the ATS systems entirely.</p>
        </div>
        <div>
          <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>🎤 Virtual AI Interview</h3>
          <p style={{ color: "var(--text-muted)" }}>Practice with speech-to-text. The AI asks questions dynamically based on your identified resume flaws.</p>
        </div>
      </div>
    </main>
  );
}
