import { Layout } from '../components/Layout';
import { useSimulation } from '../hooks/useSimulation';
import { SimulationMap } from '../components/SimulationMap';
import { AlertTriangle, Clock, Zap, Target, Activity } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState, useEffect } from 'react';

export function Dashboard(props: any) {
  const { mode, dots, logs, metrics, triggerMode, ZONES, WIDTH, HEIGHT } = useSimulation();
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Layout {...props}>
      <div className="flex flex-col h-full bg-[#050507]">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-white/10 bg-[#0a0a0f] px-6 py-3">
           <div className="flex items-center gap-4">
              <div className="text-xl font-bold tracking-tighter text-[#00f5ff]">STADIUM.OS</div>
              <div className="h-4 w-[1px] bg-white/20"></div>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/50">
                 <span className={cn("h-2 w-2 rounded-full", mode === 'LIVE' ? "bg-emerald-500 status-pulse" : (mode === 'EMERGENCY' ? "bg-red-500 status-pulse" : "bg-[#00f5ff] glow-cyan"))} />
                 SYSTEM STATE: {mode}
              </div>
           </div>
           <div className="flex items-center gap-6 text-[12px]">
              <div className="font-mono text-white/70 tracking-wider text-[10px]">{time}</div>
           </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Main Visual Area */}
          <div className="relative flex-1 stadium-grid overflow-hidden flex flex-col items-center justify-center border-r border-white/10">
            <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent opacity-40 pointer-events-none z-0"></div>
            
            <div className="z-10 relative flex-1 w-full flex items-center justify-center">
            <SimulationMap dots={dots} mode={mode} zones={ZONES} w={WIDTH} h={HEIGHT} />
            
            </div>
            
            {/* Quick Actions at bottom of map */}
            <div className="absolute bottom-6 flex items-center gap-2 z-20">
              <button 
                onClick={() => triggerMode('PREDICT')}
                className="py-2 px-4 border border-[#00f5ff]/40 text-[#00f5ff] text-[11px] font-bold uppercase tracking-wider hover:bg-[#00f5ff]/10 transition-colors panel-bg flex items-center gap-2 rounded"
              >
                <Clock className="w-3 h-3" /> Predict (5m)
              </button>
              <button 
                onClick={() => triggerMode('OPTIMIZE')}
                className="py-2 px-4 border border-[#00f5ff]/40 text-[#00f5ff] text-[11px] font-bold uppercase tracking-wider hover:bg-[#00f5ff]/10 transition-colors panel-bg flex items-center gap-2 rounded"
              >
                <Zap className="w-3 h-3" /> Optimize Flow
              </button>
              <button 
                onClick={() => triggerMode('EMERGENCY')}
                className="py-2 px-4 border border-red-500/40 text-red-500 text-[11px] font-bold uppercase tracking-wider hover:bg-red-500/10 transition-colors panel-bg flex items-center gap-2 rounded"
              >
                <AlertTriangle className="w-3 h-3" /> Emergency Mode
              </button>
              {mode !== 'LIVE' && (
                <button 
                  onClick={() => triggerMode('LIVE')}
                  className="py-2 px-4 border border-white/40 text-white/70 text-[11px] font-bold uppercase tracking-wider hover:bg-white/10 transition-colors panel-bg rounded ml-2"
                >
                  Clear State
                </button>
              )}
            </div>
          </div>

          {/* Right Panel: Insights & Logs */}
          <div className="w-72 bg-[#08080c] border-l border-white/10 p-5 flex flex-col gap-4 shrink-0 overflow-y-auto">
             <div className="grid grid-cols-2 gap-3">
               <div className="bg-white/5 p-3 rounded neon-border">
                  <div className="text-[9px] uppercase text-white/40 font-bold mb-1">Density</div>
                  <div className="text-xl font-bold text-[#00f5ff]">{metrics.density}<span className="text-sm font-normal text-white/50">%</span></div>
               </div>
               <div className="bg-white/5 p-3 rounded border border-white/10">
                  <div className="text-[9px] uppercase text-white/40 font-bold mb-1">Wait Time</div>
                  <div className="text-xl font-bold">{metrics.wait.split(' ')[0].replace('m', '')}<span className="text-sm font-normal text-white/50">m</span></div>
               </div>
               <div className="bg-white/5 p-3 rounded border border-white/10">
                  <div className="text-[9px] uppercase text-white/40 font-bold mb-1">Efficiency</div>
                  <div className="text-xl font-bold">{metrics.flow}<span className="text-sm font-normal text-white/50">%</span></div>
               </div>
               <div className="bg-white/5 p-3 rounded border border-red-500/20">
                  <div className="text-[9px] uppercase text-red-500/60 font-bold mb-1">Risk Status</div>
                  <div className={cn("text-lg font-bold truncate", metrics.risk === 'CRITICAL' ? "text-red-500" : "text-emerald-500")}>{metrics.risk}</div>
               </div>
             </div>

             <div className="flex-1 flex flex-col min-h-0">
                <div className="text-[10px] uppercase tracking-widest text-white/30 mb-3 flex justify-between items-center">
                  <span>AI Engine Logs</span>
                  <span className="text-[#00f5ff]">LIVE</span>
                </div>
                <div className="flex-1 bg-black/40 rounded p-3 overflow-hidden font-mono text-[10px] leading-relaxed flex flex-col gap-2 border border-white/5">
                   {logs.map((log) => (
                     <div key={log.id} className="text-white/60 animate-in fade-in slide-in-from-right-2 duration-300">
                        <span className="text-[#00f5ff]">[{log.time}]</span> {log.message}
                     </div>
                   ))}
                   <div className="animate-pulse text-[#00f5ff]">_</div>
                </div>
             </div>
             
             {mode === 'PREDICT' && (
                <div className="bg-[#00f5ff]/5 p-4 border border-[#00f5ff]/20 rounded mt-auto">
                   <div className="text-[10px] font-bold text-[#00f5ff] uppercase mb-1">AI RECOMMENDATION</div>
                   <div className="text-[11px] text-white/70 leading-normal">Shift stewards to Gate B to mitigate ripple-effect congestion in 120 seconds.</div>
                </div>
             )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
