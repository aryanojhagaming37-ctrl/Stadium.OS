import { useEffect, useRef } from 'react';
import { Dot, SimState } from '../hooks/useSimulation';

interface MapProps {
  dots: Dot[];
  mode: SimState;
  zones: any;
  w: number;
  h: number;
}

export function SimulationMap({ dots, mode, zones, w, h }: MapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear
    ctx.clearRect(0, 0, w, h);

    // Draw Zones
    ctx.lineWidth = 1;
    for (const [key, zone] of Object.entries(zones)) {
       const z = zone as any;
       ctx.strokeStyle = mode === 'EMERGENCY' ? 'rgba(255, 42, 42, 0.2)' : 'rgba(0, 240, 255, 0.1)';
       ctx.fillStyle = mode === 'EMERGENCY' ? 'rgba(255, 42, 42, 0.05)' : 'rgba(0, 240, 255, 0.02)';
       ctx.beginPath();
       ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2);
       ctx.fill();
       ctx.stroke();

       // Label
       ctx.fillStyle = mode === 'EMERGENCY' ? '#ff2a2a' : '#00f0ff';
       ctx.font = '10px "JetBrains Mono"';
       ctx.textAlign = 'center';
       ctx.fillText(key, z.x, z.y);
    }

    // Draw Dots
    dots.forEach((dot) => {
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, 2.5, 0, Math.PI * 2);
      if (mode === 'EMERGENCY') {
        ctx.fillStyle = '#ff2a2a';
      } else if (mode === 'PREDICT') {
        ctx.fillStyle = '#ff4800'; // orange
      } else {
        ctx.fillStyle = '#4ae660'; // greenish
      }
      ctx.fill();
    });

  }, [dots, mode, zones, w, h]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-8 z-10 pointer-events-none">
       <div className="relative w-full max-w-2xl aspect-video border-2 border-white/5 rounded-[60px] flex items-center justify-center shadow-2xl p-4 overflow-hidden glow-cyan mx-auto bg-black/20" style={{ maxWidth: Math.min(w, 800) }}>
           <div className="absolute inset-0 opacity-20 grid-bg-overlay border border-white/10" />
          <canvas
            ref={canvasRef}
            width={w}
            height={h}
            className="w-full h-full object-contain mix-blend-screen relative z-10 scale-[0.9]"
          />
          {mode === 'EMERGENCY' && (
             <div className="absolute inset-0 border-4 border-red-500/50 animate-pulse pointer-events-none rounded-[60px] z-20" />
          )}
       </div>
    </div>
  );
}
