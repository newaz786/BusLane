import { motion } from 'motion/react';
import { ArrowRight, Clock, ShieldAlert, Navigation, Search, CheckCircle, Smartphone } from 'lucide-react';
import { TabType } from '../types';
import { GLOBAL_TICKER_ITEMS } from '../mockData';

interface HomeViewProps {
  setActiveTab: (tab: TabType) => void;
}

export default function HomeView({ setActiveTab }: HomeViewProps) {
  return (
    <div id="home-view" className="relative overflow-hidden pt-20">
      
      {/* Background Dot-Grid with Route Map Styling */}
      <div className="absolute inset-0 bg-[#0D0D0D] z-0 overflow-hidden">
        {/* SVG/CSS Dot Grid Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(#FFD600_1px,transparent_1px)]" 
          style={{ backgroundSize: '24px 24px' }}
        />
        
        {/* Abstract design route lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
          <path d="M -100,200 L 400,350 L 800,150 L 1200,450 Z" fill="none" stroke="#FFD600" strokeWidth="2" strokeDasharray="4 8" />
          <path d="M 1200,100 L 900,400 L 300,200 L -50,550" fill="none" stroke="#1A1A2E" strokeWidth="3" />
          <circle cx="400" cy="350" r="6" fill="#FFD600" className="animate-ping" />
          <circle cx="800" cy="150" r="6" fill="#FFD600" />
          <circle cx="300" cy="200" r="5" fill="#34D399" />
        </svg>

        {/* Big radial light glow */}
        <div className="absolute top-[20%] left-[30%] -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-[#1A1A2E] blur-[150px] opacity-60 pointer-events-none" />
        <div className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] rounded-full bg-[#FFD600] blur-[180px] opacity-[0.05] pointer-events-none" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-28 pb-20 flex flex-col items-center text-center">
        
        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 border-l-4 border-[#FFD600] bg-[#1A1A2E] text-[#FFD600] text-[10px] font-black uppercase tracking-widest mb-8 shadow-md"
        >
          <span className="w-2.5 h-2.5 bg-[#34D399] animate-pulse rounded-none" />
          LIVE TRANSIT GTFS FEED ACTIVE
        </motion.div>

        {/* Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-[104px] text-white tracking-tighter leading-[0.9] uppercase max-w-5xl"
          style={{ fontFamily: "'Arial Black', sans-serif" }}
        >
          YOUR BUS.<br />
          YOUR TIME.<br />
          <span className="text-[#FFD600]">ALWAYS ON TRACK.</span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-body text-base sm:text-lg md:text-xl text-[#AAAAAA] mt-8 max-w-2xl leading-relaxed font-medium"
        >
          Real-time timetables, route schematic maps, and live departure boards for every bus in your city. Built for commuters who don't have time to wait.
        </motion.p>

        {/* Staggered CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row gap-6 justify-center items-center w-full max-w-md sm:max-w-none px-4"
        >
          <button
            id="hero-cta-find-route"
            onClick={() => setActiveTab('search')}
            className="w-full sm:w-auto font-body font-black text-xs uppercase tracking-widest bg-[#FFD600] text-black px-10 py-5 rounded-none hover:bg-yellow-400 hover:translate-x-1 transition-all duration-300 flex items-center justify-center gap-3 shadow-[4px_4px_0px_#1A1A2E] cursor-pointer"
          >
            Find My Route
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
          
          <button
            id="hero-cta-view-live"
            onClick={() => setActiveTab('live-board')}
            className="w-full sm:w-auto font-body font-black text-xs uppercase tracking-widest bg-transparent text-white border-2 border-white/20 hover:border-[#FFD600] hover:text-[#FFD600] px-10 py-4.5 rounded-none transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            View Live Timetable
          </button>
        </motion.div>

        {/* Feature quick icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-12 w-full max-w-4xl border-t border-white/5 pt-12"
        >
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-none bg-[#1A1A2E] border border-white/10 flex items-center justify-center text-[#FFD600] mb-3">
              <Clock className="w-6 h-6" />
            </div>
            <span className="font-display text-lg uppercase text-white tracking-wide">Live Updates</span>
            <span className="text-xs text-gray-500 mt-1">Satellite predictions</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-none bg-[#1A1A2E] border border-white/10 flex items-center justify-center text-[#FFD600] mb-3">
              <Navigation className="w-6 h-6" />
            </div>
            <span className="font-display text-lg uppercase text-white tracking-wide">Smart Maps</span>
            <span className="text-xs text-gray-500 mt-1">Schematic lines</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-none bg-[#1A1A2E] border border-white/10 flex items-center justify-center text-[#FFD600] mb-3">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <span className="font-display text-lg uppercase text-white tracking-wide">Disruption Feeds</span>
            <span className="text-xs text-gray-500 mt-1">Instant route alerts</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-none bg-[#1A1A2E] border border-white/10 flex items-center justify-center text-[#FFD600] mb-3">
              <Smartphone className="w-6 h-6" />
            </div>
            <span className="font-display text-lg uppercase text-white tracking-wide">Offline Access</span>
            <span className="text-xs text-gray-500 mt-1">Saved timetables</span>
          </div>
        </motion.div>

      </section>

      {/* Infinite Horizontal Scrolling Ticker (Social Proof) */}
      <div id="live-data-ticker" className="bg-[#FFD600] text-black py-5 border-y border-white/5 overflow-hidden relative z-20">
        <div className="relative w-full flex overflow-x-hidden">
          <div className="animate-ticker flex whitespace-nowrap gap-12 text-sm font-black uppercase tracking-wider">
            {/* Repeated twice to support seamless marquee scrolling */}
            {[...GLOBAL_TICKER_ITEMS, ...GLOBAL_TICKER_ITEMS, ...GLOBAL_TICKER_ITEMS].map((item, index) => (
              <span key={index} className="inline-flex items-center gap-4">
                <span className="bg-black text-[#FFD600] px-2 py-0.5 rounded-none text-xs font-mono font-black border border-black">
                  {item.route}
                </span>
                <span className="font-body text-black font-extrabold">{item.dest}</span>
                <span className="opacity-50 text-xs text-black">|</span>
                <span className="font-mono text-black font-black">NEXT: {item.time}</span>
                <span className={`w-2.5 h-2.5 rounded-none ${
                  item.status === 'CANCELLED' ? 'bg-red-600' : item.status.startsWith('DELAYED') ? 'bg-amber-600' : 'bg-black'
                }`} />
                <span className="text-[11px] font-mono text-black/80 font-black">{item.status}</span>
                <span className="text-black/30 mx-3">|</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Conversion Value Propositions Grid Section */}
      <section className="bg-[#111111] border-b border-white/5 py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl text-[#FFD600] uppercase tracking-wider font-black">
              THE TRANSIT PLATFORM BUILT FOR COMMUTERS
            </h2>
            <p className="font-body text-gray-400 mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed font-medium">
              Real-time timetables, route profiles, and satellite arrival feeds for busy commuters. Built to be exceptionally clear and fast.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Value Card 1 */}
            <div className="bg-[#1A1A2E]/30 border border-white/5 rounded-none p-8 hover:border-[#FFD600]/30 transition-all duration-300 shadow-md">
              <div className="text-[#FFD600] text-2xl font-display mb-4 font-black">01 / ACCURACY</div>
              <h3 className="font-display text-xl text-white uppercase tracking-wider mb-3 leading-snug">Live satellite telemetry</h3>
              <p className="font-body text-gray-400 text-sm leading-relaxed">
                We integrate directly with GPS transponders fitted on municipal buses. Our algorithms adjust expected arrivals according to congestion vectors and rush hour delays.
              </p>
            </div>

            {/* Value Card 2 */}
            <div className="bg-[#1A1A2E]/30 border border-white/5 rounded-none p-8 hover:border-[#FFD600]/30 transition-all duration-300 shadow-md">
              <div className="text-[#FFD600] text-2xl font-display mb-4 font-black">02 / SIMPLICITY</div>
              <h3 className="font-display text-xl text-white uppercase tracking-wider mb-3 leading-snug">Schematic Route Design</h3>
              <p className="font-body text-gray-400 text-sm leading-relaxed">
                Rather than confusing maps cluttered with local roads, we render metro-style, simplified diagrammatic routes so you immediately see transfer points and terminus schedules.
              </p>
            </div>

            {/* Value Card 3 */}
            <div className="bg-[#1A1A2E]/30 border border-white/5 rounded-none p-8 hover:border-[#FFD600]/30 transition-all duration-300 shadow-md">
              <div className="text-[#FFD600] text-2xl font-display mb-4 font-black">03 / TIMELINESS</div>
              <h3 className="font-display text-xl text-white uppercase tracking-wider mb-3 leading-snug">Immediate Alerts Feed</h3>
              <p className="font-body text-gray-400 text-sm leading-relaxed">
                We aggregate alerts from transport operators and passenger feedback instantly. Major water pipe bursts, accidents, or driver shortages will show up as a prompt status update on your screen.
              </p>
            </div>
          </div>

          {/* Quick Call-To-Action to search page */}
          <div className="mt-16 bg-[#1A1A2E] border border-white/5 rounded-none p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[4px_4px_0px_#111111]">
            <div className="text-left">
              <h4 className="font-display text-2xl sm:text-3xl text-white uppercase tracking-wider font-black">
                READY TO FIND YOUR TIMETABLE?
              </h4>
              <p className="text-xs sm:text-sm text-gray-400 mt-2 font-medium">
                Search routes, look up specific stations, or check expected arrival delays in 2 seconds.
              </p>
            </div>
            
            <button
              onClick={() => setActiveTab('search')}
              className="w-full md:w-auto font-body font-black text-xs uppercase tracking-widest bg-[#FFD600] text-black px-8 py-4 rounded-none hover:bg-yellow-400 hover:translate-x-0.5 transition-all flex items-center justify-center gap-2 shadow-[3px_3px_0px_#111111] cursor-pointer"
            >
              Get Timetable Info
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
