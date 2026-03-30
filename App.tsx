import React, { useState, useRef, useEffect } from 'react';
import { GameCanvas } from './components/GameCanvas';
import { MainMenu } from './components/MainMenu';
import { LandingPage } from './components/LandingPage';
import { CharacterSelect } from './components/CharacterSelect';
import { QuizModal } from './components/QuizModal';
import { Subject, GameState, Question, Character } from './types';
import { LEVELS, QUESTION_BANK, CHARACTERS } from './constants';
import { Coins, Heart, Volume2, VolumeX, RotateCcw, Home, ArrowRight, Pause, Play, LogOut } from 'lucide-react';

// SFX Asset URLs (using reliable placeholders or CDN)
const SFX = {
  jump: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.m4a',
  coin: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.m4a',
  stomp: 'https://assets.mixkit.co/active_storage/sfx/2570/2570-preview.m4a',
  hit: 'https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.m4a',
  win: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.m4a',
  lose: 'https://assets.mixkit.co/active_storage/sfx/290/290-preview.m4a'
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.LANDING);
  const [subject, setSubject] = useState<Subject | null>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<Character>(CHARACTERS[0]);
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  
  const [coins, setCoins] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  
  // Audio
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Play music when playing
  useEffect(() => {
    if (audioRef.current) {
      if ((gameState === GameState.PLAYING || gameState === GameState.CHARACTER_SELECT || gameState === GameState.PAUSED) && !muted) {
        audioRef.current.play().catch(e => console.log("Audio play failed (interaction needed)", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [gameState, muted]);

  const playSfx = (type: keyof typeof SFX) => {
    if (muted) return;
    const audio = new Audio(SFX[type]);
    audio.volume = 0.5;
    audio.play().catch(e => console.log("SFX play failed", e));
  };

  const selectSubject = (selectedSubject: Subject) => {
    setSubject(selectedSubject);
    setGameState(GameState.CHARACTER_SELECT);
  };

  const startGame = (char: Character) => {
    setSelectedCharacter(char);
    setCoins(0);
    setCurrentLevelIndex(0);
    setGameState(GameState.PLAYING);
  };

  const handleLevelComplete = () => {
    if (!subject) return;
    playSfx('win');
    
    // Pick random question
    const subjectQuestions = QUESTION_BANK.filter(q => q.subject === subject);
    const randomQ = subjectQuestions[Math.floor(Math.random() * subjectQuestions.length)];
    
    setCurrentQuestion(randomQ);
    setGameState(GameState.QUIZ);
  };

  const handleQuizAnswer = (correct: boolean) => {
    if (correct) {
      playSfx('win');
      // Check if there are more levels
      if (currentLevelIndex < LEVELS.length - 1) {
        setGameState(GameState.LEVEL_COMPLETE);
      } else {
        setGameState(GameState.VICTORY);
      }
    } else {
      playSfx('lose');
      setGameState(GameState.GAME_OVER);
    }
    setCurrentQuestion(null);
  };

  const nextLevel = () => {
    setCurrentLevelIndex(prev => prev + 1);
    setGameState(GameState.PLAYING);
  };

  const resetGame = () => {
    setGameState(GameState.MENU);
    setSubject(null);
    setCoins(0);
    setCurrentLevelIndex(0);
  };
  
  const goToLanding = () => {
    setGameState(GameState.LANDING);
    setSubject(null);
    setCoins(0);
    setCurrentLevelIndex(0);
  }

  const togglePause = () => {
    if (gameState === GameState.PLAYING) {
      setGameState(GameState.PAUSED);
    } else if (gameState === GameState.PAUSED) {
      setGameState(GameState.PLAYING);
    }
  };

  // The outer container handles hiding scrollbars for the game part, but allowing them for landing
  const containerClass = gameState === GameState.LANDING 
    ? "relative w-full min-h-screen bg-white"
    : "relative w-screen h-screen bg-gray-900 overflow-hidden flex flex-col justify-center items-center";

  return (
    <div className={containerClass}>
      {/* Background Music - Public Domain Happy Tune */}
      <audio ref={audioRef} loop src="https://cdn.pixabay.com/audio/2021/09/06/audio_447d953683.mp3" />

      {gameState === GameState.LANDING && (
        <LandingPage onEnter={() => setGameState(GameState.MENU)} />
      )}

      {gameState === GameState.MENU && (
        <MainMenu onStart={selectSubject} onBack={goToLanding} />
      )}

      {gameState === GameState.CHARACTER_SELECT && (
        <CharacterSelect onSelect={startGame} onBack={() => setGameState(GameState.MENU)} />
      )}

      {(gameState === GameState.PLAYING || gameState === GameState.PAUSED || gameState === GameState.QUIZ || gameState === GameState.LEVEL_COMPLETE || gameState === GameState.GAME_OVER || gameState === GameState.VICTORY) && (
        <div className="relative w-full h-full max-w-[1400px] aspect-video bg-black shadow-2xl rounded-xl overflow-hidden ring-8 ring-gray-800">
          
          {/* HUD Overlay */}
          <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-start z-10 pointer-events-none">
            <div className="flex flex-col gap-2">
               {/* Level Badge */}
              <div className="bg-indigo-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md border border-indigo-400 self-start">
                Nível {currentLevelIndex + 1}
              </div>

              {/* Coins */}
              <div className="flex items-center bg-yellow-400 text-yellow-900 px-4 py-2 rounded-xl shadow-lg border-2 border-yellow-600 transform hover:scale-105 transition-transform">
                <Coins className="fill-yellow-600 w-6 h-6 mr-2" />
                <span className="font-bold text-xl drop-shadow-sm">{coins}</span>
              </div>
            </div>

            <div className="flex gap-2 pointer-events-auto">
                <button 
                  className="bg-white/20 backdrop-blur-md p-3 rounded-xl hover:bg-white/40 transition-colors border-2 border-white/30 active:scale-95"
                  onClick={() => setMuted(!muted)}
                >
                  {muted ? <VolumeX className="text-red-400 w-8 h-8" /> : <Volume2 className="text-white w-8 h-8" />}
                </button>
                
                {/* Pause Button */}
                {(gameState === GameState.PLAYING || gameState === GameState.PAUSED) && (
                  <button 
                    className="bg-white/20 backdrop-blur-md p-3 rounded-xl hover:bg-white/40 transition-colors border-2 border-white/30 active:scale-95"
                    onClick={togglePause}
                  >
                     {gameState === GameState.PAUSED ? <Play className="w-8 h-8 text-green-400" fill="currentColor" /> : <Pause className="w-8 h-8 text-white" fill="currentColor" />}
                  </button>
                )}

                <button 
                  className="bg-white/20 backdrop-blur-md p-3 rounded-xl hover:bg-white/40 transition-colors border-2 border-white/30 active:scale-95"
                  onClick={goToLanding}
                  title="Voltar ao Início"
                >
                  <Home className="w-8 h-8 text-white" />
                </button>
            </div>
          </div>

          {/* Game Layer */}
          <GameCanvas 
            levelData={LEVELS[currentLevelIndex]}
            character={selectedCharacter}
            onCoinCollect={(amount) => setCoins(c => c + amount)}
            onLevelComplete={handleLevelComplete}
            onGameOver={() => {
              playSfx('lose');
              setGameState(GameState.GAME_OVER);
            }}
            onPlaySfx={playSfx}
            isPaused={gameState !== GameState.PLAYING}
          />
          
          {/* Pause Menu Overlay */}
          {gameState === GameState.PAUSED && (
             <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
                <div className="bg-white p-8 rounded-3xl shadow-2xl text-center w-80 animate-fade-in-up">
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">Jogo Pausado</h2>
                  
                  <div className="flex flex-col gap-3">
                    <button 
                      onClick={togglePause}
                      className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-[0_4px_0_rgb(21,128,61)] active:translate-y-1 active:shadow-none"
                    >
                      <Play size={20} /> Continuar
                    </button>
                    
                    <button 
                      onClick={() => startGame(selectedCharacter)} // Restart Level
                      className="w-full bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-[0_4px_0_rgb(202,138,4)] active:translate-y-1 active:shadow-none"
                    >
                      <RotateCcw size={20} /> Reiniciar Fase
                    </button>

                    <button 
                      onClick={resetGame}
                      className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-[0_4px_0_rgb(156,163,175)] active:translate-y-1 active:shadow-none"
                    >
                      <LogOut size={20} /> Sair do Jogo
                    </button>
                  </div>
                </div>
             </div>
          )}
          
          {/* Mobile Controls Hint */}
          <div className="absolute bottom-8 left-8 hidden md:block opacity-50 pointer-events-none">
            <div className="text-white font-mono text-sm bg-black/40 p-2 rounded">
              <span className="font-bold text-yellow-400">Pule</span> nos inimigos roxos!
            </div>
          </div>

          {/* Quiz Overlay */}
          {gameState === GameState.QUIZ && currentQuestion && (
            <QuizModal 
              question={currentQuestion} 
              onAnswer={handleQuizAnswer} 
            />
          )}

          {/* Level Complete Screen */}
          {gameState === GameState.LEVEL_COMPLETE && (
             <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
                <div className="text-center animate-bounce-in">
                  <h2 className="text-5xl font-bold text-yellow-400 mb-4 text-shadow-lg">Nível Concluído!</h2>
                  <p className="text-xl text-white mb-8">Você acertou a questão!</p>
                  
                  <button 
                    onClick={nextLevel}
                    className="btn-3d bg-green-500 hover:bg-green-400 text-white font-bold py-4 px-12 rounded-2xl flex items-center gap-2 border-b-4 border-green-700 mx-auto text-xl"
                    style={{ '--btn-shadow-color': '#15803d' } as React.CSSProperties}
                  >
                    Próximo Nível <ArrowRight />
                  </button>
                </div>
             </div>
          )}

          {/* Victory Screen */}
          {gameState === GameState.VICTORY && (
             <div className="absolute inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-yellow-500/90 to-orange-600/90 backdrop-blur-md">
                <div className="text-center animate-bounce-in bg-white/10 p-12 rounded-3xl border-4 border-white/30">
                  <h2 className="text-6xl font-bold text-white mb-4 text-shadow-lg">Vitória Total!</h2>
                  <p className="text-2xl text-white mb-8">Você é um mestre da EcoAventura!</p>
                  <div className="text-4xl font-bold text-yellow-200 mb-12">
                    {coins} Moedas Coletadas
                  </div>
                  
                  <button 
                    onClick={resetGame}
                    className="btn-3d bg-white text-orange-600 font-bold py-4 px-12 rounded-2xl flex items-center gap-2 border-b-4 border-gray-200 mx-auto text-xl"
                    style={{ '--btn-shadow-color': '#cbd5e1' } as React.CSSProperties}
                  >
                    <RotateCcw /> Jogar Novamente
                  </button>
                </div>
             </div>
          )}

          {/* Game Over Screen */}
          {gameState === GameState.GAME_OVER && (
             <div className="absolute inset-0 z-50 flex items-center justify-center bg-red-900/90 backdrop-blur-md">
                <div className="text-center text-white">
                  <h2 className="text-5xl font-bold mb-4">Ops! Tente novamente</h2>
                  <p className="mb-8 text-white/70">Não desista, o conhecimento é uma jornada!</p>
                  <button 
                    onClick={resetGame}
                    className="bg-white text-red-600 font-bold py-3 px-8 rounded-full text-xl hover:scale-110 transition-transform shadow-xl"
                  >
                    Voltar ao Menu
                  </button>
                </div>
             </div>
          )}
        </div>
      )}
    </div>
  );
}