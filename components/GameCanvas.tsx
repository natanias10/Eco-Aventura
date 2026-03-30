import React, { useRef, useEffect } from 'react';
import { Player, Platform, Coin, LevelData, Particle, Enemy, Character } from '../types';
import { GRAVITY, SPEED, JUMP_FORCE, FRICTION, CANVAS_WIDTH, CANVAS_HEIGHT } from '../constants';

interface GameCanvasProps {
  levelData: LevelData;
  character: Character;
  onCoinCollect: (count: number) => void;
  onLevelComplete: () => void;
  onGameOver: () => void;
  onPlaySfx: (type: 'jump' | 'coin' | 'stomp' | 'hit') => void;
  isPaused: boolean;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({ 
  levelData, 
  character,
  onCoinCollect, 
  onLevelComplete,
  onGameOver,
  onPlaySfx,
  isPaused 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number>();
  
  // Game State Refs
  const playerRef = useRef<Player>({
    x: 50,
    y: 500,
    vx: 0,
    vy: 0,
    width: 50,
    height: 80, // Taller for realistic proportions
    isGrounded: false,
    facingRight: true,
    isInvulnerable: false,
  });
  
  const coinsRef = useRef<Coin[]>([]);
  const enemiesRef = useRef<Enemy[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const cameraXRef = useRef(0);
  const frameCountRef = useRef(0);
  
  const keysRef = useRef<{ [key: string]: boolean }>({});

  // Reset function when level changes
  useEffect(() => {
    playerRef.current = {
      x: 50,
      y: 500,
      vx: 0,
      vy: 0,
      width: 50,
      height: 80,
      isGrounded: false,
      facingRight: true,
      isInvulnerable: false
    };
    cameraXRef.current = 0;
    coinsRef.current = JSON.parse(JSON.stringify(levelData.coins));
    enemiesRef.current = JSON.parse(JSON.stringify(levelData.enemies));
    particlesRef.current = [];
  }, [levelData]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { keysRef.current[e.code] = true; };
    const handleKeyUp = (e: KeyboardEvent) => { keysRef.current[e.code] = false; };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const createParticles = (x: number, y: number, color: string, count: number) => {
    for (let i = 0; i < count; i++) {
      particlesRef.current.push({
        id: Math.random(),
        x,
        y,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        life: 1.0,
        color,
      });
    }
  };

  const update = () => {
    // DO NOT update physics if paused, but we might still want to DRAW the frozen state
    if (isPaused) return;

    const player = playerRef.current;
    
    // --- Player Movement ---
    if (keysRef.current['ArrowRight'] || keysRef.current['KeyD']) {
      player.vx += 1;
      player.facingRight = true;
    } else if (keysRef.current['ArrowLeft'] || keysRef.current['KeyA']) {
      player.vx -= 1;
      player.facingRight = false;
    } else {
      player.vx *= FRICTION;
    }

    // Cap Speed
    if (player.vx > SPEED) player.vx = SPEED;
    if (player.vx < -SPEED) player.vx = -SPEED;

    // Jump
    if ((keysRef.current['ArrowUp'] || keysRef.current['Space'] || keysRef.current['KeyW']) && player.isGrounded) {
      player.vy = JUMP_FORCE;
      player.isGrounded = false;
      onPlaySfx('jump');
      createParticles(player.x + player.width/2, player.y + player.height, '#fff', 5);
    }

    // Apply Gravity
    player.vy += GRAVITY;
    player.x += player.vx;
    player.y += player.vy;

    // --- Player Platform Collision ---
    player.isGrounded = false;
    
    // Fall check
    if (player.y > CANVAS_HEIGHT + 100) {
      onPlaySfx('hit');
      onGameOver();
      return;
    }

    for (const platform of levelData.platforms) {
      if (
        player.x < platform.x + platform.width &&
        player.x + player.width > platform.x &&
        player.y < platform.y + platform.height &&
        player.y + player.height > platform.y
      ) {
        const prevY = player.y - player.vy;
        if (prevY + player.height <= platform.y) {
          player.y = platform.y - player.height;
          player.vy = 0;
          player.isGrounded = true;
        } else if (prevY >= platform.y + platform.height) {
          player.y = platform.y + platform.height;
          player.vy = 0;
        } else {
          if (player.vx > 0) player.x = platform.x - player.width;
          else if (player.vx < 0) player.x = platform.x + platform.width;
          player.vx = 0;
        }
      }
    }

    // --- Enemy Logic & Collision ---
    enemiesRef.current.forEach(enemy => {
      if (enemy.isDead) return;

      // Patrol Movement
      enemy.x += enemy.vx;
      if (enemy.x > enemy.patrolEnd) {
        enemy.x = enemy.patrolEnd;
        enemy.vx *= -1;
      } else if (enemy.x < enemy.patrolStart) {
        enemy.x = enemy.patrolStart;
        enemy.vx *= -1;
      }

      // Player vs Enemy Collision
      if (
        player.x < enemy.x + enemy.width - 10 &&
        player.x + player.width > enemy.x + 10 &&
        player.y < enemy.y + enemy.height &&
        player.y + player.height > enemy.y
      ) {
        // Check if stomped (player bottom is above enemy center + leeway)
        const isStomp = player.vy > 0 && (player.y + player.height) < (enemy.y + enemy.height / 2 + 10);
        
        if (isStomp) {
          // Kill enemy
          enemy.isDead = true;
          player.vy = JUMP_FORCE / 2; // Bounce
          onPlaySfx('stomp');
          createParticles(enemy.x + enemy.width/2, enemy.y + enemy.height/2, '#7e22ce', 15); // Purple mess
        } else if (!player.isInvulnerable) {
          // Hurt player
          onPlaySfx('hit');
          onGameOver();
        }
      }
    });

    // --- Coin Collection ---
    coinsRef.current.forEach(coin => {
      if (!coin.collected) {
        const dx = (player.x + player.width/2) - (coin.x + coin.width/2);
        const dy = (player.y + player.height/2) - (coin.y + coin.height/2);
        const distance = Math.sqrt(dx*dx + dy*dy);
        
        if (distance < 50) {
          coin.collected = true;
          onPlaySfx('coin');
          onCoinCollect(1);
          createParticles(coin.x + coin.width/2, coin.y + coin.height/2, '#FFD700', 10);
        }
        coin.angle += 0.1;
      }
    });

    // --- Level Complete ---
    if (player.x > levelData.goalX && player.isGrounded) {
      onLevelComplete();
    }

    // --- Camera ---
    const targetCamX = player.x - CANVAS_WIDTH * 0.3;
    cameraXRef.current += (targetCamX - cameraXRef.current) * 0.1;
    if (cameraXRef.current < 0) cameraXRef.current = 0;

    // --- Particles ---
    for (let i = particlesRef.current.length - 1; i >= 0; i--) {
      const p = particlesRef.current[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.2;
      p.life -= 0.05;
      if (p.life <= 0) particlesRef.current.splice(i, 1);
    }
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // Background based on level theme
    let skyColor1 = '#38bdf8';
    let skyColor2 = '#c0e8ff';
    
    if (levelData.backgroundTheme === 'sunset') {
      skyColor1 = '#f97316';
      skyColor2 = '#fdba74';
    } else if (levelData.backgroundTheme === 'night') {
      skyColor1 = '#1e1b4b';
      skyColor2 = '#4c1d95';
    }

    const skyGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
    skyGrad.addColorStop(0, skyColor1);
    skyGrad.addColorStop(1, skyColor2);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Stars for night
    if (levelData.backgroundTheme === 'night') {
        ctx.fillStyle = '#FFF';
        for(let i=0; i<50; i++) {
             // Pseudorandom stars based on index to be static
             const x = (i * 137) % CANVAS_WIDTH;
             const y = (i * 59) % (CANVAS_HEIGHT/2);
             ctx.fillRect(x, y, 2, 2);
        }
    }

    // --- Parallax Background ---
    ctx.save();
    ctx.translate(-cameraXRef.current * 0.2, 0); 
    ctx.fillStyle = levelData.backgroundTheme === 'night' ? '#14532d' : '#86efac'; 
    ctx.beginPath();
    ctx.moveTo(-100, 600);
    for(let i=0; i<3000; i+=200) {
        ctx.bezierCurveTo(i+50, 500, i+150, 500, i+200, 600);
    }
    ctx.lineTo(3000, 800);
    ctx.lineTo(-100, 800);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(-cameraXRef.current, 0);

    // --- Platforms ---
    levelData.platforms.forEach(p => {
      // 3D Side Face
      ctx.fillStyle = '#573d24'; 
      ctx.beginPath();
      ctx.roundRect(p.x, p.y + 10, p.width, p.height - 10, [0,0,8,8]);
      ctx.fill();

      // Top Face
      const grassGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + 20);
      grassGrad.addColorStop(0, '#4ade80');
      grassGrad.addColorStop(1, '#22c55e');
      ctx.fillStyle = grassGrad;
      ctx.beginPath();
      ctx.roundRect(p.x - 2, p.y, p.width + 4, 25, 8);
      ctx.fill();
      
      // Grass Details
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for(let k=0; k<p.width; k+=15) {
          ctx.moveTo(p.x + k, p.y);
          ctx.lineTo(p.x + k + 5, p.y + 8);
      }
      ctx.stroke();
    });

    // --- Goal (Teacher) ---
    const goalX = levelData.goalX;
    const goalY = 580; // Approximate
    // Legs
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(goalX + 30, goalY + 60);
    ctx.lineTo(goalX + 30, goalY + 90);
    ctx.moveTo(goalX + 50, goalY + 60);
    ctx.lineTo(goalX + 50, goalY + 90);
    ctx.stroke();
    // Body (Yellow Circle)
    ctx.fillStyle = '#fbbf24'; 
    ctx.beginPath();
    ctx.arc(goalX + 40, goalY + 40, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.stroke();
    // Glasses
    ctx.fillStyle = '#fff';
    ctx.fillRect(goalX + 25, goalY + 35, 12, 8);
    ctx.fillRect(goalX + 43, goalY + 35, 12, 8);
    ctx.strokeRect(goalX + 25, goalY + 35, 12, 8);
    ctx.strokeRect(goalX + 43, goalY + 35, 12, 8);
    ctx.beginPath();
    ctx.moveTo(goalX + 37, goalY + 39);
    ctx.lineTo(goalX + 43, goalY + 39);
    ctx.stroke();
    // Mouth
    ctx.beginPath();
    ctx.arc(goalX + 40, goalY + 50, 10, 0.1, Math.PI - 0.1);
    ctx.stroke();

    // --- Coins ---
    coinsRef.current.forEach(c => {
      if (c.collected) return;
      const cy = c.y + Math.sin(frameCountRef.current * 0.1) * 5; 
      const scaleX = Math.abs(Math.cos(c.angle));
      
      ctx.save();
      ctx.translate(c.x + c.width/2, cy + c.height/2);
      ctx.scale(scaleX, 1);
      
      // Coin Visuals
      const coinGrad = ctx.createRadialGradient(0, -5, 2, 0, 0, 20);
      coinGrad.addColorStop(0, '#fef08a');
      coinGrad.addColorStop(1, '#eab308');
      ctx.fillStyle = coinGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#a16207';
      ctx.font = 'bold 20px Fredoka';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('$', 0, 2);
      ctx.restore();
    });

    // --- Enemies (Pollution Monsters) ---
    enemiesRef.current.forEach(enemy => {
      if (enemy.isDead) return;
      
      // Draw Sludge Monster
      ctx.save();
      ctx.translate(enemy.x, enemy.y);
      if (enemy.vx > 0) { // Face direction
         ctx.translate(enemy.width, 0);
         ctx.scale(-1, 1);
      }

      // Body (Purple Sludge)
      ctx.fillStyle = '#9333ea'; // Purple
      ctx.beginPath();
      ctx.moveTo(0, enemy.height);
      ctx.bezierCurveTo(0, 0, enemy.width, 0, enemy.width, enemy.height);
      ctx.fill();
      
      // Eyes (Angry)
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(15, 15, 8, 0, Math.PI*2);
      ctx.arc(35, 15, 8, 0, Math.PI*2);
      ctx.fill();
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(15, 15, 3, 0, Math.PI*2);
      ctx.arc(35, 15, 3, 0, Math.PI*2);
      ctx.fill();
      
      // Frown
      ctx.strokeStyle = '#4c1d95';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(25, 30, 10, Math.PI, 0);
      ctx.stroke();

      ctx.restore();
    });

    // --- Particles ---
    particlesRef.current.forEach(p => {
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    });

    // --- Player ---
    const p = playerRef.current;
    
    ctx.save();
    if (!p.facingRight) {
        ctx.translate(p.x + p.width, p.y);
        ctx.scale(-1, 1);
        ctx.translate(-p.x - p.width, -p.y);
    }

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.ellipse(p.x + p.width/2, p.y + p.height - 2, 15, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Character Drawing using selected profile
    // Legs/Pants
    ctx.fillStyle = character.pantsColor;
    ctx.beginPath();
    ctx.roundRect(p.x + 10, p.y + 45, 30, 25, 4);
    ctx.fill();
    
    // Legs (Split)
    ctx.fillStyle = 'rgba(0,0,0,0.1)';
    ctx.fillRect(p.x + 23, p.y + 55, 4, 15);

    // Shirt
    ctx.fillStyle = character.shirtColor;
    ctx.beginPath();
    ctx.roundRect(p.x + 8, p.y + 20, 34, 30, 5);
    ctx.fill();
    // School Logo Badge (Generic)
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(p.x + 28, p.y + 25, 8, 8);

    // Head
    ctx.fillStyle = character.skinColor;
    ctx.beginPath();
    ctx.roundRect(p.x + 10, p.y, 30, 25, 8);
    ctx.fill();

    // Arms
    ctx.fillStyle = character.skinColor;
    ctx.beginPath();
    ctx.roundRect(p.x + 35, p.y + 22, 10, 20, 5); // Right arm
    ctx.fill();

    // Hair
    ctx.fillStyle = character.hairColor;
    if (character.hairStyle === 'short') {
        ctx.beginPath();
        ctx.moveTo(p.x + 8, p.y + 10);
        ctx.quadraticCurveTo(p.x + 25, p.y - 5, p.x + 42, p.y + 10);
        ctx.lineTo(p.x + 40, p.y);
        ctx.lineTo(p.x + 10, p.y);
        ctx.fill();
    } else if (character.hairStyle === 'afro') {
         ctx.beginPath();
         ctx.arc(p.x + 25, p.y + 5, 18, 0, Math.PI * 2);
         ctx.fill();
    } else if (character.hairStyle === 'ponytail') {
        ctx.beginPath();
        ctx.moveTo(p.x + 8, p.y + 10);
        ctx.quadraticCurveTo(p.x + 25, p.y - 5, p.x + 42, p.y + 10);
        ctx.lineTo(p.x + 40, p.y);
        ctx.lineTo(p.x + 10, p.y);
        ctx.fill();
        // Pony
        ctx.beginPath();
        ctx.ellipse(p.x + 5, p.y + 10, 8, 15, 0.5, 0, Math.PI * 2);
        ctx.fill();
    }

    // Eyes
    ctx.fillStyle = '#000';
    ctx.fillRect(p.x + 30, p.y + 8, 4, 4);
    
    // Shoes
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.roundRect(p.x + 10, p.y + 70, 12, 8, 2);
    ctx.roundRect(p.x + 28, p.y + 70, 12, 8, 2);
    ctx.fill();

    ctx.restore();

    // If Paused, Draw Overlay tint in canvas?
    // Actually simpler to do in DOM, but let's add a visual freeze indicator if needed
    if (isPaused) {
       ctx.fillStyle = 'rgba(0,0,0,0.5)';
       ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    }

    ctx.restore();
  };

  const loop = () => {
    frameCountRef.current++;
    update();
    
    const canvas = canvasRef.current;
    if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) draw(ctx);
    }

    animationFrameId.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    animationFrameId.current = requestAnimationFrame(loop);
    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [levelData, isPaused, character]); // Re-bind if pause state changes

  return (
    <canvas 
      ref={canvasRef} 
      width={CANVAS_WIDTH} 
      height={CANVAS_HEIGHT}
      className="w-full h-full object-cover"
    />
  );
};