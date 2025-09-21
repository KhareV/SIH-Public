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
  FlaskConical,
  Microscope,
  TestTube,
  Beaker,
  Activity,
  TrendingUp,
  BarChart3,
  PieChart as PieChartIcon,
  Network,
  Database,
  Zap,
  Clock,
  User,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Play,
  Pause,
  RotateCcw,
  Eye,
  Target,
  Search,
  Filter,
  Download,
  Share,
  Settings,
  RefreshCw,
  Gauge,
  Shield,
  Award,
  Star,
  Cpu,
  CloudLightning,
  Layers,
  Route,
  Navigation,
  Link,
  Server,
  Globe,
  Atom,
  Dna,
  CircuitBoard,
  Wifi,
  HardDrive,
  Monitor,
  FileText,
} from "lucide-react";

// Custom tooltip for all charts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-br from-blue-900/95 via-slate-900/95 to-purple-900/95 backdrop-blur-xl p-6 rounded-2xl border-2 border-blue-500/50 shadow-2xl">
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

// Lab type icon mapping
const getLabIcon = (labId: string) => {
  const iconMap = {
    "LAB-AYUSH-001": "🏛️",
    "LAB-PVT-045": "🏔️",
    "LAB-UNI-023": "🎓",
    "LAB-IND-078": "🏭",
  };
  return iconMap[labId as keyof typeof iconMap] || "🧪";
};

// Status colors
const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "active":
      return "#10B981";
    case "in progress":
      return "#3B82F6";
    case "nearly complete":
      return "#F59E0B";
    case "completed":
      return "#8B5CF6";
    case "offline":
      return "#EF4444";
    default:
      return "#6B7280";
  }
};

// Chart color palette
const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#EF4444",
  "#06B6D4",
  "#84CC16",
  "#EC4899",
];

