import React, { useState } from 'react';
import { ResultProps, TypeId, TypeDetail } from '../types';
import { TYPE_DETAILS, getIcon } from '../constants';
import { RefreshCw, CheckCircle2, AlertTriangle, Lightbulb, ExternalLink, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';

const ResultScreen: React.FC<ResultProps> = ({ scores, onRestart }) => {
  // Sort types by score descending
  const sortedTypes = [...TYPE_DETAILS].sort((a, b) => {
    const scoreA = scores[a.id];
    const scoreB = scores[b.id];
    return scoreB - scoreA;
  });

  // Identify Primary (>= 5) and Secondary (3-4)
  const primaryTypes = sortedTypes.filter(t => scores[t.id] >= 5);
  const secondaryTypes = sortedTypes.filter(t => scores[t.id] >= 3 && scores[t.id] < 5);
  
  // If no primary types, fallback to showing all types as "balanced" or just the top scorer
  const isBalanceType = primaryTypes.length === 0 && secondaryTypes.length === 0;

  return (
    <div className="max-w-3xl mx-auto pb-12 animate-fade-in">
      <div className="text-center mb-10">
        <h2 className="text-xl text-slate-600 font-bold mb-2">診断結果</h2>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
          あなたに向いている仕事は...
        </h1>
      </div>

      {isBalanceType ? (
        <div className="bg-white rounded-2xl p-8 shadow-xl mb-8 text-center">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">バランス型</h3>
          <p className="text-slate-600">特定の傾向に偏らず、柔軟に対応できるタイプです。どのジャンルも選択肢に入ります。</p>
        </div>
      ) : (
        <div className="space-y-8">
          {primaryTypes.map((type) => (
            <ResultCard key={type.id} type={type} isPrimary />
          ))}
        </div>
      )}

      {secondaryTypes.length > 0 && (
        <div className="mt-12">
          <h3 className="text-xl font-bold text-slate-700 mb-6 text-center border-b-2 border-slate-200 pb-2 inline-block mx-auto px-8">
            こちらもあなたに合うかも
          </h3>
          <div className="space-y-4">
            {secondaryTypes.map((type) => (
              <ResultCard key={type.id} type={type} isPrimary={false} />
            ))}
          </div>
        </div>
      )}

      {/* CTA Section */}
      <div className="mt-16 bg-gradient-to-br from-rose-50 to-orange-50 rounded-2xl p-8 border-2 border-rose-100 shadow-inner">
        <div className="text-center space-y-4">
          <h3 className="text-xl font-bold text-slate-800">
            より深く自己理解したい方へ
          </h3>
          <p className="text-slate-600">
            診断ではわからなかった「本当の自分」を深掘りしませんか？<br/>
            「じぶん棚卸しシート」でさらに詳しく分析できます。
          </p>
          <a 
            href="https://oyuwari.notion.site/sheet2026?source=copy_link" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-white text-rose-500 font-bold py-3 px-6 rounded-full shadow-md hover:bg-rose-50 transition-colors border border-rose-200"
          >
            棚卸しシートを見る
            <ExternalLink className="ml-2 w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
        <a
          href="https://lin.ee/FfSGRQ4z"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center px-6 py-3 bg-[#06C755] text-white rounded-full font-bold hover:bg-[#05b34c] transition-colors shadow-lg"
        >
          <MessageCircle className="mr-2 w-5 h-5" />
          公式LINEで相談する
        </a>
        <button
          onClick={onRestart}
          className="flex items-center justify-center px-6 py-3 bg-white text-slate-600 rounded-full font-bold hover:bg-slate-50 border-2 border-slate-200 transition-colors"
        >
          <RefreshCw className="mr-2 w-5 h-5" />
          もう一度診断する
        </button>
      </div>
    </div>
  );
};

const ResultCard: React.FC<{ type: TypeDetail; isPrimary: boolean }> = ({ type, isPrimary }) => {
  const [isOpen, setIsOpen] = useState(isPrimary);

  return (
    <div className={`bg-white rounded-2xl shadow-xl overflow-hidden border-t-8 ${type.color.replace('bg-', 'border-').replace('text-', '')}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-6 flex items-center justify-between hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center space-x-4">
          <div className={`p-3 rounded-full ${type.color}`}>
            {getIcon(type.iconName, "w-8 h-8")}
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-slate-800">
            {type.name}
          </h3>
        </div>
        {!isPrimary && (
          <div className="text-slate-400">
            {isOpen ? <ChevronUp /> : <ChevronDown />}
          </div>
        )}
      </button>

      {isOpen && (
        <div className="px-6 pb-8 animate-fade-in">
          <div className="space-y-6">
            <section>
              <h4 className="flex items-center text-lg font-bold text-slate-700 mb-2">
                <span className="w-1 h-6 bg-rose-400 rounded-full mr-2"></span>
                あなたの特徴
              </h4>
              <p className="text-slate-600 leading-relaxed pl-3">
                {type.features}
              </p>
            </section>

            <section className="bg-slate-50 p-4 rounded-xl">
              <h4 className="flex items-center text-lg font-bold text-slate-700 mb-3">
                <CheckCircle2 className="w-5 h-5 text-teal-500 mr-2" />
                向いている仕事ジャンル
              </h4>
              <div className="flex flex-wrap gap-2">
                {type.jobs.map((job, idx) => (
                  <span key={idx} className="bg-white border border-slate-200 px-3 py-1 rounded-lg text-sm font-medium text-slate-700 shadow-sm">
                    {job}
                  </span>
                ))}
              </div>
            </section>

            <div className="grid md:grid-cols-2 gap-6">
              <section>
                <h4 className="flex items-center text-lg font-bold text-slate-700 mb-3">
                  <Lightbulb className="w-5 h-5 text-yellow-500 mr-2" />
                  始め方のヒント
                </h4>
                <ul className="list-disc list-outside ml-4 space-y-1 text-slate-600 text-sm">
                  {type.tips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="flex items-center text-lg font-bold text-slate-700 mb-3">
                  <AlertTriangle className="w-5 h-5 text-orange-500 mr-2" />
                  注意点
                </h4>
                <ul className="list-disc list-outside ml-4 space-y-1 text-slate-600 text-sm">
                  {type.cautions.map((caution, idx) => (
                    <li key={idx}>{caution}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultScreen;