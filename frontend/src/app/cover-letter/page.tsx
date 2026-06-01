"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function CoverLetter() {
    const [requirements, setRequirements] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    const handleGenerate = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // MOCKING THE AI GENERATOR EFFECT 
        setTimeout(() => {
            setContent(`Dear Hiring Manager,\n\nI am writing to express my eager interest in the open role at your esteemed company.\n\nI understand you are looking for specific requirements:\n"${requirements}"\n\nWith a strong background perfectly aligning with these needs, highlighted in my uploaded resume, I am confident that I can make a meaningful impact on your team from day one. I have extensive experience in these domains and thrive in fast-paced environments.\n\nSincerely,\nSoftware Engineer`);
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="feature-container animate-fade-in">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h1 style={{ fontSize: "3rem" }}>AI <span className="text-gradient">Cover Letter</span></h1>
                <Link href="/dashboard/student">
                    <button className="btn-secondary">Back to Hub</button>
                </Link>
            </div>
            <p style={{ color: "var(--text-muted)", marginBottom: "3rem", fontSize: "1.2rem" }}>Enter the job description requirements below, and we'll generate a highly personalized cover letter instantly.</p>

            <div className="glass-panel">
                <form onSubmit={handleGenerate} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <textarea
                        className="input-field"
                        rows={5}
                        placeholder="E.g., Looking for a Frontend Developer with Next.js and Tailwind CSS experience..."
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        required
                    ></textarea>

                    <button type="submit" className="btn-primary" disabled={loading} style={{ alignSelf: "flex-start" }}>
                        {loading ? "Analyzing Requirements & Generating..." : "Generate Cover Letter"}
                    </button>
                </form>

                {content && (
                    <div className="animate-fade-in" style={{ marginTop: "2rem", padding: "1.5rem", background: "rgba(0,0,0,0.2)", borderRadius: "12px", whiteSpace: "pre-wrap", borderLeft: "4px solid var(--primary)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                            <h4 style={{ color: "var(--primary)", margin: 0 }}>Generated Result</h4>
                            <button className="btn-secondary" style={{ padding: "0.3rem 1rem", fontSize: "0.8rem", background: "transparent", border: "1px solid var(--surface-border)" }} onClick={() => navigator.clipboard.writeText(content)}>Copy to Clipboard</button>
                        </div>
                        <div style={{ lineHeight: "1.8" }}>
                            {content}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
