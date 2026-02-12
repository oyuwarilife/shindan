import React from 'react';
import { Question, Option } from '../types';
import { ChevronRight } from 'lucide-react';

interface Props {
  question: Question;
  currentStep: number;
  totalSteps: number;
  onAnswer: (option: Option) => void;
  onBack: () => void;
}

const QuizScreen: React.FC<Props> = ({ question, currentStep, totalSteps, onAnswer, onBack }) => {
  const progressPercentage = ((currentStep - 1) / totalSteps) * 100;

  return (
    <div className="max-w-2xl mx-auto min-h-[80vh] flex flex-col">
      {/* Progress Bar */}
      <div className="w-full bg-rose-100 h-2 rounded-full mb-8 relative">
        <div 
          className="bg-rose-400 h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
        <div className="absolute right-0 -top-6 text-xs text-rose-500 font-bold">
          {currentStep} / {totalSteps}
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 flex-grow flex flex-col justify-center animate-fade-in">
        <div className="mb-8">
          <span className="inline-block bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-sm font-bold mb-4">
            {question.title}
          </span>
          <h2 className="text-2xl font-bold text-slate-800 leading-snug">
            {question.text}
          </h2>
        </div>

        <div className="space-y-4">
          {question.options.map((option) => (
            <button
              key={option.id}
              onClick={() => onAnswer(option)}
              className="w-full text-left p-5 rounded-xl border-2 border-slate-100 hover:border-rose-400 hover:bg-rose-50 transition-all duration-200 group flex items-center justify-between"
            >
              <span className="text-lg font-medium text-slate-700 group-hover:text-rose-700">
                {option.label}
              </span>
              <div className="w-6 h-6 rounded-full border-2 border-slate-300 group-hover:border-rose-400 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-rose-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-between items-center text-sm text-slate-500 px-2">
        {currentStep > 1 && (
          <button onClick={onBack} className="hover:text-slate-800 underline">
            前の質問に戻る
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizScreen;