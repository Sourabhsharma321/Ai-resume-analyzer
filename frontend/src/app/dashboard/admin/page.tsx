"use client"
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
    const [jobs, setJobs] = useState<any[]>([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [selectedJob, setSelectedJob] = useState<string>('');
    const [resumes, setResumes] = useState<any[]>([]);
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem('token');
        const role = localStorage.getItem('role');
        if (!token || role !== 'admin') {
            router.push('/login');
            return;
        }

        fetchJobs();
    }, []);

    const fetchJobs = () => {
        fetch('http://localhost:8000/api/resume/jobs')
            .then(r => r.json())
            .then(d => {
                setJobs(d);
                if (d.length > 0 && !selectedJob) {
                    setSelectedJob(d[0].id.toString());
                    fetchResumes(d[0].id, localStorage.getItem('token')!);
                }
            });
    }

    const fetchResumes = (jobId: string, token: string) => {
        fetch(`http://localhost:8000/api/resume/jobs/${jobId}/resumes`, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
            .then(r => r.json())
            .then(d => setResumes(d));
    }

    const handleCreateJob = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('token');

        const formData = new URLSearchParams();
        formData.append('title', title);
        formData.append('description', description);

        await fetch('http://localhost:8000/api/resume/jobs', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: formData
        });

        setTitle('');
        setDescription('');
        fetchJobs();
    };

    const handleJobSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const jId = e.target.value;
        setSelectedJob(jId);
        fetchResumes(jId, localStorage.getItem('token')!);
    }

    return (
        <div style={{ padding: "4rem", maxWidth: "1200px", margin: "0 auto" }}>
            <h1 style={{ marginBottom: "2rem" }}>HR / Admin Portal</h1>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2rem" }}>

                {/* Create JD Panel */}
                <div className="glass-panel animate-fade-in">
                    <h3 style={{ marginBottom: "1.5rem" }}>Post Job Description</h3>
                    <form onSubmit={handleCreateJob} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        <input
                            type="text"
                            placeholder="Job Title (e.g. Software Engineer)"
                            className="input-field"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            required
                        />
                        <textarea
                            placeholder="Paste Full Job Description here..."
                            className="input-field"
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            style={{ minHeight: "150px", resize: "vertical" }}
                            required
                        />
                        <button type="submit" className="btn-primary">
                            Post JD
                        </button>
                    </form>
                </div>

                {/* View Candidates Panel */}
                <div className="glass-panel animate-fade-in" style={{ animationDelay: "0.2s" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                        <h3 style={{ margin: 0 }}>Ranked Candidates</h3>
                        <select className="input-field" style={{ width: "auto", margin: 0, padding: "0.5rem 1rem" }} value={selectedJob} onChange={handleJobSelect}>
                            {jobs.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
                        </select>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        {resumes.map((r, index) => (
                            <div key={r.id} style={{
                                background: "rgba(255, 255, 255, 0.05)",
                                padding: "1rem 1.5rem",
                                borderRadius: "16px",
                                border: "1px solid var(--surface-border)",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                                    <div style={{
                                        width: "40px", height: "40px", borderRadius: "50%",
                                        background: "var(--primary-glow)", display: "flex",
                                        alignItems: "center", justifyContent: "center",
                                        fontWeight: "bold", fontSize: "1.2rem"
                                    }}>
                                        #{index + 1}
                                    </div>
                                    <div>
                                        <h4 style={{ margin: "0 0 0.2rem 0", color: "white" }}>{r.student_email}</h4>
                                        <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.85rem" }}>Resume: {r.filename}</p>
                                    </div>
                                </div>
                                <div style={{ textAlign: "right" }}>
                                    <div style={{ fontSize: "1.5rem", fontWeight: "800", color: r.score > 70 ? "var(--primary)" : "white" }}>
                                        {r.score}% Match
                                    </div>
                                </div>
                            </div>
                        ))}
                        {resumes.length === 0 && <p style={{ color: "var(--text-muted)" }}>No candidates have applied to this JD yet.</p>}
                    </div>
                </div>

            </div>
        </div>
    );
}
