import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import SearchView from './components/SearchView';
import LiveBoardView from './components/LiveBoardView';
import MapView from './components/MapView';
import AlertsView from './components/AlertsView';
import DownloadView from './components/DownloadView';
import { TabType } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');

  // Sync tab with hash if present
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const validTabs: TabType[] = ['home', 'search', 'live-board', 'route-map', 'alerts', 'download'];
      if (validTabs.includes(hash as TabType)) {
        setActiveTab(hash as TabType);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial check
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update URL hash when tab changes
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    window.location.hash = tab;
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView setActiveTab={handleTabChange} />;
      case 'search':
        return <SearchView setActiveTab={handleTabChange} />;
      case 'live-board':
        return <LiveBoardView />;
      case 'route-map':
        return <MapView />;
      case 'alerts':
        return <AlertsView />;
      case 'download':
        return <DownloadView />;
      default:
        return <HomeView setActiveTab={handleTabChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white flex flex-col selection:bg-[#FFD600] selection:text-black font-body">
      
      {/* Sticky Top Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={handleTabChange} />

      {/* Main Context Stage */}
      <main className="flex-grow w-full">
        {renderActiveView()}
      </main>

      {/* Bottom Footer Section */}
      <Footer setActiveTab={handleTabChange} />

    </div>
  );
}
