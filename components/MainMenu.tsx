import React from 'react';
import { Subject } from '../types';
import { BookOpen, Calculator, Globe, Play, Leaf, Cloud, ArrowLeft } from 'lucide-react';

interface MainMenuProps {
  onStart: (subject: Subject) => void;
  onBack: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({ onStart, onBack }) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-sky-400 to-emerald-600 overflow-hidden">
      
      {/* Navigation */}
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 z-50 flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-full backdrop-blur-md transition-colors font-bold"
      >
        <ArrowLeft size={20} />
        <span>Início</span>
      </button>

      {/* 3D Background Elements - Clouds */}
      <div className="absolute top-10 left-[-50px] text-white/20 animate-float" style={{ animationDuration: '8s' }}>
        <Cloud size={180} fill="currentColor" />
      </div>
      <div className="absolute top-20 right-[-20px] text-white/20 animate-float" style={{ animationDuration: '12s', animationDelay: '1s' }}>
        <Cloud size={140} fill="currentColor" />
      </div>
      <div className="absolute top-1/3 left-1/4 text-white/10 animate-float" style={{ animationDuration: '15s', animationDelay: '2s' }}>
        <Cloud size={100} fill="currentColor" />
      </div>

      {/* Decorative Foliage */}
      <div className="absolute bottom-[-50px] left-[-50px] text-emerald-800/20 rotate-12">
        <Leaf size={300} />
      </div>
      <div className="absolute top-[-50px] right-[-50px] text-emerald-300/20 -rotate-45">
        <Leaf size={250} />
      </div>

      {/* Main Content */}
      <div className="z-10 text-center mb-10 relative">
        <div className="absolute -top-12 -right-12 animate-bounce">
            <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-md rotate-12 inline-block">Novo!</span>
        </div>
        
        <h1 className="text-7xl md:text-9xl font-extrabold text-white mb-2 text-shadow-lg tracking-tight" 
            style={{ 
              fontFamily: 'Fredoka, sans-serif',
              textShadow: '4px 4px 0px #047857, 8px 8px 0px rgba(0,0,0,0.2)' 
            }}>
          Eco<span className="text-yellow-300">Aventura</span>
        </h1>
        <p className="text-xl text-emerald-50 font-medium bg-emerald-800/30 px-8 py-2 rounded-full inline-block backdrop-blur-md border border-emerald-400/30 shadow-lg">
          Escolha seu caminho do conhecimento
        </p>
      </div>

      <div className="z-10 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full px-8">
        
        {/* Math Card */}
        <button
          onClick={() => onStart(Subject.MATH)}
          className="group relative h-72 bg-gradient-to-br from-orange-400 to-red-500 rounded-[2rem] p-1 transform hover:scale-105 transition-all duration-300 btn-3d"
          style={{ '--btn-shadow-color': '#991b1b' } as React.CSSProperties}
        >
          <div className="h-full w-full bg-white/10 rounded-[1.8rem] p-6 flex flex-col items-center justify-between border-2 border-white/30 backdrop-blur-sm group-hover:bg-white/20 transition-colors">
            <div className="bg-white/20 p-5 rounded-3xl shadow-inner">
              <Calculator size={56} className="text-white drop-shadow-md" />
            </div>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-1 drop-shadow-md">Matemática</h2>
              <p className="text-orange-100 text-sm font-medium">Lógica e Números</p>
            </div>
            <div className="w-full bg-black/20 group-hover:bg-black/30 rounded-xl py-3 flex items-center justify-center space-x-2 transition-colors">
              <span className="text-white font-bold uppercase tracking-wider text-sm">Iniciar</span>
              <Play size={18} className="text-white fill-current" />
            </div>
          </div>
        </button>

        {/* Humanities Card */}
        <button
          onClick={() => onStart(Subject.HUMANITIES)}
          className="group relative h-72 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-[2rem] p-1 transform hover:scale-105 transition-all duration-300 btn-3d"
           style={{ '--btn-shadow-color': '#0f766e' } as React.CSSProperties}
        >
          <div className="h-full w-full bg-white/10 rounded-[1.8rem] p-6 flex flex-col items-center justify-between border-2 border-white/30 backdrop-blur-sm group-hover:bg-white/20 transition-colors">
            <div className="bg-white/20 p-5 rounded-3xl shadow-inner">
              <Globe size={56} className="text-white drop-shadow-md" />
            </div>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-1 drop-shadow-md">Humanas</h2>
              <p className="text-emerald-100 text-sm font-medium">História e Mundo</p>
            </div>
            <div className="w-full bg-black/20 group-hover:bg-black/30 rounded-xl py-3 flex items-center justify-center space-x-2 transition-colors">
              <span className="text-white font-bold uppercase tracking-wider text-sm">Iniciar</span>
              <Play size={18} className="text-white fill-current" />
            </div>
          </div>
        </button>

        {/* Portuguese Card */}
        <button
          onClick={() => onStart(Subject.PORTUGUESE)}
          className="group relative h-72 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-[2rem] p-1 transform hover:scale-105 transition-all duration-300 btn-3d"
           style={{ '--btn-shadow-color': '#3730a3' } as React.CSSProperties}
        >
          <div className="h-full w-full bg-white/10 rounded-[1.8rem] p-6 flex flex-col items-center justify-between border-2 border-white/30 backdrop-blur-sm group-hover:bg-white/20 transition-colors">
            <div className="bg-white/20 p-5 rounded-3xl shadow-inner">
              <BookOpen size={56} className="text-white drop-shadow-md" />
            </div>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-1 drop-shadow-md">Português</h2>
              <p className="text-blue-100 text-sm font-medium">Palavras e Letras</p>
            </div>
            <div className="w-full bg-black/20 group-hover:bg-black/30 rounded-xl py-3 flex items-center justify-center space-x-2 transition-colors">
              <span className="text-white font-bold uppercase tracking-wider text-sm">Iniciar</span>
              <Play size={18} className="text-white fill-current" />
            </div>
          </div>
        </button>
      </div>

      <div className="absolute bottom-6 text-white/60 text-sm font-medium flex gap-4">
        <span>Apoio: CNPq • Fiocruz Bahia</span>
      </div>
    </div>
  );
};