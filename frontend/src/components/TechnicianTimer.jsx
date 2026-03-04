import React, { useState, useEffect } from 'react';
import './TechnicianTimer.css';

const TechnicianTimer = ({ estimatedTime, startTime, onComplete }) => {
    const [secondsLeft, setSecondsLeft] = useState(0);

    useEffect(() => {
        if (!startTime || !estimatedTime) return;

        const calculateSecondsLeft = () => {
            const start = new Date(startTime).getTime();
            const now = new Date().getTime();
            const elapsedSeconds = (now - start) / 1000;
            const totalSecondsAllowed = estimatedTime * 60;
            const remaining = Math.max(0, totalSecondsAllowed - elapsedSeconds);
            setSecondsLeft(Math.floor(remaining));

            if (remaining <= 0 && onComplete) {
                onComplete();
            }
        };

        calculateSecondsLeft();
        const timer = setInterval(calculateSecondsLeft, 1000); // Update every second

        return () => clearInterval(timer);
    }, [startTime, estimatedTime, onComplete]);

    const formatTime = (totalSeconds) => {
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = Math.floor(totalSeconds % 60);

        if (h > 0) return `${h}h ${m}m ${s}s`;
        return `${m}m ${s}s`;
    };

    const getProgressColor = () => {
        const percent = (secondsLeft / (estimatedTime * 60)) * 100;
        if (percent > 40) return 'var(--success)';
        if (percent > 15) return 'var(--warning)';
        return 'var(--danger)';
    };

    const progressValue = (secondsLeft / (estimatedTime * 60)) * 100;

    return (
        <div className="timer-container glass">
            <div className="timer-head">
                <span className="timer-badge">Live Countdown</span>
                <span className="timer-dots">...</span>
            </div>
            <div className="timer-main">
                <div className="timer-circle-box">
                    <svg className="timer-svg" viewBox="0 0 100 100">
                        <circle className="timer-bg" cx="50" cy="50" r="45" />
                        <circle
                            className="timer-progress"
                            cx="50" cy="50" r="45"
                            style={{
                                strokeDasharray: 283,
                                strokeDashoffset: 283 - (283 * progressValue) / 100,
                                stroke: getProgressColor()
                            }}
                        />
                    </svg>
                    <div className="timer-text" style={{ color: getProgressColor() }}>
                        {formatTime(secondsLeft)}
                    </div>
                </div>
            </div>
            <div className="timer-footer">
                <p>Est. {estimatedTime} min</p>
            </div>
        </div>
    );
};

export default TechnicianTimer;
