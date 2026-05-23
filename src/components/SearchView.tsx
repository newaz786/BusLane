import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, Clock, MapPin, ArrowRight, CheckCircle2, Navigation, AlertCircle } from 'lucide-react';
import { POPULAR_ROUTES } from '../mockData';
import { RouteInfo, TabType } from '../types';

interface SearchViewProps {
  setActiveTab: (tab: TabType) => void;
  // Let user click a card and jump to map or search
  onSelectRoute?: (routeId: string) => void;
}

export default function SearchView({ setActiveTab, onSelectRoute }: any) {
  // Inputs
  const [fromInput, setFromInput] = useState('');
  const [toInput, setToInput] = useState('');
  const [dateInput, setDateInput] = useState(new Date().toISOString().split('T')[0]);
  
  // Format current UTC time
  const formatCurrentTime = () => {
    const now = new Date();
    const hrs = String(now.getUTCHours()).padStart(2, '0');
    const mins = String(now.getUTCMinutes()).padStart(2, '0');
    return `${hrs}:${mins}`;
  };
  const [timeInput, setTimeInput] = useState(formatCurrentTime());

  // Suggestions for Autocomplete
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);

  const STATIONS_LIST = [
    'Central Station',
    'Airport Terminal 2',
    'Westside Mall',
    'University Campus',
    'Business Park',
    'Transit Hub',
    'Metro Depot',
    'River Street',
    'Grand Plaza',
    'High Street',
    'North Hill',
    'Marina Cove',
  ];

  // Search trigger states
  const [isLoading, setIsLoading] = useState(false);
  const [searchResult, setSearchResult] = useState<RouteInfo | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Auto-fill from popular cards
  const handlePopularCardClick = (route: RouteInfo) => {
    setFromInput(route.from);
    setToInput(route.to);
    setErrorMsg('');
    setSearchResult(null);
    
    // Scroll to search form
    const formElement = document.getElementById('search-form-container');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fromInput.trim() || !toInput.trim()) {
      setErrorMsg('Please specify both a starting station and destination.');
      return;
    }

    setErrorMsg('');
    setIsLoading(true);
    setSearchResult(null);

    // Simulate real rapid network query with loading pulse
    setTimeout(() => {
      setIsLoading(false);
      
      // Filter out popular route or generate a smart route combination mock!
      const matched = POPULAR_ROUTES.find(
        r => r.from.toLowerCase().includes(fromInput.toLowerCase()) && 
             r.to.toLowerCase().includes(toInput.toLowerCase())
      ) || POPULAR_ROUTES.find(
        r => r.from.toLowerCase().includes(fromInput.toLowerCase())
      ) || POPULAR_ROUTES[0];

      if (matched) {
        // Adapt matched destination to are search
        const adjustedResult: RouteInfo = {
          ...matched,
          from: fromInput,
          to: toInput,
        };
        setSearchResult(adjustedResult);
        
        // Scroll to results anchor after state updates
        setTimeout(() => {
          const resElement = document.getElementById('timetable-result');
          if (resElement) {
            resElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      } else {
        setErrorMsg('No direct lines found for these stations. Try "Central Station" or "Airport Terminal 2"');
      }
    }, 1200);
  };

  return (
    <div id="search-view" className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      <div className="text-center md:text-left mb-12">
        <h1 className="font-display text-5xl sm:text-6xl text-white uppercase tracking-tight">
          Find Your <span className="text-[#FFD600]">Timetable</span>
        </h1>
        <p className="font-body text-[#AAAAAA] mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
          Access the official departure logs and schedule planners directly from the municipal satellite feed.
        </p>
      </div>

      {/* Search Form (The Conversion Core) */}
      <div 
        id="search-form-container"
        className="bg-[#1A1A2E]/80 border border-white/5 rounded-none p-6 sm:p-8 shadow-2xl relative z-20 backdrop-blur-md mb-20 max-w-4xl shadow-[6px_6px_0px_#111111]"
      >
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* From Input */}
            <div className="relative">
              <label className="block text-xs uppercase tracking-widest text-[#FFD600] font-black mb-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                From Starting Station
              </label>
              <input
                id="from-station-input"
                type="text"
                value={fromInput}
                onChange={(e) => {
                  setFromInput(e.target.value);
                  setShowFromSuggestions(true);
                }}
                onFocus={() => setShowFromSuggestions(true)}
                onBlur={() => setTimeout(() => setShowFromSuggestions(false), 200)}
                placeholder="e.g. Central Station"
                className="w-full bg-[#0D0D0D] border-b border-white/10 focus:border-[#FFD600] text-white p-3.5 pl-3 rounded-none outline-none transition-all duration-300 font-body text-sm"
                required
              />
              
              {/* Autocomplete dropdown */}
              {showFromSuggestions && (
                <div className="absolute left-0 right-0 top-full bg-[#111111] border border-white/10 rounded-none shadow-2xl z-35 max-h-48 overflow-y-auto">
                  {STATIONS_LIST.filter(s => s.toLowerCase().includes(fromInput.toLowerCase()))
                    .map((station, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => {
                          setFromInput(station);
                          setShowFromSuggestions(false);
                        }}
                        className="w-full text-left px-4 py-3 text-xs text-gray-300 hover:bg-[#FFD600] hover:text-black font-semibold transition-colors border-b border-white/5"
                      >
                        {station}
                      </button>
                    ))}
                </div>
              )}
            </div>

            {/* To Input */}
            <div className="relative">
              <label className="block text-xs uppercase tracking-widest text-[#FFD600] font-black mb-2 flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5" />
                To Terminal Destination
              </label>
              <input
                id="to-station-input"
                type="text"
                value={toInput}
                onChange={(e) => {
                  setToInput(e.target.value);
                  setShowToSuggestions(true);
                }}
                onFocus={() => setShowToSuggestions(true)}
                onBlur={() => setTimeout(() => setShowToSuggestions(false), 200)}
                placeholder="e.g. Airport Terminal 2"
                className="w-full bg-[#0D0D0D] border-b border-white/10 focus:border-[#FFD600] text-white p-3.5 pl-3 rounded-none outline-none transition-all duration-300 font-body text-sm"
                required
              />

              {/* Autocomplete dropdown */}
              {showToSuggestions && (
                <div className="absolute left-0 right-0 top-full bg-[#111111] border border-white/10 rounded-none shadow-2xl z-35 max-h-48 overflow-y-auto">
                  {STATIONS_LIST.filter(s => s.toLowerCase().includes(toInput.toLowerCase()))
                    .map((station, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => {
                          setToInput(station);
                          setShowToSuggestions(false);
                        }}
                        className="w-full text-left px-4 py-3 text-xs text-gray-300 hover:bg-[#FFD600] hover:text-black font-semibold transition-colors border-b border-white/5"
                      >
                        {station}
                      </button>
                    ))}
                </div>
              )}
            </div>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            
            {/* Date selection */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#AAAAAA] font-black mb-2 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-gray-400" />
                Travel Date
              </label>
              <input
                id="travel-date-picker"
                type="date"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                className="w-full bg-[#0D0D0D] border border-white/15 rounded-none px-4 py-3 text-white text-xs outline-none focus:border-[#FFD600] transition-colors"
              />
            </div>

            {/* Time selection */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#AAAAAA] font-black mb-2 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-gray-400" />
                Departure Time
              </label>
              <input
                id="travel-time-picker"
                type="time"
                value={timeInput}
                onChange={(e) => setTimeInput(e.target.value)}
                className="w-full bg-[#0D0D0D] border border-white/15 rounded-none px-4 py-3 text-white text-xs outline-none focus:border-[#FFD600] transition-colors"
              />
            </div>

          </div>

          {/* Validation & Errors */}
          {errorMsg && (
            <div className="bg-red-950/40 border border-red-500/20 text-red-200 p-4 rounded text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400" />
              {errorMsg}
            </div>
          )}

          {/* Large Yellow CTA button with motion loading pulse */}
          <div className="pt-4 flex justify-end">
            <button
              id="submit-search-buses"
              type="submit"
              disabled={isLoading}
              className={`w-full sm:w-auto font-body font-black text-xs uppercase tracking-widest bg-[#FFD600] text-black px-12 py-5 rounded-none hover:bg-yellow-400 hover:translate-x-0.5 transition-all flex items-center justify-center gap-3 shadow-[3px_3px_0px_#111111] cursor-pointer ${
                isLoading ? 'opacity-85 pointer-events-none' : ''
              }`}
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 rounded-none border-2 border-black border-t-transparent animate-spin" />
                  Searching Live Feed...
                </>
              ) : (
                <>
                  Search Buses <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </>
              )}
            </button>
          </div>

        </form>
      </div>

      {/* Dynamic Results Display */}
      <AnimatePresence>
        {searchResult && (
          <motion.div
            id="timetable-result"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="mb-20 bg-[#1A1A2E] border-2 border-[#FFD600] rounded-none p-6 sm:p-10 shadow-2xl relative shadow-[6px_6px_0px_#111111]"
          >
            <div className="absolute top-4 right-4 bg-[#FFD600] text-black font-mono text-[10px] uppercase font-black px-3 py-1 rounded-none border border-black">
              Route Match
            </div>
            
            <h3 className="font-display text-[#FFD600] text-3xl uppercase tracking-wider flex items-center gap-3 font-black">
              <span className="bg-black text-[#FFD600] px-3 py-1 text-2xl font-black rounded-none font-mono">
                {searchResult.badge}
              </span>
              Line Timetable — Best Route Found
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 border-t border-[#222222] pt-8">
              
              <div className="space-y-4">
                <span className="text-gray-500 text-xs uppercase font-semibold">Connections Summary</span>
                <div className="space-y-2">
                  <p className="text-gray-300 text-sm">
                    Departing Stop: <strong className="text-white">{searchResult.from}</strong>
                  </p>
                  <p className="text-gray-300 text-sm">
                    Arrival Terminal: <strong className="text-white">{searchResult.to}</strong>
                  </p>
                  <p className="text-gray-300 text-sm">
                    Scheduled Transit Duration: <strong className="text-[#FFD600]">{searchResult.duration}</strong>
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <span className="text-gray-500 text-xs uppercase font-semibold">Scheduled Intervals</span>
                <div className="space-y-2">
                  <p className="text-gray-300 text-sm">
                    Line Frequency: <span className="text-white font-semibold">{searchResult.frequency}</span>
                  </p>
                  <p className="text-gray-300 text-sm">
                    Next Vehicle Expected: <span className="text-[#34D399] font-bold">{searchResult.nextDeparture}</span>
                  </p>
                  <p className="text-gray-300 text-xs text-gray-500">
                    Expected and next departures are calibrated against global traffic vectors.
                  </p>
                </div>
              </div>

              <div>
                <button
                  onClick={() => setActiveTab('live-board')}
                  className="w-full bg-[#0D0D0D] border border-white/10 text-white font-body font-black text-xs uppercase tracking-widest py-4 px-4 rounded-none hover:border-[#FFD600] hover:text-[#FFD600] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  Go to Live Departure Board
                </button>
                <button
                  onClick={() => setActiveTab('route-map')}
                  className="w-full mt-3 bg-[#FFD600] text-black font-body font-black text-xs uppercase tracking-widest py-4 px-4 rounded-none hover:bg-yellow-400 hover:translate-x-0.5 transition-all shadow-[3px_3px_0px_#0D0D0D] flex items-center justify-center gap-2 cursor-pointer"
                >
                  View Interactive Schematic Map
                </button>
              </div>

            </div>

            {/* Visual Stops Train Timeline style */}
            <div className="mt-10 border-t border-white/5 pt-8">
              <h4 className="font-display text-white text-lg uppercase tracking-wider mb-6 font-black">Stopping Points Detail</h4>
              
              <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-x-auto pb-4">
                {/* Horizontal connector line on desktop */}
                <div className="hidden md:block absolute left-4 right-4 top-4 h-[2px] bg-white/5 z-0" />
                
                {searchResult.stops.map((stop, i) => (
                  <div key={i} className="flex md:flex-col items-center gap-4 md:gap-2 relative z-10 w-full md:text-center md:max-w-[120px]">
                    <div className="w-8 h-8 rounded-none bg-[#FFD600] border-2 border-black flex items-center justify-center text-black font-black font-mono text-xs shadow-md">
                      {i + 1}
                    </div>
                    <div className="text-left md:text-center">
                      <p className="text-white text-xs font-bold leading-tight">{stop}</p>
                      <p className="text-[10px] text-gray-500 font-mono mt-0.5 font-bold uppercase">
                        {i === 0 ? 'Terminus' : i === searchResult.stops.length - 1 ? 'Terminal' : 'Regular'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Popular Routes section */}
      <section className="mb-20">
        <div className="text-center md:text-left mb-8">
          <h2 className="font-display text-[#FFD600] text-3xl uppercase tracking-wider font-black">
            Popular Commuter Routes
          </h2>
          <p className="font-body text-gray-400 text-xs sm:text-sm font-medium">
            Quick-select routes used by thousands of daily commuters to populate travel selectors in one click.
          </p>
        </div>

        {/* 6 Cards in a Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {POPULAR_ROUTES.map((route) => (
            <div
              id={`popular-route-card-${route.id}`}
              key={route.id}
              onClick={() => handlePopularCardClick(route)}
              className="bg-[#1A1A2E]/40 border border-white/5 border-l-4 border-l-transparent hover:border-l-[#FFD600] rounded-none p-6 shadow-md transition-all duration-300 hover:translate-x-1 cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="w-10 h-10 rounded-none bg-[#FFD600] text-black font-display font-black text-lg flex items-center justify-center shadow-md">
                  {route.badge}
                </span>
                <span className="text-xs text-[#34D399] font-mono font-black bg-[#34D399]/10 px-2.5 py-1 rounded-none border border-[#34D399]/20">
                  {route.nextDeparture}
                </span>
              </div>
              
              <h3 className="font-display text-white text-xl uppercase group-hover:text-[#FFD600] transition-colors leading-tight">
                {route.from} <br />
                <span className="text-[#AAAAAA] text-xs font-body tracking-normal inline-block my-1 uppercase font-semibold">to</span> <br />
                {route.to}
              </h3>

              <div className="flex justify-between items-center mt-6 border-t border-[#222222] pt-4 text-xs font-mono text-gray-400">
                <span>Duration: {route.duration}</span>
                <span>{route.frequency}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works section */}
      <section className="border-t border-white/5 pt-16">
        <div className="text-center mb-12">
          <h2 className="font-display text-white text-3xl uppercase tracking-wider font-black">
            HOW BUSLANE KEEPS YOUR COMMUTE FAST
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm font-medium">
            Three simple steps to perfect transit planning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-[#111111] p-8 rounded-none text-center border border-white/5 relative shadow-md">
            <div className="font-display text-[#FFD600] text-6xl leading-none mb-4 font-black">1</div>
            <h3 className="font-display text-white text-xl uppercase mb-2 font-black">Input Journey Details</h3>
            <p className="font-body text-gray-400 text-xs sm:text-sm leading-relaxed font-medium">
              Define your starting platform and your target arrival gates. We autocomplete using official street landmarks.
            </p>
          </div>

          <div className="bg-[#111111] p-8 rounded-none text-center border border-white/5 relative shadow-md">
            <div className="font-display text-[#FFD600] text-6xl leading-none mb-4 font-black">2</div>
            <h3 className="font-display text-white text-xl uppercase mb-2 font-black">Query Live Satellite</h3>
            <p className="font-body text-gray-400 text-xs sm:text-sm leading-relaxed font-medium">
              Our servers poll the global navigation transponders immediately. All intermediate routes and exact delays compile onto your board.
            </p>
          </div>

          <div className="bg-[#111111] p-8 rounded-none text-center border border-white/5 relative shadow-md">
            <div className="font-display text-[#FFD600] text-6xl leading-none mb-4 font-black">3</div>
            <h3 className="font-display text-white text-xl uppercase mb-2 font-black">Ride Stress Free</h3>
            <p className="font-body text-gray-400 text-xs sm:text-sm leading-relaxed font-medium">
              Walk to the platform exactly on time. Save routes for offline sync and receive alerts about sudden road disruptions.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
