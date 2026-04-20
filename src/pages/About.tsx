import { Layout } from '../components/Layout';
import { Shield, Brain, Zap } from 'lucide-react';

export function About(props: any) {
  return (
    <Layout {...props}>
      <div className="p-8 max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 relative z-10">
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold uppercase mb-4 tracking-tighter text-[#00f5ff]">About STADIUM.OS</h1>
          <p className="text-lg text-white/50 font-sans max-w-2xl">
            A state-of-the-art crowd intelligence operating system designed to prevent bottlenecks, enhance safety, and optimize fan experience in large venues.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Predictive AI', desc: 'Analyzes historical data and current flows to predict congestion 15 minutes before it happens.', icon: Brain },
            { title: 'Dynamic Routing', desc: 'Instantly redirects crowds via digital signage integration to optimize spatial utilization.', icon: Zap },
            { title: 'Safety First', desc: 'Emergency protocols automatically trigger optimized evacuation routes to prevent panic.', icon: Shield },
          ].map((feature, i) => (
            <div key={i} className="p-6 border border-white/10 rounded-lg bg-[#08080c] flex flex-col gap-4 neon-border relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00f5ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 rounded border border-white/10 flex items-center justify-center bg-white/5 text-[#00f5ff]">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-xl">{feature.title}</h3>
              <p className="text-sm text-white/50 font-mono">{feature.desc}</p>
            </div>
          ))}
        </section>

        <section className="mt-16 p-8 border border-white/10 rounded-lg panel-bg relative overflow-hidden">
          <div className="absolute inset-0 stadium-grid opacity-30 pointer-events-none" />
          <div className="relative z-10">
             <h2 className="text-2xl font-bold uppercase mb-4 text-[#00f5ff]">The Architecture</h2>
             <div className="space-y-4 font-mono text-[11px] text-white/70 leading-relaxed max-w-2xl">
                <p>Our system operates without storing PII (Personally Identifiable Information). Crowds are tracked via anonymous LIDAR and Edge-Computer Vision as fluid masses (dots).</p>
                <p>A central inference engine calculates optimal velocity vectors for thousands of entities simultaneously, rendering predictive heatmaps.</p>
                <div className="bg-[#00f5ff]/10 p-3 rounded border border-[#00f5ff]/30 text-[#00f5ff] mt-6">
                   &gt; Status: Ready for Enterprise Deployment.
                </div>
             </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
