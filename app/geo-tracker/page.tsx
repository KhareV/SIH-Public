"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Layout from "../components/layout/Layout";
import BlurText from "../components/ui/BlurText";
import TextPressure from "../components/ui/TextPressure";
import ImageTrail from "../components/ui/ImageTrail";
import Aurora from "../components/ui/Aurora";
import Orb from "../components/ui/Orb";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ScatterChart,
  Scatter,
  Treemap,
} from "recharts";
import {
  MapPin,
  Satellite,
  Navigation,
  Compass,
  Mountain,
  TreePine,
  Leaf,
  Thermometer,
  Droplets,
  Wind,
  Eye,
  Target,
  Activity,
  TrendingUp,
  BarChart3,
  Globe,
  Shield,
  Award,
  CheckCircle2,
  AlertTriangle,
  Clock,
  User,
  Database,
  Zap,
  Search,
  Filter,
  Download,
  Share,
  Settings,
  RefreshCw,
  Layers,
  Route,
  Crosshair,
  Navigation2,
  MapIcon,
  Radar as RadarIcon,
  Gauge,
  CloudRain,
  Sun,
  Snowflake,
  Waves,
  Calendar,
  PieChart as PieChartIcon,
  FileText,
} from "lucide-react";
import geoData from "../../public/data/geo-tracker-data.json";

// Custom tooltip for all charts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-br from-emerald-900/95 via-slate-900/95 to-cyan-900/95 backdrop-blur-xl p-6 rounded-2xl border-2 border-emerald-500/50 shadow-2xl">
        <p className="text-white font-bold mb-3 text-lg">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-3 text-base mb-2">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-slate-300">
              {entry.name}:
              <span className="text-white font-bold ml-2">
                {typeof entry.value === "number"
                  ? entry.value.toLocaleString()
                  : entry.value}
                {entry.unit && (
                  <span className="text-slate-400 ml-1">{entry.unit}</span>
                )}
              </span>
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Zone icon mapping
const getZoneIcon = (zoneId: string) => {
  const iconMap = {
    "zone-himalayan": "🏔️",
    "zone-western-ghats": "🌿",
    "zone-rajasthan-desert": "🏜️",
    "zone-eastern-plains": "🌱",
  };
  return iconMap[zoneId as keyof typeof iconMap] || "🗺️";
};

// Status colors
const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "active tracking":
      return "#10B981";
    case "growing season":
      return "#3B82F6";
    case "pre-harvest":
      return "#F59E0B";
    case "harvested":
      return "#8B5CF6";
    default:
      return "#6B7280";
  }
};

// Chart color palette
const COLORS = [
  "#10B981",
  "#3B82F6",
  "#F59E0B",
  "#8B5CF6",
  "#EF4444",
  "#06B6D4",
  "#84CC16",
  "#EC4899",
];

