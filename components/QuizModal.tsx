import React, { useState } from 'react';
import { Question } from '../types';
import { CheckCircle2, XCircle, Brain } from 'lucide-react';

interface QuizModalProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({ question, onAnswer }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleOptionClick = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
    setShowResult(true);

    const isCorrect = index === question.correctAnswer;
    
    // Slight delay before closing to show result
    setTimeout(() => {
      onAnswer(isCorrect);
    }, 2000);
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-indigo-100 transform animate-bounce-in">
        
        {/* Header */}
        <div className="bg-indigo-600 p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <Brain className="text-white w-8 h-8" />
            </div>
            <div>
              <p className="text-indigo-200 text-sm font-bold uppercase tracking-wider">{question.subject}</p>
              <h2 className="text-2xl font-bold text-white">Desafio do Conhecimento!</h2>
            </div>
          </div>
          <div className="bg-white/10 px-4 py-2 rounded-full text-white font-mono font-bold">
            ?
          </div>
        </div>

        {/* Question Body */}
        <div className="p-8 bg-gradient-to-b from-indigo-50 to-white">
          <p className="text-2xl text-gray-800 font-semibold mb-8 text-center leading-relaxed">
            {question.text}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {question.options.map((option, index) => {
              let btnClass = "relative overflow-hidden group p-4 rounded-xl border-2 text-left transition-all duration-300 text-lg font-medium ";
              
              if (showResult) {
                if (index === question.correctAnswer) {
                  btnClass += "bg-green-100 border-green-500 text-green-800 shadow-[0_4px_0_rgb(34,197,94)] transform translate-y-[-2px]";
                } else if (selectedOption === index) {
                  btnClass += "bg-red-100 border-red-500 text-red-800 opacity-75";
                } else {
                  btnClass += "bg-gray-50 border-gray-200 text-gray-400 opacity-50";
                }
              } else {
                btnClass += "bg-white border-indigo-200 hover:border-indigo-500 hover:bg-indigo-50 hover:shadow-[0_4px_0_rgb(99,102,241)] active:shadow-none active:translate-y-[4px] text-gray-700";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleOptionClick(index)}
                  disabled={showResult}
                  className={btnClass}
                >
                  <div className="flex items-center justify-between z-10 relative">
                    <span>{option}</span>
                    {showResult && index === question.correctAnswer && (
                      <CheckCircle2 className="text-green-600 w-6 h-6 animate-pulse" />
                    )}
                    {showResult && selectedOption === index && index !== question.correctAnswer && (
                      <XCircle className="text-red-600 w-6 h-6" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Status */}
        <div className="bg-gray-50 p-4 text-center border-t border-gray-100">
          {!showResult ? (
            <p className="text-gray-500 text-sm">Selecione a resposta correta para avançar</p>
          ) : (
            <p className={`font-bold ${selectedOption === question.correctAnswer ? 'text-green-600' : 'text-red-600'}`}>
              {selectedOption === question.correctAnswer ? 'Incrível! Resposta Certa!' : 'Ops! Não foi dessa vez.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};