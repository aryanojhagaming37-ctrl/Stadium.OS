import { useState, useEffect, useRef } from 'react';

export type SimState = 'LIVE' | 'PREDICT' | 'OPTIMIZE' | 'EMERGENCY';

export interface Dot {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetZone: 'A' | 'B' | 'FOOD' | 'EXIT' | 'ROAM';
  speed: number;
}

export interface SimLog {
  id: number;
  time: string;
  message: string;
}

const WIDTH = 800;
const HEIGHT = 500;
const NUM_DOTS = 180;

const ZONES = {
  A: { x: 100, y: 150, radius: 80 },
  B: { x: 700, y: 150, radius: 80 },
  FOOD: { x: 400, y: 50, radius: 60 },
  EXIT1: { x: 100, y: 450, radius: 50 },
  EXIT2: { x: 700, y: 450, radius: 50 },
  CENTER: { x: 400, y: 250, radius: 150 },
};

export function useSimulation() {
  const [mode, setMode] = useState<SimState>('LIVE');
  const [dots, setDots] = useState<Dot[]>([]);
  const [logs, setLogs] = useState<SimLog[]>([]);
  const [metrics, setMetrics] = useState({
    density: 42,
    wait: '4m 12s',
    flow: 85,
    risk: 'Low',
  });
  
  const requestRef = useRef<number>(0);
  const modeRef = useRef<SimState>('LIVE');
  modeRef.current = mode;

  const addLog = (message: string) => {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    setLogs(prev => [{ id: Date.now(), time, message }, ...prev].slice(0, 5));
  };

  // Initialize dots
  useEffect(() => {
    const initialDots: Dot[] = Array.from({ length: NUM_DOTS }).map((_, i) => {
      const z = Math.random();
      let target: Dot['targetZone'] = 'ROAM';
      if (z < 0.3) target = 'A';
      else if (z < 0.6) target = 'B';
      else if (z < 0.8) target = 'FOOD';

      return {
        id: i,
        x: Math.random() * WIDTH,
        y: Math.random() * HEIGHT,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        targetZone: target,
        speed: 0.5 + Math.random() * 0.5,
      };
    });
    setDots(initialDots);
    addLog('System initialized. Tracking crowds.');
  }, []);

  // Main simulation loop
  const updateDots = () => {
    setDots((currentDots) => {
      return currentDots.map((dot) => {
        let tX = dot.x;
        let tY = dot.y;
        let speedMult = 1;

        const currentMode = modeRef.current;

        // Determine target
        if (currentMode === 'EMERGENCY') {
          // move to closest exit
          const d1 = Math.hypot(dot.x - ZONES.EXIT1.x, dot.y - ZONES.EXIT1.y);
          const d2 = Math.hypot(dot.x - ZONES.EXIT2.x, dot.y - ZONES.EXIT2.y);
          if (d1 < d2) {
            tX = ZONES.EXIT1.x; tY = ZONES.EXIT1.y;
          } else {
            tX = ZONES.EXIT2.x; tY = ZONES.EXIT2.y;
          }
          speedMult = 3.0;
        } else if (currentMode === 'OPTIMIZE') {
          // Send some people from A/B to center
          if (dot.id % 3 === 0) {
             tX = ZONES.CENTER.x; tY = ZONES.CENTER.y;
          } else {
             tX = ZONES[dot.targetZone === 'EXIT' ? 'EXIT1' : dot.targetZone]?.x || ZONES.CENTER.x;
             tY = ZONES[dot.targetZone === 'EXIT' ? 'EXIT1' : dot.targetZone]?.y || ZONES.CENTER.y;
          }
           speedMult = 1.5;
        } else if (currentMode === 'PREDICT') {
           // simulate everyone moving to exits eventually
           if (dot.id % 2 === 0) {
             tX = ZONES.EXIT1.x; tY = ZONES.EXIT1.y;
           } else {
             tX = ZONES.EXIT2.x; tY = ZONES.EXIT2.y;
           }
           speedMult = 2.0;
        } else {
          // LIVE roaming
          if (dot.targetZone === 'ROAM') {
            tX = ZONES.CENTER.x; tY = ZONES.CENTER.y;
          } else {
            tX = ZONES[dot.targetZone]?.x || ZONES.CENTER.x;
            tY = ZONES[dot.targetZone]?.y || ZONES.CENTER.y;
          }
        }

        // Calculate vector
        let dx = tX - dot.x;
        let dy = tY - dot.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 10) {
          dx = (dx / dist) * dot.speed * speedMult;
          dy = (dy / dist) * dot.speed * speedMult;
        } else {
          // reached target, assign new one in LIVE mode
          if (currentMode === 'LIVE') {
             dot.targetZone = ['A', 'B', 'FOOD', 'ROAM'][Math.floor(Math.random() * 4)] as any;
          }
          dx = 0; dy = 0;
        }
        
        // Add some noise
        dx += (Math.random() - 0.5) * 0.5;
        dy += (Math.random() - 0.5) * 0.5;

        // Apply velocity (smoothing)
        const newVx = dot.vx * 0.9 + dx * 0.1;
        const newVy = dot.vy * 0.9 + dy * 0.1;

        let nx = dot.x + newVx;
        let ny = dot.y + newVy;

        // bounds
        if (nx < 0 || nx > WIDTH) nx = dot.x;
        if (ny < 0 || ny > HEIGHT) ny = dot.y;

        return {
          ...dot,
          x: nx,
          y: ny,
          vx: newVx,
          vy: newVy,
        };
      });
    });

    requestRef.current = requestAnimationFrame(updateDots);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(updateDots);
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  const triggerMode = (newMode: SimState) => {
    setMode(newMode);
    if (newMode === 'PREDICT') {
      addLog('Predicting next 5 mins. Exits filling up.');
      setMetrics({ density: 85, wait: '12m 30s', flow: 40, risk: 'High' });
      setTimeout(() => { setMode('LIVE'); setMetrics({ density: 42, wait: '4m 12s', flow: 85, risk: 'Low' }); addLog('Reverted to LIVE standard.'); }, 5000);
    } else if (newMode === 'OPTIMIZE') {
      addLog('Optimizing flow. Redistributing crowds to Center.');
      setMetrics({ density: 30, wait: '2m 10s', flow: 95, risk: 'Low' });
    } else if (newMode === 'EMERGENCY') {
      addLog('EMERGENCY MODE ACTIVATED. All crowds to Exits.');
      setMetrics({ density: 95, wait: 'N/A', flow: 10, risk: 'CRITICAL' });
    } else {
      addLog('System normal.');
      setMetrics({ density: 42, wait: '4m 12s', flow: 85, risk: 'Low' });
    }
  };

  return { mode, dots, logs, metrics, triggerMode, ZONES, WIDTH, HEIGHT };
}
