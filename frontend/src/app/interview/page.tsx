"use client";
import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function Interview() {
    const searchParams = useSearchParams();
    const resumeId = searchParams.get('id') || "1";

    const [questions, setQuestions] = useState<any[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isStarted, setIsStarted] = useState(false);
    const [isRecording, setIsRecording] = useState(false);

    const [transcript, setTranscript] = useState("");
    const [feedback, setFeedback] = useState("");
    const [score, setScore] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);

    const videoRef = useRef<HTMLVideoElement>(null);
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        // Fetch Questions
        fetch(`http://localhost:8000/api/interview/questions?resume_id=${resumeId}`, {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        })
            .then(res => res.json())
            .then(data => setQuestions(data));

        // Init Speech Recognition
        if ('webkitSpeechRecognition' in window) {
            const SpeechRecognition = (window as any).webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.onresult = (event: any) => {
                let currentTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    currentTranscript += event.results[i][0].transcript;
                }
                setTranscript(currentTranscript);
            };
            recognitionRef.current = recognition;
        }

        // Cleanup on unmount (e.g. exit session)
        return () => {
            window.speechSynthesis.cancel();
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, [resumeId]);

    const startInterview = async () => {
        setIsStarted(true);
        // Start Video
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Camera access denied", err);
        }

        askQuestion(0);
    };

    const askQuestion = (index: number) => {
        if (!questions[index]) return;
        setTranscript("");
        setFeedback("");
        setScore(null);

        window.speechSynthesis.cancel();

        const q = questions[index].question;
        const msg = new SpeechSynthesisUtterance(q);
        msg.rate = 0.9;
        window.speechSynthesis.speak(msg);
    };

    const toggleRecording = () => {
        if (isRecording) {
            recognitionRef.current?.stop();
            setIsRecording(false);
            submitAnswer();
        } else {
            setTranscript("");
            recognitionRef.current?.start();
            setIsRecording(true);
        }
    };

    const submitAnswer = async () => {
        setLoading(true);
        const currentQ = questions[currentIndex];
        const formData = new FormData();
        formData.append("question_id", currentQ.id);
        formData.append("user_answer", transcript);
        formData.append("expected_answer", currentQ.expected_answer);
        formData.append("resume_id", resumeId);

        try {
            const res = await fetch('http://localhost:8000/api/interview/evaluate', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
                body: formData
            });
            const data = await res.json();
            setScore(data.score);
            setFeedback(data.feedback);

            // Speak feedback
            window.speechSynthesis.cancel();
            const msg = new SpeechSynthesisUtterance("I have evaluated your response. " + data.feedback);
            msg.rate = 0.9;
            window.speechSynthesis.speak(msg);

        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    const nextQuestion = () => {
        const next = currentIndex + 1;
        if (next < questions.length) {
            setCurrentIndex(next);
            askQuestion(next);
        } else {
            alert("Interview Complete!");
        }
    };

    return (
        <div className="feature-container animate-fade-in" style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                <h1 style={{ fontSize: "2.5rem" }}>AI Mock <span className="text-gradient">Interview</span></h1>
                <Link href="/dashboard/student" onClick={() => window.speechSynthesis.cancel()}>
                    <button className="btn-secondary">Exit Session</button>
                </Link>
            </div>

            {!isStarted ? (
                <div className="glass-panel" style={{ textAlign: "center", padding: "4rem" }}>
                    <div style={{ width: "100px", height: "100px", borderRadius: "50%", background: "var(--primary-glow)", margin: "0 auto 2rem auto", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid var(--primary)", fontSize: "3rem" }}>
                        🎤
                    </div>
                    <h2 style={{ marginBottom: "1rem" }}>Ready to practice with AI?</h2>
                    <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>Please afford camera and microphone permissions when prompted.</p>
                    <button className="btn-primary" onClick={startInterview}>Start Video Interview</button>
                </div>
            ) : (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
                    <div className="glass-panel">
                        <h3 style={{ marginBottom: "1rem" }}>Camera Feed</h3>
                        <video
                            ref={videoRef}
                            autoPlay
                            muted
                            playsInline
                            style={{ width: "100%", borderRadius: "12px", background: "#000", minHeight: "300px", objectFit: "cover" }}
                        />
                    </div>

                    <div className="glass-panel" style={{ display: "flex", flexDirection: "column" }}>
                        <h3 style={{ color: "var(--primary)", marginBottom: "1rem" }}>Question {currentIndex + 1} of {questions.length}</h3>
                        <p style={{ fontSize: "1.2rem", marginBottom: "2rem", fontWeight: "bold" }}>
                            {questions[currentIndex]?.question || "Loading..."}
                        </p>

                        <div style={{ flex: 1 }}>
                            <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: "0.5rem" }}>Your Transcript:</p>
                            <div style={{ background: "rgba(0,0,0,0.3)", padding: "1rem", borderRadius: "8px", minHeight: "100px", marginBottom: "1.5rem" }}>
                                {transcript || <span style={{ color: "gray" }}>Waiting for your response...</span>}
                            </div>
                        </div>

                        {loading && <p style={{ color: "var(--primary)" }}>Analyzing your answer...</p>}

                        {feedback && !loading && (
                            <div className="animate-fade-in" style={{ padding: "1.5rem", borderLeft: "4px solid var(--primary)", background: "rgba(255,255,255,0.05)", borderRadius: "8px", marginBottom: "1.5rem" }}>
                                <strong style={{ fontSize: "1.2rem" }}>Match Score: <span style={{ color: "var(--primary)" }}>{score}%</span></strong>
                                <p style={{ marginTop: "1rem", whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{feedback}</p>

                                <div style={{ marginTop: "1.5rem", padding: "1.2rem", background: "rgba(0,0,0,0.3)", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)" }}>
                                    <strong style={{ color: "var(--text-main)", display: "block", marginBottom: "0.5rem" }}>💡 Example Optimal Answer:</strong>
                                    <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", fontStyle: "italic", lineHeight: 1.5 }}>
                                        "{questions[currentIndex]?.expected_answer}"
                                    </p>
                                </div>
                            </div>
                        )}

                        <div style={{ display: "flex", gap: "1rem", marginTop: "auto" }}>
                            {!feedback ? (
                                <button className={isRecording ? "btn-secondary" : "btn-primary"} onClick={toggleRecording} disabled={loading} style={{ flex: 1, background: isRecording ? "red" : "" }}>
                                    {isRecording ? "⏹ Stop Recording & Submit" : "🎤 Start Answering"}
                                </button>
                            ) : (
                                <button className="btn-primary" onClick={nextQuestion} style={{ flex: 1 }}>
                                    {currentIndex + 1 < questions.length ? "Next Question ➡" : "Finish Interview"}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function InterviewWrapper() {
    return (
        <Suspense fallback={<div>Loading Interview...</div>}>
            <Interview />
        </Suspense>
    )
}
