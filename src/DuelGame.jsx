import React, { useState, useEffect, useCallback } from 'react';
import { getQuestions } from './questions';

const DURATION_SECONDS = 180; // 3 minutes

export default function DuelGame({ onBack, initialQuestions = null }) {
  const [timeLeft, setTimeLeft] = useState(DURATION_SECONDS);
  const [isGameOver, setIsGameOver] = useState(false);
  
  const [redScore, setRedScore] = useState(0);
  const [blueScore, setBlueScore] = useState(0);
  
  const [questionBank, setQuestionBank] = useState(initialQuestions || []);
  const [isLoading, setIsLoading] = useState(initialQuestions ? false : true);

  const [redQuestion, setRedQuestion] = useState(null);
  const [blueQuestion, setBlueQuestion] = useState(null);

  const getRandomQuestionFrom = (bank) => {
    if (!bank || bank.length === 0) return { question: "Soal Kosong!", options: ["A", "B", "C", "D"], answerIndex: 0 };
    return bank[Math.floor(Math.random() * bank.length)];
  };

  useEffect(() => {
    // If questions were provided via props, use them immediately.
    if (initialQuestions && initialQuestions.length > 0) {
      setQuestionBank(initialQuestions);
      setRedQuestion(getRandomQuestionFrom(initialQuestions));
      setBlueQuestion(getRandomQuestionFrom(initialQuestions));
      setIsLoading(false);
      return
    }

    const initQuestions = async () => {
      const bank = await getQuestions();
      setQuestionBank(bank);
      setRedQuestion(getRandomQuestionFrom(bank));
      setBlueQuestion(getRandomQuestionFrom(bank));
      setIsLoading(false);
    };

    initQuestions();
  }, [initialQuestions]);
  
  const [redStatus, setRedStatus] = useState(null); // 'success', 'error'
  const [blueStatus, setBlueStatus] = useState(null);

  // Audio Setup
  useEffect(() => {
    const bgm = new Audio('/bgm.mp3');
    bgm.loop = true;
    bgm.volume = 0.5;
    // Browser might block autoplay until user interacts
    bgm.play().catch(e => console.log("BGM pending user interaction"));
    
    return () => {
      bgm.pause();
      bgm.src = '';
    };
  }, []);

  const playSFX = (type) => {
    const sfx = new Audio(type === 'correct' ? '/correct.mp3' : '/wrong.mp3');
    sfx.volume = 0.8;
    sfx.play().catch(e => console.log("SFX play failed", e));
  };

  useEffect(() => {
    if (isLoading) return;
    if (timeLeft <= 0) {
      setIsGameOver(true);
      return;
    }
    
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleAnswer = useCallback((team, selectedIndex) => {
    if (isGameOver) return;
    
    if (team === 'red') {
      if (selectedIndex === redQuestion.answerIndex) {
        setRedScore(prev => prev + 1);
        setRedStatus('success');
        playSFX('correct');
      } else {
        setRedStatus('error');
        playSFX('wrong');
      }
      
      // Load next question after delay for animation
      setTimeout(() => {
        setRedStatus(null);
        setRedQuestion(getRandomQuestionFrom(questionBank));
      }, 800);
      
    } else if (team === 'blue') {
      if (selectedIndex === blueQuestion.answerIndex) {
        setBlueScore(prev => prev + 1);
        setBlueStatus('success');
        playSFX('correct');
      } else {
        setBlueStatus('error');
        playSFX('wrong');
      }
      
      setTimeout(() => {
        setBlueStatus(null);
        setBlueQuestion(getRandomQuestionFrom(questionBank));
      }, 800);
    }
  }, [redQuestion, blueQuestion, isGameOver, questionBank]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();
      // Red Team: Q, W, E, R (0, 1, 2, 3)
      if (key === 'q') handleAnswer('red', 0);
      if (key === 'w') handleAnswer('red', 1);
      if (key === 'e') handleAnswer('red', 2);
      if (key === 'r') handleAnswer('red', 3);
      
      // Blue Team: U, I, O, P (0, 1, 2, 3)
      if (key === 'u') handleAnswer('blue', 0);
      if (key === 'i') handleAnswer('blue', 1);
      if (key === 'o') handleAnswer('blue', 2);
      if (key === 'p') handleAnswer('blue', 3);
      
      // Esc to go back
      if (key === 'escape') onBack();
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleAnswer, onBack]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const redClass = `team-panel bg-red-team ${redStatus === 'success' ? 'success-pulse' : redStatus === 'error' ? 'error-shake' : ''}`;
  const blueClass = `team-panel bg-blue-team ${blueStatus === 'success' ? 'success-pulse' : blueStatus === 'error' ? 'error-shake' : ''}`;

  if (isLoading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', width: '100vw', backgroundColor: '#111' }}>
        <h1 className="anim-pop" style={{ fontSize: '4rem', color: '#FFEB3B' }}>Mengunduh Soal dari Cloud...</h1>
      </div>
    );
  }

  if (isGameOver) {
    let winnerText = "SERI!";
    let winnerColor = "white";
    if (redScore > blueScore) {
      winnerText = "TIM MERAH MENANG!";
      winnerColor = "#FF5252";
    } else if (blueScore > redScore) {
      winnerText = "TIM BIRU MENANG!";
      winnerColor = "#448AFF";
    }

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', width: '100vw', backgroundColor: '#111' }}>
        <h1 className="anim-pop" style={{ fontSize: '8rem', color: winnerColor, marginBottom: '2rem' }}>WAKTU HABIS</h1>
        <h2 className="anim-pop" style={{ fontSize: '5rem', marginBottom: '4rem' }}>{winnerText}</h2>
        <div style={{ display: 'flex', gap: '4rem', marginBottom: '4rem' }}>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#FF5252', fontSize: '3rem', margin: 0 }}>MERAH</h3>
            <p style={{ fontSize: '6rem', margin: 0, fontWeight: 'bold' }}>{redScore}</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#448AFF', fontSize: '3rem', margin: 0 }}>BIRU</h3>
            <p style={{ fontSize: '6rem', margin: 0, fontWeight: 'bold' }}>{blueScore}</p>
          </div>
        </div>
        <button className="anim-pop" onClick={onBack}>Kembali ke Menu</button>
      </div>
    );
  }

  return (
    <div className="duel-container">
      {/* Score and Timer Overlay */}
      <div className="header-overlay" style={{ flexDirection: 'column', alignItems: 'center' }}>
        <div className="score-board">
          <span className="score-num score-red">{redScore}</span>
          <span className="timer">{formatTime(timeLeft)}</span>
          <span className="score-num score-blue">{blueScore}</span>
        </div>
        
        {/* Tug of War Bar */}
        <div style={{ width: '600px' }}>
          <div className="tug-of-war-container">
            <div className="tug-red" style={{ width: `${redScore === 0 && blueScore === 0 ? 50 : (redScore / (redScore + blueScore || 1)) * 100}%` }}></div>
            <div className="tug-blue" style={{ width: `${redScore === 0 && blueScore === 0 ? 50 : (blueScore / (redScore + blueScore || 1)) * 100}%` }}></div>
            {redScore === blueScore && <div className="spark-effect">💥</div>}
            {redScore - blueScore <= -3 && <div className="bar-crack-effect crack-left"></div>}
            {blueScore - redScore <= -3 && <div className="bar-crack-effect crack-right"></div>}
            {redScore - blueScore >= 3 && <div className="bar-glow-effect glow-left"></div>}
            {blueScore - redScore >= 3 && <div className="bar-glow-effect glow-right"></div>}
          </div>
        </div>
      </div>

      {/* Red Team Area */}
      <div className={redClass}>
        <div className="anim-slide-left">
          <div className="question-box">
            <span className="question-text">{redQuestion.question}</span>
          </div>
          <div className="options-grid">
            {redQuestion.options.map((opt, idx) => (
              <button 
                key={idx} 
                className="option-btn"
                onClick={() => handleAnswer('red', idx)}
                onTouchStart={(e) => { e.preventDefault(); handleAnswer('red', idx); }}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
        <div className="keyboard-hint">Tombol: Q, W, E, R</div>
      </div>

      {/* Blue Team Area */}
      <div className={blueClass}>
        <div className="anim-slide-right">
          <div className="question-box">
            <span className="question-text">{blueQuestion.question}</span>
          </div>
          <div className="options-grid">
            {blueQuestion.options.map((opt, idx) => (
              <button 
                key={idx} 
                className="option-btn"
                onClick={() => handleAnswer('blue', idx)}
                onTouchStart={(e) => { e.preventDefault(); handleAnswer('blue', idx); }}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
        <div className="keyboard-hint">Tombol: U, I, O, P</div>
      </div>
      
      <button 
        onClick={onBack} 
        style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', padding: '0.5rem 1rem', fontSize: '1rem', zIndex: 100 }}
      >
        Keluar (Esc)
      </button>
    </div>
  );
}
