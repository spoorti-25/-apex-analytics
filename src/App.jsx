import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Activity, Eye, Clock, ArrowUpRight, ArrowDownRight, Code, Settings, Download, 
  Filter, Globe, Monitor, Laptop, Smartphone, Tablet, Plus, Play, Bell, Sparkles, 
  RefreshCw, FileText, BarChart3, Database, Shield, Zap, Search, ChevronRight, Check
} from 'lucide-react';

// ==========================================
// MOCK DATA GENERATION FOR HISTORICAL TRENDS
// ==========================================
const COUNTRIES = ['US', 'GB', 'DE', 'JP', 'IN', 'CA', 'FR', 'AU', 'BR', 'SG'];
const PAGES = ['/', '/pricing', '/docs', '/features', '/blog', '/checkout', '/dashboard'];
const REFERRERS = ['Google', 'Direct', 'GitHub', 'Twitter/X', 'HackerNews', 'ProductHunt', 'Newsletter'];
const BROWSERS = ['Chrome', 'Safari', 'Firefox', 'Edge'];
const DEVICES = ['Desktop', 'Mobile', 'Tablet'];

const generateHistoricalData = (daysCount = 7) => {
  const data = [];
  const now = new Date();
  
  for (let i = daysCount; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const dateString = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    
    // Day factors: week-ends have less traffic
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const baseTraffic = isWeekend ? 1200 : 2500;
    
    const pageviews = Math.floor(baseTraffic + Math.random() * 800);
    const visitors = Math.floor(pageviews * (0.65 + Math.random() * 0.1));
    const bounceRate = Math.floor(35 + Math.random() * 15);
    const duration = Math.floor(110 + Math.random() * 60);
    
    data.push({
      date: dateString,
      fullDate: date,
      pageviews,
      visitors,
      bounceRate,
      duration
    });
  }
  return data;
};

