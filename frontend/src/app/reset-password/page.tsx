"use client"
import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

function ResetPasswordForm() {
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get('token');

    const handleReset = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:8000/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, new_password: password })
            });

            if (res.ok) {
                setMessage('Password has been successfully reset. You can now login.');
                setTimeout(() => router.push('/login'), 2000);
            } else {
                const errData = await res.json();
                setMessage(errData.detail || 'An error occurred');
            }
        } catch (err) {
            setMessage('Connection error');
        }
    };

    return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
            <div className="glass-panel animate-fade-in" style={{ width: "400px", zIndex: 10 }}>
                <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>Enter New Password</h2>
                {message && <p style={{ color: "var(--primary)", textAlign: "center", marginBottom: "1rem" }}>{message}</p>}

                {!token ? (
                    <p style={{ color: "var(--secondary)", textAlign: "center" }}>Invalid reset link. Missing token.</p>
                ) : (
                    <form onSubmit={handleReset} style={{ display: "flex", flexDirection: "column" }}>
                        <input
                            type="password"
                            placeholder="New Password"
                            className="input-field"
                            value={password} onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button type="submit" className="btn-primary" style={{ marginTop: "1rem" }}>Reset Password</button>
                        <Link href="/login" style={{ color: "var(--text-muted)", marginTop: "1.5rem", textAlign: "center", textDecoration: "none", alignSelf: "center" }}>Back to Login</Link>
                    </form>
                )}
            </div>
        </div>
    );
}

export default function ResetPassword() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ResetPasswordForm />
        </Suspense>
    );
}
