import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  Bus,
  CheckCircle2,
  Clock,
  Compass,
  Filter,
  LogOut,
  MapPin,
  PhoneCall,
  Plus,
  RefreshCw,
  Search,
  Share2,
  ShieldAlert,
  Ticket,
  Users,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Login from "./login";
import VizagSatelliteMap from "./VizagSatelliteMap";

const API_BASE = "http://127.0.0.1:8000/api";

const ROUTE_BRANDING = {
  "10K": { bg: "bg-emerald-600", tag: "Beach Express" },
  "900K": { bg: "bg-blue-600", tag: "Coastal Metro" },
  "400N": { bg: "bg-indigo-600", tag: "Industrial Line" },
  "28A": { bg: "bg-amber-600", tag: "Temple Link" },
  "38": { bg: "bg-sky-600", tag: "IT Corridor" },
  "60R": { bg: "bg-teal-600", tag: "Shoreline" },
  "111": { bg: "bg-rose-600", tag: "Highway Express" },
  "52V": { bg: "bg-slate-700", tag: "Station Shuttle" },
};

const VIZAG_STOPS = {
  "10K": ["RTC Complex", "Jagadamba", "Collector Office", "RK Beach"],
  "900K": ["RTC Complex", "MVP Colony", "Rushikonda", "Bheemili"],
  "400N": ["RTC Complex", "NAD Junction", "BHPV", "Gajuwaka"],
  "28A": ["MVP Colony", "Maddilapalem", "Gopalapatnam", "Simhachalam"],
  "38": ["Dwaraka Nagar", "MVP Colony", "Endada", "Rushikonda"],
  "60R": ["RK Beach", "Tenneti Park", "Rushikonda", "Madhurawada"],
  "111": ["Kurmannapalem", "Lankelapalem", "Aganampudi", "Anakapalle"],
  "52V": ["Vizag Station", "Kancharapalem", "NAD Junction", "Pendurthi"],
};

const EMERGENCY_NUMBERS = [
  { name: "Police Emergency", num: "100", desc: "Immediate assistance" },
  { name: "Women Safety Helpline", num: "181", desc: "24/7 rapid support" },
  { name: "Ambulance / Medical", num: "108", desc: "Emergency medical aid" },
  { name: "APSRTC Vizag Helpline", num: "1800-599-4567", desc: "Transit support" },
];

function getStops(route) {
  if (!route) return ["Start", "Midway", "City Center", "Destination"];
  return VIZAG_STOPS[route.route_number] || [route.source, route.destination];
}

function getCrowdInfo(demand = 50, buses = 1) {
  const cap = Math.max(1, buses) * 45;
  const fill = Math.min(100, Math.round((demand / cap) * 100));
  if (demand >= 130) {
    return {
      label: "Very Crowded",
      badge: "bg-red-50 text-red-700 border border-red-200",
      barColor: "#DC2626",
      waitMins: 4,
      fill,
      level: "high",
    };
  }
  if (demand >= 75) {
    return {
      label: "Getting Busy",
      badge: "bg-amber-50 text-amber-800 border border-amber-200",
      barColor: "#F59E0B",
      waitMins: 7,
      fill,
      level: "medium",
    };
  }
  return {
    label: "Seats Available",
    badge: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    barColor: "#059669",
    waitMins: 10,
    fill,
    level: "low",
  };
}

