import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ResultScore from '../components/ResultScore';
import TimerBox from '../components/TimerBox';
import './StudentTestResultPage.css';

function StudentTestResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state;
  if (!state || typeof state.earned !== 'number') {
    navigate('/', { replace: true });
    return null;
  }

  const { earned, max, spentSec, attemptsLeft = 0 } = state;

  const handleRepeat = () => {
    navigate('/', { state: { attemptsLeft: attemptsLeft - 1 } });
  };

  return (
    <div className="result-page">
      <h2>Результат теста</h2>
      <ResultScore earned={earned} max={max} />
      <div className="info-row">
        <div className="label">Время</div>
        <TimerBox finished spentSec={spentSec} />
      </div>
      <div className="attempts-block">
        <div className="attempts-label">Осталось попыток</div>
        <div className="attempts-value">{attemptsLeft}</div>
      </div>
      {attemptsLeft > 0 && (
        <div className="actions">
          <button className="repeat-btn" onClick={handleRepeat}>
            Пройти заново
          </button>
        </div>
      )}
    </div>
  );
}

export default StudentTestResultPage;
