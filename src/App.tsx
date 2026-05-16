import React, { ReactNode, useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Search, 
  CheckCircle2, 
  Radar, 
  Activity, 
  ShieldCheck, 
  Menu, 
  X, 
  Leaf, 
  Check, 
  Terminal, 
  Globe2, 
  Quote 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip 
} from 'recharts';

// --- Types ---
interface Shipment {
  id: string;
  awb: string;
  carrier: string;
  type: 'ELECTRONICS' | 'PRIORITY' | 'PHARMA';
  route: string;
  eta: string;
  status: 'IN TRANSIT' | 'CLEARANCE';
}

const SHIPMENTS: Shipment[] = [
  { id: '1', awb: 'VG-8842-XLP', carrier: 'LUFTHANSA CARGO', type: 'ELECTRONICS', route: 'FRA → SIN', eta: '2024-05-12 14:30', status: 'IN TRANSIT' },
  { id: '2', awb: 'VG-9011-PRT', carrier: 'EMIRATES SKYCARGO', type: 'PRIORITY', route: 'DXB → JFK', eta: '2024-05-12 11:15', status: 'CLEARANCE' },
  { id: '3', awb: 'VG-2234-MED', carrier: 'QATAR AIRWAYS', type: 'PHARMA', route: 'DOH → LHR', eta: '2024-05-13 09:00', status: 'IN TRANSIT' },
];

const PIE_DATA = [
  { name: 'Air Freight', value: 75, color: '#92d9ff' },
  { name: 'Sea Freight', value: 25, color: '#ffb955' },
];

const BAR_DATA = [
  { name: 'Fuel', value: 88 },
  { name: 'Emissions', value: 64 },
];

// --- Sub-components ---

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  key?: React.Key;
}

