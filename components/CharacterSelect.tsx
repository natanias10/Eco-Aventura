import React from 'react';
import { Character } from '../types';
import { CHARACTERS } from '../constants';
import { ArrowLeft, Check } from 'lucide-react';

interface CharacterSelectProps {
  onSelect: (char: Character) => void;
  onBack: () => void;
}

export const CharacterSelect: React.FC<CharacterSelectProps> = ({ onSelect, onBack }) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-800">
      <div className="max-w-6xl w-full px-8 relative z-10">
        
        <button 
          onClick={onBack}
          className="absolute top-0 left-8 flex items-center gap-2 text-white hover:text-yellow-400 transition-colors"
        >
          <ArrowLeft /> Voltar
        </button>

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Escolha seu Aventureiro</h1>
          <p className="text-indigo-200 text-xl">Quem irá explorar o mundo hoje?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {CHARACTERS.map((char) => (
            <button
              key={char.id}
              onClick={() => onSelect(char)}
              className="group relative bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-3xl p-6 transition-all hover:scale-105 hover:bg-white/20 hover:border-yellow-400"
            >
              <div className="aspect-square bg-sky-300 rounded-2xl mb-4 relative overflow-hidden flex items-center justify-center shadow-inner">
                {/* CSS Avatar Preview */}
                <div className="relative transform scale-150">
                    {/* Head */}
                    <div className="w-12 h-12 rounded-lg relative z-10" style={{ backgroundColor: char.skinColor }}>
                         {/* Hair */}
                         {char.hairStyle === 'short' && (
                             <div className="absolute -top-2 -left-1 w-14 h-6 rounded-t-lg" style={{ backgroundColor: char.hairColor }} />
                         )}
                         {char.hairStyle === 'afro' && (
                             <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full -z-10" style={{ backgroundColor: char.hairColor }} />
                         )}
                         {char.hairStyle === 'ponytail' && (
                             <>
                                <div className="absolute -top-2 -left-1 w-14 h-8 rounded-t-lg" style={{ backgroundColor: char.hairColor }} />
                                <div className="absolute top-2 -right-4 w-6 h-12 rounded-full" style={{ backgroundColor: char.hairColor }} />
                             </>
                         )}
                         
                         {/* Face */}
                         <div className="absolute top-4 left-2 w-2 h-2 bg-black rounded-full" />
                         <div className="absolute top-4 right-2 w-2 h-2 bg-black rounded-full" />
                         <div className="absolute bottom-3 left-3 w-6 h-2 bg-black/20 rounded-full" />
                    </div>
                    {/* Body */}
                    <div className="w-16 h-14 mt-1 rounded-t-xl" style={{ backgroundColor: char.shirtColor }}>
                        {/* Arms */}
                        <div className="absolute top-2 -left-3 w-4 h-10 rounded-full" style={{ backgroundColor: char.skinColor }} />
                        <div className="absolute top-2 -right-3 w-4 h-10 rounded-full" style={{ backgroundColor: char.skinColor }} />
                    </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-1">{char.name}</h3>
              <p className="text-indigo-200 text-sm">Estudante</p>
              
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-yellow-400 p-2 rounded-full text-yellow-900 shadow-lg">
                    <Check size={20} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};