import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Layout } from '../components/Layout';
import { Activity } from 'lucide-react';

export function Home(props: any) {
  return (
    <Layout {...props} hideSidebar>
      <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[var(--color-panel)] via-[var(--bg-base)] to-[var(--bg-base)] -z-10" />
        <div className="absolute inset-0 stadium-grid opacity-20 pointer-events-none" />
        
        {/* Glowing orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00f5ff]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="z-10 flex w-full justify-end p-6 absolute top-0">
           <button
            onClick={() => props.setIsDark(!props.isDark)}
            className="text-sm font-mono tracking-widest uppercase opacity-60 hover:opacity-100 transition-opacity"
          >
            {props.isDark ? 'Toggle Light' : 'Toggle Dark'}
          </button>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center z-10 max-w-4xl px-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 border border-white/10 rounded-full panel-bg glow-cyan">
            <span className="w-2 h-2 rounded-full bg-emerald-500 status-pulse"></span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#00f5ff]">System Online</span>
          </div>

          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 uppercase leading-none text-[#00f5ff]">
            Stadium.OS
          </h1>
          
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12 font-sans font-light tracking-wide">
            AI Crowd Intelligence Engine. Monitor, predict, and optimize massive crowd flows in real-time.
          </p>

          <Link to="/dashboard">
             <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-mono font-bold tracking-widest text-black uppercase bg-[#00f5ff] glow-cyan rounded shadow-2xl"
             >
                <div className="absolute inset-0 w-full h-full -mt-1 rounded opacity-30 bg-gradient-to-b from-transparent via-transparent to-black" />
                <span className="relative z-10 flex items-center gap-2">
                  Launch Simulation
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
             </motion.button>
          </Link>
        </motion.div>
        
        {/* Footers / Lines */}
        <div className="absolute bottom-0 left-0 w-full p-6 flex justify-between text-[10px] font-mono text-white/30 uppercase border-t border-white/10 bg-[#0a0a0f]/80 backdrop-blur-md">
          <span>Version 2.0.4</span>
          <span>Initiating Protocol...</span>
        </div>
      </div>
    </Layout>
  );
}
