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
  ScatterChart,
  Scatter,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  PieChart,
  Pie,
  Cell,
  Treemap,
} from "recharts";
import {
  Database,
  Shield,
  Zap,
  TrendingUp,
  Activity,
  BarChart3,
  PieChart as PieChartIcon,
  Globe,
  Clock,
  User,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Target,
  Cpu,
  Network,
  DollarSign,
  Gauge,
  FileText,
  Search,
  Filter,
  Download,
  Share,
  RefreshCw,
  Eye,
  Settings,
  ArrowUpRight,
  ArrowDownRight,
  TrendingDown,
  Wallet,
  Lock,
  Unlock,
  Code,
  GitBranch,
  Server,
  CloudLightning,
  Flame,
  Award,
  Star,
} from "lucide-react";
import contractMetricsData from "../../public/data/contract-metrics-data.json";

// Custom tooltip for all charts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-br from-slate-900/95 via-blue-900/95 to-purple-900/95 backdrop-blur-xl p-6 rounded-2xl border-2 border-blue-500/50 shadow-2xl">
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

// Contract type icon mapping
const getContractIcon = (contractId: string) => {
  const iconMap = {
    "seed-certification": "🌱",
    "cultivation-monitoring": "🌿",
    "harvest-optimization": "☀️",
    "quality-assurance": "🔬",
    "blockchain-certification": "🔗",
    "supply-chain": "🚛",
  };
  return iconMap[contractId as keyof typeof iconMap] || "⚗️";
};

// Chart color palette
const COLORS = [
  "#10B981",
  "#3B82F6",
  "#8B5CF6",
  "#F59E0B",
  "#EF4444",
  "#06B6D4",
  "#84CC16",
  "#EC4899",
];

