"use client"
import { useState } from 'react';
import Link from 'next/link';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [demoLink, setDemoLink] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:8000/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });

            if (res.ok) {
                const data = await res.json();
                setMessage(data.message);
                if (data.demo_link) setDemoLink(data.demo_link);
            } else {
                setMessage('An error occurred');
            }
        } catch (err) {
            setMessage('Connection error');
        }
    };

    return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
            <div className="glass-panel animate-fade-in" style={{ width: "400px", zIndex: 10 }}>
                <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>Reset Password</h2>
                {message && <p style={{ color: "var(--primary)", textAlign: "center", marginBottom: "1rem" }}>{message}</p>}

                {demoLink && (
                    <div style={{ background: "rgba(255,255,255,0.1)", padding: "1rem", borderRadius: "10px", marginBottom: "1rem", wordBreak: "break-all" }}>
                        <strong>Demo Mode Link:</strong><br />
                        <Link href={demoLink} style={{ color: "var(--secondary)" }}>Click here to reset</Link>
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="input-field"
                        value={email} onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn-primary" style={{ marginTop: "1rem" }}>Send Reset Link</button>
                    <Link href="/login" style={{ color: "var(--text-muted)", marginTop: "1.5rem", textAlign: "center", textDecoration: "none", alignSelf: "center" }}>Back to Login</Link>
                </form>
            </div>
        </div>
    );
}
