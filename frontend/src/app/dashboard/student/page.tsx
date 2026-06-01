"use client"
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function StudentDashboard() {
    const router = useRouter();
    const [myResumes, setMyResumes] = useState<any[]>([]);
    const [jobs, setJobs] = useState<any[]>([]);

    // UI state
    const [activeSection, setActiveSection] = useState<'hub' | 'analyze' | 'analyses'>('hub');
    const [file, setFile] = useState<File | null>(null);
    const [selectedJob, setSelectedJob] = useState<string>('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const role = localStorage.getItem('role');
        if (!token || role !== 'student') {
            router.push('/login');
            return;
        }

        fetch('http://localhost:8000/api/resume/jobs')
            .then(r => r.json())
            .then(d => setJobs(d));

        fetchResumes(token);
    }, []);

    const fetchResumes = (token: string) => {
        fetch('http://localhost:8000/api/resume/my-resumes', {
            headers: { 'Authorization': `Bearer ${token}` }
        })
            .then(r => r.json())
            .then(d => setMyResumes(d));
    }

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file || !selectedJob) return;

        setLoading(true);
        const token = localStorage.getItem('token');
        const formData = new FormData();
        formData.append('file', file);
        formData.append('job_id', selectedJob);

        try {
            await fetch('http://localhost:8000/api/resume/upload', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData
            });
            fetchResumes(token!);
            setFile(null);
            alert("Resume analyzed successfully!");
            setActiveSection('analyses');
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    return (
        <div style={{ padding: "3rem", maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h1>Student <span className="text-gradient">Hub</span></h1>
                {activeSection !== 'hub' && (
                    <button className="btn-secondary" onClick={() => setActiveSection('hub')}>Back to Hub Dashboard</button>
                )}
            </div>

            {activeSection === 'hub' && (
                <div className="dashboard-grid">
                    <Link href="/cover-letter" style={{ textDecoration: "none" }}>
                        <div className="glass-panel" style={{ cursor: "pointer", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
                            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📝</div>
                            <h3 style={{ color: "white" }}>Generate Cover Letter</h3>
                            <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>Draft personalized cover letters effortlessly.</p>
                        </div>
                    </Link>

                    <div className="glass-panel" style={{ cursor: "pointer", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }} onClick={() => setActiveSection('analyze')}>
                        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔍</div>
                        <h3>Analyse Resumes</h3>
                        <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>Upload resumes against job profiles for an ATS score.</p>
                    </div>

                    <Link href="/interview" style={{ textDecoration: "none" }}>
                        <div className="glass-panel" style={{ cursor: "pointer", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
                            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎤</div>
                            <h3 style={{ color: "white" }}>Interview Preparation</h3>
                            <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>Voice & Video options to practice with our AI.</p>
                        </div>
                    </Link>

                    <div className="glass-panel" style={{ cursor: "pointer", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }} onClick={() => setActiveSection('analyses')}>
                        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📊</div>
                        <h3>My Analyses</h3>
                        <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>Check the history and scoring of your past resumes.</p>
                    </div>
                </div>
            )}

            {activeSection === 'analyze' && (
                <div className="glass-panel animate-fade-in" style={{ maxWidth: "600px", margin: "0 auto", width: "100%" }}>
                    <h3 style={{ marginBottom: "1.5rem", textAlign: "center" }}>Analyze New Resume</h3>
                    <form onSubmit={handleUpload} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                        <select
                            className="input-field"
                            value={selectedJob}
                            onChange={e => setSelectedJob(e.target.value)}
                            required
                            disabled={jobs.length === 0}
                        >
                            <option value="" disabled>{jobs.length > 0 ? "Select Job Target" : "No Jobs Available from Admin"}</option>
                            {jobs.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
                        </select>
                        <input
                            type="file"
                            accept=".pdf,.docx"
                            className="input-field"
                            onChange={e => e.target.files && setFile(e.target.files[0])}
                            required
                            style={{ padding: "10px" }}
                        />
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? "Processing Models..." : "Upload & Analyze"}
                        </button>
                    </form>
                </div>
            )}

            {activeSection === 'analyses' && (
                <div className="glass-panel animate-fade-in">
                    <h3 style={{ marginBottom: "2rem" }}>My Past Analyses History</h3>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
                        {myResumes.map(r => (
                            <div key={r.id} style={{
                                background: "rgba(255, 255, 255, 0.05)",
                                padding: "1.5rem",
                                borderRadius: "16px",
                                border: "1px solid var(--surface-border)",
                            }}>
                                <h4 style={{ margin: "0 0 0.5rem 0", color: "white", fontSize: "1.2rem" }}>Target Role: {r.job_title}</h4>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>Document: {r.filename}</p>

                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <div>
                                        <div style={{ fontSize: "2.5rem", fontWeight: "800", color: r.score > 70 ? "var(--primary)" : "var(--secondary)" }}>
                                            {r.score}%
                                        </div>
                                        <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>ATS Match Score</span>
                                    </div>
                                    <Link href={`/interview?id=${r.id}`}>
                                        <button className="btn-secondary" style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}>Start Interview</button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                    {myResumes.length === 0 && <p style={{ color: "var(--text-muted)", textAlign: "center" }}>No analyses found. Proceed to 'Analyse Resumes' to upload your first one!</p>}
                </div>
            )}
        </div>
    );
}