const LabIntegrationPage = () => {
  const [labData, setLabData] = useState<any>(null);
  const [selectedLab, setSelectedLab] = useState<any>(null);
  const [selectedTest, setSelectedTest] = useState<any>(null);
  const [activeView, setActiveView] = useState("overview");
  const [realTimeData, setRealTimeData] = useState<any>(null);
  const [trailKey, setTrailKey] = useState(0);

  const heroRef = useRef<HTMLDivElement>(null);
  const labsRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef);
  const isLabsInView = useInView(labsRef);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/lab-integration");
        const data = await response.json();
        setLabData(data);
        setSelectedLab(data.connectedLabs[0]);
        setSelectedTest(data.realTimeTests[0]);
        setRealTimeData(data.labNetworkOverview);
      } catch (error) {
        console.error("Failed to fetch lab integration data:", error);
      }
    };

    fetchData();
  }, []);

  // Real-time updates
  useEffect(() => {
    if (!realTimeData) return;

    const interval = setInterval(() => {
      setRealTimeData((prev: any) => ({
        ...prev,
        dailyTests: prev.dailyTests + Math.floor(Math.random() * 5),
        activeLabs: prev.activeLabs + Math.floor(Math.random() * 2) - 1,
        networkUptime: Math.min(
          99.99,
          parseFloat(prev.networkUptime) + (Math.random() - 0.5) * 0.01
        ).toFixed(2),
      }));
    }, 8000);

    return () => clearInterval(interval);
  }, [realTimeData]);

  const trailImages = [
    "https://images.unsplash.com/photo-1583912267550-3e9754e6ea3c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=300&h=300&fit=crop",
  ];

  if (!labData) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/10 to-slate-900 text-white flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h2 className="text-2xl font-bold">Loading Lab Data...</h2>
            <p className="text-slate-400">Connecting to the network.</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/10 to-slate-900 text-white overflow-hidden">
        {/* Enhanced Hero Section */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <Aurora
              colorStops={["#3B82F6", "#1E40AF", "#06B6D4", "#0891B2"]}
              blend={0.8}
              amplitude={1.4}
            />
          </div>

          {/* Floating lab equipment elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [-50, 50, -50],
                  x: [-30, 30, -30],
                  rotate: [0, 360, 0],
                }}
                transition={{
                  duration: 18 + Math.random() * 12,
                  repeat: Infinity,
                  delay: Math.random() * 20,
                }}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              >
                {i % 10 === 0 && (
                  <FlaskConical className="w-12 h-12 text-blue-400" />
                )}
                {i % 10 === 1 && (
                  <Microscope className="w-10 h-10 text-cyan-400" />
                )}
                {i % 10 === 2 && (
                  <TestTube className="w-11 h-11 text-purple-400" />
                )}
                {i % 10 === 3 && <Beaker className="w-9 h-9 text-green-400" />}
                {i % 10 === 4 && <Atom className="w-8 h-8 text-pink-400" />}
                {i % 10 === 5 && <Dna className="w-7 h-7 text-amber-400" />}
                {i % 10 === 6 && (
                  <CircuitBoard className="w-10 h-10 text-indigo-400" />
                )}
                {i % 10 === 7 && (
                  <Network className="w-9 h-9 text-violet-400" />
                )}
                {i % 10 === 8 && (
                  <Database className="w-8 h-8 text-emerald-400" />
                )}
                {i % 10 === 9 && <Server className="w-7 h-7 text-slate-400" />}
              </motion.div>
            ))}
          </div>

          <div className="container mx-auto px-6 z-10 relative">
            <div className="max-w-7xl mx-auto text-center">
              {/* Enhanced Status Bar */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex flex-wrap items-center gap-8 mb-12 px-12 py-6 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-cyan-900/90 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-blue-400" />
                  <span className="text-blue-400 font-mono font-bold text-lg">
                    2025-09-09 21:05:18
                  </span>
                </div>
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <User className="w-6 h-6 text-cyan-400" />
                  <span className="text-cyan-400 font-bold text-lg">
                    vkhare2909
                  </span>
                </div>
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Network className="w-6 h-6 text-purple-400" />
                  <span className="text-purple-400 font-bold">
                    {realTimeData.activeLabs} Labs Active
                  </span>
                </div>
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Activity className="w-6 h-6 text-green-400" />
                  <span className="text-green-400 font-bold">
                    {realTimeData.testSuccessRate} Success
                  </span>
                </div>
              </motion.div>

              <BlurText
                text="Herbal Lab Integration"
                delay={200}
                animateBy="words"
                direction="top"
                className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent"
              />

              <div className="relative h-32 w-full mb-12">
                <TextPressure
                  text="Potency Testing & Chemical Profiling"
                  flex={true}
                  alpha={true}
                  stroke={true}
                  width={true}
                  weight={true}
                  italic={false}
                  textColor="#3B82F6"
                  strokeColor="#1E40AF"
                  minFontSize={24}
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-2xl text-slate-300 mb-16 max-w-5xl mx-auto leading-relaxed"
              >
                Advanced laboratory network integration system connecting 247
                certified testing facilities across India. Real-time
                connectivity with automated workflows, blockchain-verified
                results, and comprehensive quality assurance for Ayurvedic herb
                testing and analysis.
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
                    label: "Connected Labs",
                    value: realTimeData.totalLabs.toLocaleString(),
                    icon: <FlaskConical className="w-8 h-8" />,
                    color: "blue",
                    change: "+" + realTimeData.activeLabs,
                    trend: "up",
                  },
                  {
                    label: "Daily Tests",
                    value: realTimeData.dailyTests.toLocaleString(),
                    icon: <TestTube className="w-8 h-8" />,
                    color: "cyan",
                    change: "+18.5%",
                    trend: "up",
                  },
                  {
                    label: "Network Uptime",
                    value: realTimeData.networkUptime + "%",
                    icon: <Network className="w-8 h-8" />,
                    color: "purple",
                    change: "99.99%",
                    trend: "up",
                  },
                  {
                    label: "Turnaround Time",
                    value: realTimeData.avgTurnaroundTime,
                    icon: <Zap className="w-8 h-8" />,
                    color: "green",
                    change: "-15%",
                    trend: "up",
                  },
                ].map((metric, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`p-8 rounded-3xl border-2 bg-gradient-to-br shadow-2xl transition-all duration-500 ${
                      metric.color === "blue"
                        ? "from-blue-900/60 to-blue-800/60 border-blue-500/40 shadow-blue-500/20"
                        : metric.color === "cyan"
                        ? "from-cyan-900/60 to-cyan-800/60 border-cyan-500/40 shadow-cyan-500/20"
                        : metric.color === "purple"
                        ? "from-purple-900/60 to-purple-800/60 border-purple-500/40 shadow-purple-500/20"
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
                  <span className="text-slate-400 font-medium">Lab View:</span>
                  {[
                    {
                      id: "overview",
                      label: "Network Overview",
                      icon: <BarChart3 className="w-5 h-5" />,
                    },
                    {
                      id: "labs",
                      label: "Connected Labs",
                      icon: <FlaskConical className="w-5 h-5" />,
                    },
                    {
                      id: "testing",
                      label: "Real-time Testing",
                      icon: <Activity className="w-5 h-5" />,
                    },
                    {
                      id: "workflows",
                      label: "Test Workflows",
                      icon: <Route className="w-5 h-5" />,
                    },
                    {
                      id: "integration",
                      label: "API Integration",
                      icon: <Link className="w-5 h-5" />,
                    },
                  ].map((view) => (
                    <button
                      key={view.id}
                      onClick={() => setActiveView(view.id)}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                        activeView === view.id
                          ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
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

        {/* Main Lab Integration Dashboard */}
        <section ref={labsRef} className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-40">
            <Aurora
              colorStops={["#1E40AF", "#3B82F6", "#06B6D4"]}
              amplitude={0.6}
              blend={0.3}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <BlurText
              text="Advanced Lab Network Analytics"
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
                  {/* Daily Testing Throughput */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Activity className="w-6 h-6 text-blue-400" />
                      24H Testing Throughput
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={labData.testingMetrics.dailyThroughput}
                        >
                          <defs>
                            <linearGradient
                              id="testGradient"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="5%"
                                stopColor="#3B82F6"
                                stopOpacity={0.8}
                              />
                              <stop
                                offset="95%"
                                stopColor="#3B82F6"
                                stopOpacity={0.1}
                              />
                            </linearGradient>
                          </defs>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis dataKey="hour" stroke="#9CA3AF" />
                          <YAxis yAxisId="left" stroke="#9CA3AF" />
                          <YAxis
                            yAxisId="right"
                            orientation="right"
                            stroke="#9CA3AF"
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Area
                            yAxisId="left"
                            type="monotone"
                            dataKey="tests"
                            name="Tests Conducted"
                            stroke="#3B82F6"
                            fill="url(#testGradient)"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="completion"
                            name="Completion Rate %"
                            stroke="#10B981"
                            strokeWidth={3}
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="quality"
                            name="Quality Score %"
                            stroke="#F59E0B"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Test Type Distribution */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <PieChartIcon className="w-6 h-6 text-purple-400" />
                      Test Type Distribution
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={labData.testingMetrics.testTypeDistribution}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={120}
                            paddingAngle={5}
                            dataKey="count"
                            label={(entry) =>
                              `${entry.type}: ${entry.percentage}%`
                            }
                          >
                            {labData.testingMetrics.testTypeDistribution.map(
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

                  {/* Lab Performance Comparison */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <BarChart3 className="w-6 h-6 text-green-400" />
                      Lab Performance Comparison
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={labData.testingMetrics.labPerformance}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis
                            dataKey="lab"
                            stroke="#9CA3AF"
                            angle={-45}
                            textAnchor="end"
                            height={100}
                          />
                          <YAxis yAxisId="left" stroke="#9CA3AF" />
                          <YAxis
                            yAxisId="right"
                            orientation="right"
                            stroke="#9CA3AF"
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Bar
                            yAxisId="left"
                            dataKey="tests"
                            name="Monthly Tests"
                            fill="#10B981"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="accuracy"
                            name="Accuracy %"
                            stroke="#F59E0B"
                            strokeWidth={3}
                          />
                          <Line
                            yAxisId="left"
                            type="monotone"
                            dataKey="turnaround"
                            name="Turnaround (hrs)"
                            stroke="#8B5CF6"
                            strokeWidth={2}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Quality Control Dashboard */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Shield className="w-6 h-6 text-amber-400" />
                      Quality Control Metrics
                    </h3>

                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-5xl font-bold text-amber-400 mb-2">
                          {labData.qualityControlMetrics.overallAccuracy}%
                        </div>
                        <div className="text-slate-400 text-lg">
                          Overall Network Accuracy
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {Object.entries(labData.qualityControlMetrics)
                          .slice(1, 5)
                          .map(([key, value]) => (
                            <div
                              key={key}
                              className="text-center p-4 bg-amber-500/10 rounded-xl"
                            >
                              <div className="text-2xl font-bold text-amber-400 mb-1">
                                {String(value)}%
                              </div>
                              <div className="text-slate-400 text-sm capitalize">
                                {key.replace(/([A-Z])/g, " $1").trim()}
                              </div>
                            </div>
                          ))}
                      </div>

                      <div className="space-y-3">
                        {Object.entries(labData.qualityControlMetrics)
                          .slice(5)
                          .map(([key, value]) => (
                            <div
                              key={key}
                              className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl"
                            >
                              <span className="text-slate-300 capitalize">
                                {key.replace(/([A-Z])/g, " $1").trim()}:
                              </span>
                              <div className="flex items-center gap-3">
                                <span className="text-amber-400 font-bold">
                                  {String(value)}%
                                </span>
                                <div className="h-2 bg-slate-700 rounded-full w-20">
                                  <div
                                    className="h-full bg-amber-500 rounded-full"
                                    style={{ width: `${value}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "labs" && (
                <motion.div
                  key="labs"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Lab Selection Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
                    {labData.connectedLabs.map((lab, index) => (
                      <motion.div
                        key={lab.id}
                        onClick={() => {
                          setSelectedLab(lab);
                          setTrailKey((prev) => prev + 1);
                        }}
                        whileHover={{ scale: 1.02, y: -5 }}
                        className={`cursor-pointer p-8 rounded-3xl border-2 transition-all duration-500 ${
                          selectedLab.id === lab.id
                            ? "bg-gradient-to-br from-blue-600/40 via-blue-500/30 to-cyan-600/40 border-blue-400/60 shadow-2xl shadow-blue-500/40"
                            : "bg-gradient-to-br from-slate-800/70 to-slate-700/70 border-slate-600/40 hover:border-blue-500/50 shadow-xl hover:shadow-blue-500/20"
                        } backdrop-blur-sm`}
                      >
                        {/* Lab Header */}
                        <div className="flex items-center gap-6 mb-6">
                          <div
                            className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-lg border-2"
                            style={{
                              backgroundColor: `${lab.color}20`,
                              borderColor: `${lab.color}40`,
                            }}
                          >
                            {lab.icon}
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-1">
                              {lab.name}
                            </h3>
                            <p className="text-slate-400 text-lg">
                              {lab.location}
                            </p>
                            <div
                              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold mt-2 ${
                                lab.status === "Active"
                                  ? "bg-green-500/20 text-green-400"
                                  : "bg-red-500/20 text-red-400"
                              }`}
                            >
                              <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
                              {lab.status}
                            </div>
                          </div>
                        </div>

                        {/* Lab Metrics */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center p-4 bg-blue-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {lab.currentLoad}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Current Load
                            </div>
                          </div>
                          <div className="text-center p-4 bg-green-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-green-400 mb-1">
                              {lab.qualityScore}%
                            </div>
                            <div className="text-slate-400 text-sm">
                              Quality Score
                            </div>
                          </div>
                          <div className="text-center p-4 bg-purple-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-purple-400 mb-1">
                              {lab.averageTurnaround}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Avg Time
                            </div>
                          </div>
                        </div>

                        {/* Capacity Utilization */}
                        <div className="mb-6">
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-slate-400">
                              Capacity Utilization
                            </span>
                            <span className="text-white font-semibold">
                              {Math.round(
                                (lab.currentLoad / lab.dailyCapacity) * 100
                              )}
                              %
                            </span>
                          </div>
                          <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                              initial={{ width: 0 }}
                              animate={{
                                width: `${
                                  (lab.currentLoad / lab.dailyCapacity) * 100
                                }%`,
                              }}
                              transition={{ duration: 1.5, delay: index * 0.2 }}
                            />
                          </div>
                        </div>

                        {/* Specialization Tags */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {lab.specialization.slice(0, 3).map((spec, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>

                        {/* Performance Indicators */}
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-400">
                              Monthly Tests:
                            </span>
                            <span className="text-white font-semibold">
                              {lab.monthlyTests.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">
                              Success Rate:
                            </span>
                            <span className="text-emerald-400 font-semibold">
                              {lab.successRate}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">
                              Connectivity:
                            </span>
                            <span className="text-blue-400 font-semibold">
                              {lab.connectivity}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Selected Lab Deep Dive */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <div className="text-4xl">{selectedLab.icon}</div>
                      {selectedLab.name} - Detailed Analysis
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Lab Equipment & Capabilities */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Equipment & Capabilities
                        </h4>

                        {/* Equipment List */}
                        <div className="mb-6">
                          <h5 className="text-lg font-semibold text-blue-400 mb-4 flex items-center gap-2">
                            <Microscope className="w-5 h-5" />
                            Advanced Equipment
                          </h5>
                          <div className="grid grid-cols-1 gap-3">
                            {selectedLab.equipment.map((equipment, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-3 p-3 bg-blue-500/10 rounded-xl border border-blue-500/20"
                              >
                                <CircuitBoard className="w-5 h-5 text-blue-400" />
                                <span className="text-slate-300">
                                  {equipment}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Test Types */}
                        <div className="mb-6">
                          <h5 className="text-lg font-semibold text-purple-400 mb-4 flex items-center gap-2">
                            <TestTube className="w-5 h-5" />
                            Specialized Tests
                          </h5>
                          <div className="grid grid-cols-1 gap-3">
                            {selectedLab.testTypes.map((test, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-3 p-3 bg-purple-500/10 rounded-xl border border-purple-500/20"
                              >
                                <FlaskConical className="w-5 h-5 text-purple-400" />
                                <span className="text-slate-300">{test}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Certifications */}
                        <div className="p-6 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                          <h5 className="text-lg font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                            <Award className="w-5 h-5" />
                            Certifications & Accreditation
                          </h5>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-slate-300">Primary:</span>
                              <span className="text-emerald-400 font-semibold">
                                {selectedLab.certification}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">Type:</span>
                              <span className="text-white font-semibold">
                                {selectedLab.type}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">
                                Last Update:
                              </span>
                              <span className="text-slate-400 text-sm">
                                {selectedLab.lastUpdate}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 3D Lab Visualization & Performance */}
                      <div className="space-y-6">
                        {/* Interactive 3D Lab Model */}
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
                              selectedLab.color
                                ? parseInt(
                                    selectedLab.color.replace("#", ""),
                                    16
                                  ) % 360
                                : 200
                            }
                            forceHoverState={false}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-6">
                            <div className="text-center">
                              <h4 className="text-2xl font-bold text-white mb-2">
                                3D Lab Environment
                              </h4>
                              <p className="text-slate-200">
                                {selectedLab.name}
                              </p>
                              <div className="mt-3 px-4 py-2 bg-blue-600/80 rounded-xl">
                                <span className="text-white font-semibold">
                                  Interactive Exploration
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Performance Metrics */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-6 bg-slate-700/30 rounded-2xl">
                            <div className="text-3xl font-bold text-blue-400 mb-2">
                              {selectedLab.dailyCapacity}
                            </div>
                            <div className="text-slate-400">Daily Capacity</div>
                          </div>
                          <div className="text-center p-6 bg-slate-700/30 rounded-2xl">
                            <div className="text-3xl font-bold text-green-400 mb-2">
                              {selectedLab.monthlyTests.toLocaleString()}
                            </div>
                            <div className="text-slate-400">Monthly Tests</div>
                          </div>
                        </div>

                        {/* Specialization Areas */}
                        <div className="p-4 bg-slate-700/30 rounded-xl">
                          <h5 className="text-lg font-semibold text-white mb-3">
                            Core Specializations
                          </h5>
                          <div className="flex flex-wrap gap-2">
                            {selectedLab.specialization.map((spec, index) => (
                              <span
                                key={index}
                                className="text-sm bg-cyan-500/20 text-cyan-400 px-3 py-2 rounded-lg"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "testing" && (
                <motion.div
                  key="testing"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Real-time Test Monitoring */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Activity className="w-6 h-6 text-green-400" />
                      Live Test Monitoring Dashboard
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                      {labData.realTimeTests.map((test, index) => (
                        <motion.div
                          key={test.testId}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          onClick={() => setSelectedTest(test)}
                          className={`cursor-pointer p-6 rounded-2xl border-2 transition-all duration-500 ${
                            selectedTest.testId === test.testId
                              ? "bg-gradient-to-br from-green-600/40 via-green-500/30 to-blue-600/40 border-green-400/60 shadow-2xl shadow-green-500/40"
                              : "bg-gradient-to-br from-slate-800/70 to-slate-700/70 border-slate-600/40 hover:border-green-500/50 shadow-xl hover:shadow-green-500/20"
                          } backdrop-blur-sm`}
                        >
                          {/* Test Header */}
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h4 className="text-lg font-bold text-white">
                                {test.herbName}
                              </h4>
                              <p className="text-slate-400 text-sm">
                                {test.testId}
                              </p>
                            </div>
                            <div
                              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                test.status === "In Progress"
                                  ? "bg-blue-500/20 text-blue-400"
                                  : test.status === "Nearly Complete"
                                  ? "bg-amber-500/20 text-amber-400"
                                  : "bg-green-500/20 text-green-400"
                              }`}
                            >
                              {test.status}
                            </div>
                          </div>

                          {/* Progress Bar */}
                          <div className="mb-4">
                            <div className="flex justify-between text-sm mb-2">
                              <span className="text-slate-400">Progress</span>
                              <span className="text-white font-semibold">
                                {test.progress}%
                              </span>
                            </div>
                            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                              <motion.div
                                className={`h-full rounded-full ${
                                  test.status === "In Progress"
                                    ? "bg-blue-500"
                                    : test.status === "Nearly Complete"
                                    ? "bg-amber-500"
                                    : "bg-green-500"
                                }`}
                                initial={{ width: 0 }}
                                animate={{ width: `${test.progress}%` }}
                                transition={{
                                  duration: 1.5,
                                  delay: index * 0.2,
                                }}
                              />
                            </div>
                          </div>

                          {/* Current Step */}
                          <div className="mb-4 p-3 bg-slate-700/30 rounded-xl">
                            <div className="text-sm text-slate-400 mb-1">
                              Current Step:
                            </div>
                            <div className="text-white font-semibold">
                              {test.currentStep}
                            </div>
                          </div>

                          {/* Lab & Analyst Info */}
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-400">Lab:</span>
                              <span className="text-white font-semibold">
                                {test.labName}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Analyst:</span>
                              <span className="text-cyan-400 font-semibold">
                                {test.analyst}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Priority:</span>
                              <span
                                className={`font-semibold ${
                                  test.priority === "High"
                                    ? "text-red-400"
                                    : test.priority === "Medium"
                                    ? "text-amber-400"
                                    : "text-green-400"
                                }`}
                              >
                                {test.priority}
                              </span>
                            </div>
                          </div>

                          {/* Time Information */}
                          <div className="mt-4 pt-4 border-t border-slate-600/30">
                            <div className="flex justify-between text-xs">
                              <span className="text-slate-400">Started:</span>
                              <span className="text-white">
                                {test.startTime}
                              </span>
                            </div>
                            <div className="flex justify-between text-xs mt-1">
                              <span className="text-slate-400">
                                Est. Completion:
                              </span>
                              <span className="text-emerald-400">
                                {test.estimatedCompletion}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Selected Test Detailed View */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <TestTube className="w-8 h-8 text-blue-400" />
                      {selectedTest.testId} - Live Analysis Results
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Test Progress & Results */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Test Progress & Preliminary Results
                        </h4>

                        {/* Test Timeline */}
                        <div className="mb-6 p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                          <h5 className="text-lg font-semibold text-blue-400 mb-4 flex items-center gap-2">
                            <Clock className="w-5 h-5" />
                            Progress Timeline
                          </h5>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                Start Time:
                              </span>
                              <span className="text-white font-semibold">
                                {selectedTest.startTime}
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                Current Step:
                              </span>
                              <span className="text-blue-400 font-semibold">
                                {selectedTest.currentStep}
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">Progress:</span>
                              <span className="text-white font-bold">
                                {selectedTest.progress}%
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                Est. Completion:
                              </span>
                              <span className="text-emerald-400 font-semibold">
                                {selectedTest.estimatedCompletion}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Preliminary Results */}
                        <div className="mb-6">
                          <h5 className="text-lg font-semibold text-green-400 mb-4 flex items-center gap-2">
                            <Target className="w-5 h-5" />
                            Preliminary Results
                          </h5>
                          <div className="space-y-3">
                            {Object.entries(
                              selectedTest.preliminaryResults
                            ).map(([key, value]) => (
                              <div
                                key={key}
                                className="flex justify-between items-center p-3 bg-green-500/10 rounded-xl border border-green-500/20"
                              >
                                <span className="text-slate-300 capitalize">
                                  {key.replace(/([A-Z])/g, " $1").trim()}:
                                </span>
                                <span className="text-green-400 font-bold">
                                  {String(value)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Quality Indicators */}
                        <div className="p-6 bg-purple-500/10 rounded-2xl border border-purple-500/20">
                          <h5 className="text-lg font-semibold text-purple-400 mb-4 flex items-center gap-2">
                            <Shield className="w-5 h-5" />
                            Quality Indicators
                          </h5>
                          <div className="space-y-3">
                            {Object.entries(selectedTest.qualityIndicators).map(
                              ([key, value]) => (
                                <div
                                  key={key}
                                  className="flex justify-between items-center"
                                >
                                  <span className="text-slate-300 capitalize">
                                    {key.replace(/([A-Z])/g, " $1").trim()}:
                                  </span>
                                  <span className="text-purple-400 font-bold">
                                    {String(value)}
                                  </span>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Live Data Visualization */}
                      <div className="space-y-6">
                        {/* Real-time Progress Gauge */}
                        <div className="relative h-64 bg-gradient-to-br from-blue-900/40 via-purple-800/40 to-cyan-900/40 rounded-2xl border-2 border-blue-500/30 p-6">
                          <div className="text-center mb-4">
                            <h5 className="text-lg font-semibold text-white">
                              Live Progress Monitor
                            </h5>
                          </div>

                          {/* Circular Progress */}
                          <div className="relative w-40 h-40 mx-auto">
                            <svg
                              className="w-40 h-40 transform -rotate-90"
                              viewBox="0 0 144 144"
                            >
                              <circle
                                cx="72"
                                cy="72"
                                r="60"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="none"
                                className="text-slate-700"
                              />
                              <motion.circle
                                cx="72"
                                cy="72"
                                r="60"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="none"
                                strokeLinecap="round"
                                className="text-blue-400"
                                strokeDasharray={`${2 * Math.PI * 60}`}
                                initial={{ strokeDashoffset: 2 * Math.PI * 60 }}
                                animate={{
                                  strokeDashoffset:
                                    2 *
                                    Math.PI *
                                    60 *
                                    (1 - selectedTest.progress / 100),
                                }}
                                transition={{ duration: 2, ease: "easeInOut" }}
                              />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="text-center">
                                <div className="text-3xl font-bold text-white">
                                  {selectedTest.progress}%
                                </div>
                                <div className="text-sm text-slate-400">
                                  Complete
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Test Parameters */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-slate-700/30 rounded-xl">
                            <User className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                            <div className="text-lg font-bold text-cyan-400">
                              {selectedTest.analyst}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Lead Analyst
                            </div>
                          </div>
                          <div className="text-center p-4 bg-slate-700/30 rounded-xl">
                            <FlaskConical className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                            <div className="text-lg font-bold text-purple-400">
                              {selectedTest.testType}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Test Type
                            </div>
                          </div>
                        </div>

                        {/* Sample Information */}
                        <div className="p-4 bg-slate-700/30 rounded-xl">
                          <h5 className="text-lg font-semibold text-white mb-3">
                            Sample Information
                          </h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-400">Sample ID:</span>
                              <span className="text-white font-mono">
                                {selectedTest.sampleId}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Herb Type:</span>
                              <span className="text-emerald-400 font-semibold">
                                {selectedTest.herbName}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Workflow:</span>
                              <span className="text-blue-400 font-mono">
                                {selectedTest.workflow}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "workflows" && (
                <motion.div
                  key="workflows"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Testing Workflows Grid */}
                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {labData.testingWorkflows.map((workflow, index) => (
                      <motion.div
                        key={workflow.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-8 bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 shadow-2xl"
                      >
                        {/* Workflow Header */}
                        <div className="mb-6">
                          <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                            <Route className="w-6 h-6 text-purple-400" />
                            {workflow.name}
                          </h3>
                          <p className="text-slate-300 leading-relaxed">
                            {workflow.description}
                          </p>
                        </div>

                        {/* Key Metrics */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="text-center p-4 bg-purple-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-purple-400 mb-1">
                              {workflow.avgDuration}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Avg Duration
                            </div>
                          </div>
                          <div className="text-center p-4 bg-blue-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {workflow.accuracy}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Accuracy
                            </div>
                          </div>
                          <div className="text-center p-4 bg-green-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-green-400 mb-1">
                              {workflow.samples.toLocaleString()}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Total Samples
                            </div>
                          </div>
                          <div className="text-center p-4 bg-amber-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-amber-400 mb-1">
                              {workflow.automation}%
                            </div>
                            <div className="text-slate-400 text-sm">
                              Automation
                            </div>
                          </div>
                        </div>

                        {/* Process Steps */}
                        <div className="mb-6">
                          <h4 className="text-lg font-semibold text-white mb-4">
                            Process Steps
                          </h4>
                          <div className="space-y-3">
                            {workflow.steps.map((step, stepIndex) => (
                              <div
                                key={stepIndex}
                                className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-xl"
                              >
                                <div className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                  {stepIndex + 1}
                                </div>
                                <span className="text-slate-300 text-sm">
                                  {step}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Tests Included */}
                        <div className="mb-6">
                          <h4 className="text-lg font-semibold text-white mb-4">
                            Tests Included
                          </h4>
                          <div className="space-y-2">
                            {workflow.testsIncluded
                              .slice(0, 3)
                              .map((test, testIndex) => (
                                <div
                                  key={testIndex}
                                  className="flex items-center gap-2"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                  <span className="text-slate-300 text-sm">
                                    {test}
                                  </span>
                                </div>
                              ))}
                            {workflow.testsIncluded.length > 3 && (
                              <div className="text-slate-400 text-sm">
                                +{workflow.testsIncluded.length - 3} more
                                tests...
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Cost & Performance */}
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-400">
                              Cost per Sample:
                            </span>
                            <span className="text-amber-400 font-bold">
                              {workflow.cost}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">
                              Success Rate:
                            </span>
                            <span className="text-emerald-400 font-bold">
                              {workflow.successRate}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">
                              Labs Involved:
                            </span>
                            <span className="text-blue-400 font-bold">
                              {workflow.labsInvolved}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Workflow Performance Analysis */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <BarChart3 className="w-8 h-8 text-emerald-400" />
                      Workflow Performance Analysis
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Cost vs Accuracy Analysis */}
                      <div className="h-80">
                        <h4 className="text-xl font-bold text-white mb-4">
                          Cost vs Accuracy Matrix
                        </h4>
                        <ResponsiveContainer width="100%" height="100%">
                          <ScatterChart>
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="#374151"
                              opacity={0.3}
                            />
                            <XAxis
                              dataKey="cost"
                              stroke="#9CA3AF"
                              label={{
                                value: "Cost (₹)",
                                position: "insideBottom",
                                offset: -10,
                                fill: "#9CA3AF",
                              }}
                            />
                            <YAxis
                              dataKey="accuracy"
                              stroke="#9CA3AF"
                              label={{
                                value: "Accuracy (%)",
                                angle: -90,
                                position: "insideLeft",
                                fill: "#9CA3AF",
                              }}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Scatter
                              data={labData.testingWorkflows.map((w) => ({
                                name: w.name,
                                cost: parseInt(w.cost.replace(/[₹,]/g, "")),
                                accuracy: parseFloat(
                                  w.accuracy.replace("%", "")
                                ),
                              }))}
                              fill="#10B981"
                            />
                          </ScatterChart>
                        </ResponsiveContainer>
                      </div>

                      {/* Automation vs Sample Volume */}
                      <div className="h-80">
                        <h4 className="text-xl font-bold text-white mb-4">
                          Automation vs Sample Volume
                        </h4>
                        <ResponsiveContainer width="100%" height="100%">
                          <ComposedChart data={labData.testingWorkflows}>
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="#374151"
                              opacity={0.3}
                            />
                            <XAxis
                              dataKey="name"
                              stroke="#9CA3AF"
                              angle={-45}
                              textAnchor="end"
                              height={100}
                            />
                            <YAxis yAxisId="left" stroke="#9CA3AF" />
                            <YAxis
                              yAxisId="right"
                              orientation="right"
                              stroke="#9CA3AF"
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                            <Bar
                              yAxisId="left"
                              dataKey="samples"
                              name="Total Samples"
                              fill="#3B82F6"
                            />
                            <Line
                              yAxisId="right"
                              type="monotone"
                              dataKey="automation"
                              name="Automation %"
                              stroke="#10B981"
                              strokeWidth={3}
                            />
                          </ComposedChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "integration" && (
                <motion.div
                  key="integration"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* API Integration Overview */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-cyan-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-cyan-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Link className="w-6 h-6 text-cyan-400" />
                      API Integration Status
                    </h3>

                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-5xl font-bold text-cyan-400 mb-2">
                          {labData.integrationCapabilities.apiEndpoints}
                        </div>
                        <div className="text-slate-400 text-lg">
                          Active API Endpoints
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-cyan-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-cyan-400 mb-1">
                            {
                              labData.integrationCapabilities
                                .realtimeConnections
                            }
                          </div>
                          <div className="text-slate-400 text-sm">
                            Real-time Connections
                          </div>
                        </div>
                        <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-blue-400 mb-1">
                            {labData.integrationCapabilities.dataExchange}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Data Exchange
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-3">
                            Protocol Support
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {labData.integrationCapabilities.protocolSupport.map(
                              (protocol, index) => (
                                <span
                                  key={index}
                                  className="text-sm bg-cyan-500/20 text-cyan-400 px-3 py-2 rounded-lg"
                                >
                                  {protocol}
                                </span>
                              )
                            )}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-lg font-semibold text-white mb-3">
                            Security Protocols
                          </h4>
                          <div className="space-y-2">
                            {labData.integrationCapabilities.securityProtocols.map(
                              (security, index) => (
                                <div
                                  key={index}
                                  className="flex items-center gap-3 p-3 bg-green-500/10 rounded-xl"
                                >
                                  <Shield className="w-4 h-4 text-green-400" />
                                  <span className="text-slate-300">
                                    {security}
                                  </span>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* System Performance */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Server className="w-6 h-6 text-green-400" />
                      System Performance Metrics
                    </h3>

                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-green-500/10 rounded-xl">
                          <CloudLightning className="w-8 h-8 text-green-400 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-green-400 mb-1">
                            {labData.integrationCapabilities.disasterRecovery}
                          </div>
                          <div className="text-slate-400 text-sm">
                            System Uptime
                          </div>
                        </div>
                        <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                          <HardDrive className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-blue-400 mb-1">
                            {labData.integrationCapabilities.backupFrequency}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Backup Frequency
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="p-4 bg-slate-700/30 rounded-xl">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-300">Cloud Sync:</span>
                            <span className="text-green-400 font-bold">
                              {labData.integrationCapabilities.cloudSync}
                            </span>
                          </div>
                        </div>

                        <div className="p-4 bg-slate-700/30 rounded-xl">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-300">
                              Blockchain Integration:
                            </span>
                            <span className="text-purple-400 font-bold">
                              {
                                labData.integrationCapabilities
                                  .blockchainIntegration
                              }
                            </span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-white mb-3">
                          Supported Data Formats
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                          {labData.integrationCapabilities.dataFormats.map(
                            (format, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-2 p-2 bg-blue-500/10 rounded-lg"
                              >
                                <FileText className="w-4 h-4 text-blue-400" />
                                <span className="text-slate-300">{format}</span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Cost Analysis */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Target className="w-6 h-6 text-amber-400" />
                      Cost Analysis & ROI
                    </h3>

                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-amber-400 mb-2">
                          ₹
                          {labData.costAnalysis.averageCostPerTest.toLocaleString()}
                        </div>
                        <div className="text-slate-400 text-lg">
                          Average Cost per Test
                        </div>
                      </div>

                      <div className="space-y-4">
                        {[
                          {
                            label: "Monthly Lab Expenses",
                            value: `₹${(
                              labData.costAnalysis.monthlyLabExpenses / 100000
                            ).toFixed(1)}L`,
                            color: "red",
                          },
                          {
                            label: "Automation Savings",
                            value: `₹${(
                              labData.costAnalysis.automationSavings / 100000
                            ).toFixed(1)}L`,
                            color: "green",
                          },
                          {
                            label: "Time Savings Value",
                            value: `₹${(
                              labData.costAnalysis.timeSavingsValue / 100000
                            ).toFixed(1)}L`,
                            color: "blue",
                          },
                          {
                            label: "Error Reduction Savings",
                            value: `₹${(
                              labData.costAnalysis.errorReductionSavings /
                              100000
                            ).toFixed(1)}L`,
                            color: "purple",
                          },
                        ].map((item, index) => (
                          <div
                            key={index}
                            className={`p-4 bg-${item.color}-500/10 rounded-xl border border-${item.color}-500/20`}
                          >
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                {item.label}:
                              </span>
                              <span
                                className={`text-2xl font-bold text-${item.color}-400`}
                              >
                                {item.value}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-6 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-emerald-400 mb-2">
                            {labData.costAnalysis.efficiencyGains}
                          </div>
                          <div className="text-slate-300">
                            Total Efficiency Improvement
                          </div>
                          <div className="text-emerald-300 text-lg mt-2">
                            {labData.costAnalysis.qualityImprovementROI} Return
                            on Investment
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Network Architecture */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-indigo-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Network className="w-6 h-6 text-indigo-400" />
                      Network Architecture
                    </h3>

                    {/* Network Visualization */}
                    <div className="relative h-64 bg-gradient-to-br from-indigo-900/40 via-purple-800/40 to-blue-900/40 rounded-2xl overflow-hidden border-2 border-indigo-500/20 mb-6">
                      {/* Network Nodes */}
                      <div className="absolute inset-0 p-6">
                        {/* Central Hub */}
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-indigo-500 rounded-full border-4 border-white shadow-2xl flex items-center justify-center"
                        >
                          <Database className="w-8 h-8 text-white" />
                        </motion.div>

                        {/* Lab Nodes */}
                        {labData.connectedLabs.map((lab, index) => (
                          <motion.div
                            key={lab.id}
                            animate={{
                              rotate: [0, 360],
                            }}
                            transition={{
                              duration: 15,
                              repeat: Infinity,
                              delay: index * 2,
                            }}
                            className="absolute w-8 h-8 bg-cyan-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center"
                            style={{
                              top: `${
                                30 + Math.sin((index * Math.PI) / 2) * 30
                              }%`,
                              left: `${
                                50 + Math.cos((index * Math.PI) / 2) * 35
                              }%`,
                            }}
                          >
                            <FlaskConical className="w-4 h-4 text-white" />
                          </motion.div>
                        ))}

                        {/* Connection Lines */}
                        <svg className="absolute inset-0 w-full h-full">
                          {labData.connectedLabs.map((_, index) => (
                            <motion.line
                              key={index}
                              x1="50%"
                              y1="50%"
                              x2={`${
                                50 + Math.cos((index * Math.PI) / 2) * 35
                              }%`}
                              y2={`${
                                50 + Math.sin((index * Math.PI) / 2) * 30
                              }%`}
                              stroke="#06B6D4"
                              strokeWidth="2"
                              strokeDasharray="5,5"
                              animate={{ strokeDashoffset: [0, 10] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            />
                          ))}
                        </svg>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3">
                        <div className="text-center">
                          <span className="text-indigo-400 font-semibold">
                            Live Network Topology
                          </span>
                          <div className="text-white text-sm mt-1">
                            {realTimeData.activeLabs} Active Labs Connected
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Network Stats */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-indigo-500/10 rounded-xl">
                        <Wifi className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
                        <div className="text-xl font-bold text-indigo-400">
                          {realTimeData.networkUptime}%
                        </div>
                        <div className="text-slate-400 text-sm">
                          Network Uptime
                        </div>
                      </div>
                      <div className="text-center p-4 bg-cyan-500/10 rounded-xl">
                        <Monitor className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                        <div className="text-xl font-bold text-cyan-400">
                          {realTimeData.labConnectivity}
                        </div>
                        <div className="text-slate-400 text-sm">
                          Connectivity Status
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Actions Bar */}
            <div className="flex flex-wrap justify-center gap-6 mt-16">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-blue-600/80 hover:bg-blue-600 border border-blue-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <RefreshCw className="w-5 h-5" />
                Refresh Lab Status
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-green-600/80 hover:bg-green-600 border border-green-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Download className="w-5 h-5" />
                Export Lab Report
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-purple-600/80 hover:bg-purple-600 border border-purple-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <TestTube className="w-5 h-5" />
                Schedule New Test
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-slate-700/80 hover:bg-slate-600/80 border border-slate-600/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Settings className="w-5 h-5" />
                Lab Configuration
              </motion.button>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-50">
            <Aurora
              colorStops={["#3B82F6", "#1E40AF", "#06B6D4", "#0891B2"]}
              amplitude={0.9}
              blend={0.4}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <BlurText
              text="Advanced Lab Network Excellence"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-5xl md:text-7xl font-bold mb-8"
            />

            <p className="text-2xl text-slate-300 mb-16 max-w-4xl mx-auto leading-relaxed">
              Experience the most comprehensive laboratory network integration
              system for Ayurvedic herbs. Real-time connectivity with 247
              certified labs, automated testing workflows, blockchain-verified
              results, and advanced quality assurance protocols with 99.8%
              network uptime.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
              {[
                {
                  label: "Connected Labs",
                  value: realTimeData.totalLabs.toLocaleString(),
                  icon: <FlaskConical className="w-8 h-8" />,
                },
                {
                  label: "Test Success Rate",
                  value: realTimeData.testSuccessRate,
                  icon: <CheckCircle2 className="w-8 h-8" />,
                },
                {
                  label: "Network Uptime",
                  value: realTimeData.networkUptime + "%",
                  icon: <Network className="w-8 h-8" />,
                },
                {
                  label: "Cost Efficiency",
                  value: labData.costAnalysis.efficiencyGains,
                  icon: <Target className="w-8 h-8" />,
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-gradient-to-br from-blue-800/40 to-cyan-800/40 rounded-3xl border border-blue-500/30"
                >
                  <div className="text-blue-400 mb-4 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-blue-300 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col lg:flex-row gap-8 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                className="px-16 py-6 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-3xl font-bold text-white text-xl shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all flex items-center gap-4"
              >
                <FlaskConical className="w-7 h-7" />
                Connect Your Lab
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-16 py-6 border-2 border-slate-600 hover:border-blue-500 bg-slate-800/60 hover:bg-slate-700/80 rounded-3xl font-bold text-white text-xl backdrop-blur-sm transition-all flex items-center gap-4"
              >
                <Eye className="w-7 h-7" />
                View Live Testing
              </motion.button>
            </div>

            {/* Updated Footer Statistics */}
            <div className="mt-20 p-8 bg-gradient-to-r from-slate-800/60 via-blue-900/30 to-slate-800/60 backdrop-blur-xl rounded-3xl border border-blue-500/20 max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-400 mb-2">
                    {realTimeData.monthlyTests.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Monthly Tests Completed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    {labData.qualityControlMetrics.dataIntegrity}%
                  </div>
                  <div className="text-slate-400">Data Integrity Score</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400 mb-2">
                    {realTimeData.avgTurnaroundTime}
                  </div>
                  <div className="text-slate-400">Average Turnaround Time</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-400 mb-2">
                    2025-09-09 21:15:27
                  </div>
                  <div className="text-slate-400">Last Network Update</div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <span className="text-slate-400">Powered by</span>
                <span className="text-blue-400 font-bold ml-2">
                  Advanced Laboratory Network Integration
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-cyan-400 font-bold">
                  Real-time API Connectivity
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-purple-400 font-bold">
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

export default LabIntegrationPage;