function BusLogoBadge({ routeNumber, size = "md" }) {
  const brand = ROUTE_BRANDING[routeNumber] || { bg: "bg-slate-700", tag: "City Bus" };
  const dims = size === "sm" ? "px-2 py-1 text-[11px] gap-1" : "px-2.5 py-1.5 text-xs gap-1.5";
  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg font-bold text-white shadow-sm shrink-0 ${brand.bg} ${dims}`}
      title={`${routeNumber} — ${brand.tag}`}
    >
      <Bus className={size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5"} />
      <span>{routeNumber}</span>
    </span>
  );
}

function HighlightText({ text = "", query = "" }) {
  if (!query.trim()) return <span>{text}</span>;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  const parts = String(text).split(regex);
  return (
    <span>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark key={i} className="bg-amber-200 text-slate-900 rounded px-0.5">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-5 animate-pulse">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 rounded-xl bg-slate-200/80" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="h-72 rounded-xl bg-slate-200/80" />
        <div className="h-72 rounded-xl bg-slate-200/80" />
      </div>
    </div>
  );
}

function KpiCard({ label, value, sub, icon: Icon, accent }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-start justify-between">
      <div>
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <p className="text-2xl font-extrabold text-slate-900 mt-1">{value}</p>
        <p className="text-[11px] text-slate-400 mt-1">{sub}</p>
      </div>
      <div className="p-2.5 rounded-lg bg-[#F8F9FA] border border-slate-100">
        <Icon className={`w-5 h-5 ${accent}`} />
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [viewMode, setViewMode] = useState("analytics");
  const [routes, setRoutes] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [backendOnline, setBackendOnline] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [crowdFilter, setCrowdFilter] = useState("all");
  const [selectedRouteId, setSelectedRouteId] = useState(null);
  const [busStopIndex, setBusStopIndex] = useState(0);
  const [dispatched, setDispatched] = useState({});
  const [toast, setToast] = useState("");

  // SOS state
  const [showSOS, setShowSOS] = useState(false);
  const [sosAlertSent, setSosAlertSent] = useState(false);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newRoute, setNewRoute] = useState({
    route_number: "",
    source: "",
    destination: "",
    total_distance: "12.0",
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [rRes, pRes] = await Promise.all([
        fetch(`${API_BASE}/routes/`),
        fetch(`${API_BASE}/predictions/`),
      ]);
      if (!rRes.ok || !pRes.ok) throw new Error("API error");
      const rData = await rRes.json();
      const pData = await pRes.json();
      setRoutes(rData);
      setPredictions(pData);
      setBackendOnline(true);
      if (rData.length > 0 && !selectedRouteId) {
        setSelectedRouteId(rData[0].id);
      }
    } catch {
      setBackendOnline(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const latestByRoute = useMemo(() => {
    const map = {};
    for (const p of predictions) {
      if (!map[p.route]) map[p.route] = p;
    }
    return map;
  }, [predictions]);

  const enrichedRoutes = useMemo(() => {
    return routes.map((r) => {
      const pred = latestByRoute[r.id];
      const demand = pred ? Math.round(Number(pred.predicted_demand)) : 45;
      const buses = pred ? Number(pred.recommended_buses) : 1;
      const crowd = getCrowdInfo(demand, buses);
      const brand = ROUTE_BRANDING[r.route_number] || { bg: "bg-slate-700", tag: "City Bus" };
      return { ...r, demand, buses, crowd, brand };
    });
  }, [routes, latestByRoute]);

  const filteredRoutes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedRoutes.filter((r) => {
      const matchesSearch =
        !q ||
        r.route_number.toLowerCase().includes(q) ||
        r.source.toLowerCase().includes(q) ||
        r.destination.toLowerCase().includes(q) ||
        r.brand.tag.toLowerCase().includes(q);
      const matchesCrowd = crowdFilter === "all" || r.crowd.level === crowdFilter;
      return matchesSearch && matchesCrowd;
    });
  }, [enrichedRoutes, searchQuery, crowdFilter]);

  const selectedRoute = useMemo(
    () =>
      enrichedRoutes.find((r) => r.id === selectedRouteId) ||
      filteredRoutes[0] ||
      enrichedRoutes[0] ||
      null,
    [enrichedRoutes, filteredRoutes, selectedRouteId]
  );

  const stops = useMemo(() => getStops(selectedRoute), [selectedRoute]);

  useEffect(() => {
    setBusStopIndex(0);
    if (stops.length < 2) return;
    const t = setInterval(() => {
      setBusStopIndex((prev) => (prev + 1) % stops.length);
    }, 4500);
    return () => clearInterval(t);
  }, [selectedRouteId, stops.length]);

  const horizontalBarData = useMemo(
    () =>
      [...filteredRoutes]
        .sort((a, b) => b.demand - a.demand)
        .map((r) => ({
          id: r.id,
          name: `${r.route_number} • ${r.destination}`,
          route_number: r.route_number,
          riders: r.demand,
          color: r.crowd.barColor,
        })),
    [filteredRoutes]
  );

  const trendData = useMemo(() => {
    return [...predictions]
      .slice(0, 12)
      .reverse()
      .map((p, idx) => ({
        time: p.created_at
          ? new Date(p.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
          : `#${idx + 1}`,
        riders: Math.round(Number(p.predicted_demand || 0)),
      }));
  }, [predictions]);

  const totalRiders = filteredRoutes.reduce((s, r) => s + r.demand, 0);
  const totalBuses = filteredRoutes.reduce((s, r) => s + r.buses, 0);
  const overcrowdedCount = filteredRoutes.filter((r) => r.crowd.level === "high").length;

  const hasActiveFilters = searchQuery.trim() !== "" || crowdFilter !== "all";
  const clearAllFilters = () => {
    setSearchQuery("");
    setCrowdFilter("all");
  };

  const handleRefreshRoute = async (routeId) => {
    if (!routeId) return;
    try {
      await fetch(`${API_BASE}/sensor/simulate/${routeId}/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ temperature: 29, rainfall: 2, traffic_level: 7 }),
      });
      await fetch(`${API_BASE}/predict/${routeId}/`, { method: "POST" });
      await loadData();
      showToast("Live forecast updated.");
    } catch {
      showToast("Server offline — start Django backend.");
    }
  };

  const handleAddRoute = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/routes/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRoute),
      });
      if (!res.ok) throw new Error("Failed");
      const added = await res.json();
      setNewRoute({ route_number: "", source: "", destination: "", total_distance: "12.0" });
      setShowAddForm(false);
      await loadData();
      setSelectedRouteId(added.id);
      showToast(`Added route ${added.route_number}`);
    } catch {
      showToast("Could not add route (check duplicate code).");
    }
  };

  if (!user) {
    return (
      <Login
        onLogin={(loggedInUser) => {
          setUser(loggedInUser);
          setViewMode(loggedInUser.role === "operator" ? "analytics" : "passenger");
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900 font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-5 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <Bus className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-slate-900 leading-none">
                BUS MITRA AI
              </h1>
              <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    backendOnline ? "bg-emerald-500" : "bg-red-500"
                  }`}
                />
                Visakhapatnam Transit • {backendOnline ? "Live" : "Offline"}
              </p>
            </div>
          </div>

          <div className="relative flex-1 max-w-md min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
            <input
              value={searchQuery}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Search bus number, area, or service..."
              className="w-full rounded-xl bg-[#F8F9FA] border border-slate-200 pl-10 pr-8 py-2 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-emerald-600 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {showSuggestions && searchQuery.trim() && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden z-40">
                {filteredRoutes.length === 0 ? (
                  <div className="p-3 text-xs text-slate-500 text-center">
                    No matching routes for &quot;{searchQuery}&quot;
                  </div>
                ) : (
                  filteredRoutes.slice(0, 5).map((r) => (
                    <button
                      key={r.id}
                      onMouseDown={() => {
                        setSelectedRouteId(r.id);
                        setSearchQuery(r.route_number);
                        setShowSuggestions(false);
                      }}
                      className="w-full px-3.5 py-2.5 flex items-center justify-between hover:bg-slate-50 text-left border-b border-slate-100 last:border-0"
                    >
                      <div className="flex items-center gap-2.5">
                        <BusLogoBadge routeNumber={r.route_number} size="sm" />
                        <div>
                          <div className="text-xs font-semibold text-slate-800">
                            <HighlightText text={`${r.source} → ${r.destination}`} query={searchQuery} />
                          </div>
                          <div className="text-[10px] text-slate-500">
                            <HighlightText text={r.brand.tag} query={searchQuery} />
                          </div>
                        </div>
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${r.crowd.badge}`}>
                        {r.crowd.label}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-slate-100 border border-slate-200 rounded-lg p-0.5 flex text-xs">
              <button
                onClick={() => setViewMode("analytics")}
                className={`px-3 py-1.5 rounded-md font-semibold flex items-center gap-1.5 transition ${
                  viewMode === "analytics"
                    ? "bg-white text-emerald-700 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" /> Analytics
              </button>
              <button
                onClick={() => setViewMode("passenger")}
                className={`px-3 py-1.5 rounded-md font-semibold flex items-center gap-1.5 transition ${
                  viewMode === "passenger"
                    ? "bg-white text-blue-700 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Compass className="w-3.5 h-3.5" /> Live Map
              </button>
            </div>

            {/* SOS Emergency Button inside the App Dashboard */}
            <button
              onClick={() => {
                setShowSOS(true);
                setSosAlertSent(false);
              }}
              title="SOS Emergency Help"
              className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
            >
              <ShieldAlert className="w-3.5 h-3.5" /> SOS
            </button>

            <button
              onClick={() => setUser(null)}
              title="Logout"
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-6 space-y-5">
        {toast && (
          <div className="px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            {toast}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5" /> Crowd Filter:
            </span>
            {[
              { id: "all", label: "All Routes" },
              { id: "high", label: "Very Crowded" },
              { id: "medium", label: "Getting Busy" },
              { id: "low", label: "Seats Available" },
            ].map((chip) => (
              <button
                key={chip.id}
                onClick={() => setCrowdFilter(chip.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                  crowdFilter === chip.id
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                }`}
              >
                {chip.label}
              </button>
            ))}

            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="ml-1 px-2.5 py-1 rounded-full text-xs font-semibold text-red-600 hover:bg-red-50 flex items-center gap-1"
              >
                Clear All <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <button
            onClick={() => setShowAddForm((p) => !p)}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" /> Add Route
          </button>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleAddRoute}
            className="bg-white rounded-xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-5 gap-3"
          >
            <input
              required
              placeholder="Bus No. (e.g. 900K)"
              value={newRoute.route_number}
              onChange={(e) => setNewRoute({ ...newRoute, route_number: e.target.value })}
              className="rounded-lg bg-[#F8F9FA] border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="From (RTC Complex)"
              value={newRoute.source}
              onChange={(e) => setNewRoute({ ...newRoute, source: e.target.value })}
              className="rounded-lg bg-[#F8F9FA] border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="To (Rushikonda)"
              value={newRoute.destination}
              onChange={(e) => setNewRoute({ ...newRoute, destination: e.target.value })}
              className="rounded-lg bg-[#F8F9FA] border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="number"
              step="0.1"
              placeholder="Distance (km)"
              value={newRoute.total_distance}
              onChange={(e) => setNewRoute({ ...newRoute, total_distance: e.target.value })}
              className="rounded-lg bg-[#F8F9FA] border border-slate-200 px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-2"
            >
              Save Route
            </button>
          </form>
        )}

        {loading ? (
          <DashboardSkeleton />
        ) : filteredRoutes.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              No matching bus routes found{searchQuery ? ` for "${searchQuery}"` : ""}
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try searching for a different Visakhapatnam area or clear your active filters.
            </p>
            <button
              onClick={clearAllFilters}
              className="mt-2 px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
            >
              Clear All Filters
            </button>
          </div>
        ) : viewMode === "analytics" ? (
          <div className="space-y-5">
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <KpiCard label="Active Bus Routes" value={filteredRoutes.length} sub="Filtered selection" icon={Bus} accent="text-emerald-600" />
              <KpiCard label="Expected Riders / Hr" value={totalRiders} sub="Across shown routes" icon={Users} accent="text-blue-600" />
              <KpiCard label="Buses Recommended" value={totalBuses} sub="45 seats per bus" icon={Clock} accent="text-slate-700" />
              <KpiCard
                label="Overcrowded Alerts"
                value={overcrowdedCount}
                sub={overcrowdedCount ? "Action needed" : "Running smoothly"}
                icon={AlertTriangle}
                accent={overcrowdedCount ? "text-red-600" : "text-emerald-600"}
              />
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="mb-4">
                  <h2 className="text-sm font-bold text-slate-900">Demand by Bus Route</h2>
                  <p className="text-[11px] text-slate-500">Click any bar to cross-filter &amp; inspect</p>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={horizontalBarData} layout="vertical" margin={{ top: 0, right: 20, left: 10, bottom: 0 }}>
                      <XAxis type="number" hide />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={130}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11, fill: "#334155" }}
                      />
                      <Tooltip cursor={{ fill: "#F1F5F9" }} contentStyle={{ borderRadius: 10, borderColor: "#E2E8F0", fontSize: 12 }} />
                      <Bar dataKey="riders" name="Expected Riders" radius={[0, 6, 6, 0]} onClick={(entry) => setSelectedRouteId(entry.id)} className="cursor-pointer">
                        {horizontalBarData.map((entry) => (
                          <Cell key={entry.id} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="mb-4">
                  <h2 className="text-sm font-bold text-slate-900">Hourly Rider Demand Trend</h2>
                  <p className="text-[11px] text-slate-500">Recent forecasts over time</p>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                      <defs>
                        <linearGradient id="riderGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#059669" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                      <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748B" }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748B" }} />
                      <Tooltip contentStyle={{ borderRadius: 10, borderColor: "#E2E8F0", fontSize: 12 }} />
                      <Area type="monotone" dataKey="riders" name="Expected Riders" stroke="#059669" strokeWidth={2.5} fill="url(#riderGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">Route Breakdown Matrix</h2>
                <span className="text-[11px] text-slate-500">{filteredRoutes.length} routes shown</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-[11px] uppercase text-slate-500 bg-[#F8F9FA] border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-5">Bus Logo</th>
                      <th className="py-3 px-5">Route Corridor</th>
                      <th className="py-3 px-5">Crowd Status</th>
                      <th className="py-3 px-5">Expected Riders</th>
                      <th className="py-3 px-5">Seats Filled</th>
                      <th className="py-3 px-5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRoutes.map((r) => (
                      <tr
                        key={r.id}
                        onClick={() => setSelectedRouteId(r.id)}
                        className={`border-b border-slate-100 last:border-0 cursor-pointer transition ${
                          selectedRoute?.id === r.id ? "bg-emerald-50/40" : "hover:bg-slate-50"
                        }`}
                      >
                        <td className="py-3 px-5">
                          <div className="flex items-center gap-2">
                            <BusLogoBadge routeNumber={r.route_number} />
                            <span className="text-[11px] text-slate-500 hidden sm:inline">{r.brand.tag}</span>
                          </div>
                        </td>
                        <td className="py-3 px-5 font-medium text-slate-800">
                          <HighlightText text={`${r.source} → ${r.destination}`} query={searchQuery} />
                        </td>
                        <td className="py-3 px-5">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${r.crowd.badge}`}>
                            {r.crowd.label}
                          </span>
                        </td>
                        <td className="py-3 px-5 font-semibold text-slate-900">~{r.demand}</td>
                        <td className="py-3 px-5 w-40">
                          <div className="flex items-center gap-2">
                            <div className="h-2 flex-1 rounded-full bg-slate-100 overflow-hidden">
                              <div className="h-full rounded-full" style={{ width: `${r.crowd.fill}%`, backgroundColor: r.crowd.barColor }} />
                            </div>
                            <span className="text-xs text-slate-600 w-8">{r.crowd.fill}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-5 text-right" onClick={(e) => e.stopPropagation()}>
                          {r.crowd.level === "high" ? (
                            <button
                              onClick={() => setDispatched((prev) => ({ ...prev, [r.id]: true }))}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                                dispatched[r.id]
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-red-600 hover:bg-red-700 text-white"
                              }`}
                            >
                              {dispatched[r.id] ? "Bus Sent" : "Dispatch Bus"}
                            </button>
                          ) : (
                            <button
                              onClick={() => handleRefreshRoute(r.id)}
                              className="px-3 py-1.5 rounded-lg text-xs border border-slate-200 text-slate-700 hover:bg-slate-100 inline-flex items-center gap-1"
                            >
                              <RefreshCw className="w-3 h-3" /> Update
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        ) : (
          selectedRoute && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2 max-h-[540px] overflow-y-auto">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Select Route ({filteredRoutes.length})
                </h2>
                {filteredRoutes.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setSelectedRouteId(r.id)}
                    className={`w-full p-3 rounded-xl border text-left transition flex items-center justify-between gap-2 ${
                      selectedRoute.id === r.id
                        ? "border-emerald-500 bg-emerald-50/50"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BusLogoBadge routeNumber={r.route_number} size="sm" />
                      <div className="truncate">
                        <div className="text-xs font-semibold text-slate-900 truncate">
                          {r.source} → {r.destination}
                        </div>
                        <div className="text-[10px] text-slate-500">{r.brand.tag}</div>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${r.crowd.badge}`}>
                      {r.crowd.fill}%
                    </span>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-2 space-y-4">
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <BusLogoBadge routeNumber={selectedRoute.route_number} />
                      <div>
                        <h2 className="text-base font-bold text-slate-900">
                          {selectedRoute.source} → {selectedRoute.destination}
                        </h2>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-emerald-600" />
                          Live at {stops[busStopIndex]} • {selectedRoute.total_distance} km
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${selectedRoute.crowd.badge}`}>
                      {selectedRoute.crowd.label}
                    </span>
                  </div>

                  <VizagSatelliteMap
                    stops={stops}
                    busStopIndex={busStopIndex}
                    routeNumber={selectedRoute.route_number}
                  />

                  <div className="grid grid-cols-3 gap-3 pt-1">
                    <div className="p-3 rounded-xl bg-[#F8F9FA] border border-slate-200 text-center">
                      <Clock className="w-4 h-4 mx-auto text-blue-600 mb-1" />
                      <div className="text-sm font-bold">~{selectedRoute.crowd.waitMins} min</div>
                      <div className="text-[10px] text-slate-500">Next Bus In</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F9FA] border border-slate-200 text-center">
                      <Ticket className="w-4 h-4 mx-auto text-emerald-600 mb-1" />
                      <div className="text-sm font-bold">
                        ~₹{Math.max(10, Math.round(Number(selectedRoute.total_distance || 10) * 2.5))}
                      </div>
                      <div className="text-[10px] text-slate-500">Est. Fare</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F9FA] border border-slate-200 text-center">
                      <Users className="w-4 h-4 mx-auto text-amber-600 mb-1" />
                      <div className="text-sm font-bold">{selectedRoute.crowd.fill}% full</div>
                      <div className="text-[10px] text-slate-500">Occupancy</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </main>

      {/* SOS Emergency Modal */}
      {showSOS && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-red-100">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-xl bg-red-100 text-red-600">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-red-700">SOS Emergency Help</h3>
                  <p className="text-xs text-slate-500">Visakhapatnam 24/7 Safety Support</p>
                </div>
              </div>
              <button
                onClick={() => setShowSOS(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {sosAlertSent ? (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <div className="font-bold">Emergency alert triggered (Demo)</div>
                  <div>
                    Live location shared
                    {selectedRoute ? ` for Route ${selectedRoute.route_number} (at ${stops[busStopIndex]})` : ""}.
                  </div>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setSosAlertSent(true)}
                className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition"
              >
                <Share2 className="w-4 h-4" /> Send Live Location Alert (SOS)
              </button>
            )}

            <div className="space-y-2">
              {EMERGENCY_NUMBERS.map((h) => (
                <a
                  key={h.num}
                  href={`tel:${h.num}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#F8F9FA] border border-slate-200 hover:border-red-300 transition"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-800">{h.name}</div>
                    <div className="text-[11px] text-slate-500">{h.desc}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-extrabold text-red-600 flex items-center gap-1">
                    <PhoneCall className="w-3.5 h-3.5" /> {h.num}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}