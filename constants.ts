import { Question, Subject, LevelData, Character } from './types';

export const GRAVITY = 0.6;
export const JUMP_FORCE = -14;
export const SPEED = 6;
export const FRICTION = 0.8;
export const CANVAS_WIDTH = 1200;
export const CANVAS_HEIGHT = 800;

// Bahia Student Profiles (Public School Uniform Style)
export const CHARACTERS: Character[] = [
  {
    id: 'c1',
    name: 'Beto',
    skinColor: '#8D5524',
    hairColor: '#000000',
    hairStyle: 'short',
    shirtColor: '#FFFFFF',
    pantsColor: '#1e3a8a' // Blue
  },
  {
    id: 'c2',
    name: 'Dandara',
    skinColor: '#3d1e10',
    hairColor: '#000000',
    hairStyle: 'afro',
    shirtColor: '#FFFFFF',
    pantsColor: '#1e3a8a'
  },
  {
    id: 'c3',
    name: 'Cauã',
    skinColor: '#F1C27D',
    hairColor: '#4a3222',
    hairStyle: 'short',
    shirtColor: '#FFFFFF',
    pantsColor: '#1e3a8a'
  },
   {
    id: 'c4',
    name: 'Nina',
    skinColor: '#C68642',
    hairColor: '#281810',
    hairStyle: 'ponytail',
    shirtColor: '#FFFFFF',
    pantsColor: '#1e3a8a'
  }
];

export const QUESTION_BANK: Question[] = [
  // MATEMATICA
  { id: 'm1', subject: Subject.MATH, text: 'Quanto é 7 x 8?', options: ['54', '56', '48', '64'], correctAnswer: 1 },
  { id: 'm2', subject: Subject.MATH, text: 'Se João tem 3 maçãs e ganha o dobro, com quantas ele fica?', options: ['6', '3', '9', '12'], correctAnswer: 2 },
  { id: 'm3', subject: Subject.MATH, text: 'Qual é a raiz quadrada de 81?', options: ['7', '8', '9', '10'], correctAnswer: 2 },
  { id: 'm4', subject: Subject.MATH, text: 'Quanto é 15 + 18?', options: ['33', '30', '23', '35'], correctAnswer: 0 },
  
  // HUMANAS
  { id: 'h1', subject: Subject.HUMANITIES, text: 'Quem descobriu o Brasil?', options: ['Cristóvão Colombo', 'Pedro Álvares Cabral', 'Dom Pedro I', 'Vasco da Gama'], correctAnswer: 1 },
  { id: 'h2', subject: Subject.HUMANITIES, text: 'Qual é a capital da França?', options: ['Londres', 'Berlim', 'Madrid', 'Paris'], correctAnswer: 3 },
  { id: 'h3', subject: Subject.HUMANITIES, text: 'Em que continente fica o Egito?', options: ['Ásia', 'Europa', 'África', 'América'], correctAnswer: 2 },
  { id: 'h4', subject: Subject.HUMANITIES, text: 'Qual é a capital da Bahia?', options: ['Recife', 'Salvador', 'Fortaleza', 'Ilhéus'], correctAnswer: 1 },

  // PORTUGUES
  { id: 'p1', subject: Subject.PORTUGUESE, text: 'Qual é o plural de "cidadão"?', options: ['Cidadões', 'Cidadães', 'Cidadãos', 'Cidades'], correctAnswer: 2 },
  { id: 'p2', subject: Subject.PORTUGUESE, text: 'A palavra "Pássaro" é:', options: ['Oxítona', 'Paroxítona', 'Proparoxítona', 'Monossílaba'], correctAnswer: 2 },
  { id: 'p3', subject: Subject.PORTUGUESE, text: 'Qual destas palavras está escrita corretamente?', options: ['Exceção', 'Eceção', 'Exçeção', 'Ecceção'], correctAnswer: 0 },
  { id: 'p4', subject: Subject.PORTUGUESE, text: 'O antônimo de "alto" é:', options: ['Grande', 'Baixo', 'Largo', 'Pequeno'], correctAnswer: 1 },
];

