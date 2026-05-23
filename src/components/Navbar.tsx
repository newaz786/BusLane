import { useState, useEffect } from 'react';
import { Bus, Menu, X, Download } from 'lucide-react';
import { TabType } from '../types';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems: { label: string; tab: TabType }[] = [
    { label: 'Routes', tab: 'route-map' },
    { label: 'Timetables', tab: 'search' },
    { label: 'Live Board', tab: 'live-board' },
    { label: 'Alerts', tab: 'alerts' }
  ];

  const handleNavClick = (tab: TabType) => {
    setActiveTab(tab);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0D0D0D]/90 backdrop-blur-md border-b border-[#222222] shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <button
            id="nav-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 group cursor-pointer text-left"
          >
            <div className="bg-[#FFD600] text-black p-1.5 rounded-none transition-transform duration-300 group-hover:-rotate-6">
              <Bus className="w-6 h-6 stroke-[2.5]" />
            </div>
            <span 
              className="text-[#FFD600] text-3xl font-black tracking-tighter uppercase leading-none"
              style={{ fontFamily: "'Arial Black', sans-serif" }}
            >
              BUSLANE
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                id={`nav-${item.tab}`}
                key={item.tab}
                onClick={() => handleNavClick(item.tab)}
                className={`font-body font-black text-xs tracking-widest uppercase transition-all duration-200 relative py-1 cursor-pointer hover:text-[#FFD600] ${
                  activeTab === item.tab ? 'text-[#FFD600]' : 'text-gray-300'
                }`}
              >
                {item.label}
                {/* Underline slides in on hover */}
                <span
                  className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#FFD600] transform origin-bottom-right transition-transform duration-300 ${
                    activeTab === item.tab ? 'scale-x-100' : 'scale-x-0 hover:origin-bottom-left hover:scale-x-100'
                  }`}
                />
              </button>
            ))}
            
            {/* CTA button */}
            <button
              id="nav-download-cta"
              onClick={() => handleNavClick('download')}
              className={`font-body font-black text-xs uppercase tracking-wider bg-[#FFD600] hover:bg-yellow-400 text-black px-6 py-3 rounded-none shadow-[3px_3px_0px_#1A1A2E] hover:shadow-[1px_1px_0px_#1A1A2E] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'download' ? 'ring-2 ring-white' : ''
              }`}
            >
              <Download className="w-3.5 h-3.5 stroke-[2.5]" />
              DOWNLOAD APP
            </button>
          </nav>

          {/* Mobile hamburger button */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-[#FFD600] p-1.5 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer menu */}
      <div
        id="mobile-nav-drawer"
        className={`md:hidden fixed inset-x-0 top-[60px] bg-[#0E0E0E] border-b border-white/5 overflow-hidden transition-all duration-300 ease-in-out z-40 ${
          isOpen ? 'max-h-screen opacity-100 py-6' : 'max-h-0 opacity-0 py-0'
        }`}
      >
        <div className="px-4 space-y-4 flex flex-col items-center text-center">
          {menuItems.map((item) => (
            <button
              id={`nav-mobile-${item.tab}`}
              key={item.tab}
              onClick={() => handleNavClick(item.tab)}
              className={`block w-full py-2 font-display text-2xl tracking-widest uppercase transition-colors duration-200 ${
                activeTab === item.tab ? 'text-[#FFD600]' : 'text-gray-300 hover:text-[#FFD600]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            id="nav-mobile-download"
            onClick={() => handleNavClick('download')}
            className="w-full max-w-xs font-body font-black text-xs uppercase tracking-wider bg-[#FFD600] text-black py-4 rounded-none hover:bg-yellow-400 transition-colors duration-200 flex items-center justify-center gap-2 shadow-[2px_2px_0px_#1A1A2E]"
          >
            <Download className="w-4 h-4" />
            DOWNLOAD APP
          </button>
        </div>
      </div>
    </header>
  );
}
