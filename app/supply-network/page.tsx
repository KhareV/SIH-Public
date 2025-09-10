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
  Truck,
  Package,
  MapPin,
  Route,
  Warehouse,
  TrendingUp,
  Activity,
  BarChart3,
  PieChart as PieChartIcon,
  Globe,
  Shield,
  Award,
  CheckCircle2,
  AlertTriangle,
  Clock,
  User,
  Database,
  Zap,
  Eye,
  Target,
  Search,
  Filter,
  Download,
  Share,
  Settings,
  RefreshCw,
  Navigation,
  Compass,
  Radio,
  Satellite,
  Network,
  Thermometer,
  Droplets,
  Box,
  FileText,
  Star,
  Gauge,
  CloudLightning,
  Layers,
  Link,
  Server,
  Cpu,
  HardDrive,
  Monitor,
  Wifi,
  Leaf,
  Recycle,
  Users,
  TreePine,
  Factory,
} from "lucide-react";
import supplyData from "../../public/data/supply-network-data.json";

// Custom tooltip for all charts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-br from-orange-900/95 via-slate-900/95 to-red-900/95 backdrop-blur-xl p-6 rounded-2xl border-2 border-orange-500/50 shadow-2xl">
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

// Network node icon mapping
const getNodeIcon = (nodeId: string) => {
  const iconMap = {
    "DIST-NORTH-001": "🏔️",
    "DIST-SOUTH-002": "🌿",
    "DIST-WEST-003": "🏭",
    "DIST-EAST-004": "🌱",
  };
  return iconMap[nodeId as keyof typeof iconMap] || "🚛";
};

// Status colors
const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "operational":
      return "#10B981";
    case "high activity":
      return "#F59E0B";
    case "in transit":
      return "#3B82F6";
    case "quality verification":
      return "#8B5CF6";
    case "export processing":
      return "#EC4899";
    case "delivered":
      return "#059669";
    default:
      return "#6B7280";
  }
};

// Chart color palette
const COLORS = [
  "#F97316",
  "#DC2626",
  "#10B981",
  "#3B82F6",
  "#8B5CF6",
  "#F59E0B",
  "#84CC16",
  "#EC4899",
];

