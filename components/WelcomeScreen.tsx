import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface Props {
  onStart: () => void;
}

const WelcomeScreen: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center space-y-8 animate-fade-in">
      <div className="bg-white p-4 rounded-full shadow-lg mb-4">
        <Sparkles className="w-16 h-16 text-rose-400" />
      </div>
      
      <div className="space-y-4 max-w-lg">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 leading-tight">
          自分に合う<br />
          <span className="text-rose-500">お仕事診断</span>
        </h1>
        <p className="text-slate-600 text-lg">
          「スキル」ではなく「あなたの性格」から、<br />
          無理なく続けられる在宅ワークを見つけませんか？
        </p>
      </div>

      <div className="bg-white/60 p-6 rounded-xl text-left space-y-3 max-w-sm w-full mx-auto">
        <p className="flex items-center text-slate-700">
          <span className="w-6 h-6 rounded-full bg-rose-200 text-rose-600 flex items-center justify-center text-xs font-bold mr-3">1</span>
          全10問の質問に答える
        </p>
        <p className="flex items-center text-slate-700">
          <span className="w-6 h-6 rounded-full bg-rose-200 text-rose-600 flex items-center justify-center text-xs font-bold mr-3">2</span>
          8つのタイプから診断
        </p>
        <p className="flex items-center text-slate-700">
          <span className="w-6 h-6 rounded-full bg-rose-200 text-rose-600 flex items-center justify-center text-xs font-bold mr-3">3</span>
          あなたに合う仕事が見つかる
        </p>
      </div>

      <button
        onClick={onStart}
        className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-rose-400 rounded-full hover:bg-rose-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 shadow-lg shadow-rose-200 hover:shadow-rose-300 transform hover:-translate-y-1"
      >
        診断を始める
        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

export default WelcomeScreen;