import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import TimerBox from '../components/TimerBox';

function TestPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialAttempts = location.state?.attemptsLeft ?? 3;
  const [attemptsLeft] = useState(initialAttempts);
  const [spent, setSpent] = useState(0);

  const handleTick = timeLeft => {
    const used = duration - timeLeft;
    setSpent(used);
  };

  const duration = 120;

  const finishTest = () => {
    navigate('/result', {
      state: {
        earned: 7,
        max: 10,
        spentSec: spent,
        attemptsLeft,
      },
    });
  };

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h2>Страница теста</h2>
      <TimerBox duration={duration} onTick={handleTick} />
      <div style={{ marginTop: 12 }}>
        <button onClick={finishTest}>Завершить</button>
      </div>
      <div style={{ marginTop: 8 }}>Попыток осталось: {attemptsLeft}</div>
    </div>
  );
}

export default TestPage;