const FadeIn = ({ children, delay = 0, y = 20, x = 0 }: FadeInProps) => (
  <motion.div
    initial={{ opacity: 0, y, x }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-panel py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="font-rajdhani text-2xl font-bold text-primary tracking-tighter">VANGUARD CARGO</div>
        
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Solutions', 'Pricing', 'Docs'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="font-mono text-[11px] font-bold tracking-widest text-[#bcc8d1] hover:text-primary transition-colors">
              {item.toUpperCase()}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block font-mono text-[11px] font-bold text-[#bcc8d1] hover:text-primary px-4 py-2">LOGIN</button>
          <button className="bg-primary-container text-on-primary-container font-mono text-[11px] font-bold px-6 py-2.5 rounded shadow-lg hover:shadow-primary/20 active:scale-95 transition-all">
            GET STARTED
          </button>
          <button className="md:hidden text-primary" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface-container border-b border-outline-variant/30 px-6 py-6"
          >
            <div className="flex flex-col gap-4">
              {['Features', 'Solutions', 'Pricing', 'Docs'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="font-mono text-xs font-bold text-[#bcc8d1]" onClick={() => setIsMobileMenuOpen(false)}>
                  {item.toUpperCase()}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary/30">
      <Navbar />
      
      <main className="pt-24 overflow-x-hidden">
        {/* --- Hero Section --- */}
        <section className="max-w-7xl mx-auto px-6 py-20 lg:py-32 grid lg:grid-cols-[1.5fr_1fr] gap-12 items-center">
          <div>
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-[10px] text-primary font-bold tracking-wider uppercase">Live Network Status: Operational</span>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2} y={30}>
              <h1 className="font-rajdhani text-5xl md:text-8xl font-bold text-[#dde3e8] leading-[0.95] tracking-tight mb-8">
                REAL-TIME <br />
                <span className="text-primary-container">INTELLIGENCE</span> <br />
                FOR GLOBAL LOGISTICS
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="font-sans text-lg text-[#bcc8d1] max-w-xl mb-10 leading-relaxed">
                The command center for modern supply chains. Predictive analytics, multi-carrier telemetry, and automated compliance in a single industrial-grade interface.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="flex flex-wrap gap-4">
                <button className="bg-primary-container text-on-primary-container font-mono text-[11px] font-bold px-8 py-4 rounded hover:bg-primary transition-all flex items-center gap-2 group">
                  START FREE TRIAL <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="border border-outline-variant text-[#dde3e8] font-mono text-[11px] font-bold px-8 py-4 rounded hover:bg-surface-container transition-all">
                  WATCH DEMO
                </button>
              </div>
            </FadeIn>
          </div>

          <div className="relative group">
            <FadeIn delay={0.5} y={40}>
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full group-hover:bg-primary/30 transition-all duration-700" />
              <div className="relative bg-surface-container border border-outline-variant/50 rounded-xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=2000" 
                  alt="Dashboard Preview" 
                  className="w-full opacity-90 group-hover:opacity-100 transition-opacity duration-700"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-blue-500/80" />
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* --- Trusted Logos --- */}
        <section className="border-y border-outline-variant/20 bg-surface-dim/50 py-10">
          <div className="max-w-7xl mx-auto px-6 overflow-hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="flex justify-between items-center gap-12 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
            >
              {['CARRIER_ONE', 'TRANS_GLOBAL', 'AERO_FREIGHT', 'SEA_COMMAND', 'VANGUARD_LINK'].map((brand) => (
                <div key={brand} className="font-rajdhani text-xl font-bold tracking-widest whitespace-nowrap">{brand}</div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* --- KPI Strip --- */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'TRACKED VOLUME', value: '14.5K TONS', trend: '▲ 12.4%', color: 'border-primary' },
              { label: 'ON-SCHEDULE', value: '95.2%', trend: 'OPTIMIZED', color: 'border-secondary' },
              { label: 'ACTIVE ROUTES', value: '842', trend: 'GLOBAL', color: 'border-primary' },
              { label: 'CARBON OFFSET', value: '2.8K MT', trend: 'REDUCED', color: 'border-red-400' },
            ].map((kpi, i) => (
              <FadeIn key={kpi.label} delay={i * 0.1}>
                <div className={`bg-surface-container p-6 border-l-2 ${kpi.color} group hover:bg-surface-container-high transition-colors`}>
                  <div className="font-mono text-[10px] font-bold text-[#bcc8d1] mb-2 tracking-widest">{kpi.label}</div>
                  <div className="font-mono text-2xl text-[#dde3e8] font-bold group-hover:text-primary transition-colors">{kpi.value}</div>
                  <div className={`mt-2 inline-flex items-center text-[9px] font-bold px-2 py-0.5 rounded font-mono ${kpi.trend === '▲ 12.4%' ? 'text-primary bg-primary/10' : 'text-secondary bg-secondary/10'}`}>
                    {kpi.trend}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* --- Features --- */}
        <section id="features" className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="font-rajdhani text-4xl font-bold mb-4 tracking-tight uppercase">Engineered for Precision</h2>
              <p className="font-sans text-[#bcc8d1]">Uncompromising feature set for professional logistics managers.</p>
            </FadeIn>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: <Radar className="text-primary" />, title: 'Live Tracking', desc: 'Real-time GPS and IoT sensor telemetry from over 400 global carriers integrated into one dashboard.', progress: 'w-2/3' },
              { icon: <Activity className="text-primary" />, title: 'Fleet Capacity', desc: 'Predictive modeling of available belly space and container volume across regional hubs.', progress: 'w-1/2' },
              { icon: <ShieldCheck className="text-primary" />, title: 'Smart Compliance', desc: 'Automated documentation and customs clearance monitoring using verified ledger technology.', progress: 'w-3/4' },
            ].map((feat, i) => (
              <FadeIn key={feat.title} delay={i * 0.1}>
                <div className="bg-surface-container p-8 border border-outline-variant hover:border-primary/50 transition-all group cursor-pointer h-full">
                  <div className="mb-6">{feat.icon}</div>
                  <h3 className="font-display text-xl font-semibold mb-3">{feat.title}</h3>
                  <p className="font-sans text-sm text-[#bcc8d1] mb-6 leading-relaxed">{feat.desc}</p>
                  <div className="w-full h-1 bg-surface-container-highest rounded overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: feat.progress.split('-')[1] }}
                      className={`h-full bg-primary group-hover:scale-x-110 origin-left transition-transform`}
                      style={{ width: feat.progress === 'w-2/3' ? '66%' : feat.progress === 'w-1/2' ? '50%' : '75%' }}
                    />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* --- Command Center --- */}
        <section id="solutions" className="bg-surface-container-low py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <FadeIn>
                <h2 className="font-rajdhani text-4xl font-bold mb-8 uppercase">Command Center Control</h2>
                <ul className="space-y-8">
                  {[
                    { title: 'Universal API Connectivity', desc: 'One-click integration with SAP, Oracle, and legacy carrier systems.' },
                    { title: 'Anomaly Detection', desc: 'AI-driven alerts for potential delays before they impact your SLAs.' },
                    { title: 'Deep Data Archive', desc: 'Access up to 5 years of historical transit data for optimization audits.' },
                  ].map((item, i) => (
                    <li key={item.title} className="flex items-start gap-4">
                      <CheckCircle2 size={24} className="text-primary shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-display text-lg font-semibold text-[#dde3e8]">{item.title}</h4>
                        <p className="font-sans text-sm text-[#bcc8d1] mt-1">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            </div>
            
            <FadeIn delay={0.2} x={50}>
              <div className="relative">
                <div className="absolute -inset-10 bg-primary/5 blur-[120px] rounded-full" />
                <div className="relative group perspective-1000">
                  <motion.img 
                    whileHover={{ rotateY: -5, rotateX: 5 }}
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000" 
                    alt="Control Room" 
                    className="rounded-xl border border-outline-variant shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] relative z-10 transition-transform duration-500"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* --- Live Shipment Log --- */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <FadeIn>
              <h2 className="font-rajdhani text-3xl font-bold mb-2 uppercase">Live Shipment Log</h2>
              <p className="font-sans text-sm text-[#bcc8d1]">Active priority transits across global corridors.</p>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <div className="bg-surface-container border border-outline-variant px-4 py-2.5 rounded flex items-center gap-4 w-full md:w-auto">
                <Search size={18} className="text-[#bcc8d1]" />
                <input 
                  className="bg-transparent border-none focus:ring-0 font-mono text-[11px] font-bold p-0 w-32 placeholder:text-outline-variant" 
                  placeholder="SEARCH AWB..."
                  type="text"
                />
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2}>
            <div className="overflow-x-auto bg-surface-container border border-outline-variant rounded-sm">
              <table className="w-full text-left order-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-surface-container-highest/30 border-b border-outline-variant">
                    {['AWB NUMBER', 'CARRIER', 'TYPE', 'DESTINATION', 'ETA (UTC)', 'STATUS'].map((h) => (
                      <th key={h} className="p-5 font-mono text-[10px] font-bold tracking-widest text-[#bcc8d1] uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-mono text-[13px] divide-y divide-outline-variant/30">
                  {SHIPMENTS.map((s) => (
                    <tr key={s.id} className="hover:bg-primary/5 transition-colors group cursor-default">
                      <td className="p-5 text-primary font-bold">{s.awb}</td>
                      <td className="p-5 text-[#dde3e8]">{s.carrier}</td>
                      <td className="p-5">
                        <span className={`px-2.5 py-1 rounded-sm text-[10px] font-bold ${
                          s.type === 'ELECTRONICS' ? 'bg-primary/10 text-primary' :
                          s.type === 'PRIORITY' ? 'bg-secondary/10 text-secondary' :
                          'bg-primary/10 text-primary'
                        }`}>
                          {s.type}
                        </span>
                      </td>
                      <td className="p-5 text-[#dde3e8]">{s.route}</td>
                      <td className="p-5 text-[#bcc8d1]">{s.eta}</td>
                      <td className="p-5">
                        <div className="flex items-center gap-2 text-[#dde3e8]">
                          <span className={`w-1.5 h-1.5 rounded-full ${s.status === 'IN TRANSIT' ? 'bg-primary animate-pulse' : 'bg-secondary'}`} />
                          {s.status}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </section>

        {/* --- Metrics Section --- */}
        <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-8">
          <FadeIn>
            <div className="bg-surface-container p-10 border border-outline-variant h-full rounded-sm">
              <h3 className="font-rajdhani text-2xl font-bold mb-10 uppercase">Environmental Impact</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={BAR_DATA} layout="vertical" barSize={20} margin={{ left: -20, right: 30 }}>
                    <XAxis type="number" hide domain={[0, 100]} />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      tick={{ fill: '#bcc8d1', fontSize: 10, fontWeight: 700, fontFamily: 'JetBrains Mono' }} 
                      width={100}
                    />
                    <Tooltip 
                      cursor={{ fill: 'rgba(255,255,255,0.05)' }} 
                      contentStyle={{ backgroundColor: '#1a2024', border: '1px solid #3d484f', borderRadius: '4px' }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {BAR_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#92d9ff' : '#ffb955'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-8 p-5 bg-surface-dim border border-outline-variant/30 flex gap-4 items-center">
                <div className="p-2 bg-secondary/10 rounded-sm">
                  <Leaf size={20} className="text-secondary" />
                </div>
                <p className="font-sans text-sm text-[#bcc8d1] italic">
                  Optimization protocols saved ~420 barrels of jet fuel this quarter.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-surface-container p-10 border border-outline-variant h-full flex flex-col rounded-sm">
              <h3 className="font-rajdhani text-2xl font-bold mb-10 uppercase">Fleet Capacity Allocation</h3>
              <div className="flex-grow flex items-center justify-center min-h-[300px]">
                <div className="relative w-full h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={PIE_DATA}
                        innerRadius={80}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {PIE_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-mono text-4xl font-bold text-[#dde3e8]">92%</span>
                    <span className="font-mono text-[10px] font-bold text-[#bcc8d1] tracking-widest mt-1">UTILIZED</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-8 mt-10 w-full pt-6 border-t border-outline-variant/30">
                {PIE_DATA.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="font-mono text-[11px] font-bold text-[#bcc8d1] uppercase tracking-wider">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </section>

        {/* --- Testimonials --- */}
        <section className="max-w-7xl mx-auto px-6 py-24 border-t border-outline-variant/30">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { text: "Vanguard shifted our visibility from reactive to predictive. We reduced transit anomalies by 40% in the first quarter alone.", author: "MARCUS CHEN", role: "DIRECTOR, GLOBAL OPS" },
              { text: "The industrial UI is perfect for our control centers. Data density without the noise. It's the cockpit we always needed.", author: "SARAH JENSEN", role: "LOGISTICS ANALYST" },
              { text: "Integration was seamless. We connected our legacy ERP in 48 hours. The technical support is world-class.", author: "DAVID BLAKE", role: "CTO, FREIGHT FLOW" },
            ].map((t, i) => (
              <FadeIn key={t.author} delay={i * 0.1}>
                <div className="bg-surface-container p-10 relative h-full rounded-sm group overflow-hidden border border-transparent hover:border-outline-variant transition-all">
                  <Quote size={60} className="text-primary/5 absolute top-0 -right-2 transform group-hover:scale-110 transition-transform" />
                  <p className="font-sans text-[#dde3e8] mb-10 italic leading-relaxed z-10 relative">"{t.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-outline-variant rounded-full shrink-0" />
                    <div>
                      <div className="font-display text-sm font-bold tracking-tight">{t.author}</div>
                      <div className="font-mono text-[9px] font-bold text-[#bcc8d1] tracking-wider mt-0.5">{t.role}</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* --- Pricing --- */}
        <section id="pricing" className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="font-rajdhani text-4xl font-bold mb-4 uppercase">Scalable Infrastructure</h2>
              <p className="font-sans text-[#bcc8d1]">Choose the tier that powers your global network.</p>
            </FadeIn>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {[
              { tier: 'STANDARD', price: '$1,200', features: ['500 Shipments / Month', 'Basic API Access', '1 Year Data Retention'], cta: 'SELECT PLAN' },
              { tier: 'PROFESSIONAL', price: '$4,500', features: ['5,000 Shipments / Month', 'Advanced Telemetry Data', 'AI Anomaly Detection', '24/7 Priority Support'], cta: 'SELECT PLAN', popular: true },
              { tier: 'ENTERPRISE', price: 'CUSTOM', features: ['Unlimited Shipments', 'Custom Carrier Integrations', 'Dedicated Success Manager', 'On-Premise Deployment'], cta: 'CONTACT SALES' },
            ].map((p, i) => (
              <FadeIn key={p.tier} delay={i * 0.1}>
                <div className={`bg-surface-container p-10 border flex flex-col h-full rounded-sm relative transition-all duration-500 ${p.popular ? 'border-primary-container scale-105 z-10 shadow-2xl shadow-primary/10' : 'border-outline-variant'}`}>
                  {p.popular && (
                    <div className="absolute top-0 right-0 bg-primary-container text-on-primary-container font-mono text-[10px] font-bold px-4 py-1.5 rounded-bl-sm">
                      MOST POPULAR
                    </div>
                  )}
                  <div className="font-mono text-[11px] font-bold text-[#bcc8d1] mb-6 tracking-[0.2em]">{p.tier}</div>
                  <div className="font-rajdhani text-4xl font-bold mb-10 flex items-baseline gap-2">
                    {p.price} <span className="font-sans text-base font-normal text-[#bcc8d1]">{p.price !== 'CUSTOM' && '/mo'}</span>
                  </div>
                  <ul className="space-y-5 mb-12 flex-grow">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm text-[#dde3e8]">
                        <Check size={18} className="text-primary shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-4 font-mono text-[11px] font-bold rounded-sm transition-all ${
                    p.popular 
                    ? 'bg-primary-container text-on-primary-container hover:bg-primary shadow-lg shadow-primary/20' 
                    : 'border border-outline-variant hover:bg-surface-container-high'
                  }`}>
                    {p.cta}
                  </button>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* --- CTA Banner --- */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <FadeIn>
            <div className="mesh-gradient rounded-xl p-12 md:p-20 text-center border border-primary/20 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
              <h2 className="font-rajdhani text-4xl md:text-6xl font-bold mb-8 uppercase tracking-tight">Ready to Take Control?</h2>
              <p className="font-sans text-lg text-[#bcc8d1] max-w-2xl mx-auto mb-12 leading-relaxed">
                Join 200+ global enterprises using Vanguard Cargo to secure their supply chain and maximize operational performance.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <button className="bg-primary-container text-on-primary-container font-mono text-[11px] font-bold px-10 py-5 rounded-sm hover:bg-primary transition-all shadow-xl shadow-primary/20">
                  DEPLOY NOW
                </button>
                <button className="border border-outline-variant text-[#dde3e8] font-mono text-[11px] font-bold px-10 py-5 rounded-sm hover:bg-surface-container-highest transition-all">
                  TALK TO AN ENGINEER
                </button>
              </div>
            </div>
          </FadeIn>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-surface-dim py-24 border-t border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24">
            <div className="col-span-2 md:col-span-1">
              <div className="font-rajdhani text-2xl font-bold text-primary tracking-tighter mb-8">VANGUARD</div>
              <p className="font-sans text-sm text-[#bcc8d1] leading-relaxed max-w-xs opacity-80">
                Advanced telemetry and cargo orchestration for the modern global economy. Engineered in Frankfurt.
              </p>
            </div>
            {[
              { title: 'PRODUCT', links: ['Shipment Tracking', 'Fleet Analytics', 'API Reference'] },
              { title: 'COMPANY', links: ['About Us', 'Careers', 'Media Kit'] },
              { title: 'RESOURCES', links: ['Logistics Blog', 'System Status', 'Legal & Privacy'] },
            ].map((group) => (
              <div key={group.title}>
                <h5 className="font-mono text-[10px] font-bold text-primary mb-8 tracking-widest">{group.title}</h5>
                <ul className="space-y-4">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="font-sans text-sm text-[#bcc8d1] hover:text-primary transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="pt-12 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-8 text-[#bcc8d1]">
            <div className="font-sans text-xs opacity-60">© 2024 Vanguard Logistics Systems. All rights reserved.</div>
            <div className="flex gap-8">
              {[Globe2, ShieldCheck, Terminal].map((Icon, i) => (
                <Icon key={i} size={18} className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
