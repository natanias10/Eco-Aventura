export enum Subject {
  MATH = 'Matemática',
  HUMANITIES = 'Humanas',
  PORTUGUESE = 'Português',
}

export interface Question {
  id: string;
  subject: Subject;
  text: string;
  options: string[];
  correctAnswer: number; // Index of the correct option
}

export enum GameState {
  LANDING = 'LANDING',
  MENU = 'MENU',
  CHARACTER_SELECT = 'CHARACTER_SELECT',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  QUIZ = 'QUIZ',
  LEVEL_COMPLETE = 'LEVEL_COMPLETE',
  GAME_OVER = 'GAME_OVER',
  VICTORY = 'VICTORY'
}

export interface Player {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  isGrounded: boolean;
  facingRight: boolean;
  isInvulnerable: boolean;
}

export interface Character {
  id: string;
  name: string;
  skinColor: string;
  hairColor: string;
  hairStyle: 'short' | 'long' | 'afro' | 'ponytail';
  shirtColor: string; // Uniforme da escola (geralmente branco)
  pantsColor: string; // Uniforme (geralmente azul)
}

export interface Platform {
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'ground' | 'floating' | 'block';
}

export interface Coin {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  collected: boolean;
  angle: number; 
}

export interface Enemy {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  vx: number;
  patrolStart: number;
  patrolEnd: number;
  isDead: boolean;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

export interface LevelData {
  id: number;
  platforms: Platform[];
  coins: Coin[];
  enemies: Enemy[];
  goalX: number;
  backgroundTheme: 'day' | 'sunset' | 'night';
}