const ContractMetricsPage = () => {
  const [selectedContract, setSelectedContract] = useState(
    contractMetricsData.contractTypes[0]
  );
  const [activeView, setActiveView] = useState("overview");
  const [timeRange, setTimeRange] = useState("24h");
  const [realTimeData, setRealTimeData] = useState({
    ...contractMetricsData.contractOverview,
    networkUptime: parseFloat(
      contractMetricsData.contractOverview.networkUptime.replace("%", "")
    ),
  });
  const [trailKey, setTrailKey] = useState(0);

  const heroRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef);
  const isMetricsInView = useInView(metricsRef);

  // Real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData((prev) => ({
        ...prev,
        totalTransactions:
          prev.totalTransactions + Math.floor(Math.random() * 15),
        dailyActiveContracts:
          prev.dailyActiveContracts + Math.floor(Math.random() * 3),
        networkUptime: Math.min(
          99.99,
          prev.networkUptime + (Math.random() - 0.5) * 0.01
        ),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const metricColorClasses = {
    blue: {
      container:
        "from-blue-900/60 to-blue-800/60 border-blue-500/40 shadow-blue-500/20",
      icon: "text-blue-400",
      value: "text-blue-300",
    },
    green: {
      container:
        "from-green-900/60 to-emerald-800/60 border-green-500/40 shadow-green-500/20",
      icon: "text-green-400",
      value: "text-green-300",
    },
    purple: {
      container:
        "from-purple-900/60 to-purple-800/60 border-purple-500/40 shadow-purple-500/20",
      icon: "text-purple-400",
      value: "text-purple-300",
    },
    cyan: {
      container:
        "from-cyan-900/60 to-cyan-800/60 border-cyan-500/40 shadow-cyan-500/20",
      icon: "text-cyan-400",
      value: "text-cyan-300",
    },
  };

  const trailImages = [
    "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1551434678-e076c223a692?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop",
  ];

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
              colorStops={["#3B82F6", "#1E40AF", "#8B5CF6", "#06B6D4"]}
              blend={0.8}
              amplitude={1.4}
            />
          </div>

          {/* Floating blockchain elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [-40, 40, -40],
                  x: [-25, 25, -25],
                  rotate: [0, 360, 0],
                }}
                transition={{
                  duration: 15 + Math.random() * 10,
                  repeat: Infinity,
                  delay: Math.random() * 15,
                }}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              >
                {i % 6 === 0 && (
                  <Database className="w-12 h-12 text-blue-400" />
                )}
                {i % 6 === 1 && (
                  <Shield className="w-10 h-10 text-purple-400" />
                )}
                {i % 6 === 2 && <Zap className="w-11 h-11 text-cyan-400" />}
                {i % 6 === 3 && <Code className="w-9 h-9 text-green-400" />}
                {i % 6 === 4 && <Network className="w-8 h-8 text-amber-400" />}
                {i % 6 === 5 && <GitBranch className="w-7 h-7 text-pink-400" />}
              </motion.div>
            ))}
          </div>

          <div className="container mx-auto px-6 z-10 relative">
            <div className="max-w-7xl mx-auto text-center">
              {/* Enhanced Status Bar */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex flex-wrap items-center gap-8 mb-12 px-12 py-6 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-purple-900/90 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-blue-400" />
                  <span className="text-blue-400 font-mono font-bold text-lg">
                    2025-09-09 11:45:22
                  </span>
                </div>
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <User className="w-6 h-6 text-purple-400" />
                  <span className="text-purple-400 font-bold text-lg">
                    vkhare2909
                  </span>
                </div>
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Server className="w-6 h-6 text-cyan-400" />
                  <span className="text-cyan-400 font-bold">
                    {realTimeData.networkUptime.toFixed(2)}% Uptime
                  </span>
                </div>
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Activity className="w-6 h-6 text-green-400" />
                  <span className="text-green-400 font-bold">
                    {realTimeData.totalTransactions.toLocaleString()} TX
                  </span>
                </div>
              </motion.div>

              <BlurText
                text="Smart Contract Metrics"
                delay={200}
                animateBy="words"
                direction="top"
                className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
              />

              <div className="relative h-32 w-full mb-12">
                <TextPressure
                  text="Advanced Blockchain Analytics"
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
                Comprehensive real-time analytics and performance monitoring for
                OushadhiChain smart contracts. Track execution metrics, gas
                optimization, network health, and security insights across the
                entire blockchain ecosystem with advanced predictive analytics.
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
                    label: "Total Contracts",
                    value: realTimeData.totalContracts.toLocaleString(),
                    icon: <Database className="w-8 h-8" />,
                    color: "blue",
                    change: realTimeData.monthlyGrowth,
                    trend: "up",
                  },
                  {
                    label: "Success Rate",
                    value: realTimeData.contractSuccessRate,
                    icon: <CheckCircle2 className="w-8 h-8" />,
                    color: "green",
                    change: "+0.3%",
                    trend: "up",
                  },
                  {
                    label: "Total Value Locked",
                    value: realTimeData.totalValueLocked,
                    icon: <DollarSign className="w-8 h-8" />,
                    color: "purple",
                    change: "+23.5%",
                    trend: "up",
                  },
                  {
                    label: "Daily Active",
                    value: realTimeData.dailyActiveContracts.toLocaleString(),
                    icon: <Activity className="w-8 h-8" />,
                    color: "cyan",
                    change: "+8.7%",
                    trend: "up",
                  },
                ].map((metric, index) => {
                  const colorClass =
                    metricColorClasses[
                      metric.color as keyof typeof metricColorClasses
                    ];
                  return (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className={`p-8 rounded-3xl border-2 bg-gradient-to-br shadow-2xl transition-all duration-500 ${colorClass.container}`}
                    >
                      <div
                        className={`${colorClass.icon} mb-4 flex justify-center`}
                      >
                        {metric.icon}
                      </div>
                      <div
                        className={`text-3xl font-bold ${colorClass.value} mb-2`}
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
                        {metric.trend === "up" ? (
                          <ArrowUpRight className="w-4 h-4" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4" />
                        )}
                        {metric.change}
                      </div>
                    </motion.div>
                  );
                })}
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
                    Analytics View:
                  </span>
                  {[
                    {
                      id: "overview",
                      label: "Contract Overview",
                      icon: <BarChart3 className="w-5 h-5" />,
                    },
                    {
                      id: "performance",
                      label: "Performance",
                      icon: <Activity className="w-5 h-5" />,
                    },
                    {
                      id: "security",
                      label: "Security",
                      icon: <Shield className="w-5 h-5" />,
                    },
                    {
                      id: "economics",
                      label: "Economics",
                      icon: <DollarSign className="w-5 h-5" />,
                    },
                    {
                      id: "network",
                      label: "Network Health",
                      icon: <Network className="w-5 h-5" />,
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

        {/* Main Analytics Dashboard */}
        <section ref={metricsRef} className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-40">
            <Aurora
              colorStops={["#1E40AF", "#3B82F6", "#8B5CF6"]}
              amplitude={0.6}
              blend={0.3}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <BlurText
              text="Advanced Contract Analytics"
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
                  className="space-y-8"
                >
                  {/* Contract Types Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {contractMetricsData.contractTypes.map(
                      (contract, index) => (
                        <motion.div
                          key={contract.id}
                          initial={{ opacity: 0, y: 40 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: index * 0.1 }}
                          whileHover={{ scale: 1.02, y: -5 }}
                          onClick={() => {
                            setSelectedContract(contract);
                            setTrailKey((prev) => prev + 1);
                          }}
                          className={`cursor-pointer p-8 rounded-3xl border-2 transition-all duration-500 ${
                            selectedContract.id === contract.id
                              ? "bg-gradient-to-br from-blue-600/30 via-blue-500/20 to-purple-600/30 border-blue-400/60 shadow-2xl shadow-blue-500/40"
                              : "bg-gradient-to-br from-slate-800/60 to-slate-700/60 border-slate-600/40 hover:border-blue-500/50 shadow-xl hover:shadow-blue-500/20"
                          } backdrop-blur-sm`}
                        >
                          {/* ImageTrail Background */}
                          <div className="absolute inset-0 opacity-20 rounded-3xl overflow-hidden">
                            <ImageTrail
                              key={
                                selectedContract.id === contract.id
                                  ? trailKey
                                  : 0
                              }
                              items={trailImages}
                              variant={1}
                            />
                          </div>

                          <div className="relative z-10">
                            {/* Contract Header */}
                            <div className="flex items-center gap-4 mb-6">
                              <div
                                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
                                style={{
                                  backgroundColor: `${contract.color}20`,
                                  border: `2px solid ${contract.color}40`,
                                }}
                              >
                                {contract.icon}
                              </div>
                              <div>
                                <h3 className="text-2xl font-bold text-white mb-1">
                                  {contract.name}
                                </h3>
                                <p className="text-slate-400 text-sm">
                                  v{contract.version}
                                </p>
                              </div>
                            </div>

                            <p className="text-slate-300 mb-6 leading-relaxed">
                              {contract.description}
                            </p>

                            {/* Key Metrics */}
                            <div className="grid grid-cols-2 gap-4 mb-6">
                              <div className="text-center p-4 bg-slate-700/30 rounded-2xl">
                                <div className="text-2xl font-bold text-blue-400 mb-1">
                                  {contract.totalDeployed.toLocaleString()}
                                </div>
                                <div className="text-slate-400 text-sm">
                                  Total Deployed
                                </div>
                              </div>
                              <div className="text-center p-4 bg-slate-700/30 rounded-2xl">
                                <div className="text-2xl font-bold text-green-400 mb-1">
                                  {contract.successRate}
                                </div>
                                <div className="text-slate-400 text-sm">
                                  Success Rate
                                </div>
                              </div>
                              <div className="text-center p-4 bg-slate-700/30 rounded-2xl">
                                <div className="text-2xl font-bold text-purple-400 mb-1">
                                  {contract.averageExecutionTime}
                                </div>
                                <div className="text-slate-400 text-sm">
                                  Avg Execution
                                </div>
                              </div>
                              <div className="text-center p-4 bg-slate-700/30 rounded-2xl">
                                <div className="text-2xl font-bold text-amber-400 mb-1">
                                  {contract.gasEfficiency}
                                </div>
                                <div className="text-slate-400 text-sm">
                                  Gas Efficiency
                                </div>
                              </div>
                            </div>

                            {/* Features */}
                            <div className="mb-6">
                              <h4 className="text-lg font-semibold text-white mb-3">
                                Key Features
                              </h4>
                              <div className="space-y-2">
                                {contract.features
                                  .slice(0, 3)
                                  .map((feature, idx) => (
                                    <div
                                      key={idx}
                                      className="flex items-center gap-2"
                                    >
                                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                                      <span className="text-slate-300 text-sm">
                                        {feature}
                                      </span>
                                    </div>
                                  ))}
                              </div>
                            </div>

                            {/* Contract Address */}
                            <div className="p-4 bg-slate-900/40 rounded-2xl border border-slate-600/30">
                              <div className="text-slate-400 text-xs mb-1">
                                Contract Address:
                              </div>
                              <div className="text-blue-400 font-mono text-sm">
                                {contract.contractAddress}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )
                    )}
                  </div>

                  {/* Selected Contract Deep Dive */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <div className="text-4xl">{selectedContract.icon}</div>
                      {selectedContract.name} - Deep Dive Analytics
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Key Metrics Details */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Performance Metrics
                        </h4>
                        <div className="space-y-4">
                          {Object.entries(selectedContract.keyMetrics).map(
                            ([key, value]) => (
                              <div
                                key={key}
                                className="flex justify-between items-center p-4 bg-blue-500/10 rounded-xl border border-blue-500/20"
                              >
                                <span className="text-slate-300 capitalize font-medium">
                                  {key.replace(/([A-Z])/g, " $1").trim()}:
                                </span>
                                <span className="text-blue-400 font-bold text-lg">
                                  {value}
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      </div>

                      {/* Interactive 3D Visualization */}
                      <div className="relative h-80 rounded-2xl overflow-hidden">
                        <Orb
                          hoverIntensity={0.8}
                          rotateOnHover={true}
                          hue={
                            parseInt(
                              selectedContract.color.replace("#", ""),
                              16
                            ) % 360
                          }
                          forceHoverState={false}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-6">
                          <div className="text-center">
                            <h4 className="text-2xl font-bold text-white mb-2">
                              Contract Visualization
                            </h4>
                            <p className="text-slate-200">
                              {selectedContract.name}
                            </p>
                            <div className="mt-3 px-4 py-2 bg-blue-600/80 rounded-xl">
                              <span className="text-white font-semibold">
                                {selectedContract.activeInstances.toLocaleString()}{" "}
                                Active Instances
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* All Features List */}
                    <div className="mt-8">
                      <h4 className="text-2xl font-bold text-white mb-6">
                        Complete Feature Set
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedContract.features.map((feature, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-3 p-4 bg-slate-700/30 rounded-xl"
                          >
                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                            <span className="text-slate-300">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "performance" && (
                <motion.div
                  key="performance"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Transaction Throughput */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Activity className="w-6 h-6 text-green-400" />
                      24H Transaction Throughput
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={
                            contractMetricsData.performanceMetrics
                              .transactionThroughput
                          }
                        >
                          <defs>
                            <linearGradient
                              id="txGradient"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="5%"
                                stopColor="#10B981"
                                stopOpacity={0.8}
                              />
                              <stop
                                offset="95%"
                                stopColor="#10B981"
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
                            dataKey="transactions"
                            name="Transactions"
                            stroke="#10B981"
                            fill="url(#txGradient)"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="avgLatency"
                            name="Avg Latency (s)"
                            stroke="#F59E0B"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Contract Execution Stats */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <BarChart3 className="w-6 h-6 text-purple-400" />
                      Weekly Execution Statistics
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={
                            contractMetricsData.performanceMetrics
                              .contractExecutionStats
                          }
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis dataKey="date" stroke="#9CA3AF" />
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
                            dataKey="executions"
                            name="Total Executions"
                            fill="#8B5CF6"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="successRate"
                            name="Success Rate %"
                            stroke="#10B981"
                            strokeWidth={3}
                          />
                          <Line
                            yAxisId="left"
                            type="monotone"
                            dataKey="avgGas"
                            name="Avg Gas Used"
                            stroke="#F59E0B"
                            strokeWidth={2}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Gas Optimization */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Zap className="w-6 h-6 text-amber-400" />
                      Gas Optimization Results
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={
                            contractMetricsData.performanceMetrics
                              .gasOptimization
                          }
                          layout="horizontal"
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis type="number" stroke="#9CA3AF" />
                          <YAxis
                            type="category"
                            dataKey="contract"
                            stroke="#9CA3AF"
                            width={150}
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Bar
                            dataKey="originalGas"
                            name="Original Gas"
                            fill="#EF4444"
                            opacity={0.7}
                          />
                          <Bar
                            dataKey="optimizedGas"
                            name="Optimized Gas"
                            fill="#10B981"
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Recent Transactions */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-cyan-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-cyan-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Clock className="w-6 h-6 text-cyan-400" />
                      Recent Transactions
                    </h3>
                    <div className="space-y-4 max-h-80 overflow-y-auto">
                      {contractMetricsData.recentTransactions.map(
                        (tx, index) => (
                          <motion.div
                            key={tx.txHash}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-4 bg-cyan-500/10 rounded-2xl border border-cyan-500/20"
                          >
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <h4 className="text-lg font-semibold text-white">
                                  {tx.contractType}
                                </h4>
                                <p className="text-cyan-400 text-sm">
                                  {tx.function}
                                </p>
                              </div>
                              <div className="text-right">
                                <div className="text-lg font-bold text-cyan-400">
                                  {tx.value}
                                </div>
                                <div
                                  className={`text-sm px-2 py-1 rounded-full ${
                                    tx.status === "Success"
                                      ? "bg-green-500/20 text-green-400"
                                      : "bg-red-500/20 text-red-400"
                                  }`}
                                >
                                  {tx.status}
                                </div>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-slate-400">
                                  Gas Used:
                                </span>
                                <span className="text-white font-semibold ml-2">
                                  {tx.gasUsed.toLocaleString()}
                                </span>
                              </div>
                              <div>
                                <span className="text-slate-400">Block:</span>
                                <span className="text-white font-semibold ml-2">
                                  {tx.blockNumber.toLocaleString()}
                                </span>
                              </div>
                            </div>
                            <div className="mt-2 text-xs">
                              <span className="text-slate-400">Hash:</span>
                              <span className="text-cyan-400 font-mono ml-2">
                                {tx.txHash}
                              </span>
                            </div>
                          </motion.div>
                        )
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "security" && (
                <motion.div
                  key="security"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Security Overview */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-red-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-red-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Shield className="w-6 h-6 text-red-400" />
                      Security Assessment Overview
                    </h3>

                    <div className="text-center mb-8">
                      <div className="text-6xl font-bold text-red-400 mb-2">
                        {contractMetricsData.securityMetrics.securityScore}
                      </div>
                      <div className="text-slate-400 text-lg">
                        Overall Security Score
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[
                        {
                          label: "Critical Vulnerabilities",
                          value:
                            contractMetricsData.securityMetrics
                              .criticalVulnerabilities,
                          color: "red",
                        },
                        {
                          label: "High Vulnerabilities",
                          value:
                            contractMetricsData.securityMetrics
                              .highVulnerabilities,
                          color: "orange",
                        },
                        {
                          label: "Medium Vulnerabilities",
                          value:
                            contractMetricsData.securityMetrics
                              .mediumVulnerabilities,
                          color: "yellow",
                        },
                        {
                          label: "Low Vulnerabilities",
                          value:
                            contractMetricsData.securityMetrics
                              .lowVulnerabilities,
                          color: "green",
                        },
                      ].map((item, index) => (
                        <div
                          key={item.label}
                          className="flex justify-between items-center p-4 bg-slate-700/30 rounded-xl"
                        >
                          <span className="text-slate-300">{item.label}:</span>
                          <div className="flex items-center gap-3">
                            <span
                              className={`text-2xl font-bold ${
                                item.color === "red"
                                  ? "text-red-400"
                                  : item.color === "orange"
                                  ? "text-orange-400"
                                  : item.color === "yellow"
                                  ? "text-yellow-400"
                                  : "text-green-400"
                              }`}
                            >
                              {item.value}
                            </span>
                            {item.value === 0 && (
                              <CheckCircle2 className="w-5 h-5 text-green-400" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Security Timeline */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Award className="w-6 h-6 text-green-400" />
                      Security Achievements
                    </h3>
                    <div className="space-y-6">
                      <div className="p-6 bg-green-500/10 rounded-2xl border border-green-500/20">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                            <CheckCircle2 className="w-6 h-6 text-green-400" />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-white">
                              Zero Critical Vulnerabilities
                            </h4>
                            <p className="text-green-400 text-sm">
                              Perfect security record maintained
                            </p>
                          </div>
                        </div>
                        <p className="text-slate-300">
                          All {contractMetricsData.securityMetrics.totalAudits}{" "}
                          audits completed with no critical issues found.
                        </p>
                      </div>

                      <div className="p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                            <DollarSign className="w-6 h-6 text-blue-400" />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-white">
                              Bug Bounty Program
                            </h4>
                            <p className="text-blue-400 text-sm">
                              Active community security program
                            </p>
                          </div>
                        </div>
                        <p className="text-slate-300">
                          Total rewards distributed:{" "}
                          <span className="text-blue-400 font-bold">
                            {
                              contractMetricsData.securityMetrics
                                .whiteHackerRewards
                            }
                          </span>
                        </p>
                      </div>

                      <div className="p-6 bg-purple-500/10 rounded-2xl border border-purple-500/20">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                            <Target className="w-6 h-6 text-purple-400" />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-white">
                              Penetration Testing
                            </h4>
                            <p className="text-purple-400 text-sm">
                              Regular security assessments
                            </p>
                          </div>
                        </div>
                        <p className="text-slate-300">
                          {contractMetricsData.securityMetrics.penetrationTests}{" "}
                          tests completed • Last audit:{" "}
                          <span className="text-purple-400 font-bold">
                            {contractMetricsData.securityMetrics.lastAuditDate}
                          </span>
                        </p>
                      </div>

                      <div className="p-6 bg-amber-500/10 rounded-2xl border border-amber-500/20">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center">
                            <Star className="w-6 h-6 text-amber-400" />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-white">
                              Security Incidents
                            </h4>
                            <p className="text-amber-400 text-sm">
                              Incident-free operation
                            </p>
                          </div>
                        </div>
                        <p className="text-slate-300">
                          <span className="text-amber-400 font-bold">
                            {
                              contractMetricsData.securityMetrics
                                .securityIncidents
                            }
                          </span>{" "}
                          security incidents in 2025
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Vulnerability Distribution Pie Chart */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-indigo-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <PieChartIcon className="w-6 h-6 text-indigo-400" />
                      Vulnerability Distribution
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              {
                                name: "Critical",
                                value:
                                  contractMetricsData.securityMetrics
                                    .criticalVulnerabilities,
                                color: "#EF4444",
                              },
                              {
                                name: "High",
                                value:
                                  contractMetricsData.securityMetrics
                                    .highVulnerabilities,
                                color: "#F97316",
                              },
                              {
                                name: "Medium",
                                value:
                                  contractMetricsData.securityMetrics
                                    .mediumVulnerabilities,
                                color: "#EAB308",
                              },
                              {
                                name: "Low",
                                value:
                                  contractMetricsData.securityMetrics
                                    .lowVulnerabilities,
                                color: "#10B981",
                              },
                              { name: "Clean", value: 200, color: "#06B6D4" },
                            ]}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={120}
                            paddingAngle={5}
                            dataKey="value"
                            label={(entry) => `${entry.name}: ${entry.value}`}
                          >
                            {[
                              {
                                name: "Critical",
                                value:
                                  contractMetricsData.securityMetrics
                                    .criticalVulnerabilities,
                                color: "#EF4444",
                              },
                              {
                                name: "High",
                                value:
                                  contractMetricsData.securityMetrics
                                    .highVulnerabilities,
                                color: "#F97316",
                              },
                              {
                                name: "Medium",
                                value:
                                  contractMetricsData.securityMetrics
                                    .mediumVulnerabilities,
                                color: "#EAB308",
                              },
                              {
                                name: "Low",
                                value:
                                  contractMetricsData.securityMetrics
                                    .lowVulnerabilities,
                                color: "#10B981",
                              },
                              { name: "Clean", value: 200, color: "#06B6D4" },
                            ].map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Security Best Practices */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Lock className="w-6 h-6 text-emerald-400" />
                      Security Best Practices
                    </h3>
                    <div className="space-y-4">
                      {[
                        {
                          practice: "Multi-signature wallet implementation",
                          status: "Active",
                          icon: (
                            <CheckCircle2 className="w-5 h-5 text-green-400" />
                          ),
                        },
                        {
                          practice: "Time-locked contract upgrades",
                          status: "Implemented",
                          icon: (
                            <CheckCircle2 className="w-5 h-5 text-green-400" />
                          ),
                        },
                        {
                          practice: "Emergency pause mechanisms",
                          status: "Available",
                          icon: (
                            <CheckCircle2 className="w-5 h-5 text-green-400" />
                          ),
                        },
                        {
                          practice: "Automated security monitoring",
                          status: "24/7 Active",
                          icon: (
                            <CheckCircle2 className="w-5 h-5 text-green-400" />
                          ),
                        },
                        {
                          practice: "Regular code audits",
                          status: "Quarterly",
                          icon: (
                            <CheckCircle2 className="w-5 h-5 text-green-400" />
                          ),
                        },
                        {
                          practice: "Formal verification proofs",
                          status: "Complete",
                          icon: (
                            <CheckCircle2 className="w-5 h-5 text-green-400" />
                          ),
                        },
                      ].map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20"
                        >
                          <div className="flex items-center gap-3">
                            {item.icon}
                            <span className="text-slate-300">
                              {item.practice}
                            </span>
                          </div>
                          <span className="text-emerald-400 font-bold">
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "economics" && (
                <motion.div
                  key="economics"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Economic Overview */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-yellow-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-yellow-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <DollarSign className="w-6 h-6 text-yellow-400" />
                      Economic Metrics Overview
                    </h3>
                    <div className="space-y-6">
                      {[
                        {
                          label: "Total Value Transacted",
                          value:
                            contractMetricsData.economicMetrics
                              .totalValueTransacted,
                          icon: (
                            <TrendingUp className="w-6 h-6 text-green-400" />
                          ),
                        },
                        {
                          label: "Daily Volume",
                          value:
                            contractMetricsData.economicMetrics.dailyVolume,
                          icon: <Activity className="w-6 h-6 text-blue-400" />,
                        },
                        {
                          label: "Average Transaction Value",
                          value:
                            contractMetricsData.economicMetrics
                              .averageTransactionValue,
                          icon: <Target className="w-6 h-6 text-purple-400" />,
                        },
                        {
                          label: "Staking Rewards",
                          value:
                            contractMetricsData.economicMetrics.stakingRewards,
                          icon: <Award className="w-6 h-6 text-emerald-400" />,
                        },
                        {
                          label: "Network Fees",
                          value:
                            contractMetricsData.economicMetrics.networkFees,
                          icon: <Zap className="w-6 h-6 text-amber-400" />,
                        },
                      ].map((metric, index) => (
                        <div
                          key={metric.label}
                          className="flex items-center justify-between p-6 bg-yellow-500/10 rounded-2xl border border-yellow-500/20"
                        >
                          <div className="flex items-center gap-4">
                            {metric.icon}
                            <span className="text-slate-300 text-lg">
                              {metric.label}
                            </span>
                          </div>
                          <span className="text-2xl font-bold text-yellow-400">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Token Economics */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Wallet className="w-6 h-6 text-purple-400" />
                      AYUR Token Economics
                    </h3>

                    <div className="text-center mb-8">
                      <div className="text-5xl font-bold text-purple-400 mb-2">
                        100M
                      </div>
                      <div className="text-slate-400 text-lg">Total Supply</div>
                      <div className="text-3xl font-bold text-green-400 mt-4">
                        67.89M
                      </div>
                      <div className="text-slate-400">Circulating Supply</div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-purple-500/10 rounded-xl border border-purple-500/20">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300">
                            Circulating Supply
                          </span>
                          <span className="text-purple-400 font-bold">
                            67.9%
                          </span>
                        </div>
                        <div className="h-3 bg-slate-700 rounded-full mt-2 overflow-hidden">
                          <div
                            className="h-full bg-purple-500 rounded-full"
                            style={{ width: "67.9%" }}
                          />
                        </div>
                      </div>

                      <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300">Staked Tokens</span>
                          <span className="text-blue-400 font-bold">45.2M</span>
                        </div>
                        <div className="h-3 bg-slate-700 rounded-full mt-2 overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: "45.2%" }}
                          />
                        </div>
                      </div>

                      <div className="p-4 bg-red-500/10 rounded-xl border border-red-500/20">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-slate-300">Burned Tokens</span>
                          <span className="text-red-400 font-bold">
                            {contractMetricsData.economicMetrics.burnedTokens}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Flame className="w-4 h-4 text-red-400" />
                          <span className="text-slate-400 text-sm">
                            Deflationary mechanism active
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Revenue Distribution */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <PieChartIcon className="w-6 h-6 text-green-400" />
                      Revenue Distribution
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              {
                                name: "Staking Rewards",
                                value: 35,
                                color: "#10B981",
                              },
                              {
                                name: "Network Fees",
                                value: 25,
                                color: "#3B82F6",
                              },
                              {
                                name: "Development Fund",
                                value: 20,
                                color: "#8B5CF6",
                              },
                              { name: "Treasury", value: 15, color: "#F59E0B" },
                              { name: "Community", value: 5, color: "#EF4444" },
                            ]}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={120}
                            paddingAngle={3}
                            dataKey="value"
                            label={(entry) => `${entry.name}: ${entry.value}%`}
                          >
                            {[
                              {
                                name: "Staking Rewards",
                                value: 35,
                                color: "#10B981",
                              },
                              {
                                name: "Network Fees",
                                value: 25,
                                color: "#3B82F6",
                              },
                              {
                                name: "Development Fund",
                                value: 20,
                                color: "#8B5CF6",
                              },
                              { name: "Treasury", value: 15, color: "#F59E0B" },
                              { name: "Community", value: 5, color: "#EF4444" },
                            ].map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Economic Projections */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-cyan-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-cyan-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <TrendingUp className="w-6 h-6 text-cyan-400" />
                      Growth Projections
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                          data={
                            contractMetricsData.predictiveAnalytics
                              .projectedGrowth
                          }
                        >
                          <defs>
                            <linearGradient
                              id="growthGradient"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="5%"
                                stopColor="#06B6D4"
                                stopOpacity={0.8}
                              />
                              <stop
                                offset="95%"
                                stopColor="#06B6D4"
                                stopOpacity={0.1}
                              />
                            </linearGradient>
                          </defs>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis dataKey="month" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Area
                            type="monotone"
                            dataKey="contracts"
                            stroke="#06B6D4"
                            fill="url(#growthGradient)"
                            name="Projected Contracts"
                          />
                          <Line
                            type="monotone"
                            dataKey="confidence"
                            stroke="#F59E0B"
                            strokeWidth={3}
                            name="Confidence %"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "network" && (
                <motion.div
                  key="network"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Node Distribution */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Globe className="w-6 h-6 text-blue-400" />
                      Global Node Distribution
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={
                            contractMetricsData.networkHealth.nodeDistribution
                          }
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis
                            dataKey="region"
                            stroke="#9CA3AF"
                            angle={-45}
                            textAnchor="end"
                            height={100}
                          />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Bar
                            dataKey="nodes"
                            name="Active Nodes"
                            fill="#3B82F6"
                          />
                          <Bar
                            dataKey="uptime"
                            name="Uptime %"
                            fill="#10B981"
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Validator Metrics */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Shield className="w-6 h-6 text-emerald-400" />
                      Top Validators Performance
                    </h3>
                    <div className="space-y-4">
                      {contractMetricsData.networkHealth.validatorMetrics.map(
                        (validator, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 bg-emerald-500/10 rounded-2xl border border-emerald-500/20"
                          >
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h4 className="text-lg font-bold text-white">
                                  {validator.validator}
                                </h4>
                                <p className="text-emerald-400 text-sm">
                                  Stake: {validator.stake}
                                </p>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-bold text-emerald-400">
                                  {validator.uptime}%
                                </div>
                                <div className="text-slate-400 text-sm">
                                  Uptime
                                </div>
                              </div>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                Rewards Earned:
                              </span>
                              <span className="text-emerald-400 font-bold">
                                {validator.rewards}
                              </span>
                            </div>
                            <div className="h-2 bg-slate-700 rounded-full mt-3 overflow-hidden">
                              <div
                                className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                                style={{ width: `${validator.uptime}%` }}
                              />
                            </div>
                          </motion.div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Network Health Indicators */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Gauge className="w-6 h-6 text-purple-400" />
                      Network Health Indicators
                    </h3>

                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-5xl font-bold text-purple-400 mb-2">
                          {realTimeData.networkUptime.toFixed(2)}%
                        </div>
                        <div className="text-slate-400 text-lg">
                          Overall Network Uptime
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-purple-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-purple-400 mb-1">
                            {realTimeData.averageGasPrice}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Avg Gas Price
                          </div>
                        </div>
                        <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-blue-400 mb-1">
                            2.3s
                          </div>
                          <div className="text-slate-400 text-sm">
                            Block Time
                          </div>
                        </div>
                        <div className="text-center p-4 bg-green-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-green-400 mb-1">
                            389
                          </div>
                          <div className="text-slate-400 text-sm">
                            Active Validators
                          </div>
                        </div>
                        <div className="text-center p-4 bg-amber-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-amber-400 mb-1">
                            99.9%
                          </div>
                          <div className="text-slate-400 text-sm">
                            Finality Rate
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-700/30 rounded-xl">
                        <h5 className="text-lg font-semibold text-white mb-3">
                          Network Status
                        </h5>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-300">Consensus</span>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-400" />
                              <span className="text-green-400 font-bold">
                                Healthy
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-300">P2P Network</span>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-400" />
                              <span className="text-green-400 font-bold">
                                Stable
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-300">
                              API Endpoints
                            </span>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-400" />
                              <span className="text-green-400 font-bold">
                                Operational
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Network Latency Map */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-cyan-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-cyan-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <CloudLightning className="w-6 h-6 text-cyan-400" />
                      Regional Network Latency
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={
                            contractMetricsData.networkHealth.nodeDistribution
                          }
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis
                            dataKey="region"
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
                            dataKey="nodes"
                            name="Node Count"
                            fill="#06B6D4"
                            opacity={0.7}
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="latency"
                            name="Latency (ms)"
                            stroke="#F59E0B"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Predictive Analytics & Recommendations */}
            <div className="mt-16 bg-gradient-to-br from-slate-800/80 via-indigo-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 p-8 shadow-2xl">
              <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                <Zap className="w-8 h-8 text-indigo-400" />
                AI-Powered Insights & Recommendations
              </h3>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {/* Optimization Recommendations */}
                <div>
                  <h4 className="text-2xl font-bold text-white mb-6">
                    Optimization Recommendations
                  </h4>
                  <div className="space-y-4">
                    {contractMetricsData.predictiveAnalytics.optimizationRecommendations.map(
                      (recommendation, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start gap-4 p-6 bg-indigo-500/10 rounded-2xl border border-indigo-500/20"
                        >
                          <div className="w-8 h-8 bg-indigo-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <TrendingUp className="w-4 h-4 text-indigo-400" />
                          </div>
                          <div>
                            <p className="text-slate-300 leading-relaxed">
                              {recommendation}
                            </p>
                            <div className="mt-3 flex items-center gap-2">
                              <span className="text-indigo-400 text-sm font-semibold">
                                Priority: High
                              </span>
                              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
                              <span className="text-slate-400 text-sm">
                                Impact: Significant
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      )
                    )}
                  </div>
                </div>

                {/* Risk Assessment */}
                <div>
                  <h4 className="text-2xl font-bold text-white mb-6">
                    Risk Assessment Matrix
                  </h4>
                  <div className="space-y-4">
                    {contractMetricsData.predictiveAnalytics.riskAssessment.map(
                      (risk, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-6 bg-slate-700/30 rounded-2xl border border-slate-600/30"
                        >
                          <div className="flex justify-between items-start mb-4">
                            <h5 className="text-lg font-semibold text-white">
                              {risk.risk}
                            </h5>
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-bold ${
                                risk.impact === "High"
                                  ? "bg-red-500/20 text-red-400"
                                  : risk.impact === "Medium"
                                  ? "bg-amber-500/20 text-amber-400"
                                  : "bg-green-500/20 text-green-400"
                              }`}
                            >
                              {risk.impact} Impact
                            </span>
                          </div>

                          <div className="mb-4">
                            <div className="flex justify-between text-sm mb-2">
                              <span className="text-slate-400">
                                Probability:
                              </span>
                              <span className="text-white font-semibold">
                                {risk.probability}%
                              </span>
                            </div>
                            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  risk.probability > 60
                                    ? "bg-red-500"
                                    : risk.probability > 30
                                    ? "bg-amber-500"
                                    : "bg-green-500"
                                }`}
                                style={{ width: `${risk.probability}%` }}
                              />
                            </div>
                          </div>

                          <div className="text-slate-300 text-sm">
                            <span className="text-slate-400">Mitigation:</span>{" "}
                            {risk.mitigation}
                          </div>
                        </motion.div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap justify-center gap-6 mt-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-blue-600/80 hover:bg-blue-600 border border-blue-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <RefreshCw className="w-5 h-5" />
                Refresh Metrics
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-emerald-600/80 hover:bg-emerald-600 border border-emerald-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Download className="w-5 h-5" />
                Export Report
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-purple-600/80 hover:bg-purple-600 border border-purple-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Settings className="w-5 h-5" />
                Configure Alerts
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-slate-700/80 hover:bg-slate-600/80 border border-slate-600/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Share className="w-5 h-5" />
                Share Dashboard
              </motion.button>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-50">
            <Aurora
              colorStops={["#3B82F6", "#1E40AF", "#8B5CF6", "#06B6D4"]}
              amplitude={0.9}
              blend={0.4}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <BlurText
              text="Monitor Smart Contract Excellence"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-5xl md:text-7xl font-bold mb-8"
            />

            <p className="text-2xl text-slate-300 mb-16 max-w-4xl mx-auto leading-relaxed">
              Experience the most advanced smart contract monitoring and
              analytics platform. Track performance, ensure security, and
              optimize your blockchain operations with real-time insights and
              predictive analytics.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
              {[
                {
                  label: "Contract Success Rate",
                  value: realTimeData.contractSuccessRate,
                  icon: <CheckCircle2 className="w-8 h-8" />,
                },
                {
                  label: "Network Uptime",
                  value: realTimeData.networkUptime.toFixed(2) + "%",
                  icon: <Server className="w-8 h-8" />,
                },
                {
                  label: "Security Score",
                  value:
                    contractMetricsData.securityMetrics.securityScore + "/100",
                  icon: <Shield className="w-8 h-8" />,
                },
                {
                  label: "Gas Optimization",
                  value: "24% Saved",
                  icon: <Zap className="w-8 h-8" />,
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-gradient-to-br from-blue-800/40 to-purple-800/40 rounded-3xl border border-blue-500/30"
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
                className="px-16 py-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-3xl font-bold text-white text-xl shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all flex items-center gap-4"
              >
                <Eye className="w-7 h-7" />
                Start Monitoring
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-16 py-6 border-2 border-slate-600 hover:border-blue-500 bg-slate-800/60 hover:bg-slate-700/80 rounded-3xl font-bold text-white text-xl backdrop-blur-sm transition-all flex items-center gap-4"
              >
                <FileText className="w-7 h-7" />
                View Documentation
              </motion.button>
            </div>

            {/* Updated Footer Statistics */}
            <div className="mt-20 p-8 bg-gradient-to-r from-slate-800/60 via-blue-900/30 to-slate-800/60 backdrop-blur-xl rounded-3xl border border-blue-500/20 max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-400 mb-2">
                    {realTimeData.totalValueLocked}
                  </div>
                  <div className="text-slate-400">Total Value Locked</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400 mb-2">
                    {realTimeData.uniqueUsers.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Unique Users</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    {realTimeData.dailyActiveContracts.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Daily Active Contracts</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-400 mb-2">
                    2025-09-09 11:54:46
                  </div>
                  <div className="text-slate-400">Last Updated</div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <span className="text-slate-400">Powered by</span>
                <span className="text-blue-400 font-bold ml-2">
                  OushadhiChain Smart Contract Network
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-purple-400 font-bold">
                  Advanced Analytics Engine
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-cyan-400 font-bold">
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

export default ContractMetricsPage;
