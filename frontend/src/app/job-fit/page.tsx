"use client";
import { useState } from 'react';

export default function JobFit() {
    return (
        <div className="feature-container animate-fade-in">
            <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>Job Fit <span className="text-gradient">Analysis</span></h1>
            <p style={{ color: "var(--text-muted)", marginBottom: "3rem", fontSize: "1.2rem" }}>Paste a job description and instantly verify your fit.</p>

            <div className="glass-panel" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <textarea className="input-field" rows={6} placeholder="Paste Job Description here..."></textarea>
                <button className="btn-primary" style={{ alignSelf: "flex-start" }}>Analyze Fit</button>
            </div>
        </div>
    );
}
