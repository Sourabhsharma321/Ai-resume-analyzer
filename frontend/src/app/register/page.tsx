"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:8000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, role })
            });

            if (res.ok) {
                router.push('/login');
            } else {
                const errData = await res.json();
                setError(errData.detail || 'Failed to register');
            }
        } catch (err) {
            setError('Connection error');
        }
    };

    return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
            <div className="glass-panel animate-fade-in" style={{ width: "400px", zIndex: 10 }}>
                <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>Create Account</h2>
                {error && <p style={{ color: "var(--secondary)", textAlign: "center", marginBottom: "1rem" }}>{error}</p>}
                <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <select
                        className="input-field"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        style={{ appearance: "none" }}
                    >
                        <option value="student">I am a Student</option>
                        <option value="admin">I am an Admin (HR)</option>
                    </select>
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="input-field"
                        style={{ marginBottom: "0" }}
                        value={email} onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="input-field"
                        style={{ marginBottom: "0" }}
                        value={password} onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn-primary" style={{ marginTop: "1rem" }}>Register Account</button>
                </form>
            </div>
        </div>
    );
}
