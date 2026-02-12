import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { QUESTIONS } from './constants';
import { TypeId, Option } from './types';

type ScreenState = 'welcome' | 'quiz' | 'result';

// Initialize scores with 0
const INITIAL_SCORES: Record<TypeId, number> = {
  solo: 0,
  organizer: 0,
  empath: 0,
  writer: 0,
  sns: 0,
  teacher: 0,
  maker: 0,
  mypace: 0,
};

const App: React.FC = () => {
  const [screen, setScreen] = useState<ScreenState>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Record<TypeId, number>>(INITIAL_SCORES);
  
  // Keep track of history to allow "Back" functionality properly reversing score changes
  const [history, setHistory] = useState<Option[]>([]);

  const handleStart = () => {
    setScreen('quiz');
    setCurrentQuestionIndex(0);
    setScores(INITIAL_SCORES);
    setHistory([]);
  };

  const handleAnswer = (option: Option) => {
    // Calculate new scores
    const newScores = { ...scores };
    option.impacts.forEach((impact) => {
      newScores[impact.typeId] += impact.score;
    });
    setScores(newScores);
    setHistory([...history, option]);

    // Move to next question or results
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      // Scroll to top
      window.scrollTo(0, 0);
    } else {
      setScreen('result');
      window.scrollTo(0, 0);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      const lastOption = history[history.length - 1];
      const newScores = { ...scores };
      
      // Reverse scores
      lastOption.impacts.forEach((impact) => {
        newScores[impact.typeId] -= impact.score;
      });
      
      setScores(newScores);
      setHistory(history.slice(0, -1));
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else {
      setScreen('welcome');
    }
  };

  return (
    <div className="min-h-screen bg-rose-50 font-sans text-slate-800">
      <header className="p-4 bg-white/50 backdrop-blur-sm sticky top-0 z-10 border-b border-rose-100">
        <div className="max-w-4xl mx-auto flex items-center justify-center">
           <h1 className="text-sm md:text-base font-bold text-rose-500">
             自分に合うお仕事診断
           </h1>
        </div>
      </header>
      
      <main className="max-w-4xl mx-auto p-4 md:p-6 py-8">
        {screen === 'welcome' && (
          <WelcomeScreen onStart={handleStart} />
        )}
        
        {screen === 'quiz' && (
          <QuizScreen 
            question={QUESTIONS[currentQuestionIndex]}
            currentStep={currentQuestionIndex + 1}
            totalSteps={QUESTIONS.length}
            onAnswer={handleAnswer}
            onBack={handleBack}
          />
        )}
        
        {screen === 'result' && (
          <ResultScreen 
            scores={scores} 
            onRestart={handleStart} 
          />
        )}
      </main>

      <footer className="text-center p-6 text-slate-400 text-sm">
        <p>&copy; 2024 Work Style Diagnosis App</p>
      </footer>
    </div>
  );
};

export default App;