// LEVEL 1 - Easy
const LEVEL_1: LevelData = {
  id: 1,
  backgroundTheme: 'day',
  platforms: [
    { x: -100, y: 700, width: 800, height: 200, type: 'ground' },
    { x: 800, y: 650, width: 300, height: 250, type: 'ground' },
    { x: 300, y: 550, width: 150, height: 40, type: 'floating' },
    { x: 550, y: 450, width: 150, height: 40, type: 'floating' },
    { x: 1200, y: 650, width: 600, height: 250, type: 'ground' },
  ],
  coins: [
    { id: 1, x: 350, y: 450, width: 40, height: 40, collected: false, angle: 0 },
    { id: 2, x: 600, y: 350, width: 40, height: 40, collected: false, angle: 0 },
    { id: 3, x: 900, y: 550, width: 40, height: 40, collected: false, angle: 0 },
  ],
  enemies: [
    { id: 101, x: 900, y: 610, width: 50, height: 40, vx: 2, patrolStart: 800, patrolEnd: 1100, isDead: false }
  ],
  goalX: 1600
};

// LEVEL 2 - Medium (More jumps, more enemies)
const LEVEL_2: LevelData = {
  id: 2,
  backgroundTheme: 'sunset',
  platforms: [
    { x: -100, y: 700, width: 500, height: 200, type: 'ground' },
    { x: 600, y: 600, width: 200, height: 40, type: 'floating' },
    { x: 900, y: 500, width: 200, height: 40, type: 'floating' },
    { x: 1200, y: 650, width: 500, height: 200, type: 'ground' }, // Enemy here
    { x: 1800, y: 550, width: 150, height: 40, type: 'floating' },
    { x: 2100, y: 450, width: 150, height: 40, type: 'floating' },
    { x: 2400, y: 650, width: 400, height: 250, type: 'ground' },
  ],
  coins: [
    { id: 4, x: 650, y: 500, width: 40, height: 40, collected: false, angle: 0 },
    { id: 5, x: 1300, y: 550, width: 40, height: 40, collected: false, angle: 0 },
    { id: 6, x: 2150, y: 350, width: 40, height: 40, collected: false, angle: 0 },
  ],
  enemies: [
    { id: 201, x: 1300, y: 610, width: 50, height: 40, vx: 3, patrolStart: 1200, patrolEnd: 1600, isDead: false },
    { id: 202, x: 2500, y: 610, width: 50, height: 40, vx: 2, patrolStart: 2400, patrolEnd: 2700, isDead: false }
  ],
  goalX: 2600
};

// LEVEL 3 - Hard (Precision jumps)
const LEVEL_3: LevelData = {
  id: 3,
  backgroundTheme: 'night',
  platforms: [
    { x: -100, y: 700, width: 400, height: 200, type: 'ground' },
    { x: 400, y: 600, width: 100, height: 40, type: 'floating' },
    { x: 600, y: 500, width: 100, height: 40, type: 'floating' },
    { x: 800, y: 600, width: 100, height: 40, type: 'floating' },
    { x: 1000, y: 700, width: 400, height: 200, type: 'ground' },
    { x: 1500, y: 600, width: 100, height: 40, type: 'floating' },
    { x: 1700, y: 500, width: 100, height: 40, type: 'floating' },
    { x: 1900, y: 400, width: 100, height: 40, type: 'floating' },
    { x: 2100, y: 650, width: 500, height: 250, type: 'ground' },
  ],
  coins: [
    { id: 7, x: 620, y: 400, width: 40, height: 40, collected: false, angle: 0 },
    { id: 8, x: 1720, y: 400, width: 40, height: 40, collected: false, angle: 0 },
    { id: 9, x: 2200, y: 550, width: 40, height: 40, collected: false, angle: 0 },
  ],
  enemies: [
    { id: 301, x: 1100, y: 660, width: 50, height: 40, vx: 4, patrolStart: 1000, patrolEnd: 1350, isDead: false },
    { id: 302, x: 2200, y: 610, width: 50, height: 40, vx: 3, patrolStart: 2100, patrolEnd: 2500, isDead: false }
  ],
  goalX: 2400
};

export const LEVELS = [LEVEL_1, LEVEL_2, LEVEL_3];