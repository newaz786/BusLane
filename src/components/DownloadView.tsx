import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Smartphone, Star, Clock, WifiOff, Bell, Navigation, CheckCircle, Apple, Play } from 'lucide-react';

export default function DownloadView() {
  const [activeScreenTab, setActiveScreenTab] = useState<'departures' | 'map'>('departures');
  const [inputNumber, setInputNumber] = useState('');
  const [smsSuccess, setSmsSuccess] = useState(false);

  const handleSmsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputNumber) return;
    setSmsSuccess(true);
    setTimeout(() => {
      setSmsSuccess(false);
      setInputNumber('');
    }, 4500);
  };

  return (
    <div id="download-view" className="relative pt-24 pb-0 overflow-hidden">
      
      {/* Background glow lines */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 bg-[radial-gradient(#1A1A2E_2px,transparent_2px)] bg-[size:30px_30px]" />
      <div className="absolute top-[20%] right-10 w-[400px] h-[400px] rounded-full bg-[#FFD600]/5 blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-20">
        
        {/* Hero Section of App download Page */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Social proof quick rating line */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A1A2E] border border-white/10 rounded-none text-xs text-white uppercase font-black tracking-wider">
              <span className="flex text-[#FFD600]">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
              </span>
              <span>Rated 4.8 by 12k+ Commuters</span>
            </div>

            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white uppercase leading-none tracking-tighter font-black">
              The Whole City's <br />
              <span className="text-[#FFD600]">Timetable.</span> <br />
              In Your Pocket.
            </h1>

            <p className="font-body text-gray-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Download the official BusLane app to coordinate transits using live satellite arrivals, check schematic line routes, and receive notification delay alerts offline.
            </p>

            {/* Apple & Play Store badges */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              {/* App store badge */}
              <button className="flex items-center gap-3 bg-white text-black hover:bg-[#FFD600] py-3.5 px-6 rounded-none border border-black/10 transition-all w-60 group shadow-[3px_3px_0px_#1a1a2e] hover:shadow-[1px_1px_0px_#1a1a2e] hover:translate-x-[2px] hover:translate-y-[2px] cursor-pointer">
                <Apple className="w-7 h-7 fill-current group-hover:scale-105 transition-transform" />
                <div className="text-left font-body">
                  <p className="text-[10px] uppercase tracking-wider text-black/60 font-bold">Download on the</p>
                  <p className="text-sm font-black leading-none -mt-0.5">App Store</p>
                </div>
              </button>

              {/* Play Store badge */}
              <button className="flex items-center gap-3 bg-[#1A1A2E] text-white hover:bg-white hover:text-black py-3.5 px-6 rounded-none border border-white/10 transition-all w-60 group shadow-[3px_3px_0px_#000000] hover:shadow-[1px_1px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] cursor-pointer">
                <svg className="w-6 h-6 fill-current text-[#FFD600] group-hover:scale-105 transition-transform" viewBox="0 0 24 24">
                  <path d="M5 3.164a2.535 2.535 0 0 0-.48 1.631v14.41a2.535 2.535 0 0 0 .48 1.63l10.027-10.026L5 3.164zM16.141 12l2.64-2.64-10.51-6.07a1.693 1.693 0 0 0-1.63.13L16.141 12zm3.882-.67a2.203 2.203 0 0 1 0 1.34l-2.03-1.171-1.115 1.116L17.99 13.8l2.03-1.17c1.03-.595 1.03-1.564 0-2.16L17.99 9.3 16.873 10.42l1.117 1.114 2.033-1.15zM5.522 21.365a1.693 1.693 0 0 0 1.63.13l10.51-6.07L15.022 12 5.522 21.365z" />
                </svg>
                <div className="text-left font-body">
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Get it on</p>
                  <p className="text-sm font-black leading-none -mt-0.5">Google Play</p>
                </div>
              </button>
            </div>

            {/* Quick SMS push form */}
            <div className="pt-6 border-t border-white/5 max-w-md mx-auto lg:mx-0 text-left">
              <span className="text-[10px] text-gray-500 font-mono font-bold uppercase tracking-widest block mb-2">
                Send Download Link via Free SMS
              </span>
              
              {smsSuccess ? (
                <div className="bg-[#102a1e] border border-emerald-500/25 p-3 rounded-none text-xs text-emerald-300 font-bold uppercase font-mono">
                  ✓ sms link dispatched to input contact number!
                </div>
              ) : (
                <form onSubmit={handleSmsSubmit} className="flex gap-2">
                  <input
                    id="sms-phone-field"
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={inputNumber}
                    onChange={(e) => setInputNumber(e.target.value)}
                    className="flex-1 bg-black border border-white/15 rounded-none px-3.5 py-3 text-xs text-white focus:outline-none focus:border-[#FFD600] transition-colors"
                  />
                  <button
                    id="submit-sms-link"
                    type="submit"
                    className="bg-[#FFD600] hover:bg-yellow-400 text-black font-body font-black text-xs uppercase tracking-widest px-6 py-3 rounded-none transition-all shadow-[2px_2px_0px_#111111] hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px] cursor-pointer"
                  >
                    Send SMS
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Right Phone Mockup with floating subtle animations */}
          <div className="lg:col-span-5 flex justify-center">
            
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
              className="w-[310px] h-[610px] rounded-none bg-[#151515] border-[6px] border-white/10 ring-8 ring-black relative shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden"
            >
              
              {/* Phone Camera Notch notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-none z-40 flex items-center justify-center border-b border-x border-white/5">
                <div className="w-12 h-1 bg-gray-900 rounded-none" />
              </div>

              {/* Screen Content nested UI */}
              <div id="phone-screen-frame" className="h-full pt-10 pb-6 px-4 bg-[#0A0A0A] relative flex flex-col justify-between font-body select-none">
                
                {/* Simulated App Header row */}
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.04] pb-3 mb-4">
                    <div className="flex items-center gap-1">
                      <div className="w-5 h-5 bg-[#FFD600] text-black text-[10px] font-black flex items-center justify-center rounded-none">
                        B
                      </div>
                      <span className="text-[13px] font-display text-white tracking-widest uppercase font-black">BusLane App</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/25 px-1.5 py-0.5 rounded-none border border-emerald-500/25 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-none bg-emerald-400 animate-ping" />
                      5G LIVE
                    </span>
                  </div>

                  {/* Reactive Screen Selector tabs */}
                  <div className="grid grid-cols-2 gap-2 bg-[#121212] p-1 rounded-none border border-white/5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setActiveScreenTab('departures')}
                      className={`py-1.5 rounded-none transition-colors text-center cursor-pointer ${
                        activeScreenTab === 'departures' ? 'bg-[#FFD600] text-black font-black' : 'text-gray-400 font-semibold'
                      }`}
                    >
                      Live Board
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveScreenTab('map')}
                      className={`py-1.5 rounded-none transition-colors text-center cursor-pointer ${
                        activeScreenTab === 'map' ? 'bg-[#FFD600] text-black font-black' : 'text-gray-400 font-semibold'
                      }`}
                    >
                      Schematic Line
                    </button>
                  </div>
                </div>

                {/* Main Screen Body content */}
                <div className="flex-1 my-4 overflow-y-auto max-h-[380px] scrollbar-none">
                  {activeScreenTab === 'departures' ? (
                    // App live board screen preview
                    <div className="space-y-3.5">
                      <div className="flex justify-between items-center px-1">
                        <span className="text-[10px] text-gray-500 font-mono font-bold uppercase">Central Terminus</span>
                        <span className="text-[9px] text-[#FFD600] font-mono font-bold">Sync: 12s ago</span>
                      </div>

                      <div className="bg-[#121212] border border-white/5 p-3 rounded-none flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="bg-[#FFD600] text-black px-1.5 py-0.5 rounded-none text-[11px] font-extrabold font-mono">42</span>
                          <div>
                            <p className="text-white text-xs font-bold">Airport Express</p>
                            <p className="text-[9px] text-gray-500 font-mono font-semibold">Platform A1</p>
                          </div>
                        </div>
                        <span className="bg-emerald-950/20 text-emerald-400 px-2 py-0.5 rounded-none font-mono text-[10px] font-bold">IN 2M</span>
                      </div>

                      <div className="bg-[#121212] border border-white/5 p-3 rounded-none flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="bg-white/10 text-white px-1.5 py-0.5 rounded-none text-[11px] font-extrabold font-mono">101</span>
                          <div>
                            <p className="text-white text-xs font-bold">University Loop</p>
                            <p className="text-[9px] text-gray-500 font-mono font-semibold">Platform B4</p>
                          </div>
                        </div>
                        <span className="bg-amber-950/20 text-amber-400 px-2 py-0.5 rounded-none font-mono text-[10px] font-bold">DELAY 4M</span>
                      </div>

                      <div className="bg-[#121212] border border-white/5 p-3 rounded-none flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="bg-[#FFD600] text-black px-1.5 py-0.5 rounded-none text-[11px] font-extrabold font-mono">7X</span>
                          <div>
                            <p className="text-white text-xs font-bold">Grand Mall</p>
                            <p className="text-[9px] text-gray-500 font-mono font-semibold">Platform A2</p>
                          </div>
                        </div>
                        <span className="bg-emerald-950/20 text-emerald-400 px-2 py-0.5 rounded-none font-mono text-[10px] font-bold">IN 11M</span>
                      </div>

                      <div className="bg-[#121212] border border-white/5 p-3 rounded-none flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="bg-white/10 text-white px-1.5 py-0.5 rounded-none text-[11px] font-extrabold font-mono">88</span>
                          <div>
                            <p className="text-white text-xs font-bold">Depot Shuttle</p>
                            <p className="text-[9px] text-gray-500 font-mono font-semibold">Platform C1</p>
                          </div>
                        </div>
                        <span className="bg-red-950/25 text-red-500 px-2 py-0.5 rounded-none font-mono text-[10px] font-bold">CANCELLED</span>
                      </div>
                    </div>
                  ) : (
                    // App schematic line preview
                    <div className="space-y-4 pt-2">
                      <div className="bg-[#121212] border border-white/5 p-3 rounded-none text-center">
                        <p className="text-[10px] text-[#FFD600] font-mono uppercase font-black tracking-widest">Route 42 Corridor</p>
                        <p className="text-[9px] text-gray-500 font-bold">6 stops active</p>
                      </div>

                      <div className="relative pl-6 space-y-5 py-2">
                        {/* Vertical connection path line */}
                        <div className="absolute left-2.5 top-2 bottom-2 w-[3px] bg-[#FFD600]" />

                        <div className="relative flex items-center gap-3">
                          <span className="absolute -left-5 w-3.5 h-3.5 rounded-none bg-black border-2 border-[#FFD600]" />
                          <span className="text-white text-[11px] font-semibold">Central Station (Terminus)</span>
                        </div>
                        <div className="relative flex items-center gap-3">
                          <span className="absolute -left-5 w-3.5 h-3.5 rounded-none bg-white border-2 border-[#FFD600]" />
                          <span className="text-gray-300 text-[11px] font-semibold">Bridge Street Hub</span>
                        </div>
                        <div className="relative flex items-center gap-3">
                          <span className="absolute -left-4.5 w-2.5 h-2.5 rounded-none bg-black border border-gray-600" />
                          <span className="text-gray-400 text-[11px] font-medium">Transit Depot</span>
                        </div>
                        <div className="relative flex items-center gap-3">
                          <span className="absolute -left-5 w-3.5 h-3.5 rounded-none bg-black border-2 border-[#FFD600]" />
                          <span className="text-white text-[11px] font-semibold">Airport Terminal (Terminal)</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Simulated App Navigation bar buttons */}
                <div className="grid grid-cols-3 gap-2 border-t border-white/[0.04] pt-3 text-[9px] text-center text-gray-400 font-mono font-black">
                  <span className="text-[#FFD600]">BOARD</span>
                  <span>MAPS</span>
                  <span>ALERTS</span>
                </div>

              </div>

            </motion.div>
          </div>

        </div>

      </div>

      {/* 2x2 Feature Highlight Grid */}
      <section className="bg-[#111111] border-t border-white/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="font-display text-[#FFD600] text-3xl sm:text-4xl uppercase tracking-tighter font-black">
              Exclusive Mobile Specifications
            </h2>
            <p className="font-body text-gray-400 text-xs sm:text-sm max-w-lg mx-auto font-medium">
              Engineered optimized for extreme low battery drain and instantaneous connection, keeping you on route flawlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            
            {/* Spec 1 */}
            <div className="bg-[#0D0D0D] border border-white/5 p-8 rounded-none flex items-start gap-5 shadow-[4px_4px_0px_#111111]">
              <div className="w-12 h-12 rounded-none bg-[#1A1A2E] border border-white/10 text-[#FFD600] flex items-center justify-center flex-shrink-0 font-bold">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-lg text-white uppercase tracking-wider mb-2 font-black">
                  Real-time Satellite prediction
                </h3>
                <p className="font-body text-gray-400 text-xs sm:text-sm leading-relaxed font-semibold">
                  Our advanced predictive engine updates vehicle telemetry down to 10-second intervals based on live GPS logs and street light sensor feedback.
                </p>
              </div>
            </div>

            {/* Spec 2 */}
            <div className="bg-[#0D0D0D] border border-white/5 p-8 rounded-none flex items-start gap-5 shadow-[4px_4px_0px_#111111]">
              <div className="w-12 h-12 rounded-none bg-[#1A1A2E] border border-white/10 text-[#FFD600] flex items-center justify-center flex-shrink-0 font-bold">
                <WifiOff className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-lg text-white uppercase tracking-wider mb-2 font-black">
                  Works completely offline
                </h3>
                <p className="font-body text-gray-400 text-xs sm:text-sm leading-relaxed font-semibold">
                  We pre-cache full timetables locally on your device storage. Look up schedule boards easily in deep subways or low reception zones.
                </p>
              </div>
            </div>

            {/* Spec 3 */}
            <div className="bg-[#0D0D0D] border border-white/5 p-8 rounded-none flex items-start gap-5 shadow-[4px_4px_0px_#111111]">
              <div className="w-12 h-12 rounded-none bg-[#1A1A2E] border border-white/10 text-[#FFD600] flex items-center justify-center flex-shrink-0 font-bold">
                <Bell className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-lg text-white uppercase tracking-wider mb-2 font-black">
                  Smart Proximity Warnings
                </h3>
                <p className="font-body text-gray-400 text-xs sm:text-sm leading-relaxed font-semibold">
                  Set alerts on custom lines. The app triggers push warnings as the vehicle crosses defined milestone gates so you can time departures.
                </p>
              </div>
            </div>

            {/* Spec 4 */}
            <div className="bg-[#0D0D0D] border border-white/5 p-8 rounded-none flex items-start gap-5 shadow-[4px_4px_0px_#111111]">
              <div className="w-12 h-12 rounded-none bg-[#1A1A2E] border border-white/10 text-[#FFD600] flex items-center justify-center flex-shrink-0 font-bold">
                <Navigation className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-lg text-white uppercase tracking-wider mb-2 font-black">
                  Active route scheduling
                </h3>
                <p className="font-body text-gray-400 text-xs sm:text-sm leading-relaxed font-semibold">
                  Compare inter-connected corridors, view metro-style schematic paths, and review transfer platform gate alignments smoothly.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* PERSUASIVE APP STORE BANNER (Final CTA Block) */}
      <section className="bg-[#FFD600] text-black py-20 text-center relative z-20 border-t-2 border-dashed border-black/20">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tighter leading-none font-black text-black">
            Never Miss Your Bus Again.
          </h2>
          <p className="font-body text-black/80 text-sm sm:text-base max-w-xl mx-auto font-black uppercase tracking-wider">
            Join over twelve thousand daily commuters enjoying stress-free transit connections. Install the official app now.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            {/* Apple store brand outline */}
            <button className="flex items-center gap-3 bg-black text-white hover:bg-[#1A1A2E] py-4.5 px-6 rounded-none shadow-[4px_4px_0px_rgba(0,0,0,0.15)] transition-all cursor-pointer font-black tracking-widest border border-white/5">
              <Apple className="w-5 h-5 fill-current" />
              <div className="text-left font-body">
                <p className="text-[9px] uppercase tracking-wider text-gray-400">Download on the</p>
                <p className="text-xs font-bold leading-none -mt-0.5">App Store</p>
              </div>
            </button>

            {/* Google Play store outline */}
            <button className="flex items-center gap-3 bg-black text-white hover:bg-[#1A1A2E] py-4.5 px-6 rounded-none shadow-[4px_4px_0px_rgba(0,0,0,0.15)] transition-all cursor-pointer font-black tracking-widest border border-white/5">
              <svg className="w-5 h-5 fill-current text-[#FFD600]" viewBox="0 0 24 24">
                <path d="M5 3.164a2.535 2.535 0 0 0-.48 1.631v14.41a2.535 2.535 0 0 0 .48 1.63l10.027-10.026L5 3.164zM16.141 12l2.64-2.64-10.51-6.07a1.693 1.693 0 0 0-1.63.13L16.141 12zm3.882-.67a2.203 2.203 0 0 1 0 1.34l-2.03-1.171-1.115 1.116L17.99 13.8l2.03-1.17c1.03-.595 1.03-1.564 0-2.16L17.99 9.3 16.873 10.42l1.117 1.114 2.033-1.15zM5.522 21.365a1.693 1.693 0 0 0 1.63.13l10.51-6.07L15.022 12 5.522 21.365z" />
              </svg>
              <div className="text-left font-body">
                <p className="text-[9px] uppercase tracking-wider text-gray-400">Get it on</p>
                <p className="text-xs font-bold leading-none -mt-0.5">Google Play</p>
              </div>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
