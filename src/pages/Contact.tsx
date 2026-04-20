import { Layout } from '../components/Layout';
import { Send, Terminal } from 'lucide-react';

export function Contact(props: any) {
  return (
    <Layout {...props}>
      <div className="p-8 max-w-4xl mx-auto flex flex-col md:flex-row gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 relative z-10 w-full">
        <div className="absolute inset-0 stadium-grid opacity-10 pointer-events-none -z-10" />
        <div className="flex-1 space-y-6">
          <header>
            <h1 className="text-4xl md:text-5xl font-bold uppercase mb-4 tracking-tighter text-[#00f5ff]">Request Access</h1>
            <p className="text-white/50 font-mono text-sm">
              Stadium.OS is currently in closed beta for tier-1 venues. Request a personalized demonstration.
            </p>
          </header>

          <div className="p-6 border border-white/10 rounded-lg bg-[#08080c] relative overflow-hidden">
             <div className="flex items-center gap-2 mb-4 pb-4 border-b border-white/10 text-[#00f5ff] font-mono text-xs uppercase glow-cyan tracking-widest">
               <span className="w-2 h-2 bg-[#00f5ff] rounded-full animate-pulse" /> System connection established
             </div>
             <form className="space-y-4 relative z-10" onSubmit={(e) => e.preventDefault()}>
               <div>
                  <label className="block text-[10px] font-mono text-white/50 uppercase tracking-widest mb-2 font-bold">Venue Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-sm font-mono focus:outline-none focus:border-[#00f5ff] focus:bg-[#00f5ff]/5 text-white transition-colors" placeholder="e.g. Wembley Stadium" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-[10px] font-mono text-white/50 uppercase tracking-widest mb-2 font-bold">Contact Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-sm font-mono focus:outline-none focus:border-[#00f5ff] focus:bg-[#00f5ff]/5 text-white transition-colors" placeholder="John Doe" />
                 </div>
                 <div>
                    <label className="block text-[10px] font-mono text-white/50 uppercase tracking-widest mb-2 font-bold">Capacity</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-sm font-mono focus:outline-none focus:border-[#00f5ff] focus:bg-[#00f5ff]/5 text-white transition-colors" placeholder="> 50,000" />
                 </div>
               </div>
               <div>
                  <label className="block text-[10px] font-mono text-white/50 uppercase tracking-widest mb-2 font-bold">Primary Challenge</label>
                  <textarea className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-sm font-mono h-24 focus:outline-none focus:border-[#00f5ff] focus:bg-[#00f5ff]/5 text-white transition-colors resize-none" placeholder="Egress bottlenecks at Gate B..."></textarea>
               </div>
               <button className="w-full border border-white/10 bg-[#00f5ff] text-black font-mono font-bold uppercase py-3 rounded tracking-widest hover:bg-[#00f5ff]/90 glow-cyan transition-all flex items-center justify-center gap-2 mt-4 shadow-lg shadow-[#00f5ff]/20">
                 <Send className="w-4 h-4" /> Transmit Request
               </button>
             </form>
          </div>
        </div>

        <div className="w-full md:w-80 flex flex-col gap-4">
           <div className="p-6 border border-white/10 rounded-lg bg-[#08080c]">
             <h3 className="font-bold uppercase text-lg mb-4 text-[#00f5ff]">Headquarters</h3>
             <address className="not-italic font-mono text-xs text-white/50 space-y-2 leading-relaxed">
               <p>Cybernetics Division</p>
               <p>100 Innovation Way</p>
               <p>San Francisco, CA 94107</p>
             </address>
           </div>
           <div className="p-6 border border-white/10 rounded-lg bg-[#08080c] neon-border">
             <h3 className="font-bold uppercase text-lg mb-4 text-[#00f5ff]">Direct COMMS</h3>
             <div className="font-mono text-xs text-white/70 space-y-2">
               <p className="flex items-center gap-2"><span className="text-[#00f5ff]">&gt;</span> sysadmin@stadium.os</p>
               <p className="flex items-center gap-2"><span className="text-[#00f5ff]">&gt;</span> +1 (800) 555-0199</p>
             </div>
           </div>
        </div>
      </div>
    </Layout>
  );
}