const generateInitialEvents = (count = 100) => {
  const events = [];
  const now = Date.now();
  for (let i = 0; i < count; i++) {
    const age = Math.random() * 24 * 60 * 60 * 1000; // up to 24h old
    const type = Math.random() > 0.3 ? 'pageview' : 'custom';
    events.push({
      id: `ev-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(now - age),
      type,
      eventName: type === 'pageview' ? 'Page View' : ['Click Signup', 'Download SDK', 'Watch Demo', 'Apply Coupon', 'Purchase'][Math.floor(Math.random() * 5)],
      path: PAGES[Math.floor(Math.random() * PAGES.length)],
      referrer: REFERRERS[Math.floor(Math.random() * REFERRERS.length)],
      country: COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)],
      browser: BROWSERS[Math.floor(Math.random() * BROWSERS.length)],
      device: DEVICES[Math.floor(Math.random() * DEVICES.length)],
      responseTime: Math.floor(120 + Math.random() * 280), // ms
    });
  }
  return events.sort((a, b) => b.timestamp - a.timestamp);
};

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Realtime Simulation Controls
  const [simActive, setSimActive] = useState(true);
  const [simSpeed, setSimSpeed] = useState(3000); // ms per simulated event
  const [simulatedEventsCount, setSimulatedEventsCount] = useState(0);
  
  // Storage Core State (In-Memory Platform Database)
  const [events, setEvents] = useState(() => generateInitialEvents(150));
  const [historicalData, setHistoricalData] = useState(() => generateHistoricalData(30));
  const [activeUsers, setActiveUsers] = useState(48);
  
  // Filter States
  const [timeframe, setTimeframe] = useState('7d'); // '24h', '7d', '30d'
  const [deviceFilter, setDeviceFilter] = useState('All');
  const [countryFilter, setCountryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Integrations/Code Gen Config
  const [siteId, setSiteId] = useState('vitals-live-demo-99');
  const [customEventName, setCustomEventName] = useState('cta_button_click');
  const [copySuccess, setCopySuccess] = useState(false);
  
  // Custom Events Sandbox state
  const [sandboxPath, setSandboxPath] = useState('/');
  const [sandboxDevice, setSandboxDevice] = useState('Desktop');
  const [sandboxBrowser, setSandboxBrowser] = useState('Chrome');
  const [sandboxCountry, setSandboxCountry] = useState('US');
  const [sandboxType, setSandboxType] = useState('pageview');
  const [sandboxCustomName, setSandboxCustomName] = useState('Join Waitlist');

  // Alerts states
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'critical', metric: 'Response Time', threshold: '> 400ms', active: true, triggered: false },
    { id: 2, type: 'warning', metric: 'Bounce Rate', threshold: '> 60%', active: false, triggered: false }
  ]);
  const [alertLogs, setAlertLogs] = useState([
    { id: 1, timestamp: new Date(Date.now() - 3600000), msg: "Performance Spike: /checkout loaded in 482ms from DE client" }
  ]);

  // Notifications/Toasts
  const [toasts, setToasts] = useState([]);
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Run Simulated Stream Ingest (Simulating our Live Backend Collector)
  useEffect(() => {
    if (!simActive) return;

    const interval = setInterval(() => {
      // Create random incoming analytics request payload
      const eventType = Math.random() > 0.35 ? 'pageview' : 'custom';
      const customActions = ['Purchase Complete', 'Form Submission', 'Share Article', 'Toggle DarkMode', 'Upgrade Plan'];
      const page = PAGES[Math.floor(Math.random() * PAGES.length)];
      
      const newEvent = {
        id: `ev-sim-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        timestamp: new Date(),
        type: eventType,
        eventName: eventType === 'pageview' ? 'Page View' : customActions[Math.floor(Math.random() * customActions.length)],
        path: page,
        referrer: REFERRERS[Math.floor(Math.random() * REFERRERS.length)],
        country: COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)],
        browser: BROWSERS[Math.floor(Math.random() * BROWSERS.length)],
        device: DEVICES[Math.floor(Math.random() * DEVICES.length)],
        responseTime: Math.floor(80 + Math.random() * 380)
      };

      // Ingest event to state
      setEvents(prev => [newEvent, ...prev.slice(0, 499)]); // cap dashboard cache at 500
      setSimulatedEventsCount(prev => prev + 1);
      
      // Fluidly modulate active user sessions count
      setActiveUsers(prev => {
        const delta = Math.floor(Math.random() * 5) - 2;
        const nextVal = prev + delta;
        return nextVal > 10 ? (nextVal < 150 ? nextVal : 145) : 12;
      });

      // Performance Threshold Alert System Simulation
      if (newEvent.responseTime > 400) {
        const alertTriggered = alerts.find(a => a.id === 1 && a.active);
        if (alertTriggered) {
          const alertMsg = `Performance Threshold Tripped: ${newEvent.path} requested by ${newEvent.browser} (${newEvent.country}) latency reached ${newEvent.responseTime}ms`;
          setAlertLogs(prev => [{ id: Date.now(), timestamp: new Date(), msg: alertMsg }, ...prev.slice(0, 19)]);
          addToast("Performance Alert Triggered", "warning");
        }
      }

    }, simSpeed);

    return () => clearInterval(interval);
  }, [simActive, simSpeed, alerts]);

  // Handle Manual Custom Event Injection
  const handleTriggerSandboxEvent = () => {
    const finalEvent = {
      id: `ev-sandbox-${Date.now()}`,
      timestamp: new Date(),
      type: sandboxType,
      eventName: sandboxType === 'pageview' ? 'Page View' : sandboxCustomName,
      path: sandboxPath,
      referrer: 'Sandbox Dashboard Terminal',
      country: sandboxCountry,
      browser: sandboxBrowser,
      device: sandboxDevice,
      responseTime: Math.floor(60 + Math.random() * 100)
    };

    setEvents(prev => [finalEvent, ...prev]);
    addToast(`Successfully Ingested event: "${finalEvent.eventName}" to Server stream!`, 'success');
  };

  // Filtering System
  const filteredEvents = useMemo(() => {
    return events.filter(ev => {
      // Device filter
      if (deviceFilter !== 'All' && ev.device !== deviceFilter) return false;
      // Country filter
      if (countryFilter !== 'All' && ev.country !== countryFilter) return false;
      
      // Timeframe logic
      const now = Date.now();
      const diff = now - ev.timestamp.getTime();
      if (timeframe === '24h' && diff > 24 * 60 * 60 * 1000) return false;
      
      // Search Box filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          ev.eventName.toLowerCase().includes(query) ||
          ev.path.toLowerCase().includes(query) ||
          ev.referrer.toLowerCase().includes(query) ||
          ev.country.toLowerCase().includes(query) ||
          ev.browser.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [events, timeframe, deviceFilter, countryFilter, searchQuery]);

  // Aggregate Metrics derived from Filtered State
  const aggregatedStats = useMemo(() => {
    const totalViews = filteredEvents.filter(e => e.type === 'pageview').length;
    const totalCustom = filteredEvents.filter(e => e.type === 'custom').length;
    
    // Average response latency
    const avgLatency = filteredEvents.length > 0 
      ? Math.round(filteredEvents.reduce((acc, ev) => acc + ev.responseTime, 0) / filteredEvents.length)
      : 0;

    // Bounce Simulation calculation (mock ratio tied to events)
    const mockBounce = filteredEvents.length > 0
      ? Math.round(42 + (filteredEvents.filter(e => e.path === '/').length / filteredEvents.length) * 15)
      : 0;

    return {
      views: totalViews,
      actions: totalCustom,
      avgLatency,
      bounceRate: Math.min(100, Math.max(0, mockBounce))
    };
  }, [filteredEvents]);

  // Metrics Leaders Breakdowns
  const topBreakdowns = useMemo(() => {
    const pagesMap = {};
    const referrersMap = {};
    const countriesMap = {};
    const devicesMap = { Desktop: 0, Mobile: 0, Tablet: 0 };

    filteredEvents.forEach(ev => {
      if (ev.type === 'pageview') {
        pagesMap[ev.path] = (pagesMap[ev.path] || 0) + 1;
      }
      referrersMap[ev.referrer] = (referrersMap[ev.referrer] || 0) + 1;
      countriesMap[ev.country] = (countriesMap[ev.country] || 0) + 1;
      devicesMap[ev.device] = (devicesMap[ev.device] || 0) + 1;
    });

    const getSortedArray = (obj) => {
      return Object.entries(obj)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);
    };

    return {
      pages: getSortedArray(pagesMap),
      referrers: getSortedArray(referrersMap),
      countries: getSortedArray(countriesMap),
      devices: Object.entries(devicesMap).map(([name, count]) => ({ name, count }))
    };
  }, [filteredEvents]);

  // Dynamic SDK Tracking Snippet Generation Code
  const getEmbedSnippet = () => {
    return `<script>
  // Initialize Vitals Analytics Client SDK
  (function(v,i,t,a,l,s){
    v['VitalsObject']=l;v[l]=v[l]||function(){(v[l].q=v[l].q||[]).push(arguments)};
    s=i.createElement(t);s.async=1;s.src=a;i.getElementsByTagName(t)[0].parentNode.appendChild(s);
  })(window,document,'script','https://cdn.vitalsanalytics.sh/sdk.js','vitals');

  vitals('init', '${siteId}');
  vitals('pageview');
</script>`;
  };

  const getCustomEventSnippet = () => {
    return `// Trigger custom action analytics inside event callbacks
vitals('track', '${customEventName}', {
  category: 'Conversion',
  value: 49.99,
  currency: 'USD'
});`;
  };

  const handleCopyText = (text) => {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    setCopySuccess(true);
    addToast("Snippet successfully copied to clipboard!", "success");
    setTimeout(() => setCopySuccess(false), 2000);
  };

  // Reset local database memory to initial state
  const handleResetData = () => {
    setEvents(generateInitialEvents(150));
    setSimulatedEventsCount(0);
    addToast("Analytics database cleared and initialized to default mock values", "success");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Toast Notification Container */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map(t => (
          <div 
            key={t.id} 
            className={`px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 border text-sm transition-all duration-300 animate-slide-in ${
              t.type === 'success' 
                ? 'bg-slate-900/90 border-emerald-500/30 text-emerald-400' 
                : 'bg-slate-900/90 border-amber-500/30 text-amber-400'
            }`}
          >
            <div className={`h-2 w-2 rounded-full ${t.type === 'success' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      {/* Header Panel */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Activity className="h-5 w-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">Vitals Analytics</h1>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono font-medium">v2.5 PREVIEW</span>
            </div>
            <p className="text-xs text-slate-400">Deployable Serverless Web Analytics Engine • No Database Required</p>
          </div>
        </div>

        {/* Real-time Simulator Pill */}
        <div className="flex items-center flex-wrap gap-3">
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-xs">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${simActive ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${simActive ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
            </span>
            <span className="text-slate-300 font-mono">Stream: {simActive ? 'LIVE' : 'PAUSED'}</span>
            <button 
              onClick={() => setSimActive(!simActive)}
              className={`ml-2 px-2 py-0.5 rounded text-[10px] font-bold ${
                simActive ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-400'
              } transition-colors`}
            >
              {simActive ? 'Pause' : 'Resume'}
            </button>
          </div>

          <div className="flex items-center gap-2 bg-indigo-950/20 border border-indigo-900/30 px-3 py-1.5 rounded-lg text-xs text-indigo-300">
            <Database className="h-3.5 w-3.5 text-indigo-400" />
            <span>Local Database Store: <strong className="font-mono">{events.length}</strong> events</span>
          </div>
        </div>
      </header>

      {/* Main Structural Grid */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Left Side Navigation Menu */}
        <nav className="w-full md:w-64 border-r border-slate-900 bg-slate-950/50 p-4 space-y-2 shrink-0">
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-3 mb-2">Metrics Platform</p>
          
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
              activeTab === 'dashboard' 
                ? 'bg-gradient-to-r from-indigo-500/10 to-transparent border-l-2 border-indigo-500 text-white font-medium' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <BarChart3 className="h-4 w-4" />
              <span>Performance Hub</span>
            </div>
            <span className="text-[11px] bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-slate-400">Main</span>
          </button>

          <button 
            onClick={() => setActiveTab('livestream')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
              activeTab === 'livestream' 
                ? 'bg-gradient-to-r from-indigo-500/10 to-transparent border-l-2 border-indigo-500 text-white font-medium' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Activity className="h-4 w-4 text-emerald-400" />
              <span>Realtime Live Stream</span>
            </div>
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </button>

          <button 
            onClick={() => setActiveTab('integration')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
              activeTab === 'integration' 
                ? 'bg-gradient-to-r from-indigo-500/10 to-transparent border-l-2 border-indigo-500 text-white font-medium' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Code className="h-4 w-4 text-purple-400" />
              <span>Tracking Snippet SDK</span>
            </div>
          </button>

          <button 
            onClick={() => setActiveTab('sandbox')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
              activeTab === 'sandbox' 
                ? 'bg-gradient-to-r from-indigo-500/10 to-transparent border-l-2 border-indigo-500 text-white font-medium' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Play className="h-4 w-4 text-amber-400" />
              <span>Telemetry Sandbox</span>
            </div>
            <span className="text-[10px] text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1.5 rounded">Test</span>
          </button>

          <button 
            onClick={() => setActiveTab('reports')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
              activeTab === 'reports' 
                ? 'bg-gradient-to-r from-indigo-500/10 to-transparent border-l-2 border-indigo-500 text-white font-medium' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <FileText className="h-4 w-4 text-indigo-400" />
              <span>Report Exporter</span>
            </div>
          </button>

          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-3 pt-6 mb-2">Controls & Settings</p>

          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
              activeTab === 'settings' 
                ? 'bg-gradient-to-r from-indigo-500/10 to-transparent border-l-2 border-indigo-500 text-white font-medium' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Settings className="h-4 w-4" />
              <span>Monitoring Settings</span>
            </div>
          </button>

          <div className="pt-8 px-3">
            <div className="bg-slate-900/50 border border-slate-900 rounded-xl p-3 text-xs space-y-2">
              <p className="font-semibold text-slate-300">Deployment Type</p>
              <p className="text-[11px] text-slate-400 leading-relaxed">Runs fully client-side on custom state cache. Ready for server node integrations.</p>
              <button 
                onClick={handleResetData}
                className="w-full mt-1.5 py-1.5 rounded-md bg-slate-800 text-slate-300 hover:bg-rose-500/15 hover:text-rose-400 hover:border-rose-500/25 border border-transparent transition-colors text-[11px] font-medium"
              >
                Reset Database Memory
              </button>
            </div>
          </div>
        </nav>

        {/* Dynamic Frame Layout */}
        <main className="flex-1 p-6 overflow-y-auto space-y-6">

          {/* ========================================================== */}
          {/* TAB 1: MAIN PERFORMANCE HUB (DASHBOARD OVERVIEW)           */}
          {/* ========================================================== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Filter controls bar */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/30 border border-slate-900">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-slate-400 flex items-center gap-1.5">
                    <Filter className="h-3.5 w-3.5" /> Filter by:
                  </span>
                  
                  {/* Timeframe pill selector */}
                  <div className="inline-flex bg-slate-900 p-0.5 rounded-lg border border-slate-800">
                    <button 
                      onClick={() => setTimeframe('24h')}
                      className={`px-3 py-1 rounded-md text-xs transition-colors ${timeframe === '24h' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                      24h
                    </button>
                    <button 
                      onClick={() => setTimeframe('7d')}
                      className={`px-3 py-1 rounded-md text-xs transition-colors ${timeframe === '7d' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                      7d
                    </button>
                    <button 
                      onClick={() => setTimeframe('30d')}
                      className={`px-3 py-1 rounded-md text-xs transition-colors ${timeframe === '30d' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                      30d
                    </button>
                  </div>

                  {/* Device select */}
                  <select 
                    value={deviceFilter} 
                    onChange={(e) => setDeviceFilter(e.target.value)}
                    className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="All">All Devices</option>
                    <option value="Desktop">Desktop</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Tablet">Tablet</option>
                  </select>

                  {/* Country select */}
                  <select 
                    value={countryFilter} 
                    onChange={(e) => setCountryFilter(e.target.value)}
                    className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="All">All Regions</option>
                    {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div className="text-xs text-indigo-400/80 font-mono">
                  Showing {filteredEvents.length} active trace telemetry records
                </div>
              </div>

              {/* Stat Cards Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Active Live users Card */}
                <div className="p-4 rounded-xl bg-slate-900/20 border border-slate-900 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-400 text-xs">
                    <span>Live Traffic Session</span>
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-baseline gap-2">
                    <span className="text-3xl font-bold font-mono tracking-tight">{activeUsers}</span>
                    <span className="text-emerald-500 text-xs font-semibold flex items-center">
                      +12.4% <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="mt-2 text-[10px] text-slate-500">
                    Simulated active visitors onsite
                  </div>
                </div>

                {/* Simulated Page Views Card */}
                <div className="p-4 rounded-xl bg-slate-900/20 border border-slate-900 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-400 text-xs">
                    <span>Pageviews (Period)</span>
                    <Eye className="h-4 w-4 text-indigo-400" />
                  </div>
                  <div className="mt-2.5 flex items-baseline gap-2">
                    <span className="text-3xl font-bold font-mono tracking-tight">{aggregatedStats.views}</span>
                    <span className="text-emerald-500 text-xs font-semibold flex items-center">
                      +18.7% <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="mt-2 text-[10px] text-slate-500">
                    Aggregated hits on verified endpoints
                  </div>
                </div>

                {/* Average Client Latency */}
                <div className="p-4 rounded-xl bg-slate-900/20 border border-slate-900 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-400 text-xs">
                    <span>Avg Document Load Time</span>
                    <Clock className="h-4 w-4 text-purple-400" />
                  </div>
                  <div className="mt-2.5 flex items-baseline gap-2">
                    <span className="text-3xl font-bold font-mono tracking-tight">{aggregatedStats.avgLatency}<span className="text-sm font-normal text-slate-400 ml-1">ms</span></span>
                    <span className={`${aggregatedStats.avgLatency > 300 ? 'text-amber-400' : 'text-emerald-500'} text-xs font-semibold flex items-center`}>
                      {aggregatedStats.avgLatency > 300 ? 'Moderate' : 'Optimal'} 
                    </span>
                  </div>
                  <div className="mt-2 text-[10px] text-slate-500">
                    Network processing + script parsing latency
                  </div>
                </div>

                {/* Simulated Bounce Metrics */}
                <div className="p-4 rounded-xl bg-slate-900/20 border border-slate-900 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-400 text-xs">
                    <span>Inferred Bounce Rate</span>
                    <Clock className="h-4 w-4 text-blue-400" />
                  </div>
                  <div className="mt-2.5 flex items-baseline gap-2">
                    <span className="text-3xl font-bold font-mono tracking-tight">{aggregatedStats.bounceRate}%</span>
                    <span className="text-rose-500 text-xs font-semibold flex items-center">
                      -4.2% <ArrowDownRight className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="mt-2 text-[10px] text-slate-500">
                    Single page session exit ratio
                  </div>
                </div>

              </div>

              {/* Dynamic SVG Metrics Area Chart */}
              <div className="p-5 rounded-xl bg-slate-900/10 border border-slate-900 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-200">Traffic Ingestion Trends (Pageviews vs Visitors)</h3>
                    <p className="text-xs text-slate-400">Comparing total client payload triggers over time</p>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1.5 text-indigo-400">
                      <span className="h-2 w-2 rounded-full bg-indigo-500"></span> Pageviews
                    </span>
                    <span className="flex items-center gap-1.5 text-purple-400">
                      <span className="h-2 w-2 rounded-full bg-purple-500"></span> Unique Visitors
                    </span>
                  </div>
                </div>

                {/* SVG Graph rendering dynamic coordinates */}
                <div className="h-64 w-full relative">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 800 240" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="indigoGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
                      </linearGradient>
                      <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#a855f7" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#a855f7" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Baseline grids */}
                    <line x1="0" y1="40" x2="800" y2="40" stroke="#1e293b" strokeWidth="1" strokeDasharray="4" />
                    <line x1="0" y1="100" x2="800" y2="100" stroke="#1e293b" strokeWidth="1" strokeDasharray="4" />
                    <line x1="0" y1="160" x2="800" y2="160" stroke="#1e293b" strokeWidth="1" strokeDasharray="4" />
                    <line x1="0" y1="220" x2="800" y2="220" stroke="#1e293b" strokeWidth="1" />

                    {/* Chart Paths generation */}
                    {(() => {
                      const points = timeframe === '30d' ? historicalData : historicalData.slice(23);
                      const maxVal = Math.max(...points.map(p => p.pageviews)) * 1.1;
                      const widthBetween = 800 / (points.length - 1);
                      
                      // Map point arrays to pixel coordinates
                      const pageviewCoords = points.map((p, i) => {
                        const x = i * widthBetween;
                        const y = 220 - (p.pageviews / maxVal) * 180;
                        return { x, y };
                      });

                      const visitorCoords = points.map((p, i) => {
                        const x = i * widthBetween;
                        const y = 220 - (p.visitors / maxVal) * 180;
                        return { x, y };
                      });

                      const generateSvgPath = (coords) => 
                        coords.reduce((pathStr, pt, idx) => 
                          idx === 0 ? `M ${pt.x} ${pt.y}` : `${pathStr} L ${pt.x} ${pt.y}`
                        , '');

                      const pviewPath = generateSvgPath(pageviewCoords);
                      const visitorPath = generateSvgPath(visitorCoords);

                      const pviewArea = `${pviewPath} L ${pageviewCoords[pageviewCoords.length - 1].x} 220 L 0 220 Z`;
                      const visitorArea = `${visitorPath} L ${visitorCoords[visitorCoords.length - 1].x} 220 L 0 220 Z`;

                      return (
                        <>
                          {/* Areas */}
                          <path d={pviewArea} fill="url(#indigoGradient)" />
                          <path d={visitorArea} fill="url(#purpleGradient)" />

                          {/* Line strokes */}
                          <path d={pviewPath} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d={visitorPath} fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                          {/* Data points */}
                          {pageviewCoords.map((pt, idx) => (
                            <g key={idx} className="group cursor-pointer">
                              <circle cx={pt.x} cy={pt.y} r="4" fill="#6366f1" stroke="#0f172a" strokeWidth="1.5" />
                              <title>{points[idx].date}: {points[idx].pageviews} Views</title>
                            </g>
                          ))}
                        </>
                      );
                    })()}
                  </svg>
                </div>

                {/* X-axis indicators */}
                <div className="flex justify-between text-[11px] text-slate-500 font-mono px-1">
                  {(timeframe === '30d' ? historicalData : historicalData.slice(23)).map((p, i, arr) => {
                    // Show dates moderately to avoid overlapping
                    if (arr.length > 10 && i % 4 !== 0) return null;
                    return <span key={i}>{p.date}</span>;
                  })}
                </div>
              </div>

              {/* Conversion and Breakdown Leaderboards Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Top Landing Paths */}
                <div className="p-5 rounded-xl bg-slate-900/10 border border-slate-900 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                    <h4 className="font-semibold text-slate-300 flex items-center gap-2">
                      <Globe className="h-4 w-4 text-indigo-400" />
                      Top Pages Checked
                    </h4>
                    <span className="text-xs text-slate-400">Total Views</span>
                  </div>
                  
                  <div className="space-y-3">
                    {topBreakdowns.pages.length === 0 ? (
                      <p className="text-xs text-slate-500 py-4 text-center">No Page records within selection window</p>
                    ) : (
                      topBreakdowns.pages.map((item, index) => {
                        const maxCount = topBreakdowns.pages[0]?.count || 1;
                        const percentage = (item.count / maxCount) * 100;
                        return (
                          <div key={item.name} className="space-y-1">
                            <div className="flex justify-between items-center text-xs">
                              <span className="font-mono text-slate-300">{item.name}</span>
                              <span className="font-semibold text-slate-400">{item.count}</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full" style={{ width: `${percentage}%` }}></div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Traffic Referral Channels */}
                <div className="p-5 rounded-xl bg-slate-900/10 border border-slate-900 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                    <h4 className="font-semibold text-slate-300 flex items-center gap-2">
                      <ArrowUpRight className="h-4 w-4 text-purple-400" />
                      Acquisition Channels
                    </h4>
                    <span className="text-xs text-slate-400">Hits</span>
                  </div>

                  <div className="space-y-3">
                    {topBreakdowns.referrers.length === 0 ? (
                      <p className="text-xs text-slate-500 py-4 text-center">No Referral data simulated yet</p>
                    ) : (
                      topBreakdowns.referrers.map((item) => {
                        const maxCount = topBreakdowns.referrers[0]?.count || 1;
                        const percentage = (item.count / maxCount) * 100;
                        return (
                          <div key={item.name} className="space-y-1">
                            <div className="flex justify-between items-center text-xs">
                              <span className="text-slate-300">{item.name}</span>
                              <span className="font-semibold text-slate-400">{item.count}</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: `${percentage}%` }}></div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Device & OS Breakdowns */}
                <div className="p-5 rounded-xl bg-slate-900/10 border border-slate-900 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                    <h4 className="font-semibold text-slate-300 flex items-center gap-2">
                      <Monitor className="h-4 w-4 text-blue-400" />
                      Device Distribution
                    </h4>
                    <span className="text-xs text-slate-400">Sessions</span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-2">
                    {topBreakdowns.devices.map(device => {
                      const icons = {
                        Desktop: <Laptop className="h-5 w-5 text-indigo-400" />,
                        Mobile: <Smartphone className="h-5 w-5 text-pink-400" />,
                        Tablet: <Tablet className="h-5 w-5 text-amber-400" />
                      };
                      return (
                        <div key={device.name} className="bg-slate-900/40 border border-slate-900 rounded-xl p-3 text-center space-y-2">
                          <div className="flex justify-center">{icons[device.name] || <Monitor />}</div>
                          <p className="text-[11px] font-medium text-slate-400">{device.name}</p>
                          <p className="text-sm font-bold font-mono">{device.count}</p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Top Countries Map Box */}
                  <div className="bg-slate-900/20 border border-slate-900 rounded-xl p-3 space-y-2">
                    <p className="text-xs font-semibold text-slate-300">Geographic Heatmap (Sample Density)</p>
                    <div className="flex gap-2 flex-wrap">
                      {topBreakdowns.countries.map(c => (
                        <span key={c.name} className="text-[11px] bg-slate-900 px-2 py-1 rounded-md border border-slate-800 text-slate-300 font-mono">
                          🌍 {c.name}: <strong className="text-white">{c.count}</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 2: LIVE STREAM EVENTS LOG                             */}
          {/* ========================================================== */}
          {activeTab === 'livestream' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Activity className="h-5 w-5 text-emerald-400 animate-pulse" />
                    Realtime Telemetry Firehose
                  </h2>
                  <p className="text-xs text-slate-400">Showing trace payload packets hitting the collector API endpoints in real-time</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="text-xs bg-slate-900 border border-slate-800 rounded-lg p-2 flex items-center gap-2">
                    <span className="text-slate-400">Sim Ingestion Speed:</span>
                    <select 
                      value={simSpeed} 
                      onChange={(e) => setSimSpeed(Number(e.target.value))}
                      className="bg-slate-950 text-emerald-400 border-none font-mono text-xs focus:ring-0 cursor-pointer"
                    >
                      <option value="1000">Fast (1s)</option>
                      <option value="3000">Normal (3s)</option>
                      <option value="6000">Slow (6s)</option>
                    </select>
                  </div>
                  
                  <button 
                    onClick={() => setEvents([])}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs text-slate-300 rounded-lg transition-colors"
                  >
                    Clear Feed
                  </button>
                </div>
              </div>

              {/* Event counter grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900/20 border border-slate-900 p-4 rounded-xl flex items-center gap-3">
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Simulated API Ingests</p>
                    <p className="text-xl font-bold font-mono">{simulatedEventsCount}</p>
                  </div>
                </div>

                <div className="bg-slate-900/20 border border-slate-900 p-4 rounded-xl flex items-center gap-3">
                  <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400">
                    <Eye className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Total Buffer Pool</p>
                    <p className="text-xl font-bold font-mono text-indigo-400">{events.length}</p>
                  </div>
                </div>

                <div className="bg-slate-900/20 border border-slate-900 p-4 rounded-xl flex items-center gap-3">
                  <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg text-purple-400">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Parser Status</p>
                    <p className="text-xl font-bold text-slate-200">Active (Offline-Safe)</p>
                  </div>
                </div>
              </div>

              {/* Ingestion Stream Output */}
              <div className="bg-slate-900/10 border border-slate-900 rounded-xl overflow-hidden">
                <div className="p-4 bg-slate-900/30 border-b border-slate-900 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono">Payload Stream Log (Realtime JSON Parse)</span>
                  <span className="flex items-center gap-2 text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span> Logging Ingests
                  </span>
                </div>

                <div className="divide-y divide-slate-900 max-h-[420px] overflow-y-auto font-mono text-xs">
                  {events.length === 0 ? (
                    <div className="p-8 text-center text-slate-500">
                      No ingestion packets currently passing through pipeline. Use Sandbox to trigger events manually!
                    </div>
                  ) : (
                    events.map((ev) => (
                      <div key={ev.id} className="p-3 hover:bg-slate-900/30 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <div className="flex items-start gap-2">
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 shrink-0">
                            {ev.timestamp.toLocaleTimeString()}
                          </span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 font-semibold ${
                            ev.type === 'pageview' ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-400' : 'bg-purple-500/10 border border-purple-500/20 text-purple-400'
                          }`}>
                            {ev.type === 'pageview' ? 'PAGEVIEW' : 'EVENT'}
                          </span>
                          <div className="truncate">
                            <span className="text-white font-semibold">{ev.eventName}</span>
                            <span className="text-slate-500 ml-2">→</span>
                            <span className="text-indigo-300 ml-2">{ev.path}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap md:flex-nowrap">
                          <span className="text-[10px] text-slate-400 border border-slate-800 px-1 rounded bg-slate-950">
                            {ev.referrer}
                          </span>
                          <span className="text-[11px] text-slate-300">
                            💻 {ev.browser} ({ev.device})
                          </span>
                          <span className="text-[11px] text-amber-300 font-bold bg-amber-500/5 px-1.5 py-0.5 rounded border border-amber-500/10">
                            {ev.responseTime}ms
                          </span>
                          <span className="text-[11px] text-slate-400">
                            🇺🇸 {ev.country}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 3: CODE SNIPPETS AND INTEGRATION SDK                   */}
          {/* ========================================================== */}
          {activeTab === 'integration' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Code className="h-5 w-5 text-purple-400" />
                  Integration & SDK Installation
                </h2>
                <p className="text-xs text-slate-400">Embed these client tracking wrappers inside your web files for complete event telemetry</p>
              </div>

              {/* Configuration panel */}
              <div className="bg-slate-900/20 border border-slate-900 p-4 rounded-xl space-y-4">
                <h3 className="text-sm font-semibold text-slate-300">Configure Platform Client Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400">Assigned Platform Site-ID Token</label>
                    <input 
                      type="text" 
                      value={siteId}
                      onChange={(e) => setSiteId(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2 text-xs text-indigo-400 font-mono focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400">Test Trigger Custom Track Action</label>
                    <input 
                      type="text" 
                      value={customEventName}
                      onChange={(e) => setCustomEventName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-2 text-xs text-indigo-400 font-mono focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Core integration snippets */}
              <div className="space-y-4">
                {/* 1. Global tag */}
                <div className="bg-slate-900/10 border border-slate-900 rounded-xl overflow-hidden">
                  <div className="p-3 bg-slate-900/30 border-b border-slate-900 flex items-center justify-between text-xs text-slate-300">
                    <span className="font-semibold flex items-center gap-2">
                      <span className="h-5 w-5 rounded bg-indigo-500/10 text-indigo-400 flex items-center justify-center text-[10px]">1</span>
                      Global HTML Analytics Script Tag (Paste into your header)
                    </span>
                    <button 
                      onClick={() => handleCopyText(getEmbedSnippet())}
                      className="text-[11px] bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-2 py-1 rounded flex items-center gap-1 transition-colors"
                    >
                      {copySuccess ? <Check className="h-3.5 w-3.5" /> : 'Copy Tag'}
                    </button>
                  </div>
                  <pre className="p-4 bg-slate-950/80 overflow-x-auto text-xs font-mono text-emerald-400 leading-relaxed select-all">
                    {getEmbedSnippet()}
                  </pre>
                </div>

                {/* 2. Custom action triggering */}
                <div className="bg-slate-900/10 border border-slate-900 rounded-xl overflow-hidden">
                  <div className="p-3 bg-slate-900/30 border-b border-slate-900 flex items-center justify-between text-xs text-slate-300">
                    <span className="font-semibold flex items-center gap-2">
                      <span className="h-5 w-5 rounded bg-purple-500/10 text-purple-400 flex items-center justify-center text-[10px]">2</span>
                      Trigger Custom Telemetry Actions in React / JS
                    </span>
                    <button 
                      onClick={() => handleCopyText(getCustomEventSnippet())}
                      className="text-[11px] bg-purple-600 hover:bg-purple-700 text-white font-medium px-2 py-1 rounded flex items-center gap-1 transition-colors"
                    >
                      Copy Event Wrapper
                    </button>
                  </div>
                  <pre className="p-4 bg-slate-950/80 overflow-x-auto text-xs font-mono text-pink-400 leading-relaxed select-all">
                    {getCustomEventSnippet()}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 4: TELEMETRY SANDBOX PLAYGROUND                        */}
          {/* ========================================================== */}
          {activeTab === 'sandbox' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Play className="h-5 w-5 text-amber-400 animate-spin-slow" />
                  Collector Endpoint Sandbox
                </h2>
                <p className="text-xs text-slate-400">Trigger manual event payloads to simulate tracking calls from any country, device, or page</p>
              </div>

              {/* Interactive controller interface */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Manual form input */}
                <div className="bg-slate-900/20 border border-slate-900 p-5 rounded-xl space-y-4">
                  <h3 className="font-semibold text-slate-300 border-b border-slate-900 pb-2">Simulate Tracking Request</h3>
                  
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      {/* Metric class type */}
                      <div className="space-y-1">
                        <label className="text-xs text-slate-400">Telemetry Payload Type</label>
                        <select 
                          value={sandboxType}
                          onChange={(e) => setSandboxType(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none"
                        >
                          <option value="pageview">Page View</option>
                          <option value="custom">Custom Track Event</option>
                        </select>
                      </div>

                      {/* Targeted Site Page */}
                      <div className="space-y-1">
                        <label className="text-xs text-slate-400">Simulated Target Page</label>
                        <select 
                          value={sandboxPath}
                          onChange={(e) => setSandboxPath(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none"
                        >
                          {PAGES.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                      </div>
                    </div>

                    {/* Conditional input for Custom Event Action naming */}
                    {sandboxType === 'custom' && (
                      <div className="space-y-1">
                        <label className="text-xs text-slate-400">Telemetry Event Label Action</label>
                        <input 
                          type="text" 
                          value={sandboxCustomName}
                          onChange={(e) => setSandboxCustomName(e.target.value)}
                          placeholder="e.g. Upgrade Submit Clicked"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-3 gap-3">
                      {/* Simulated OS Browser */}
                      <div className="space-y-1">
                        <label className="text-xs text-slate-400">Simulator Browser</label>
                        <select 
                          value={sandboxBrowser}
                          onChange={(e) => setSandboxBrowser(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none"
                        >
                          {BROWSERS.map(b => <option key={b} value={b}>{b}</option>)}
                        </select>
                      </div>

                      {/* Device viewport simulation */}
                      <div className="space-y-1">
                        <label className="text-xs text-slate-400">Device Class</label>
                        <select 
                          value={sandboxDevice}
                          onChange={(e) => setSandboxDevice(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none"
                        >
                          {DEVICES.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                      </div>

                      {/* Origin Geo IP */}
                      <div className="space-y-1">
                        <label className="text-xs text-slate-400">Origin Geo IP</label>
                        <select 
                          value={sandboxCountry}
                          onChange={(e) => setSandboxCountry(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none"
                        >
                          {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>

                    <button 
                      onClick={handleTriggerSandboxEvent}
                      className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs px-4 py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Zap className="h-4 w-4" />
                      Dispatch Ingest Event Packet
                    </button>
                  </div>
                </div>

                {/* Simulated Telemetry Log Visualizer Block */}
                <div className="bg-slate-900/10 border border-slate-900 rounded-xl overflow-hidden flex flex-col justify-between">
                  <div className="p-4 bg-slate-900/30 border-b border-slate-900 flex items-center justify-between text-xs text-slate-300">
                    <span className="font-semibold">Developer API Tracer Visualizer</span>
                    <span className="font-mono text-emerald-400">POST /api/v1/event</span>
                  </div>
                  
                  <div className="p-5 font-mono text-xs text-indigo-300 leading-relaxed flex-1 bg-slate-950 overflow-auto max-h-[220px]">
                    <span className="text-slate-500">// Simulated Tracking Payload dispatching to collector</span>
                    <br />
                    <span className="text-slate-400">const payload = </span>{JSON.stringify({
                      site_id: siteId,
                      payload_type: sandboxType,
                      event_name: sandboxType === 'pageview' ? 'Page View' : sandboxCustomName,
                      target_url: `https://vitalsanalytics.sh${sandboxPath}`,
                      metadata: {
                        geo_country: sandboxCountry,
                        agent_browser: sandboxBrowser,
                        device_viewport: sandboxDevice,
                        timestamp: new Date().toISOString()
                      }
                    }, null, 2)}
                  </div>
                  
                  <div className="p-3 bg-slate-900/20 border-t border-slate-900 text-slate-400 text-[11px]">
                    Note: Clicking dispatch mimics standard fetch requests directed toward our CDN collectors.
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 5: REPORT EXPORTER TABLE FILTER                        */}
          {/* ========================================================== */}
          {activeTab === 'reports' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <FileText className="h-5 w-5 text-indigo-400" />
                    Report Builder & Data Exporter
                  </h2>
                  <p className="text-xs text-slate-400">Construct custom tabular datasets and run offline mock JSON exports</p>
                </div>

                {/* Simulated exports buttons */}
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => {
                      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredEvents, null, 2));
                      const downloadAnchor = document.createElement('a');
                      downloadAnchor.setAttribute("href",     dataStr);
                      downloadAnchor.setAttribute("download", `vitals-report-${Date.now()}.json`);
                      document.body.appendChild(downloadAnchor);
                      downloadAnchor.click();
                      downloadAnchor.remove();
                      addToast("Telemetry JSON File Export initiated!", "success");
                    }}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs text-indigo-400 rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export as JSON
                  </button>

                  <button 
                    onClick={() => {
                      const headers = ["Timestamp", "Type", "Event Name", "Path", "Referrer", "Browser", "Device", "Response Time", "Country"];
                      const rows = filteredEvents.map(e => [
                        e.timestamp.toISOString(),
                        e.type,
                        `"${e.eventName}"`,
                        e.path,
                        e.referrer,
                        e.browser,
                        e.device,
                        e.responseTime,
                        e.country
                      ]);
                      const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
                      const downloadAnchor = document.createElement('a');
                      downloadAnchor.setAttribute("href",     csvContent);
                      downloadAnchor.setAttribute("download", `vitals-report-${Date.now()}.csv`);
                      document.body.appendChild(downloadAnchor);
                      downloadAnchor.click();
                      downloadAnchor.remove();
                      addToast("Telemetry CSV File Export initiated!", "success");
                    }}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-xs text-white rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export as CSV
                  </button>
                </div>
              </div>

              {/* Data search query controller */}
              <div className="bg-slate-900/20 border border-slate-900 p-4 rounded-xl flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                  <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
                    <Search className="h-4 w-4" />
                  </span>
                  <input 
                    type="text" 
                    placeholder="Search logs by path, event label, country, browser..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 text-xs text-slate-200 rounded-lg pl-10 pr-4 py-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                  <select 
                    value={timeframe} 
                    onChange={(e) => setTimeframe(e.target.value)}
                    className="bg-slate-950 border border-slate-850 text-slate-300 text-xs rounded-lg px-2.5 py-2 w-full md:w-44 focus:outline-none"
                  >
                    <option value="24h">Last 24 Hours</option>
                    <option value="7d">Last 7 Days</option>
                    <option value="30d">Last 30 Days</option>
                  </select>
                </div>
              </div>

              {/* Aggregated results table */}
              <div className="bg-slate-900/10 border border-slate-900 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-900/40 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-900">
                        <th className="p-3">Ingest Time</th>
                        <th className="p-3">Type</th>
                        <th className="p-3">Event Action Name</th>
                        <th className="p-3">Page Endpoint</th>
                        <th className="p-3">Referrer</th>
                        <th className="p-3">Platform Agent</th>
                        <th className="p-3">Latency</th>
                        <th className="p-3 text-right">Geo Region</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900">
                      {filteredEvents.length === 0 ? (
                        <tr>
                          <td colSpan="8" className="p-8 text-center text-slate-500 font-mono">
                            No telemetry events matching selected filters. Use sandbox to add more records!
                          </td>
                        </tr>
                      ) : (
                        filteredEvents.map((ev) => (
                          <tr key={ev.id} className="hover:bg-slate-900/20 font-mono transition-colors text-slate-300">
                            <td className="p-3 text-[11px] text-slate-500">
                              {ev.timestamp.toLocaleString()}
                            </td>
                            <td className="p-3">
                              <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                                ev.type === 'pageview' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-purple-500/10 text-purple-400'
                              }`}>
                                {ev.type.toUpperCase()}
                              </span>
                            </td>
                            <td className="p-3 font-semibold text-white">
                              {ev.eventName}
                            </td>
                            <td className="p-3 text-indigo-300">
                              {ev.path}
                            </td>
                            <td className="p-3 text-slate-400">
                              {ev.referrer}
                            </td>
                            <td className="p-3 text-slate-400">
                              {ev.browser} ({ev.device})
                            </td>
                            <td className="p-3">
                              <span className={`${ev.responseTime > 300 ? 'text-amber-400 font-bold' : 'text-slate-300'}`}>
                                {ev.responseTime}ms
                              </span>
                            </td>
                            <td className="p-3 text-right font-bold text-indigo-400">
                              {ev.country}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 6: SETTINGS AND PLATFORM CONFIG                       */}
          {/* ========================================================== */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Telemetry Configurations
                </h2>
                <p className="text-xs text-slate-400">Modify dynamic platform latency alarms and tracking rulesets</p>
              </div>

              {/* Latency alarm thresholds */}
              <div className="bg-slate-900/20 border border-slate-900 p-5 rounded-xl space-y-4">
                <h3 className="font-semibold text-slate-300 border-b border-slate-900 pb-2">Active Alarm Rules (Realtime Engine Alerts)</h3>
                
                <div className="space-y-4">
                  {alerts.map(a => (
                    <div key={a.id} className="flex items-center justify-between p-3 bg-slate-900/30 border border-slate-900 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className={`h-2.5 w-2.5 rounded-full ${a.type === 'critical' ? 'bg-rose-500' : 'bg-amber-500'}`} />
                        <div>
                          <p className="text-xs font-semibold text-slate-200">{a.metric}</p>
                          <p className="text-[10px] text-slate-400">Triggers alert when latency climbs {a.threshold}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] px-2 py-0.5 rounded ${
                          a.active ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {a.active ? 'Monitoring Active' : 'Suspended'}
                        </span>
                        
                        <button 
                          onClick={() => {
                            setAlerts(prev => prev.map(item => item.id === a.id ? { ...item, active: !item.active } : item));
                            addToast(`Alert ${a.active ? 'disabled' : 'enabled'}!`, 'success');
                          }}
                          className="px-2 py-1 text-[11px] bg-slate-950 hover:bg-slate-900 border border-slate-850 rounded text-slate-300 font-mono"
                        >
                          Toggle Rule
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Alert logs output feed */}
              <div className="bg-slate-900/10 border border-slate-900 rounded-xl overflow-hidden">
                <div className="p-4 bg-slate-900/30 border-b border-slate-900 text-xs font-semibold text-slate-300">
                  Tripped System Incidents Logs (Performance Monitors)
                </div>

                <div className="p-4 space-y-3 font-mono text-xs max-h-[220px] overflow-y-auto">
                  {alertLogs.length === 0 ? (
                    <p className="text-center text-slate-500 py-4">No alarms tripped during this simulation sequence.</p>
                  ) : (
                    alertLogs.map((log) => (
                      <div key={log.id} className="text-rose-400 flex items-start gap-2 border-l-2 border-rose-500 pl-3">
                        <span className="text-slate-500 text-[10px] shrink-0">[{log.timestamp.toLocaleTimeString()}]</span>
                        <span>{log.msg}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Persistent platform status bar */}
      <footer className="border-t border-slate-900 bg-slate-950 p-4 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-mono gap-3">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse" />
          <span>Vitals Edge Collector Node: <strong>v-us-east.vitalsanalytics.sh</strong></span>
        </div>
        <div>
          <span>Local Simulation Thread • Sandboxed Environment Core</span>
        </div>
      </footer>
    </div>
  );
}