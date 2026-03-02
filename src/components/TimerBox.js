import React, { useEffect, useState, useRef } from 'react';
import './TimerBox.css';

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function TimerBox({ duration = 0, spentSec = 0, onTick, finished = false }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const intervalRef = useRef(null);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration, finished]);

  useEffect(() => {
    if (finished) {
      clearInterval(intervalRef.current);
      return;
    }
    if (duration <= 0) return;
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        const next = prev - 1;
        onTick && onTick(next);
        if (next <= 0) {
          clearInterval(intervalRef.current);
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [duration, onTick, finished]);

  if (finished) {
    return <div className="timer-box">{formatTime(spentSec)}</div>;
  }
  return <div className="timer-box">{formatTime(timeLeft)}</div>;
}

export default TimerBox;
