import { Layout } from '../components/Layout';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Activity, Users, Clock, AlertCircle } from 'lucide-react';

const densityData = [
  { time: '10:00', density: 30, limit: 80 },
  { time: '10:15', density: 45, limit: 80 },
  { time: '10:30', density: 65, limit: 80 },
  { time: '10:45', density: 85, limit: 80 },
  { time: '11:00', density: 90, limit: 80 },
  { time: '11:15', density: 75, limit: 80 },
  { time: '11:30', density: 50, limit: 80 },
];

const waitData = [
  { zone: 'Gate A', wait: 12 },
  { zone: 'Gate B', wait: 5 },
  { zone: 'Food', wait: 18 },
  { zone: 'Exit 1', wait: 2 },
  { zone: 'Exit 2', wait: 4 },
];

export function Insights(props: any) {
  return (
    <Layout {...props}>
      <div className="p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-screen relative">
        <div className="absolute inset-0 stadium-grid opacity-20 pointer-events-none -z-10" />
        
        <header>
          <h1 className="text-3xl font-display font-bold uppercase mb-2 text-[#00f5ff]">Historical Insights</h1>
          <p className="text-white/50 font-mono text-sm max-w-2xl tracking-wider">
            Analyze past crowd behavior and system optimizations to improve future configurations.
          </p>
        </header>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Capacity', val: '84%', icon: Users, color: 'text-white' },
            { label: 'Avg Wait (Global)', val: '8m 20s', icon: Clock, color: 'text-[#00f5ff]' },
            { label: 'Congestion Events', val: '12', icon: AlertCircle, color: 'text-red-500' },
            { label: 'System Efficiency', val: '92%', icon: Activity, color: 'text-emerald-500' },
          ].map((stat, i) => (
            <div key={i} className="p-4 border border-white/10 rounded-lg bg-[#08080c] flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase text-white/40 tracking-widest">{stat.label}</span>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{stat.val}</span>
                <stat.icon className={`w-5 h-5 ${stat.color} opacity-80`} />
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-6 border border-white/10 rounded-lg bg-[#08080c]">
             <h3 className="font-mono text-[10px] uppercase text-white/40 mb-6 tracking-widest font-bold">Density vs Time</h3>
             <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={densityData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                   <defs>
                     <linearGradient id="colorDensity" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#00f5ff" stopOpacity={0.3}/>
                       <stop offset="95%" stopColor="#00f5ff" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                   <XAxis dataKey="time" stroke="rgba(255,255,255,0.4)" fontSize={10} tickLine={false} axisLine={false} />
                   <YAxis stroke="rgba(255,255,255,0.4)" fontSize={10} tickLine={false} axisLine={false} />
                   <Tooltip 
                     contentStyle={{ backgroundColor: '#0a0a0f', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                     itemStyle={{ color: '#fff' }}
                   />
                   <Area type="monotone" dataKey="density" stroke="#00f5ff" fillOpacity={1} fill="url(#colorDensity)" />
                   <Area type="step" dataKey="limit" stroke="#ef4444" strokeDasharray="5 5" fill="none" />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
          </div>

          <div className="p-6 border border-white/10 rounded-lg bg-[#08080c]">
             <h3 className="font-mono text-[10px] uppercase text-white/40 mb-6 tracking-widest font-bold">Wait Times by Zone (Mins)</h3>
             <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={waitData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                   <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                   <XAxis dataKey="zone" stroke="rgba(255,255,255,0.4)" fontSize={10} tickLine={false} axisLine={false} />
                   <YAxis stroke="rgba(255,255,255,0.4)" fontSize={10} tickLine={false} axisLine={false} />
                   <Tooltip 
                     cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                     contentStyle={{ backgroundColor: '#0a0a0f', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                   />
                   <Bar dataKey="wait" fill="#00f5ff" radius={[4, 4, 0, 0]} />
                 </BarChart>
               </ResponsiveContainer>
             </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
