"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const formDetails = new URLSearchParams();
            formDetails.append('username', email); // OAuth2 expects username
            formDetails.append('password', password);

            const res = await fetch('http://localhost:8000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: formDetails
            });

            if (res.ok) {
                const data = await res.json();
                localStorage.setItem('token', data.access_token);

                // Fetch User Me
                const meRes = await fetch('http://localhost:8000/api/auth/me', {
                    headers: { 'Authorization': `Bearer ${data.access_token}` }
                });
                const me = await meRes.json();
                localStorage.setItem('role', me.role);

                if (me.role === 'admin') {
                    router.push('/dashboard/admin');
                } else {
                    router.push('/dashboard/student');
                }
            } else {
                setError('Invalid login credentials');
            }
        } catch (err) {
            setError('Connection error');
        }
    };

    return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
            <div className="glass-panel animate-fade-in" style={{ width: "400px", zIndex: 10 }}>
                <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>Welcome Back</h2>
                {error && <p style={{ color: "var(--secondary)", textAlign: "center", marginBottom: "1rem" }}>{error}</p>}
                <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column" }}>
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="input-field"
                        value={email} onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="input-field"
                        value={password} onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn-primary" style={{ marginTop: "1rem" }}>Login to Dashboard</button>
                    <Link href="/forgot-password" style={{ color: "var(--primary)", marginTop: "1.5rem", textAlign: "center", textDecoration: "none", alignSelf: "center" }}>Forgot Password?</Link>
                </form>
            </div>
        </div>
    );
}