const SupplyNetworkPage = () => {
  const [selectedNode, setSelectedNode] = useState(supplyData.networkNodes[0]);
  const [selectedShipment, setSelectedShipment] = useState(
    supplyData.activeShipments[0]
  );
  const [activeView, setActiveView] = useState("overview");
  const [realTimeData, setRealTimeData] = useState(
    supplyData.supplyNetworkOverview
  );
  const [trailKey, setTrailKey] = useState(0);

  const heroRef = useRef<HTMLDivElement>(null);
  const networkRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef);
  const isNetworkInView = useInView(networkRef);

  // Real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData((prev) => ({
        ...prev,
        dailyShipments: prev.dailyShipments + Math.floor(Math.random() * 8),
        activeDistributors:
          prev.activeDistributors + Math.floor(Math.random() * 3) - 1,
        realTimeVisibility: Math.min(
          99.99,
          parseFloat(prev.realTimeVisibility) + (Math.random() - 0.5) * 0.02
        ).toFixed(2),
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const trailImages = [
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1553413077-190dd305871c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=300&h=300&fit=crop",
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-orange-900/10 to-slate-900 text-white overflow-hidden">
        {/* Enhanced Hero Section */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <Aurora
              colorStops={["#F97316", "#EA580C", "#DC2626", "#B91C1C"]}
              blend={0.8}
              amplitude={1.4}
            />
          </div>

          {/* Floating supply chain elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
            {[...Array(22)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [-60, 60, -60],
                  x: [-40, 40, -40],
                  rotate: [0, 360, 0],
                }}
                transition={{
                  duration: 22 + Math.random() * 18,
                  repeat: Infinity,
                  delay: Math.random() * 25,
                }}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              >
                {i % 11 === 0 && (
                  <Truck className="w-12 h-12 text-orange-400" />
                )}
                {i % 11 === 1 && <Package className="w-10 h-10 text-red-400" />}
                {i % 11 === 2 && (
                  <Warehouse className="w-11 h-11 text-amber-400" />
                )}
                {i % 11 === 3 && <Route className="w-9 h-9 text-yellow-400" />}
                {i % 11 === 4 && <Globe className="w-8 h-8 text-rose-400" />}
                {i % 11 === 5 && (
                  <Navigation className="w-7 h-7 text-orange-300" />
                )}
                {i % 11 === 6 && <Network className="w-10 h-10 text-red-300" />}
                {i % 11 === 7 && <MapPin className="w-9 h-9 text-amber-300" />}
                {i % 11 === 8 && <Box className="w-8 h-8 text-orange-500" />}
                {i % 11 === 9 && <Factory className="w-7 h-7 text-red-500" />}
                {i % 11 === 10 && (
                  <Satellite className="w-6 h-6 text-yellow-500" />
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
                className="inline-flex flex-wrap items-center gap-8 mb-12 px-12 py-6 bg-gradient-to-r from-orange-900/90 via-slate-900/90 to-red-900/90 backdrop-blur-xl rounded-3xl border-2 border-orange-500/30 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-orange-400" />
                  <span className="text-orange-400 font-mono font-bold text-lg">
                    2025-09-09 21:21:06
                  </span>
                </div>
                <div className="w-3 h-3 bg-orange-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <User className="w-6 h-6 text-red-400" />
                  <span className="text-red-400 font-bold text-lg">
                    vkhare2909
                  </span>
                </div>
                <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Truck className="w-6 h-6 text-amber-400" />
                  <span className="text-amber-400 font-bold">
                    {realTimeData.dailyShipments} Shipments
                  </span>
                </div>
                <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400" />
                  <span className="text-green-400 font-bold">
                    {realTimeData.deliverySuccess} Success
                  </span>
                </div>
              </motion.div>

              <BlurText
                text="Supply Chain Network"
                delay={200}
                animateBy="words"
                direction="top"
                className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-orange-400 via-red-400 to-amber-400 bg-clip-text text-transparent"
              />

              <div className="relative h-32 w-full mb-12">
                <TextPressure
                  text="Manufacturer & Distributor Connectivity"
                  flex={true}
                  alpha={true}
                  stroke={true}
                  width={true}
                  weight={true}
                  italic={false}
                  textColor="#F97316"
                  strokeColor="#EA580C"
                  minFontSize={24}
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-2xl text-slate-300 mb-16 max-w-5xl mx-auto leading-relaxed"
              >
                Comprehensive supply chain network connecting 3,456 suppliers,
                2,890 distributors, and 15,678 retail outlets across India and
                12 international markets. Real-time tracking with blockchain
                verification, quality assurance, and sustainable logistics
                optimization with 98.9% delivery success rate.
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
                    label: "Total Suppliers",
                    value: realTimeData.totalSuppliers.toLocaleString(),
                    icon: <Factory className="w-8 h-8" />,
                    color: "orange",
                    change: "+156 this month",
                    trend: "up",
                  },
                  {
                    label: "Daily Shipments",
                    value: realTimeData.dailyShipments.toLocaleString(),
                    icon: <Truck className="w-8 h-8" />,
                    color: "red",
                    change: "+23.4%",
                    trend: "up",
                  },
                  {
                    label: "Network Coverage",
                    value: realTimeData.networkCoverage,
                    icon: <Globe className="w-8 h-8" />,
                    color: "amber",
                    change: "Global reach",
                    trend: "up",
                  },
                  {
                    label: "Delivery Time",
                    value: realTimeData.avgDeliveryTime,
                    icon: <Zap className="w-8 h-8" />,
                    color: "yellow",
                    change: "-0.7 days",
                    trend: "up",
                  },
                ].map((metric, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`p-8 rounded-3xl border-2 bg-gradient-to-br shadow-2xl transition-all duration-500 ${
                      metric.color === "orange"
                        ? "from-orange-900/60 to-orange-800/60 border-orange-500/40 shadow-orange-500/20"
                        : metric.color === "red"
                        ? "from-red-900/60 to-red-800/60 border-red-500/40 shadow-red-500/20"
                        : metric.color === "amber"
                        ? "from-amber-900/60 to-amber-800/60 border-amber-500/40 shadow-amber-500/20"
                        : "from-yellow-900/60 to-yellow-800/60 border-yellow-500/40 shadow-yellow-500/20"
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
                    Supply View:
                  </span>
                  {[
                    {
                      id: "overview",
                      label: "Network Overview",
                      icon: <BarChart3 className="w-5 h-5" />,
                    },
                    {
                      id: "nodes",
                      label: "Network Nodes",
                      icon: <Network className="w-5 h-5" />,
                    },
                    {
                      id: "shipments",
                      label: "Live Shipments",
                      icon: <Truck className="w-5 h-5" />,
                    },
                    {
                      id: "inventory",
                      label: "Inventory Management",
                      icon: <Warehouse className="w-5 h-5" />,
                    },
                    {
                      id: "sustainability",
                      label: "Sustainability",
                      icon: <Leaf className="w-5 h-5" />,
                    },
                  ].map((view) => (
                    <button
                      key={view.id}
                      onClick={() => setActiveView(view.id)}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                        activeView === view.id
                          ? "bg-orange-600 text-white shadow-lg shadow-orange-600/30"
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

        {/* Main Supply Network Dashboard */}
        <section ref={networkRef} className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-40">
            <Aurora
              colorStops={["#EA580C", "#F97316", "#DC2626"]}
              amplitude={0.6}
              blend={0.3}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <BlurText
              text="Advanced Supply Analytics"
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
                  {/* Daily Supply Chain Movement */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-orange-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-orange-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Activity className="w-6 h-6 text-orange-400" />
                      24H Supply Chain Movement
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={supplyData.supplyChainMetrics.dailyMovement}
                        >
                          <defs>
                            <linearGradient
                              id="movementGradient"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="5%"
                                stopColor="#F97316"
                                stopOpacity={0.8}
                              />
                              <stop
                                offset="95%"
                                stopColor="#F97316"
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
                            dataKey="shipments"
                            name="Shipments"
                            stroke="#F97316"
                            fill="url(#movementGradient)"
                          />
                          <Line
                            yAxisId="left"
                            type="monotone"
                            dataKey="volume"
                            name="Volume (MT)"
                            stroke="#10B981"
                            strokeWidth={3}
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="value"
                            name="Value (₹)"
                            stroke="#F59E0B"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Regional Performance */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-red-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-red-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <MapPin className="w-6 h-6 text-red-400" />
                      Regional Performance Analysis
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={
                            supplyData.supplyChainMetrics.regionalPerformance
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
                            dataKey="shipments"
                            name="Total Shipments"
                            fill="#DC2626"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="onTime"
                            name="On-time %"
                            stroke="#10B981"
                            strokeWidth={3}
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="quality"
                            name="Quality %"
                            stroke="#F59E0B"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Carrier Performance */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Truck className="w-6 h-6 text-amber-400" />
                      Carrier Performance Matrix
                    </h3>
                    <div className="h-80">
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
                              value: "Cost per Shipment (₹)",
                              position: "insideBottom",
                              offset: -10,
                              fill: "#9CA3AF",
                            }}
                          />
                          <YAxis
                            dataKey="reliability"
                            stroke="#9CA3AF"
                            label={{
                              value: "Reliability (%)",
                              angle: -90,
                              position: "insideLeft",
                              fill: "#9CA3AF",
                            }}
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Scatter
                            data={supplyData.supplyChainMetrics.carrierPerformance.map(
                              (c) => ({
                                name: c.carrier,
                                cost: c.cost,
                                reliability: c.reliability,
                                shipments: c.shipments,
                              })
                            )}
                            fill="#F59E0B"
                          />
                        </ScatterChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Network Health Dashboard */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Gauge className="w-6 h-6 text-green-400" />
                      Network Health Metrics
                    </h3>

                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-5xl font-bold text-green-400 mb-2">
                          {realTimeData.deliverySuccess}
                        </div>
                        <div className="text-slate-400 text-lg">
                          Overall Delivery Success Rate
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-green-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-green-400 mb-1">
                            {realTimeData.avgDeliveryTime}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Avg Delivery Time
                          </div>
                        </div>
                        <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-blue-400 mb-1">
                            {realTimeData.qualityRetention}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Quality Retention
                          </div>
                        </div>
                        <div className="text-center p-4 bg-purple-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-purple-400 mb-1">
                            {realTimeData.costOptimization}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Cost Optimization
                          </div>
                        </div>
                        <div className="text-center p-4 bg-amber-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-amber-400 mb-1">
                            {realTimeData.sustainabilityScore}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Sustainability Score
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                          <span className="text-slate-300">
                            Blockchain Coverage:
                          </span>
                          <span className="text-green-400 font-bold">
                            {realTimeData.blockchainTracking}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                          <span className="text-slate-300">
                            Real-time Visibility:
                          </span>
                          <span className="text-blue-400 font-bold">
                            {realTimeData.realTimeVisibility}%
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                          <span className="text-slate-300">
                            Inventory Turnover:
                          </span>
                          <span className="text-purple-400 font-bold">
                            {realTimeData.inventoryTurnover}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "nodes" && (
                <motion.div
                  key="nodes"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Network Node Selection Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {supplyData.networkNodes.map((node, index) => (
                      <motion.div
                        key={node.id}
                        onClick={() => {
                          setSelectedNode(node);
                          setTrailKey((prev) => prev + 1);
                        }}
                        whileHover={{ scale: 1.02, y: -5 }}
                        className={`cursor-pointer p-8 rounded-3xl border-2 transition-all duration-500 ${
                          selectedNode.id === node.id
                            ? "bg-gradient-to-br from-orange-600/40 via-orange-500/30 to-red-600/40 border-orange-400/60 shadow-2xl shadow-orange-500/40"
                            : "bg-gradient-to-br from-slate-800/70 to-slate-700/70 border-slate-600/40 hover:border-orange-500/50 shadow-xl hover:shadow-orange-500/20"
                        } backdrop-blur-sm`}
                      >
                        {/* Node Header */}
                        <div className="flex items-center gap-6 mb-6">
                          <div
                            className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-lg border-2"
                            style={{
                              backgroundColor: `${node.color}20`,
                              borderColor: `${node.color}40`,
                            }}
                          >
                            {node.icon}
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-1">
                              {node.name}
                            </h3>
                            <p className="text-slate-400 text-lg">
                              {node.location}
                            </p>
                            <div
                              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold mt-2 ${
                                node.status === "Operational"
                                  ? "bg-green-500/20 text-green-400"
                                  : node.status === "High Activity"
                                  ? "bg-amber-500/20 text-amber-400"
                                  : "bg-red-500/20 text-red-400"
                              }`}
                            >
                              <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
                              {node.status}
                            </div>
                          </div>
                        </div>

                        {/* Node Metrics */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center p-4 bg-orange-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-orange-400 mb-1">
                              {node.utilization.toFixed(1)}%
                            </div>
                            <div className="text-slate-400 text-sm">
                              Utilization
                            </div>
                          </div>
                          <div className="text-center p-4 bg-green-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-green-400 mb-1">
                              {node.qualityScore}%
                            </div>
                            <div className="text-slate-400 text-sm">
                              Quality Score
                            </div>
                          </div>
                          <div className="text-center p-4 bg-blue-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {node.dailyThroughput}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Daily Throughput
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
                              {node.currentStock} / {node.capacity}
                            </span>
                          </div>
                          <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${node.utilization}%` }}
                              transition={{ duration: 1.5, delay: index * 0.2 }}
                            />
                          </div>
                        </div>

                        {/* Specializations */}
                        <div className="mb-6">
                          <h4 className="text-lg font-semibold text-white mb-3">
                            Specializations
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {node.specializations.map((spec, idx) => (
                              <span
                                key={idx}
                                className="text-xs bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Environmental Conditions */}
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Coverage:</span>
                            <span className="text-white font-semibold">
                              {node.coverage}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">
                              Connected Nodes:
                            </span>
                            <span className="text-orange-400 font-semibold">
                              {node.connectedNodes}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">
                              Sustainability:
                            </span>
                            <span className="text-emerald-400 font-semibold">
                              {node.sustainabilityRating}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Selected Node Deep Dive */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-orange-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-orange-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <div className="text-4xl">{selectedNode.icon}</div>
                      {selectedNode.name} - Detailed Operations
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Operational Metrics */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Operational Excellence
                        </h4>

                        {/* Key Performance Indicators */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="text-center p-6 bg-orange-500/10 rounded-2xl border border-orange-500/20">
                            <div className="text-3xl font-bold text-orange-400 mb-2">
                              {selectedNode.capacity}
                            </div>
                            <div className="text-slate-400">
                              Monthly Capacity
                            </div>
                          </div>
                          <div className="text-center p-6 bg-green-500/10 rounded-2xl border border-green-500/20">
                            <div className="text-3xl font-bold text-green-400 mb-2">
                              {selectedNode.currentStock}
                            </div>
                            <div className="text-slate-400">Current Stock</div>
                          </div>
                        </div>

                        {/* Environmental Controls */}
                        <div className="mb-6 p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                          <h5 className="text-lg font-semibold text-blue-400 mb-4 flex items-center gap-2">
                            <Thermometer className="w-5 h-5" />
                            Environmental Controls
                          </h5>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                Temperature Range:
                              </span>
                              <span className="text-blue-400 font-bold">
                                {selectedNode.temperature}
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                Humidity Control:
                              </span>
                              <span className="text-cyan-400 font-bold">
                                {selectedNode.humidity}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Certifications */}
                        <div className="p-6 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                          <h5 className="text-lg font-semibold text-emerald-400 mb-4 flex items-center gap-2">
                            <Award className="w-5 h-5" />
                            Certifications & Standards
                          </h5>
                          <div className="grid grid-cols-1 gap-2">
                            {selectedNode.certifications.map((cert, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-xl"
                              >
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                <span className="text-slate-300">{cert}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* 3D Node Visualization & Network Map */}
                      <div className="space-y-6">
                        {/* Interactive 3D Node Model */}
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
                              selectedNode.color
                                ? parseInt(
                                    selectedNode.color.replace("#", ""),
                                    16
                                  ) % 360
                                : 25
                            }
                            forceHoverState={false}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-6">
                            <div className="text-center">
                              <h4 className="text-2xl font-bold text-white mb-2">
                                3D Network Node
                              </h4>
                              <p className="text-slate-200">
                                {selectedNode.name}
                              </p>
                              <div className="mt-3 px-4 py-2 bg-orange-600/80 rounded-xl">
                                <span className="text-white font-semibold">
                                  Interactive Hub
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Network Connectivity Map */}
                        <div className="relative h-64 bg-gradient-to-br from-orange-900/40 via-red-800/40 to-amber-900/40 rounded-2xl overflow-hidden border-2 border-orange-500/30">
                          {/* Connection Network Visualization */}
                          <div className="absolute inset-0 p-6">
                            {/* Central Node */}
                            <motion.div
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ duration: 3, repeat: Infinity }}
                              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-orange-500 rounded-full border-4 border-white shadow-2xl flex items-center justify-center"
                            >
                              <Warehouse className="w-8 h-8 text-white" />
                            </motion.div>

                            {/* Connected Nodes */}
                            {Array.from(
                              { length: selectedNode.connectedNodes % 8 },
                              (_, index) => (
                                <motion.div
                                  key={index}
                                  animate={{
                                    rotate: [0, 360],
                                  }}
                                  transition={{
                                    duration: 20,
                                    repeat: Infinity,
                                    delay: index * 2.5,
                                  }}
                                  className="absolute w-6 h-6 bg-red-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center"
                                  style={{
                                    top: `${
                                      50 + Math.sin((index * Math.PI) / 4) * 30
                                    }%`,
                                    left: `${
                                      50 + Math.cos((index * Math.PI) / 4) * 35
                                    }%`,
                                  }}
                                >
                                  <Package className="w-3 h-3 text-white" />
                                </motion.div>
                              )
                            )}

                            {/* Connection Lines */}
                            <svg className="absolute inset-0 w-full h-full">
                              {Array.from(
                                { length: selectedNode.connectedNodes % 8 },
                                (_, index) => (
                                  <motion.line
                                    key={index}
                                    x1="50%"
                                    y1="50%"
                                    x2={`${
                                      50 + Math.cos((index * Math.PI) / 4) * 35
                                    }%`}
                                    y2={`${
                                      50 + Math.sin((index * Math.PI) / 4) * 30
                                    }%`}
                                    stroke="#F97316"
                                    strokeWidth="2"
                                    strokeDasharray="5,5"
                                    animate={{ strokeDashoffset: [0, 10] }}
                                    transition={{
                                      duration: 2,
                                      repeat: Infinity,
                                    }}
                                  />
                                )
                              )}
                            </svg>
                          </div>

                          <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3">
                            <div className="text-center">
                              <span className="text-orange-400 font-semibold">
                                Network Connectivity
                              </span>
                              <div className="text-white text-sm mt-1">
                                {selectedNode.connectedNodes} Connected Nodes
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "shipments" && (
                <motion.div
                  key="shipments"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Live Shipment Tracking */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Truck className="w-6 h-6 text-blue-400" />
                      Live Shipment Tracking Dashboard
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                      {supplyData.activeShipments.map((shipment, index) => (
                        <motion.div
                          key={shipment.shipmentId}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          onClick={() => setSelectedShipment(shipment)}
                          className={`cursor-pointer p-6 rounded-2xl border-2 transition-all duration-500 ${
                            selectedShipment.shipmentId === shipment.shipmentId
                              ? "bg-gradient-to-br from-blue-600/40 via-blue-500/30 to-cyan-600/40 border-blue-400/60 shadow-2xl shadow-blue-500/40"
                              : "bg-gradient-to-br from-slate-800/70 to-slate-700/70 border-slate-600/40 hover:border-blue-500/50 shadow-xl hover:shadow-blue-500/20"
                          } backdrop-blur-sm`}
                        >
                          {/* Shipment Header */}
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h4 className="text-lg font-bold text-white">
                                {shipment.herbType}
                              </h4>
                              <p className="text-slate-400 text-sm">
                                {shipment.shipmentId}
                              </p>
                            </div>
                            <div
                              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                shipment.status === "In Transit"
                                  ? "bg-blue-500/20 text-blue-400"
                                  : shipment.status === "Quality Verification"
                                  ? "bg-amber-500/20 text-amber-400"
                                  : shipment.status === "Export Processing"
                                  ? "bg-purple-500/20 text-purple-400"
                                  : "bg-green-500/20 text-green-400"
                              }`}
                            >
                              {shipment.status}
                            </div>
                          </div>

                          {/* Progress Bar */}
                          <div className="mb-4">
                            <div className="flex justify-between text-sm mb-2">
                              <span className="text-slate-400">Progress</span>
                              <span className="text-white font-semibold">
                                {shipment.progress}%
                              </span>
                            </div>
                            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                              <motion.div
                                className={`h-full rounded-full ${
                                  shipment.status === "In Transit"
                                    ? "bg-blue-500"
                                    : shipment.status === "Quality Verification"
                                    ? "bg-amber-500"
                                    : shipment.status === "Export Processing"
                                    ? "bg-purple-500"
                                    : "bg-green-500"
                                }`}
                                initial={{ width: 0 }}
                                animate={{ width: `${shipment.progress}%` }}
                                transition={{
                                  duration: 1.5,
                                  delay: index * 0.2,
                                }}
                              />
                            </div>
                          </div>

                          {/* Current Location */}
                          <div className="mb-4 p-3 bg-slate-700/30 rounded-xl">
                            <div className="flex items-center gap-2 mb-1">
                              <MapPin className="w-4 h-4 text-blue-400" />
                              <span className="text-sm text-slate-400">
                                Current Location:
                              </span>
                            </div>
                            <div className="text-white font-semibold">
                              {shipment.currentLocation}
                            </div>
                          </div>

                          {/* Environmental Status */}
                          <div className="grid grid-cols-2 gap-3 mb-4">
                            <div className="text-center p-3 bg-red-500/10 rounded-xl">
                              <Thermometer className="w-4 h-4 text-red-400 mx-auto mb-1" />
                              <div className="text-sm font-bold text-red-400">
                                {shipment.temperature}
                              </div>
                              <div className="text-xs text-slate-400">
                                Temperature
                              </div>
                            </div>
                            <div className="text-center p-3 bg-blue-500/10 rounded-xl">
                              <Droplets className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                              <div className="text-sm font-bold text-blue-400">
                                {shipment.humidity}
                              </div>
                              <div className="text-xs text-slate-400">
                                Humidity
                              </div>
                            </div>
                          </div>

                          {/* Shipment Details */}
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-400">Quantity:</span>
                              <span className="text-white font-semibold">
                                {shipment.quantity}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Carrier:</span>
                              <span className="text-cyan-400 font-semibold">
                                {shipment.carrier}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Priority:</span>
                              <span
                                className={`font-semibold ${
                                  shipment.priority === "High"
                                    ? "text-red-400"
                                    : shipment.priority === "Medium"
                                    ? "text-amber-400"
                                    : "text-green-400"
                                }`}
                              >
                                {shipment.priority}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Value:</span>
                              <span className="text-emerald-400 font-semibold">
                                {shipment.value}
                              </span>
                            </div>
                          </div>

                          {/* Blockchain Hash */}
                          <div className="mt-4 p-3 bg-slate-900/40 rounded-xl">
                            <div className="text-xs text-slate-400 mb-1">
                              Blockchain Hash:
                            </div>
                            <div className="text-purple-400 font-mono text-xs break-all">
                              {shipment.blockchainHash}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Selected Shipment Detailed Tracking */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-cyan-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-cyan-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Route className="w-8 h-8 text-cyan-400" />
                      {selectedShipment.shipmentId} - Detailed Route Tracking
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Route Timeline */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Route Timeline & Milestones
                        </h4>

                        {/* Route Progress */}
                        <div className="relative mb-8">
                          <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 via-blue-500 to-green-500 rounded-full" />

                          <div className="space-y-6">
                            {selectedShipment.milestones.map(
                              (milestone, index) => (
                                <motion.div
                                  key={index}
                                  initial={{ opacity: 0, x: 50 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    duration: 0.6,
                                    delay: index * 0.1,
                                  }}
                                  className="relative pl-16"
                                >
                                  {/* Timeline Node */}
                                  <div
                                    className={`absolute left-2 w-8 h-8 rounded-full border-4 flex items-center justify-center text-sm transition-all duration-300 ${
                                      milestone.status === "Dispatched"
                                        ? "bg-gradient-to-br from-green-600 to-emerald-600 border-green-400"
                                        : milestone.status === "In Transit"
                                        ? "bg-gradient-to-br from-blue-600 to-cyan-600 border-blue-400"
                                        : milestone.status === "Quality Check"
                                        ? "bg-gradient-to-br from-amber-600 to-yellow-600 border-amber-400"
                                        : milestone.status === "Processing"
                                        ? "bg-gradient-to-br from-purple-600 to-indigo-600 border-purple-400"
                                        : "bg-slate-700 border-slate-500"
                                    }`}
                                  >
                                    {milestone.status === "Dispatched" && "✅"}
                                    {milestone.status === "In Transit" && "🚛"}
                                    {milestone.status === "Quality Check" &&
                                      "🔍"}
                                    {milestone.status === "Processing" && "⚡"}
                                    {milestone.status === "Rest Stop" && "⏸️"}
                                  </div>

                                  {/* Content */}
                                  <div className="bg-slate-700/30 rounded-xl p-4">
                                    <div className="flex justify-between items-start mb-2">
                                      <h5 className="text-lg font-bold text-white">
                                        {milestone.location}
                                      </h5>
                                      <span className="text-slate-400 text-sm">
                                        {milestone.timestamp}
                                      </span>
                                    </div>
                                    <div
                                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
                                        milestone.status === "Dispatched"
                                          ? "bg-green-500/20 text-green-400"
                                          : milestone.status === "In Transit"
                                          ? "bg-blue-500/20 text-blue-400"
                                          : milestone.status === "Quality Check"
                                          ? "bg-amber-500/20 text-amber-400"
                                          : milestone.status === "Processing"
                                          ? "bg-purple-500/20 text-purple-400"
                                          : "bg-slate-500/20 text-slate-400"
                                      }`}
                                    >
                                      <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
                                      {milestone.status}
                                    </div>
                                  </div>
                                </motion.div>
                              )
                            )}
                          </div>
                        </div>

                        {/* Quality Monitoring */}
                        <div className="p-6 bg-green-500/10 rounded-2xl border border-green-500/20">
                          <h5 className="text-lg font-semibold text-green-400 mb-4 flex items-center gap-2">
                            <Shield className="w-5 h-5" />
                            Quality Status Monitoring
                          </h5>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                Quality Status:
                              </span>
                              <span
                                className={`font-bold ${
                                  selectedShipment.qualityStatus === "Optimal"
                                    ? "text-green-400"
                                    : selectedShipment.qualityStatus ===
                                      "Under Review"
                                    ? "text-amber-400"
                                    : "text-purple-400"
                                }`}
                              >
                                {selectedShipment.qualityStatus}
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                Temperature:
                              </span>
                              <span className="text-red-400 font-bold">
                                {selectedShipment.temperature}
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">Humidity:</span>
                              <span className="text-blue-400 font-bold">
                                {selectedShipment.humidity}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Live Tracking Visualization */}
                      <div className="space-y-6">
                        {/* Interactive Route Map */}
                        <div className="relative h-80 bg-gradient-to-br from-cyan-900/40 via-blue-800/40 to-indigo-900/40 rounded-2xl overflow-hidden border-2 border-cyan-500/30">
                          {/* Route Path */}
                          <div className="absolute inset-0 p-6">
                            {/* Route Cities */}
                            {selectedShipment.route.map((city, index) => (
                              <motion.div
                                key={city}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: index * 0.3 }}
                                className={`absolute w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-xs font-bold ${
                                  index <= selectedShipment.milestones.length
                                    ? "bg-green-500 text-white"
                                    : "bg-slate-600 text-slate-300"
                                }`}
                                style={{
                                  left: `${15 + index * 17}%`,
                                  top: `${40 + Math.sin(index * 0.5) * 15}%`,
                                }}
                              >
                                {index + 1}
                              </motion.div>
                            ))}

                            {/* Moving Truck */}
                            <motion.div
                              animate={{
                                x: [
                                  `${
                                    15 +
                                    (selectedShipment.progress / 100) *
                                      (selectedShipment.route.length - 1) *
                                      17
                                  }%`,
                                ],
                              }}
                              transition={{ duration: 2, ease: "easeInOut" }}
                              className="absolute w-12 h-12 bg-orange-500 rounded-full border-4 border-white shadow-2xl flex items-center justify-center"
                              style={{ top: "60%" }}
                            >
                              <Truck className="w-6 h-6 text-white" />
                            </motion.div>

                            {/* Route Line */}
                            <svg className="absolute inset-0 w-full h-full">
                              {selectedShipment.route
                                .slice(0, -1)
                                .map((_, index) => (
                                  <line
                                    key={index}
                                    x1={`${15 + index * 17}%`}
                                    y1={`${40 + Math.sin(index * 0.5) * 15}%`}
                                    x2={`${15 + (index + 1) * 17}%`}
                                    y2={`${
                                      40 + Math.sin((index + 1) * 0.5) * 15
                                    }%`}
                                    stroke="#06B6D4"
                                    strokeWidth="3"
                                    strokeDasharray={
                                      index < selectedShipment.milestones.length
                                        ? "0"
                                        : "5,5"
                                    }
                                  />
                                ))}
                            </svg>
                          </div>

                          <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3">
                            <div className="text-center">
                              <span className="text-cyan-400 font-semibold">
                                Live Route Tracking
                              </span>
                              <div className="text-white text-sm mt-1">
                                ETA: {selectedShipment.estimatedDelivery}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Shipment Information Panel */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-slate-700/30 rounded-xl">
                            <Package className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                            <div className="text-lg font-bold text-cyan-400">
                              {selectedShipment.quantity}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Total Quantity
                            </div>
                          </div>
                          <div className="text-center p-4 bg-slate-700/30 rounded-xl">
                            <Star className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                            <div className="text-lg font-bold text-amber-400">
                              {selectedShipment.value}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Shipment Value
                            </div>
                          </div>
                        </div>

                        {/* Tracking Information */}
                        <div className="p-4 bg-slate-700/30 rounded-xl">
                          <h5 className="text-lg font-semibold text-white mb-3">
                            Tracking Information
                          </h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Tracking Code:
                              </span>
                              <span className="text-white font-mono">
                                {selectedShipment.trackingCode}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Origin:</span>
                              <span className="text-green-400 font-semibold">
                                {selectedShipment.origin}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Destination:
                              </span>
                              <span className="text-blue-400 font-semibold">
                                {selectedShipment.destination}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "inventory" && (
                <motion.div
                  key="inventory"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Warehouse Capacity Management */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Warehouse className="w-6 h-6 text-purple-400" />
                      Warehouse Capacity Management
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={
                            supplyData.inventoryManagement.warehouseCapacity
                          }
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis dataKey="location" stroke="#9CA3AF" />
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
                            dataKey="capacity"
                            name="Total Capacity (MT)"
                            fill="#8B5CF6"
                            opacity={0.7}
                          />
                          <Bar
                            yAxisId="left"
                            dataKey="current"
                            name="Current Stock (MT)"
                            fill="#10B981"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="utilization"
                            name="Utilization %"
                            stroke="#F59E0B"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Stock Movement Trends */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <TrendingUp className="w-6 h-6 text-emerald-400" />
                      Weekly Stock Movement Analysis
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={supplyData.inventoryManagement.stockMovement}
                        >
                          <defs>
                            <linearGradient
                              id="inboundGradient"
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
                            <linearGradient
                              id="outboundGradient"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="5%"
                                stopColor="#F59E0B"
                                stopOpacity={0.8}
                              />
                              <stop
                                offset="95%"
                                stopColor="#F59E0B"
                                stopOpacity={0.1}
                              />
                            </linearGradient>
                          </defs>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis dataKey="date" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Area
                            type="monotone"
                            dataKey="inbound"
                            name="Inbound (MT)"
                            stroke="#10B981"
                            fill="url(#inboundGradient)"
                          />
                          <Area
                            type="monotone"
                            dataKey="outbound"
                            name="Outbound (MT)"
                            stroke="#F59E0B"
                            fill="url(#outboundGradient)"
                          />
                          <Line
                            type="monotone"
                            dataKey="net"
                            name="Net Movement (MT)"
                            stroke="#8B5CF6"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Demand Forecasting */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Target className="w-6 h-6 text-blue-400" />
                      AI-Powered Demand Forecasting
                    </h3>
                    <div className="space-y-6">
                      {supplyData.inventoryManagement.demandForecasting.map(
                        (item, index) => (
                          <motion.div
                            key={item.herb}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20"
                          >
                            <div className="flex justify-between items-start mb-4">
                              <h4 className="text-lg font-bold text-white">
                                {item.herb}
                              </h4>
                              <span
                                className={`px-3 py-1 rounded-full text-sm font-bold ${
                                  item.growth > 15
                                    ? "bg-green-500/20 text-green-400"
                                    : item.growth > 10
                                    ? "bg-amber-500/20 text-amber-400"
                                    : "bg-red-500/20 text-red-400"
                                }`}
                              >
                                +{item.growth}%
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-4">
                              <div className="text-center p-3 bg-blue-500/10 rounded-xl">
                                <div className="text-xl font-bold text-blue-400">
                                  {item.current.toLocaleString()}
                                </div>
                                <div className="text-slate-400 text-sm">
                                  Current Demand
                                </div>
                              </div>
                              <div className="text-center p-3 bg-green-500/10 rounded-xl">
                                <div className="text-xl font-bold text-green-400">
                                  {item.predicted.toLocaleString()}
                                </div>
                                <div className="text-slate-400 text-sm">
                                  Predicted Demand
                                </div>
                              </div>
                            </div>

                            <div className="mb-3">
                              <div className="flex justify-between text-sm mb-2">
                                <span className="text-slate-400">
                                  Growth Projection
                                </span>
                                <span className="text-white font-semibold">
                                  {item.growth}%
                                </span>
                              </div>
                              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                <motion.div
                                  className="h-full bg-green-500 rounded-full"
                                  initial={{ width: 0 }}
                                  animate={{
                                    width: `${(item.growth / 20) * 100}%`,
                                  }}
                                  transition={{
                                    duration: 1.5,
                                    delay: index * 0.2,
                                  }}
                                />
                              </div>
                            </div>
                          </motion.div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Quality Assurance Dashboard */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Shield className="w-6 h-6 text-amber-400" />
                      Quality Assurance Monitoring
                    </h3>

                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-5xl font-bold text-amber-400 mb-2">
                          {
                            supplyData.qualityAssurance.inTransitMonitoring
                              .temperatureCompliance
                          }
                          %
                        </div>
                        <div className="text-slate-400 text-lg">
                          Temperature Compliance
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {Object.entries(
                          supplyData.qualityAssurance.inTransitMonitoring
                        )
                          .slice(1, 5)
                          .map(([key, value]) => (
                            <div
                              key={key}
                              className="text-center p-4 bg-amber-500/10 rounded-xl"
                            >
                              <div className="text-2xl font-bold text-amber-400 mb-1">
                                {value}%
                              </div>
                              <div className="text-slate-400 text-sm capitalize">
                                {key.replace(/([A-Z])/g, " $1").trim()}
                              </div>
                            </div>
                          ))}
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-white mb-4">
                          Recent Quality Incidents
                        </h4>
                        <div className="space-y-3">
                          {supplyData.qualityAssurance.qualityIncidents.map(
                            (incident, index) => (
                              <div
                                key={index}
                                className={`flex items-center justify-between p-3 rounded-xl ${
                                  incident.severity === "Low"
                                    ? "bg-green-500/10 border border-green-500/20"
                                    : incident.severity === "Medium"
                                    ? "bg-amber-500/10 border border-amber-500/20"
                                    : "bg-red-500/10 border border-red-500/20"
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div
                                    className={`w-3 h-3 rounded-full ${
                                      incident.severity === "Low"
                                        ? "bg-green-400"
                                        : incident.severity === "Medium"
                                        ? "bg-amber-400"
                                        : "bg-red-400"
                                    }`}
                                  />
                                  <div>
                                    <span className="text-white font-semibold">
                                      {incident.type}
                                    </span>
                                    <div className="text-slate-400 text-sm">
                                      {incident.date}
                                    </div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div
                                    className={`text-sm font-bold ${
                                      incident.resolved
                                        ? "text-green-400"
                                        : "text-red-400"
                                    }`}
                                  >
                                    {incident.resolved ? "Resolved" : "Pending"}
                                  </div>
                                  <div className="text-slate-400 text-xs">
                                    {incident.impact}
                                  </div>
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </div>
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
                  {/* Carbon Footprint Analysis */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Leaf className="w-8 h-8 text-green-400" />
                      Carbon Footprint & Environmental Impact
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Carbon Metrics */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Carbon Impact Metrics
                        </h4>

                        <div className="space-y-6">
                          <div className="text-center p-6 bg-green-500/10 rounded-2xl border border-green-500/20">
                            <TreePine className="w-12 h-12 text-green-400 mx-auto mb-4" />
                            <div className="text-4xl font-bold text-green-400 mb-2">
                              {
                                supplyData.sustainabilityMetrics.carbonFootprint
                                  .totalEmissions
                              }
                            </div>
                            <div className="text-slate-400 text-lg">
                              Total Annual Emissions
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                              <div className="text-2xl font-bold text-blue-400 mb-1">
                                {
                                  supplyData.sustainabilityMetrics
                                    .carbonFootprint.perKgHerb
                                }
                              </div>
                              <div className="text-slate-400 text-sm">
                                CO2 per kg Herb
                              </div>
                            </div>
                            <div className="text-center p-4 bg-emerald-500/10 rounded-xl">
                              <div className="text-2xl font-bold text-emerald-400 mb-1">
                                {
                                  supplyData.sustainabilityMetrics
                                    .carbonFootprint.renewableEnergy
                                }
                              </div>
                              <div className="text-slate-400 text-sm">
                                Renewable Energy
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-slate-700/30 rounded-xl">
                            <div className="text-lg font-semibold text-white mb-3">
                              Reduction Target
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">
                                Target for 2026:
                              </span>
                              <span className="text-green-400 font-bold">
                                {
                                  supplyData.sustainabilityMetrics
                                    .carbonFootprint.reductionTarget
                                }
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Circular Economy Metrics */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Circular Economy Initiatives
                        </h4>

                        <div className="space-y-4">
                          {Object.entries(
                            supplyData.sustainabilityMetrics.circularEconomy
                          ).map(([key, value], index) => (
                            <motion.div
                              key={key}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="p-6 bg-slate-700/30 rounded-2xl border border-slate-600/30"
                            >
                              <div className="flex justify-between items-center mb-4">
                                <h5 className="text-lg font-bold text-white flex items-center gap-2">
                                  {key === "packagingRecycled" && (
                                    <Recycle className="w-5 h-5 text-cyan-400" />
                                  )}
                                  {key === "wasteReduction" && (
                                    <Leaf className="w-5 h-5 text-green-400" />
                                  )}
                                  {key === "waterConservation" && (
                                    <Droplets className="w-5 h-5 text-blue-400" />
                                  )}
                                  {key === "energyEfficiency" && (
                                    <Zap className="w-5 h-5 text-yellow-400" />
                                  )}
                                  {key.replace(/([A-Z])/g, " $1").trim()}
                                </h5>
                                <span className="text-2xl font-bold text-emerald-400">
                                  {value}%
                                </span>
                              </div>

                              <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                                <motion.div
                                  className="h-full bg-emerald-500 rounded-full"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${value}%` }}
                                  transition={{
                                    duration: 1.5,
                                    delay: index * 0.2,
                                  }}
                                />
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Social Impact Dashboard */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Social Impact Metrics */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Users className="w-6 h-6 text-purple-400" />
                        Social Impact & Community Development
                      </h3>

                      <div className="space-y-6">
                        <div className="text-center">
                          <div className="text-5xl font-bold text-purple-400 mb-2">
                            {supplyData.sustainabilityMetrics.socialImpact.farmersSupported.toLocaleString()}
                          </div>
                          <div className="text-slate-400 text-lg">
                            Farmers Supported
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-purple-500/10 rounded-xl">
                            <div className="text-2xl font-bold text-purple-400 mb-1">
                              {
                                supplyData.sustainabilityMetrics.socialImpact
                                  .womenEmpowerment
                              }
                              %
                            </div>
                            <div className="text-slate-400 text-sm">
                              Women Empowerment
                            </div>
                          </div>
                          <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {
                                supplyData.sustainabilityMetrics.socialImpact
                                  .communityPrograms
                              }
                            </div>
                            <div className="text-slate-400 text-sm">
                              Community Programs
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-slate-700/30 rounded-xl">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-300">
                              Fair Trade Percentage:
                            </span>
                            <span className="text-green-400 font-bold">
                              {
                                supplyData.sustainabilityMetrics.socialImpact
                                  .fairTradePercentage
                              }
                              %
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Technology Integration */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-cyan-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-cyan-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Cpu className="w-6 h-6 text-cyan-400" />
                        Technology Integration Overview
                      </h3>

                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-cyan-500/10 rounded-xl">
                            <Radio className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                            <div className="text-xl font-bold text-cyan-400">
                              {supplyData.technology.iotDevices.toLocaleString()}
                            </div>
                            <div className="text-slate-400 text-sm">
                              IoT Devices
                            </div>
                          </div>
                          <div className="text-center p-4 bg-purple-500/10 rounded-xl">
                            <Database className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                            <div className="text-xl font-bold text-purple-400">
                              {supplyData.technology.blockchainTransactions.toLocaleString()}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Blockchain Txns
                            </div>
                          </div>
                          <div className="text-center p-4 bg-green-500/10 rounded-xl">
                            <CloudLightning className="w-6 h-6 text-green-400 mx-auto mb-2" />
                            <div className="text-xl font-bold text-green-400">
                              {supplyData.technology.aiOptimizations.toLocaleString()}
                            </div>
                            <div className="text-slate-400 text-sm">
                              AI Optimizations
                            </div>
                          </div>
                          <div className="text-center p-4 bg-amber-500/10 rounded-xl">
                            <Activity className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                            <div className="text-xl font-bold text-amber-400">
                              {supplyData.technology.predictiveAccuracy}%
                            </div>
                            <div className="text-slate-400 text-sm">
                              AI Accuracy
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-400">
                              Automation Level:
                            </span>
                            <span className="text-green-400 font-bold">
                              {supplyData.technology.automationLevel}%
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">
                              Daily Data Points:
                            </span>
                            <span className="text-blue-400 font-bold">
                              {supplyData.technology.dataPoints}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">API Calls:</span>
                            <span className="text-purple-400 font-bold">
                              {supplyData.technology.apiCalls.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sustainability Goals & Progress */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-indigo-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Target className="w-8 h-8 text-indigo-400" />
                      Sustainability Goals & Achievement Progress
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {[
                        {
                          title: "Carbon Neutral 2030",
                          description:
                            "Achieve net-zero carbon emissions across entire supply chain",
                          progress: 67,
                          target: "2030-12-31",
                          icon: <TreePine className="w-6 h-6 text-green-400" />,
                          color: "green",
                        },
                        {
                          title: "100% Renewable Energy",
                          description:
                            "Power all facilities with renewable energy sources",
                          progress: 78,
                          target: "2028-06-30",
                          icon: <Zap className="w-6 h-6 text-yellow-400" />,
                          color: "yellow",
                        },
                        {
                          title: "Zero Waste to Landfill",
                          description:
                            "Eliminate all waste sent to landfills through circular economy",
                          progress: 89,
                          target: "2027-12-31",
                          icon: <Recycle className="w-6 h-6 text-cyan-400" />,
                          color: "cyan",
                        },
                        {
                          title: "50% Women Leadership",
                          description:
                            "Achieve gender parity in leadership positions",
                          progress: 45,
                          target: "2026-12-31",
                          icon: <Users className="w-6 h-6 text-purple-400" />,
                          color: "purple",
                        },
                        {
                          title: "Community Impact",
                          description:
                            "Support 25,000 farming families through fair trade",
                          progress: 63,
                          target: "2025-12-31",
                          icon: <Award className="w-6 h-6 text-orange-400" />,
                          color: "orange",
                        },
                        {
                          title: "Water Conservation",
                          description:
                            "Reduce water usage by 50% through efficient systems",
                          progress: 34,
                          target: "2029-03-31",
                          icon: <Droplets className="w-6 h-6 text-blue-400" />,
                          color: "blue",
                        },
                      ].map((goal, index) => (
                        <motion.div
                          key={goal.title}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className={`p-6 rounded-2xl border bg-${goal.color}-500/10 border-${goal.color}-500/20`}
                        >
                          <div className="flex items-center gap-3 mb-4">
                            {goal.icon}
                            <h4 className="text-lg font-bold text-white">
                              {goal.title}
                            </h4>
                          </div>

                          <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                            {goal.description}
                          </p>

                          <div className="mb-4">
                            <div className="flex justify-between text-sm mb-2">
                              <span className="text-slate-400">Progress</span>
                              <span className="text-white font-semibold">
                                {goal.progress}%
                              </span>
                            </div>
                            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                              <motion.div
                                className={`h-full bg-${goal.color}-500 rounded-full`}
                                initial={{ width: 0 }}
                                animate={{ width: `${goal.progress}%` }}
                                transition={{
                                  duration: 1.5,
                                  delay: index * 0.1,
                                }}
                              />
                            </div>
                          </div>

                          <div className="text-slate-400 text-xs">
                            Target Date: {goal.target}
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
                className="flex items-center gap-3 px-8 py-4 bg-orange-600/80 hover:bg-orange-600 border border-orange-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <RefreshCw className="w-5 h-5" />
                Update Network Status
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-red-600/80 hover:bg-red-600 border border-red-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Download className="w-5 h-5" />
                Export Supply Report
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-amber-600/80 hover:bg-amber-600 border border-amber-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Truck className="w-5 h-5" />
                Track Shipment
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-slate-700/80 hover:bg-slate-600/80 border border-slate-600/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Settings className="w-5 h-5" />
                Network Settings
              </motion.button>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-50">
            <Aurora
              colorStops={["#F97316", "#EA580C", "#DC2626", "#B91C1C"]}
              amplitude={0.9}
              blend={0.4}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <BlurText
              text="Supply Chain Network Excellence"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-5xl md:text-7xl font-bold mb-8"
            />

            <p className="text-2xl text-slate-300 mb-16 max-w-4xl mx-auto leading-relaxed">
              Experience the most comprehensive supply chain network for
              Ayurvedic herbs and medicines. Real-time tracking across 3,456
              suppliers, 15,678 retail outlets, with blockchain verification,
              AI-powered optimization, and sustainable logistics achieving 98.9%
              delivery success rates.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
              {[
                {
                  label: "Daily Shipments",
                  value: realTimeData.dailyShipments.toLocaleString(),
                  icon: <Truck className="w-8 h-8" />,
                },
                {
                  label: "Delivery Success",
                  value: realTimeData.deliverySuccess,
                  icon: <CheckCircle2 className="w-8 h-8" />,
                },
                {
                  label: "Network Coverage",
                  value: realTimeData.networkCoverage,
                  icon: <Globe className="w-8 h-8" />,
                },
                {
                  label: "Sustainability",
                  value: realTimeData.sustainabilityScore + "/100",
                  icon: <Leaf className="w-8 h-8" />,
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-gradient-to-br from-orange-800/40 to-red-800/40 rounded-3xl border border-orange-500/30"
                >
                  <div className="text-orange-400 mb-4 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-orange-300 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col lg:flex-row gap-8 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                className="px-16 py-6 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 rounded-3xl font-bold text-white text-xl shadow-2xl shadow-orange-500/50 hover:shadow-orange-500/70 transition-all flex items-center gap-4"
              >
                <Truck className="w-7 h-7" />
                Join Supply Network
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-16 py-6 border-2 border-slate-600 hover:border-orange-500 bg-slate-800/60 hover:bg-slate-700/80 rounded-3xl font-bold text-white text-xl backdrop-blur-sm transition-all flex items-center gap-4"
              >
                <Eye className="w-7 h-7" />
                Track Live Shipments
              </motion.button>
            </div>

            {/* Updated Footer Statistics */}
            <div className="mt-20 p-8 bg-gradient-to-r from-slate-800/60 via-orange-900/30 to-slate-800/60 backdrop-blur-xl rounded-3xl border border-orange-500/20 max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-orange-400 mb-2">
                    {realTimeData.totalSuppliers.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Connected Suppliers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-red-400 mb-2">
                    {realTimeData.retailOutlets.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Retail Outlets</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-400 mb-2">
                    {realTimeData.avgDeliveryTime}
                  </div>
                  <div className="text-slate-400">Average Delivery Time</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-yellow-400 mb-2">
                    2025-09-09 21:24:44
                  </div>
                  <div className="text-slate-400">Last Network Update</div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <span className="text-slate-400">Powered by</span>
                <span className="text-orange-400 font-bold ml-2">
                  Advanced Supply Chain Intelligence
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-red-400 font-bold">
                  Blockchain Logistics Network
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-amber-400 font-bold">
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

export default SupplyNetworkPage;