const GeoTrackerPage = () => {
  const [selectedZone, setSelectedZone] = useState(geoData.cultivationZones[0]);
  const [selectedPoint, setSelectedPoint] = useState(geoData.trackingPoints[0]);
  const [activeView, setActiveView] = useState("overview");
  const [realTimeData, setRealTimeData] = useState(geoData.geoTrackerOverview);
  const [trailKey, setTrailKey] = useState(0);
  const [mapView, setMapView] = useState("satellite");

  const heroRef = useRef<HTMLDivElement>(null);
  const trackingRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef);
  const isTrackingInView = useInView(trackingRef);

  // Real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData((prev) => ({
        ...prev,
        totalLocations: prev.totalLocations + Math.floor(Math.random() * 3),
        realTimeTracking: prev.realTimeTracking + Math.floor(Math.random() * 2),
        monthlyNewSites: prev.monthlyNewSites + Math.floor(Math.random() * 1),
      }));
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  const trailImages = [
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=300&h=300&fit=crop",
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 text-white overflow-hidden">
        {/* Enhanced Hero Section */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <Aurora
              colorStops={["#10B981", "#059669", "#06B6D4", "#0891B2"]}
              blend={0.8}
              amplitude={1.4}
            />
          </div>

          {/* Floating geographical elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [-60, 60, -60],
                  x: [-40, 40, -40],
                  rotate: [0, 360, 0],
                }}
                transition={{
                  duration: 20 + Math.random() * 15,
                  repeat: Infinity,
                  delay: Math.random() * 25,
                }}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              >
                {i % 8 === 0 && (
                  <MapPin className="w-12 h-12 text-emerald-400" />
                )}
                {i % 8 === 1 && (
                  <Satellite className="w-10 h-10 text-cyan-400" />
                )}
                {i % 8 === 2 && (
                  <Navigation className="w-11 h-11 text-blue-400" />
                )}
                {i % 8 === 3 && <Mountain className="w-9 h-9 text-slate-400" />}
                {i % 8 === 4 && <TreePine className="w-8 h-8 text-green-400" />}
                {i % 8 === 5 && <Globe className="w-7 h-7 text-indigo-400" />}
                {i % 8 === 6 && (
                  <Compass className="w-10 h-10 text-amber-400" />
                )}
                {i % 8 === 7 && (
                  <RadarIcon className="w-9 h-9 text-purple-400" />
                )}
              </motion.div>
            ))}
          </div>

          <div className="container mx-auto px-6 z-10 relative">
            <div className="max-w-7xl mx-auto text-center">
              {/* Enhanced Status Bar */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex flex-wrap items-center gap-8 mb-12 px-12 py-6 bg-gradient-to-r from-emerald-900/90 via-slate-900/90 to-cyan-900/90 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-emerald-400" />
                  <span className="text-emerald-400 font-mono font-bold text-lg">
                    2025-09-09 20:48:53
                  </span>
                </div>
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <User className="w-6 h-6 text-cyan-400" />
                  <span className="text-cyan-400 font-bold text-lg">
                    vkhare2909
                  </span>
                </div>
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Satellite className="w-6 h-6 text-blue-400" />
                  <span className="text-blue-400 font-bold">
                    GPS ±{realTimeData.gpsAccuracy}
                  </span>
                </div>
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                  <span className="text-green-400 font-bold">
                    {realTimeData.growthRate} Growth
                  </span>
                </div>
              </motion.div>

              <BlurText
                text="Geo-Location Tracker"
                delay={200}
                animateBy="words"
                direction="top"
                className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent"
              />

              <div className="relative h-32 w-full mb-12">
                <TextPressure
                  text="Wild Collection & Cultivation Mapping"
                  flex={true}
                  alpha={true}
                  stroke={true}
                  width={true}
                  weight={true}
                  italic={false}
                  textColor="#10B981"
                  strokeColor="#059669"
                  minFontSize={24}
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-2xl text-slate-300 mb-16 max-w-5xl mx-auto leading-relaxed"
              >
                Advanced satellite-powered geo-location tracking system for
                authentic Ayurvedic herb cultivation and wild collection sites.
                Real-time monitoring with GPS precision, environmental sensors,
                and blockchain-verified geographical authentication across
                diverse climate zones and ecosystems.
              </motion.p>

              {/* Key Metrics Grid */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
              >
                {[
                  {
                    label: "Total Locations",
                    value: realTimeData.totalLocations.toLocaleString(),
                    icon: <MapPin className="w-8 h-8" />,
                    color: "emerald",
                    change: "+" + realTimeData.monthlyNewSites,
                    trend: "up",
                  },
                  {
                    label: "Coverage Area",
                    value: realTimeData.coverageArea,
                    icon: <Globe className="w-8 h-8" />,
                    color: "cyan",
                    change: "+12.3%",
                    trend: "up",
                  },
                  {
                    label: "GPS Accuracy",
                    value: realTimeData.gpsAccuracy,
                    icon: <Target className="w-8 h-8" />,
                    color: "blue",
                    change: "±0.1m",
                    trend: "up",
                  },
                  {
                    label: "Real-time Tracking",
                    value: realTimeData.realTimeTracking.toLocaleString(),
                    icon: <Activity className="w-8 h-8" />,
                    color: "green",
                    change: "+" + Math.floor(Math.random() * 20),
                    trend: "up",
                  },
                ].map((metric, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`p-8 rounded-3xl border-2 bg-gradient-to-br shadow-2xl transition-all duration-500 ${
                      metric.color === "emerald"
                        ? "from-emerald-900/60 to-emerald-800/60 border-emerald-500/40 shadow-emerald-500/20"
                        : metric.color === "cyan"
                        ? "from-cyan-900/60 to-cyan-800/60 border-cyan-500/40 shadow-cyan-500/20"
                        : metric.color === "blue"
                        ? "from-blue-900/60 to-blue-800/60 border-blue-500/40 shadow-blue-500/20"
                        : "from-green-900/60 to-green-800/60 border-green-500/40 shadow-green-500/20"
                    }`}
                  >
                    <div
                      className={`text-${metric.color}-400 mb-4 flex justify-center`}
                    >
                      {metric.icon}
                    </div>
                    <div
                      className={`text-3xl font-bold text-${metric.color}-300 mb-2`}
                    >
                      {metric.value}
                    </div>
                    <div className="text-slate-400 text-lg mb-3">
                      {metric.label}
                    </div>
                    <div
                      className={`flex items-center justify-center gap-2 text-sm font-semibold ${
                        metric.trend === "up"
                          ? "text-emerald-400"
                          : "text-red-400"
                      }`}
                    >
                      <TrendingUp className="w-4 h-4" />
                      {metric.change}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* View Mode Controls */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="flex flex-wrap items-center justify-center gap-6"
              >
                <div className="flex items-center gap-4 px-8 py-4 bg-slate-800/60 rounded-2xl border border-slate-600/40">
                  <span className="text-slate-400 font-medium">
                    Tracking View:
                  </span>
                  {[
                    {
                      id: "overview",
                      label: "Overview",
                      icon: <BarChart3 className="w-5 h-5" />,
                    },
                    {
                      id: "zones",
                      label: "Cultivation Zones",
                      icon: <Mountain className="w-5 h-5" />,
                    },
                    {
                      id: "tracking",
                      label: "Real-time Tracking",
                      icon: <Navigation className="w-5 h-5" />,
                    },
                    {
                      id: "environmental",
                      label: "Environmental",
                      icon: <Thermometer className="w-5 h-5" />,
                    },
                    {
                      id: "sustainability",
                      label: "Conservation",
                      icon: <Shield className="w-5 h-5" />,
                    },
                  ].map((view) => (
                    <button
                      key={view.id}
                      onClick={() => setActiveView(view.id)}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                        activeView === view.id
                          ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/30"
                          : "bg-slate-700/50 text-slate-400 hover:bg-slate-600/50 hover:text-slate-200"
                      }`}
                    >
                      {view.icon}
                      {view.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Main Tracking Dashboard */}
        <section ref={trackingRef} className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-40">
            <Aurora
              colorStops={["#059669", "#10B981", "#06B6D4"]}
              amplitude={0.6}
              blend={0.3}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <BlurText
              text="Advanced Geo-Analytics"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-4xl md:text-6xl font-bold text-center mb-16"
            />

            <AnimatePresence mode="wait">
              {activeView === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Regional Distribution */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <MapPin className="w-6 h-6 text-emerald-400" />
                      Regional Site Distribution
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={geoData.geoAnalytics.regionDistribution}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={120}
                            paddingAngle={5}
                            dataKey="sites"
                            label={(entry) =>
                              `${entry.region}: ${entry.percentage}%`
                            }
                          >
                            {geoData.geoAnalytics.regionDistribution.map(
                              (entry, index) => (
                                <Cell
                                  key={`cell-${index}`}
                                  fill={COLORS[index % COLORS.length]}
                                />
                              )
                            )}
                          </Pie>
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Elevation Distribution */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Mountain className="w-6 h-6 text-blue-400" />
                      Elevation Distribution Analysis
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={geoData.geoAnalytics.elevationDistribution}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis dataKey="range" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Bar
                            dataKey="sites"
                            name="Collection Sites"
                            fill="#3B82F6"
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Seasonal Activity Trends */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Calendar className="w-6 h-6 text-purple-400" />
                      Seasonal Activity Patterns
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={geoData.geoAnalytics.seasonalActivity}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis dataKey="month" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Bar
                            dataKey="collections"
                            name="Collections"
                            fill="#10B981"
                          />
                          <Bar
                            dataKey="plantings"
                            name="New Plantings"
                            fill="#3B82F6"
                          />
                          <Line
                            type="monotone"
                            dataKey="monitoring"
                            name="Active Monitoring"
                            stroke="#F59E0B"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Live Satellite Feed Simulation */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-cyan-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-cyan-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Satellite className="w-6 h-6 text-cyan-400" />
                      Live Satellite Monitoring
                    </h3>

                    {/* Satellite View Controls */}
                    <div className="flex gap-2 mb-6">
                      {["satellite", "terrain", "hybrid"].map((view) => (
                        <button
                          key={view}
                          onClick={() => setMapView(view)}
                          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                            mapView === view
                              ? "bg-cyan-500 text-white"
                              : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                          }`}
                        >
                          {view.charAt(0).toUpperCase() + view.slice(1)}
                        </button>
                      ))}
                    </div>

                    {/* Simulated Satellite Map */}
                    <div className="relative h-64 bg-gradient-to-br from-green-900/30 via-emerald-800/30 to-cyan-900/30 rounded-2xl overflow-hidden border-2 border-cyan-500/20">
                      {/* Background Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="w-full h-full bg-[radial-gradient(circle_at_50%_50%,_#10B981_0%,_transparent_50%)]" />
                      </div>

                      {/* Tracking Points Overlay */}
                      {geoData.trackingPoints.map((point, index) => (
                        <motion.div
                          key={point.id}
                          className="absolute w-4 h-4 bg-emerald-400 rounded-full border-2 border-white shadow-lg cursor-pointer"
                          style={{
                            left: `${20 + index * 25}%`,
                            top: `${30 + (index % 3) * 20}%`,
                          }}
                          whileHover={{ scale: 1.5 }}
                          animate={{
                            boxShadow: [
                              "0 0 0 0 rgba(16, 185, 129, 0.7)",
                              "0 0 0 10px rgba(16, 185, 129, 0)",
                              "0 0 0 0 rgba(16, 185, 129, 0)",
                            ],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                          onClick={() => setSelectedPoint(point)}
                        />
                      ))}

                      {/* Live Data Overlay */}
                      <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-cyan-400 flex items-center gap-2">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                            Live Feed Active
                          </span>
                          <span className="text-white">
                            Coverage: {realTimeData.coverageArea}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "zones" && (
                <motion.div
                  key="zones"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Zone Selection Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                    {geoData.cultivationZones.map((zone, index) => (
                      <motion.button
                        key={zone.id}
                        onClick={() => {
                          setSelectedZone(zone);
                          setTrailKey((prev) => prev + 1);
                        }}
                        whileHover={{ scale: 1.03, y: -5 }}
                        className={`p-6 rounded-2xl border-2 transition-all duration-500 ${
                          selectedZone.id === zone.id
                            ? "bg-gradient-to-br from-emerald-600/40 via-emerald-500/30 to-cyan-600/40 border-emerald-400/60 shadow-2xl shadow-emerald-500/40"
                            : "bg-gradient-to-br from-slate-800/70 to-slate-700/70 border-slate-600/40 hover:border-emerald-500/50 shadow-xl hover:shadow-emerald-500/20"
                        } backdrop-blur-sm`}
                      >
                        <div className="text-4xl mb-4">{zone.icon}</div>
                        <h3 className="text-lg font-bold text-white mb-2">
                          {zone.name}
                        </h3>
                        <p className="text-slate-400 text-sm mb-3">
                          {zone.region}
                        </p>
                        <div className="space-y-2">
                          <div className="text-emerald-400 font-bold">
                            {zone.totalSites.toLocaleString()}
                          </div>
                          <div className="text-slate-400 text-xs">
                            Total Sites
                          </div>
                          <div className="text-cyan-400 font-bold">
                            {zone.growthRate}
                          </div>
                          <div className="text-slate-400 text-xs">
                            Growth Rate
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  {/* Selected Zone Deep Dive */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <div className="text-4xl">{selectedZone.icon}</div>
                      {selectedZone.name} - Detailed Analysis
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Zone Statistics */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Zone Statistics
                        </h4>

                        {/* Basic Metrics */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="text-center p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                            <div className="text-2xl font-bold text-emerald-400 mb-1">
                              {selectedZone.totalSites.toLocaleString()}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Total Sites
                            </div>
                          </div>
                          <div className="text-center p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {selectedZone.activeFarms.toLocaleString()}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Active Farms
                            </div>
                          </div>
                          <div className="text-center p-4 bg-purple-500/10 rounded-2xl border border-purple-500/20">
                            <div className="text-2xl font-bold text-purple-400 mb-1">
                              {selectedZone.wildCollection.toLocaleString()}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Wild Collection
                            </div>
                          </div>
                          <div className="text-center p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20">
                            <div className="text-2xl font-bold text-amber-400 mb-1">
                              {selectedZone.avgYield}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Avg Yield
                            </div>
                          </div>
                        </div>

                        {/* Environmental Details */}
                        <div className="space-y-4">
                          <div className="p-4 bg-slate-700/30 rounded-xl">
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                Elevation Range:
                              </span>
                              <span className="text-white font-bold">
                                {selectedZone.elevation}
                              </span>
                            </div>
                          </div>
                          <div className="p-4 bg-slate-700/30 rounded-xl">
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                Climate Type:
                              </span>
                              <span className="text-white font-bold">
                                {selectedZone.climate}
                              </span>
                            </div>
                          </div>
                          <div className="p-4 bg-slate-700/30 rounded-xl">
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">Soil Type:</span>
                              <span className="text-white font-bold">
                                {selectedZone.soilType}
                              </span>
                            </div>
                          </div>
                          <div className="p-4 bg-slate-700/30 rounded-xl">
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                Primary Season:
                              </span>
                              <span className="text-white font-bold">
                                {selectedZone.primarySeason}
                              </span>
                            </div>
                          </div>
                          <div className="p-4 bg-slate-700/30 rounded-xl">
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                Conservation Status:
                              </span>
                              <span className="text-emerald-400 font-bold">
                                {selectedZone.conservation}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 3D Zone Visualization */}
                      <div className="space-y-6">
                        {/* Interactive 3D Model */}
                        <div className="relative h-80 rounded-2xl overflow-hidden">
                          <div className="absolute inset-0 opacity-20">
                            <ImageTrail
                              key={trailKey}
                              items={trailImages}
                              variant={1}
                            />
                          </div>
                          <Orb
                            hoverIntensity={0.9}
                            rotateOnHover={true}
                            hue={
                              selectedZone.color
                                ? parseInt(
                                    selectedZone.color.replace("#", ""),
                                    16
                                  ) % 360
                                : 180
                            }
                            forceHoverState={false}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-6">
                            <div className="text-center">
                              <h4 className="text-2xl font-bold text-white mb-2">
                                3D Terrain Model
                              </h4>
                              <p className="text-slate-200">
                                {selectedZone.name}
                              </p>
                              <div className="mt-3 px-4 py-2 bg-emerald-600/80 rounded-xl">
                                <span className="text-white font-semibold">
                                  Interactive Exploration
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Special Herbs List */}
                        <div>
                          <h4 className="text-xl font-bold text-white mb-4">
                            Specialty Herbs
                          </h4>
                          <div className="grid grid-cols-2 gap-3">
                            {selectedZone.specialHerbs.map((herb, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20"
                              >
                                <Leaf className="w-5 h-5 text-emerald-400" />
                                <span className="text-slate-300">{herb}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "tracking" && (
                <motion.div
                  key="tracking"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Real-time Activity Feed */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Activity className="w-6 h-6 text-blue-400" />
                      Real-time Tracking Feed
                    </h3>
                    <div className="space-y-4">
                      {geoData.realTimeTracking.map((event, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center gap-4 p-4 bg-blue-500/10 rounded-xl border border-blue-500/20"
                        >
                          <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-lg font-semibold text-white">
                                  {event.event}
                                </h4>
                                <p className="text-blue-400 text-sm">
                                  {event.location}
                                </p>
                              </div>
                              <span className="text-slate-400 text-sm">
                                {event.timestamp}
                              </span>
                            </div>
                            <p className="text-slate-300 mt-2">{event.data}</p>
                            <div
                              className={`inline-flex items-center gap-2 mt-2 px-3 py-1 rounded-full text-sm font-semibold ${
                                event.status === "Normal"
                                  ? "bg-green-500/20 text-green-400"
                                  : event.status === "Premium"
                                  ? "bg-purple-500/20 text-purple-400"
                                  : "bg-amber-500/20 text-amber-400"
                              }`}
                            >
                              <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
                              {event.status}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Active Tracking Points */}
                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {geoData.trackingPoints.map((point, index) => (
                      <motion.div
                        key={point.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setSelectedPoint(point)}
                        className={`cursor-pointer p-6 rounded-2xl border-2 transition-all duration-500 ${
                          selectedPoint.id === point.id
                            ? "bg-gradient-to-br from-emerald-600/40 via-emerald-500/30 to-blue-600/40 border-emerald-400/60 shadow-2xl shadow-emerald-500/40"
                            : "bg-gradient-to-br from-slate-800/70 to-slate-700/70 border-slate-600/40 hover:border-emerald-500/50 shadow-xl hover:shadow-emerald-500/20"
                        } backdrop-blur-sm`}
                      >
                        {/* Header */}
                        <div className="flex items-center gap-4 mb-4">
                          <img
                            src={point.image}
                            alt={point.name}
                            className="w-16 h-16 rounded-xl object-cover border-2 border-emerald-500/30"
                          />
                          <div>
                            <h3 className="text-lg font-bold text-white">
                              {point.name}
                            </h3>
                            <p className="text-slate-400 text-sm">{point.id}</p>
                            <div
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold mt-1 ${
                                point.type === "Wild Collection"
                                  ? "bg-green-500/20 text-green-400"
                                  : point.type === "Protected Cultivation"
                                  ? "bg-blue-500/20 text-blue-400"
                                  : "bg-purple-500/20 text-purple-400"
                              }`}
                            >
                              {point.type}
                            </div>
                          </div>
                        </div>

                        {/* Location Info */}
                        <div className="mb-4 p-3 bg-slate-700/30 rounded-xl">
                          <div className="flex items-center gap-2 mb-2">
                            <MapPin className="w-4 h-4 text-emerald-400" />
                            <span className="text-slate-300 text-sm">
                              {point.coordinates.lat.toFixed(4)},{" "}
                              {point.coordinates.lng.toFixed(4)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mountain className="w-4 h-4 text-blue-400" />
                            <span className="text-slate-300 text-sm">
                              Elevation: {point.elevation}
                            </span>
                          </div>
                        </div>

                        {/* Quality Metrics */}
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          <div className="text-center p-3 bg-emerald-500/10 rounded-xl">
                            <div className="text-lg font-bold text-emerald-400">
                              {point.authenticityScore}%
                            </div>
                            <div className="text-slate-400 text-xs">
                              Authenticity
                            </div>
                          </div>
                          <div className="text-center p-3 bg-purple-500/10 rounded-xl">
                            <div className="text-lg font-bold text-purple-400">
                              {point.quality}
                            </div>
                            <div className="text-slate-400 text-xs">
                              Quality Grade
                            </div>
                          </div>
                        </div>

                        {/* Environmental Data Preview */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-400">Temperature:</span>
                            <span className="text-white font-semibold">
                              {point.environmentalData.temperature}°C
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-400">Humidity:</span>
                            <span className="text-white font-semibold">
                              {point.environmentalData.humidity}%
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-400">Soil pH:</span>
                            <span className="text-white font-semibold">
                              {point.environmentalData.soilPh}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-400">
                              Growth Stage:
                            </span>
                            <span className="text-emerald-400 font-semibold">
                              {point.growthStage}
                            </span>
                          </div>
                        </div>

                        {/* Status Indicator */}
                        <div
                          className={`mt-4 p-3 rounded-xl border ${
                            point.status === "Active Tracking"
                              ? "bg-green-500/10 border-green-500/20"
                              : point.status === "Growing Season"
                              ? "bg-blue-500/10 border-blue-500/20"
                              : "bg-amber-500/10 border-amber-500/20"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-3 h-3 rounded-full animate-pulse ${
                                point.status === "Active Tracking"
                                  ? "bg-green-400"
                                  : point.status === "Growing Season"
                                  ? "bg-blue-400"
                                  : "bg-amber-400"
                              }`}
                            />
                            <span
                              className={`font-semibold ${
                                point.status === "Active Tracking"
                                  ? "text-green-400"
                                  : point.status === "Growing Season"
                                  ? "text-blue-400"
                                  : "text-amber-400"
                              }`}
                            >
                              {point.status}
                            </span>
                          </div>
                          <p className="text-slate-300 text-sm mt-2">
                            Last updated: {point.lastUpdated}
                          </p>
                        </div>

                        {/* Blockchain Hash */}
                        <div className="mt-4 p-3 bg-slate-900/40 rounded-xl">
                          <div className="text-xs text-slate-400 mb-1">
                            Blockchain Hash:
                          </div>
                          <div className="text-purple-400 font-mono text-xs break-all">
                            {point.blockchainHash}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Selected Point Detailed View */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Navigation className="w-8 h-8 text-emerald-400" />
                      {selectedPoint.name} - Environmental Monitoring
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Environmental Sensors */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Live Environmental Data
                        </h4>
                        <div className="space-y-4">
                          {Object.entries(selectedPoint.environmentalData).map(
                            ([key, value], index) => (
                              <motion.div
                                key={key}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600/30"
                              >
                                <div className="flex items-center gap-3">
                                  {key === "temperature" && (
                                    <Thermometer className="w-5 h-5 text-red-400" />
                                  )}
                                  {key === "humidity" && (
                                    <Droplets className="w-5 h-5 text-blue-400" />
                                  )}
                                  {key === "windSpeed" && (
                                    <Wind className="w-5 h-5 text-cyan-400" />
                                  )}
                                  {key === "rainfall" && (
                                    <CloudRain className="w-5 h-5 text-indigo-400" />
                                  )}
                                  {(key === "soilPh" ||
                                    key === "soilMoisture") && (
                                    <Target className="w-5 h-5 text-green-400" />
                                  )}
                                  <span className="text-slate-300 capitalize">
                                    {key.replace(/([A-Z])/g, " $1").trim()}:
                                  </span>
                                </div>
                                <div className="text-right">
                                  <span className="text-white font-bold text-lg">
                                    {String(value)}
                                  </span>
                                  <div className="h-2 bg-slate-700 rounded-full w-24 mt-1">
                                    <div
                                      className={`h-full rounded-full ${
                                        key === "temperature"
                                          ? "bg-red-500"
                                          : key === "humidity" ||
                                            key === "soilMoisture"
                                          ? "bg-blue-500"
                                          : key === "soilPh"
                                          ? "bg-green-500"
                                          : "bg-cyan-500"
                                      }`}
                                      style={{
                                        width: `${
                                          key === "temperature"
                                            ? Math.min(
                                                ((typeof value === "number"
                                                  ? value
                                                  : parseFloat(
                                                      value.toString()
                                                    )) /
                                                  50) *
                                                  100,
                                                100
                                              )
                                            : key === "humidity"
                                            ? typeof value === "number"
                                              ? value
                                              : parseFloat(value.toString())
                                            : key === "soilPh"
                                            ? ((typeof value === "number"
                                                ? value
                                                : parseFloat(
                                                    value.toString()
                                                  )) /
                                                14) *
                                              100
                                            : 70
                                        }%`,
                                      }}
                                    />
                                  </div>
                                </div>
                              </motion.div>
                            )
                          )}
                        </div>

                        {/* Harvester Info */}
                        <div className="mt-6 p-6 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                          <h5 className="text-lg font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                            <User className="w-5 h-5" />
                            Harvester Information
                          </h5>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-slate-300">Name:</span>
                              <span className="text-white font-semibold">
                                {selectedPoint.harvester}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">Herb Type:</span>
                              <span className="text-emerald-400 font-semibold">
                                {selectedPoint.herb}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">
                                Certifications:
                              </span>
                              <div className="flex gap-2">
                                {selectedPoint.certifications.map(
                                  (cert, index) => (
                                    <span
                                      key={index}
                                      className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-full"
                                    >
                                      {cert}
                                    </span>
                                  )
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Location Visualization */}
                      <div className="space-y-6">
                        {/* Enhanced Location Map */}
                        <div className="relative h-80 bg-gradient-to-br from-emerald-900/40 via-green-800/40 to-cyan-900/40 rounded-2xl overflow-hidden border-2 border-emerald-500/30">
                          {/* Coordinate Grid Background */}
                          <div className="absolute inset-0 opacity-20">
                            <svg width="100%" height="100%">
                              <defs>
                                <pattern
                                  id="coordinateGrid"
                                  width="40"
                                  height="40"
                                  patternUnits="userSpaceOnUse"
                                >
                                  <path
                                    d="M 40 0 L 0 0 0 40"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1"
                                    className="text-emerald-400"
                                  />
                                </pattern>
                              </defs>
                              <rect
                                width="100%"
                                height="100%"
                                fill="url(#coordinateGrid)"
                              />
                            </svg>
                          </div>

                          {/* Central Location Marker */}
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                            <motion.div
                              animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 360, 0],
                              }}
                              transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              className="w-16 h-16 bg-emerald-500 rounded-full border-4 border-white shadow-2xl flex items-center justify-center"
                            >
                              <MapPin className="w-8 h-8 text-white" />
                            </motion.div>
                          </div>

                          {/* Coordinate Display */}
                          <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-slate-400">
                                  Latitude:
                                </span>
                                <div className="text-emerald-400 font-mono font-bold">
                                  {selectedPoint.coordinates.lat.toFixed(6)}
                                </div>
                              </div>
                              <div>
                                <span className="text-slate-400">
                                  Longitude:
                                </span>
                                <div className="text-emerald-400 font-mono font-bold">
                                  {selectedPoint.coordinates.lng.toFixed(6)}
                                </div>
                              </div>
                            </div>
                            <div className="mt-2 text-center">
                              <span className="text-white font-semibold">
                                GPS Accuracy: ±{realTimeData.gpsAccuracy}
                              </span>
                            </div>
                          </div>

                          {/* Pulse Effect */}
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                            <motion.div
                              animate={{
                                scale: [0, 2],
                                opacity: [1, 0],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeOut",
                              }}
                              className="w-16 h-16 bg-emerald-400 rounded-full"
                            />
                          </div>
                        </div>

                        {/* Tracking Statistics */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                            <Navigation2 className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              Live
                            </div>
                            <div className="text-slate-400 text-sm">
                              GPS Status
                            </div>
                          </div>
                          <div className="text-center p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                            <Activity className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                            <div className="text-2xl font-bold text-emerald-400 mb-1">
                              {selectedPoint.authenticityScore}%
                            </div>
                            <div className="text-slate-400 text-sm">
                              Authenticity
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "environmental" && (
                <motion.div
                  key="environmental"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Climate Zones Distribution */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Thermometer className="w-6 h-6 text-blue-400" />
                      Climate Zone Analysis
                    </h3>
                    <div className="space-y-6">
                      {geoData.environmentalMonitoring.climateZones.map(
                        (zone, index) => (
                          <motion.div
                            key={zone.zone}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 bg-slate-700/30 rounded-2xl border border-slate-600/30"
                          >
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                                {zone.zone === "Alpine" && (
                                  <Snowflake className="w-5 h-5 text-cyan-400" />
                                )}
                                {zone.zone === "Temperate" && (
                                  <Mountain className="w-5 h-5 text-blue-400" />
                                )}
                                {zone.zone === "Subtropical" && (
                                  <TreePine className="w-5 h-5 text-green-400" />
                                )}
                                {zone.zone === "Tropical" && (
                                  <Sun className="w-5 h-5 text-amber-400" />
                                )}
                                {zone.zone === "Arid" && (
                                  <Sun className="w-5 h-5 text-orange-400" />
                                )}
                                {zone.zone}
                              </h4>
                              <span className="text-2xl font-bold text-emerald-400">
                                {zone.sites.toLocaleString()}
                              </span>
                            </div>

                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div className="text-center p-3 bg-blue-500/10 rounded-xl">
                                <div className="text-blue-400 font-bold">
                                  {zone.temperature.avg}°C
                                </div>
                                <div className="text-slate-400">Avg Temp</div>
                              </div>
                              <div className="text-center p-3 bg-cyan-500/10 rounded-xl">
                                <div className="text-cyan-400 font-bold">
                                  {zone.rainfall.annual}mm
                                </div>
                                <div className="text-slate-400">
                                  Annual Rainfall
                                </div>
                              </div>
                              <div className="text-center p-3 bg-green-500/10 rounded-xl">
                                <div className="text-green-400 font-bold">
                                  {zone.rainfall.monsoon}mm
                                </div>
                                <div className="text-slate-400">Monsoon</div>
                              </div>
                            </div>

                            <div className="mt-4">
                              <div className="text-xs text-slate-400 mb-2">
                                Temperature Range:
                              </div>
                              <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-blue-500 via-green-500 to-red-500 rounded-full"
                                  style={{ width: "100%" }}
                                />
                              </div>
                              <div className="flex justify-between text-xs text-slate-400 mt-1">
                                <span>{zone.temperature.min}°C</span>
                                <span>{zone.temperature.max}°C</span>
                              </div>
                            </div>
                          </motion.div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Soil Type Distribution */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Target className="w-6 h-6 text-amber-400" />
                      Soil Type Distribution
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={geoData.environmentalMonitoring.soilTypes}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={120}
                            paddingAngle={5}
                            dataKey="sites"
                            label={(entry) => `${entry.type}: ${entry.sites}`}
                          >
                            {geoData.environmentalMonitoring.soilTypes.map(
                              (entry, index) => (
                                <Cell
                                  key={`cell-${index}`}
                                  fill={COLORS[index % COLORS.length]}
                                />
                              )
                            )}
                          </Pie>
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Environmental Monitoring Dashboard */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Gauge className="w-6 h-6 text-green-400" />
                      Environmental Quality Index
                    </h3>

                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-5xl font-bold text-green-400 mb-2">
                          82.4
                        </div>
                        <div className="text-slate-400 text-lg">
                          Soil Health Score
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-green-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-green-400 mb-1">
                            0.87
                          </div>
                          <div className="text-slate-400 text-sm">
                            Biodiversity Index
                          </div>
                        </div>
                        <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-blue-400 mb-1">
                            2.34M
                          </div>
                          <div className="text-slate-400 text-sm">
                            Water Saved (L/yr)
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-700/30 rounded-xl">
                        <div className="text-lg font-semibold text-white mb-3">
                          Carbon Sequestration
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300">
                            Annual CO₂ Absorbed:
                          </span>
                          <span className="text-emerald-400 font-bold">
                            {geoData.sustainabilityMetrics.carbonSequestration}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-700/30 rounded-xl">
                        <div className="text-lg font-semibold text-white mb-3">
                          Ecosystem Services Value
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300">
                            Annual Economic Value:
                          </span>
                          <span className="text-purple-400 font-bold">
                            {geoData.sustainabilityMetrics.ecosystemServices}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Environmental Trends Radar */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <RadarIcon className="w-6 h-6 text-purple-400" />
                      Environmental Parameters Radar
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart
                          data={[
                            {
                              parameter: "Temperature",
                              value: 85,
                              optimal: 100,
                            },
                            { parameter: "Humidity", value: 78, optimal: 90 },
                            { parameter: "Soil pH", value: 92, optimal: 95 },
                            { parameter: "Rainfall", value: 75, optimal: 85 },
                            {
                              parameter: "Air Quality",
                              value: 88,
                              optimal: 95,
                            },
                            {
                              parameter: "Biodiversity",
                              value: 87,
                              optimal: 90,
                            },
                          ]}
                        >
                          <PolarGrid stroke="#374151" />
                          <PolarAngleAxis
                            dataKey="parameter"
                            tick={{ fill: "#9CA3AF", fontSize: 12 }}
                          />
                          <PolarRadiusAxis
                            angle={30}
                            domain={[0, 100]}
                            tick={{ fill: "#9CA3AF", fontSize: 10 }}
                          />
                          <Radar
                            name="Current Conditions"
                            dataKey="value"
                            stroke="#8B5CF6"
                            fill="#8B5CF6"
                            fillOpacity={0.4}
                            strokeWidth={3}
                          />
                          <Radar
                            name="Optimal Range"
                            dataKey="optimal"
                            stroke="#10B981"
                            fill="transparent"
                            strokeWidth={2}
                            strokeDasharray="5 5"
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "sustainability" && (
                <motion.div
                  key="sustainability"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Conservation Status Overview */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Shield className="w-8 h-8 text-green-400" />
                      Conservation & Sustainability Status
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Conservation Status Chart */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Conservation Status Distribution
                        </h4>
                        <div className="h-80">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={
                                  geoData.sustainabilityMetrics
                                    .conservationStatus
                                }
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={120}
                                paddingAngle={5}
                                dataKey="sites"
                                label={(entry) =>
                                  `${entry.status}: ${entry.percentage}%`
                                }
                              >
                                {geoData.sustainabilityMetrics.conservationStatus.map(
                                  (entry, index) => (
                                    <Cell
                                      key={`cell-${index}`}
                                      fill={
                                        entry.status === "Protected"
                                          ? "#10B981"
                                          : entry.status === "Sustainable"
                                          ? "#3B82F6"
                                          : entry.status === "Monitored"
                                          ? "#F59E0B"
                                          : entry.status === "At Risk"
                                          ? "#F97316"
                                          : "#EF4444"
                                      }
                                    />
                                  )
                                )}
                              </Pie>
                              <Tooltip content={<CustomTooltip />} />
                              <Legend />
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* Conservation Details */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Status Breakdown
                        </h4>
                        <div className="space-y-4">
                          {geoData.sustainabilityMetrics.conservationStatus.map(
                            (status, index) => (
                              <motion.div
                                key={status.status}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className={`p-6 rounded-2xl border ${
                                  status.status === "Protected"
                                    ? "bg-green-500/10 border-green-500/20"
                                    : status.status === "Sustainable"
                                    ? "bg-blue-500/10 border-blue-500/20"
                                    : status.status === "Monitored"
                                    ? "bg-amber-500/10 border-amber-500/20"
                                    : status.status === "At Risk"
                                    ? "bg-orange-500/10 border-orange-500/20"
                                    : "bg-red-500/10 border-red-500/20"
                                }`}
                              >
                                <div className="flex items-center justify-between mb-4">
                                  <h5 className="text-xl font-bold text-white flex items-center gap-2">
                                    {status.status === "Protected" && (
                                      <Shield className="w-5 h-5 text-green-400" />
                                    )}
                                    {status.status === "Sustainable" && (
                                      <CheckCircle2 className="w-5 h-5 text-blue-400" />
                                    )}
                                    {status.status === "Monitored" && (
                                      <Eye className="w-5 h-5 text-amber-400" />
                                    )}
                                    {(status.status === "At Risk" ||
                                      status.status === "Critical") && (
                                      <AlertTriangle className="w-5 h-5 text-red-400" />
                                    )}
                                    {status.status}
                                  </h5>
                                  <span className="text-3xl font-bold text-emerald-400">
                                    {status.sites.toLocaleString()}
                                  </span>
                                </div>

                                <div className="mb-4">
                                  <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-400">
                                      Percentage of Total
                                    </span>
                                    <span className="text-white font-semibold">
                                      {status.percentage}%
                                    </span>
                                  </div>
                                  <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                                    <motion.div
                                      className={`h-full rounded-full ${
                                        status.status === "Protected"
                                          ? "bg-green-500"
                                          : status.status === "Sustainable"
                                          ? "bg-blue-500"
                                          : status.status === "Monitored"
                                          ? "bg-amber-500"
                                          : status.status === "At Risk"
                                          ? "bg-orange-500"
                                          : "bg-red-500"
                                      }`}
                                      initial={{ width: 0 }}
                                      animate={{
                                        width: `${status.percentage}%`,
                                      }}
                                      transition={{
                                        duration: 1.5,
                                        delay: index * 0.2,
                                      }}
                                    />
                                  </div>
                                </div>

                                <div className="text-slate-300 text-sm">
                                  {status.status === "Protected" &&
                                    "Sites under government protection with strict conservation measures."}
                                  {status.status === "Sustainable" &&
                                    "Sites following sustainable harvesting practices with community management."}
                                  {status.status === "Monitored" &&
                                    "Sites under regular monitoring for conservation status assessment."}
                                  {status.status === "At Risk" &&
                                    "Sites requiring immediate attention due to over-harvesting or habitat loss."}
                                  {status.status === "Critical" &&
                                    "Sites facing severe threats requiring urgent conservation action."}
                                </div>
                              </motion.div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sustainability Metrics Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                    <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl text-center">
                      <Leaf className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                      <div className="text-4xl font-bold text-emerald-400 mb-2">
                        {geoData.sustainabilityMetrics.biodiversityIndex}
                      </div>
                      <div className="text-slate-400 text-lg">
                        Biodiversity Index
                      </div>
                      <div className="mt-4 text-emerald-300 text-sm">
                        Excellent ecosystem health indicator
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl text-center">
                      <Waves className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                      <div className="text-4xl font-bold text-blue-400 mb-2">
                        {geoData.sustainabilityMetrics.waterConservation}
                      </div>
                      <div className="text-slate-400 text-lg">
                        Water Conserved
                      </div>
                      <div className="mt-4 text-blue-300 text-sm">
                        Annual water saving through sustainable practices
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl text-center">
                      <TreePine className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                      <div className="text-4xl font-bold text-purple-400 mb-2">
                        {geoData.sustainabilityMetrics.carbonSequestration}
                      </div>
                      <div className="text-slate-400 text-lg">
                        Carbon Absorbed
                      </div>
                      <div className="mt-4 text-purple-300 text-sm">
                        Annual CO₂ sequestration from herb cultivation
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl text-center">
                      <Award className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                      <div className="text-4xl font-bold text-amber-400 mb-2">
                        {geoData.sustainabilityMetrics.soilHealthScore}
                      </div>
                      <div className="text-slate-400 text-lg">
                        Soil Health Score
                      </div>
                      <div className="mt-4 text-amber-300 text-sm">
                        Overall soil quality across all monitored sites
                      </div>
                    </div>
                  </div>

                  {/* Conservation Action Plan */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-indigo-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Target className="w-8 h-8 text-indigo-400" />
                      Conservation Action Plan
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {[
                        {
                          title: "Habitat Protection",
                          description:
                            "Establish protected zones for critical herb species with legal framework",
                          status: "In Progress",
                          progress: 68,
                          icon: <Shield className="w-6 h-6 text-green-400" />,
                          color: "green",
                        },
                        {
                          title: "Community Engagement",
                          description:
                            "Train local communities in sustainable harvesting practices",
                          status: "Active",
                          progress: 82,
                          icon: <User className="w-6 h-6 text-blue-400" />,
                          color: "blue",
                        },
                        {
                          title: "Research & Monitoring",
                          description:
                            "Continuous monitoring of ecosystem health and biodiversity",
                          status: "Ongoing",
                          progress: 95,
                          icon: <Eye className="w-6 h-6 text-purple-400" />,
                          color: "purple",
                        },
                        {
                          title: "Restoration Projects",
                          description:
                            "Restore degraded habitats and reintroduce native species",
                          status: "Planning",
                          progress: 35,
                          icon: <Leaf className="w-6 h-6 text-emerald-400" />,
                          color: "emerald",
                        },
                        {
                          title: "Policy Development",
                          description:
                            "Develop regulations for sustainable herb cultivation and trade",
                          status: "Under Review",
                          progress: 55,
                          icon: <FileText className="w-6 h-6 text-amber-400" />,
                          color: "amber",
                        },
                        {
                          title: "Technology Integration",
                          description:
                            "Deploy IoT sensors and blockchain for real-time monitoring",
                          status: "Pilot Phase",
                          progress: 78,
                          icon: <Satellite className="w-6 h-6 text-cyan-400" />,
                          color: "cyan",
                        },
                      ].map((action, index) => (
                        <motion.div
                          key={action.title}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className={`p-6 rounded-2xl border bg-${action.color}-500/10 border-${action.color}-500/20`}
                        >
                          <div className="flex items-center gap-3 mb-4">
                            {action.icon}
                            <h4 className="text-lg font-bold text-white">
                              {action.title}
                            </h4>
                          </div>

                          <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                            {action.description}
                          </p>

                          <div className="mb-4">
                            <div className="flex justify-between text-sm mb-2">
                              <span className="text-slate-400">Progress</span>
                              <span className="text-white font-semibold">
                                {action.progress}%
                              </span>
                            </div>
                            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                              <motion.div
                                className={`h-full bg-${action.color}-500 rounded-full`}
                                initial={{ width: 0 }}
                                animate={{ width: `${action.progress}%` }}
                                transition={{
                                  duration: 1.5,
                                  delay: index * 0.1,
                                }}
                              />
                            </div>
                          </div>

                          <div
                            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold bg-${action.color}-500/20 text-${action.color}-400`}
                          >
                            <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
                            {action.status}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Actions Bar */}
            <div className="flex flex-wrap justify-center gap-6 mt-16">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-emerald-600/80 hover:bg-emerald-600 border border-emerald-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <RefreshCw className="w-5 h-5" />
                Update Tracking Data
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-blue-600/80 hover:bg-blue-600 border border-blue-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Download className="w-5 h-5" />
                Export Geo Report
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-cyan-600/80 hover:bg-cyan-600 border border-cyan-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <MapIcon className="w-5 h-5" />
                View Full Map
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-slate-700/80 hover:bg-slate-600/80 border border-slate-600/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Settings className="w-5 h-5" />
                Configure Alerts
              </motion.button>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-50">
            <Aurora
              colorStops={["#10B981", "#059669", "#06B6D4", "#0891B2"]}
              amplitude={0.9}
              blend={0.4}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <BlurText
              text="Precision Geo-Tracking Excellence"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-5xl md:text-7xl font-bold mb-8"
            />

            <p className="text-2xl text-slate-300 mb-16 max-w-4xl mx-auto leading-relaxed">
              Experience the most advanced geo-location tracking system for
              Ayurvedic herbs. Satellite-powered precision monitoring with
              blockchain verification, environmental sensors, and conservation
              management across diverse ecosystems and climate zones.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
              {[
                {
                  label: "GPS Precision",
                  value: realTimeData.gpsAccuracy,
                  icon: <Target className="w-8 h-8" />,
                },
                {
                  label: "Real-time Sites",
                  value: realTimeData.realTimeTracking.toLocaleString(),
                  icon: <Activity className="w-8 h-8" />,
                },
                {
                  label: "Coverage Area",
                  value: realTimeData.coverageArea,
                  icon: <Globe className="w-8 h-8" />,
                },
                {
                  label: "Growth Rate",
                  value: realTimeData.growthRate,
                  icon: <TrendingUp className="w-8 h-8" />,
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-gradient-to-br from-emerald-800/40 to-cyan-800/40 rounded-3xl border border-emerald-500/30"
                >
                  <div className="text-emerald-400 mb-4 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-emerald-300 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col lg:flex-row gap-8 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                className="px-16 py-6 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 rounded-3xl font-bold text-white text-xl shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-500/70 transition-all flex items-center gap-4"
              >
                <MapPin className="w-7 h-7" />
                Start Geo-Tracking
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-16 py-6 border-2 border-slate-600 hover:border-emerald-500 bg-slate-800/60 hover:bg-slate-700/80 rounded-3xl font-bold text-white text-xl backdrop-blur-sm transition-all flex items-center gap-4"
              >
                <Satellite className="w-7 h-7" />
                View Live Map
              </motion.button>
            </div>

            {/* Updated Footer Statistics */}
            <div className="mt-20 p-8 bg-gradient-to-r from-slate-800/60 via-emerald-900/30 to-slate-800/60 backdrop-blur-xl rounded-3xl border border-emerald-500/20 max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-emerald-400 mb-2">
                    {realTimeData.totalLocations.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Total Tracked Locations</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    {realTimeData.mappedRegions}
                  </div>
                  <div className="text-slate-400">Mapped Regions</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400 mb-2">
                    {realTimeData.verifiedCoordinates}
                  </div>
                  <div className="text-slate-400">Verified Coordinates</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-400 mb-2">
                    2025-09-09 20:52:43
                  </div>
                  <div className="text-slate-400">Last Updated</div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <span className="text-slate-400">Powered by</span>
                <span className="text-emerald-400 font-bold ml-2">
                  Advanced GPS & Satellite Technology
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-cyan-400 font-bold">
                  Environmental IoT Sensors
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-blue-400 font-bold">
                  User: vkhare2909
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default GeoTrackerPage;
