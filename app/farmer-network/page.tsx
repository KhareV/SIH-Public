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
  RadialBarChart,
  RadialBar,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  ScatterChart,
  Scatter,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import {
  Users,
  MapPin,
  TrendingUp,
  Award,
  Globe,
  Leaf,
  TreePine,
  Flower2,
  Sparkles,
  Shield,
  Database,
  Heart,
  Star,
  Clock,
  User,
  Search,
  Filter,
  Download,
  Share,
  Eye,
  ChevronRight,
  ArrowRight,
  Target,
  Zap,
  CheckCircle2,
  Trophy,
  Briefcase,
  GraduationCap,
  Home,
  Phone,
  Mail,
  Calendar,
  DollarSign,
  BarChart3,
  Activity,
  Sprout,
  Sun,
  Droplets,
  Wind,
  Mountain,
  TrendingDown,
  AlertTriangle,
  Thermometer,
  CloudRain,
  Gauge,
} from "lucide-react";

// Custom tooltip for charts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-br from-emerald-900/95 via-slate-900/95 to-green-900/95 backdrop-blur-xl p-4 rounded-xl border border-emerald-500/50 shadow-2xl">
        <p className="text-white font-semibold mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm mb-1">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-slate-300">
              {entry.name}:{" "}
              {typeof entry.value === "number"
                ? entry.value.toLocaleString()
                : entry.value}
              {entry.unit && (
                <span className="text-slate-400 ml-1">{entry.unit}</span>
              )}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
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
];

const FarmerNetworkPage = () => {
  const [farmerNetworkData, setFarmerNetworkData] = useState<any>(null);
  const [selectedFarmer, setSelectedFarmer] = useState<any>(null);
  const [activeAnalytics, setActiveAnalytics] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [trailKey, setTrailKey] = useState(0);
  const [realTimeStats, setRealTimeStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState("monthly");

  const heroRef = useRef<HTMLDivElement>(null);
  const analyticsRef = useRef<HTMLDivElement>(null);
  const isAnalyticsInView = useInView(analyticsRef);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/farmer-network");
        const data = await response.json();
        setFarmerNetworkData(data[0]);
        setSelectedFarmer(data[0].featuredFarmers[0]);
        setRealTimeStats(data[0].networkStats);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch farmer network data", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Real-time stats updates
  useEffect(() => {
    if (!realTimeStats) return;
    const interval = setInterval(() => {
      setRealTimeStats((prev: any) => ({
        ...prev,
        totalFarmers: prev.totalFarmers + Math.floor(Math.random() * 3),
        blockchainTransactions:
          prev.blockchainTransactions + Math.floor(Math.random() * 25),
        activeFarms: prev.activeFarms + Math.floor(Math.random() * 2),
      }));
    }, 8000);

    return () => clearInterval(interval);
  }, [realTimeStats]);

  const trailImages = [
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1583912267550-3e9754e6ea3c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
  ];

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 text-white">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">
              Loading Farmer Network...
            </h2>
            <p className="text-lg text-slate-400">
              Please wait while we fetch the latest data.
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!farmerNetworkData) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 text-white">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Error</h2>
            <p className="text-lg text-slate-400">
              Could not load farmer network data.
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 text-white overflow-hidden">
        {/* Enhanced Hero Section with Live Dashboard */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <Aurora
              colorStops={["#10B981", "#059669", "#16A085", "#27AE60"]}
              blend={0.8}
              amplitude={1.3}
            />
          </div>

          <div className="container mx-auto px-6 z-10 relative">
            <div className="max-w-7xl mx-auto">
              {/* Enhanced Status Bar with Live Metrics */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap justify-center items-center gap-6 mb-12 p-8 bg-gradient-to-r from-emerald-900/90 via-slate-900/90 to-green-900/90 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-emerald-400" />
                  <span className="text-emerald-400 font-mono font-bold text-lg">
                    {farmerNetworkData.systemInfo.currentDateTime}
                  </span>
                </div>
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <User className="w-6 h-6 text-blue-400" />
                  <span className="text-blue-400 font-bold text-lg">
                    {farmerNetworkData.systemInfo.currentUser}
                  </span>
                </div>
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Database className="w-6 h-6 text-purple-400" />
                  <span className="text-purple-400 font-bold">
                    {realTimeStats.blockchainTransactions.toLocaleString()}{" "}
                    Transactions
                  </span>
                </div>
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-amber-400" />
                  <span className="text-amber-400 font-bold">
                    {realTimeStats.monthlyGrowthRate} Growth
                  </span>
                </div>
              </motion.div>

              <div className="text-center mb-16">
                <BlurText
                  text="Advanced Farmer Analytics"
                  delay={200}
                  animateBy="words"
                  direction="top"
                  className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-transparent"
                />

                <div className="relative h-32 w-full mb-12">
                  <TextPressure
                    text="Data-Driven Agriculture"
                    flex={true}
                    alpha={true}
                    stroke={false}
                    width={true}
                    weight={true}
                    italic={true}
                    textColor="#10B981"
                    strokeColor="#059669"
                    minFontSize={28}
                  />
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="text-2xl text-slate-300 mb-16 max-w-5xl mx-auto leading-relaxed"
                >
                  Advanced analytics platform empowering Ayurvedic farmers with
                  real-time insights, predictive analytics, and
                  blockchain-verified quality metrics to maximize yield,
                  profitability, and sustainable farming practices.
                </motion.p>
              </div>

              {/* Live Dashboard Grid */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-16"
              >
                {[
                  {
                    label: "Active Farmers",
                    value: realTimeStats.totalFarmers.toLocaleString(),
                    icon: <Users className="w-8 h-8" />,
                    color: "emerald",
                    change: "+12.8%",
                    trend: "up",
                  },
                  {
                    label: "Total Revenue",
                    value: realTimeStats.totalRevenue,
                    icon: <DollarSign className="w-8 h-8" />,
                    color: "green",
                    change: "+18.5%",
                    trend: "up",
                  },
                  {
                    label: "Avg Farm Income",
                    value: realTimeStats.avgFarmIncome,
                    icon: <TrendingUp className="w-8 h-8" />,
                    color: "teal",
                    change: "+15.2%",
                    trend: "up",
                  },
                  {
                    label: "Employment Created",
                    value: realTimeStats.employmentCreated.toLocaleString(),
                    icon: <Briefcase className="w-8 h-8" />,
                    color: "blue",
                    change: "+22.3%",
                    trend: "up",
                  },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`p-8 rounded-3xl border-2 bg-gradient-to-br shadow-2xl transition-all duration-500 ${
                      stat.color === "emerald"
                        ? "from-emerald-900/60 to-emerald-800/60 border-emerald-500/40 shadow-emerald-500/20"
                        : stat.color === "green"
                        ? "from-green-900/60 to-green-800/60 border-green-500/40 shadow-green-500/20"
                        : stat.color === "teal"
                        ? "from-teal-900/60 to-teal-800/60 border-teal-500/40 shadow-teal-500/20"
                        : "from-blue-900/60 to-blue-800/60 border-blue-500/40 shadow-blue-500/20"
                    }`}
                  >
                    <div
                      className={`text-${stat.color}-400 mb-4 flex justify-center`}
                    >
                      {stat.icon}
                    </div>
                    <div
                      className={`text-3xl font-bold text-${stat.color}-300 mb-2`}
                    >
                      {stat.value}
                    </div>
                    <div className="text-slate-400 text-lg mb-3">
                      {stat.label}
                    </div>
                    <div
                      className={`flex items-center justify-center gap-2 text-sm font-semibold ${
                        stat.trend === "up"
                          ? "text-emerald-400"
                          : "text-red-400"
                      }`}
                    >
                      {stat.trend === "up" ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      {stat.change}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Analytics Navigation */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="flex flex-wrap justify-center gap-4 mb-8"
              >
                {[
                  {
                    id: "overview",
                    label: "Network Overview",
                    icon: <BarChart3 className="w-5 h-5" />,
                  },
                  {
                    id: "growth",
                    label: "Growth Analytics",
                    icon: <TrendingUp className="w-5 h-5" />,
                  },
                  {
                    id: "quality",
                    label: "Quality Metrics",
                    icon: <Award className="w-5 h-5" />,
                  },
                  {
                    id: "sustainability",
                    label: "Sustainability",
                    icon: <Leaf className="w-5 h-5" />,
                  },
                  {
                    id: "blockchain",
                    label: "Blockchain Stats",
                    icon: <Database className="w-5 h-5" />,
                  },
                  {
                    id: "predictions",
                    label: "AI Predictions",
                    icon: <Zap className="w-5 h-5" />,
                  },
                ].map((analytics) => (
                  <button
                    key={analytics.id}
                    onClick={() => setActiveAnalytics(analytics.id)}
                    className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all duration-300 ${
                      activeAnalytics === analytics.id
                        ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/30"
                        : "bg-slate-800/60 border border-slate-600/50 text-slate-400 hover:bg-slate-700/60 hover:text-slate-200 hover:border-emerald-500/30"
                    }`}
                  >
                    {analytics.icon}
                    {analytics.label}
                  </button>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Advanced Analytics Dashboard */}
        <section ref={analyticsRef} className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-40">
            <Aurora
              colorStops={["#059669", "#16A085", "#27AE60"]}
              amplitude={0.6}
              blend={0.3}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <BlurText
              text="Advanced Analytics Dashboard"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-4xl md:text-6xl font-bold text-center mb-16"
            />

            <AnimatePresence mode="wait">
              {activeAnalytics === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Monthly Growth Chart */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <TrendingUp className="w-6 h-6 text-emerald-400" />
                      Network Growth Trajectory
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={farmerNetworkData.monthlyGrowthData}
                        >
                          <defs>
                            <linearGradient
                              id="farmersGradient"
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
                          <XAxis dataKey="month" stroke="#9CA3AF" />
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
                            dataKey="farmers"
                            name="Total Farmers"
                            stroke="#10B981"
                            fill="url(#farmersGradient)"
                          />
                          <Line
                            yAxisId="left"
                            type="monotone"
                            dataKey="organic"
                            name="Organic Certified"
                            stroke="#3B82F6"
                            strokeWidth={3}
                          />
                          <Bar
                            yAxisId="right"
                            dataKey="revenue"
                            name="Revenue (₹ Lakhs)"
                            fill="#F59E0B"
                            opacity={0.7}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Regional Distribution */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <MapPin className="w-6 h-6 text-blue-400" />
                      Regional Distribution & Income
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={farmerNetworkData.regionalDistribution}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis
                            dataKey="state"
                            stroke="#9CA3AF"
                            angle={-45}
                            textAnchor="end"
                            height={100}
                          />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Bar
                            dataKey="farmers"
                            name="Farmers Count"
                            fill="#10B981"
                          />
                          <Bar
                            dataKey="avgIncome"
                            name="Avg Income (₹)"
                            fill="#3B82F6"
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeAnalytics === "growth" && (
                <motion.div
                  key="growth"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Yield Analytics */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Sprout className="w-6 h-6 text-green-400" />
                      Herb Yield Performance
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={farmerNetworkData.yieldAnalytics}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis
                            dataKey="herb"
                            stroke="#9CA3AF"
                            angle={-45}
                            textAnchor="end"
                            height={80}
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
                            dataKey="avgYield"
                            name="Avg Yield %"
                            fill="#10B981"
                          />
                          <Bar
                            yAxisId="left"
                            dataKey="premiumGrade"
                            name="Premium Grade %"
                            fill="#3B82F6"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="marketPrice"
                            name="Market Price (₹)"
                            stroke="#F59E0B"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Market Trends */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Activity className="w-6 h-6 text-purple-400" />
                      Market Dynamics
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={farmerNetworkData.marketTrends}>
                          <defs>
                            <linearGradient
                              id="demandGradient"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="5%"
                                stopColor="#8B5CF6"
                                stopOpacity={0.8}
                              />
                              <stop
                                offset="95%"
                                stopColor="#8B5CF6"
                                stopOpacity={0.1}
                              />
                            </linearGradient>
                            <linearGradient
                              id="supplyGradient"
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
                          <XAxis dataKey="week" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Area
                            type="monotone"
                            dataKey="demand"
                            stackId="1"
                            stroke="#8B5CF6"
                            fill="url(#demandGradient)"
                            name="Market Demand"
                          />
                          <Area
                            type="monotone"
                            dataKey="supply"
                            stackId="1"
                            stroke="#3B82F6"
                            fill="url(#supplyGradient)"
                            name="Supply Levels"
                          />
                          <Line
                            type="monotone"
                            dataKey="price"
                            stroke="#F59E0B"
                            strokeWidth={3}
                            name="Price Trend (₹)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeAnalytics === "quality" && (
                <motion.div
                  key="quality"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Quality Distribution Pie Chart */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Award className="w-6 h-6 text-amber-400" />
                      Quality Grade Distribution
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={farmerNetworkData.qualityDistribution}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={120}
                            paddingAngle={5}
                            dataKey="count"
                            label={(entry) =>
                              `${entry.grade}: ${entry.percentage}%`
                            }
                          >
                            {farmerNetworkData.qualityDistribution.map(
                              (entry, index) => (
                                <Cell
                                  key={`cell-${index}`}
                                  fill={entry.color}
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

                  {/* Individual Farmer Quality Metrics */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Target className="w-6 h-6 text-emerald-400" />
                      {selectedFarmer.name} - Quality Metrics
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={selectedFarmer.qualityMetrics}>
                          <PolarGrid stroke="#374151" />
                          <PolarAngleAxis
                            dataKey="parameter"
                            tick={{ fill: "#9CA3AF", fontSize: 12 }}
                          />
                          <PolarRadiusAxis
                            angle={30}
                            domain={[0, "dataMax"]}
                            tick={{ fill: "#9CA3AF", fontSize: 10 }}
                          />
                          <Radar
                            name="Current Value"
                            dataKey="value"
                            stroke="#10B981"
                            fill="#10B981"
                            fillOpacity={0.4}
                            strokeWidth={3}
                          />
                          <Radar
                            name="Benchmark"
                            dataKey="benchmark"
                            stroke="#F59E0B"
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

              {activeAnalytics === "sustainability" && (
                <motion.div
                  key="sustainability"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Sustainability Metrics */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Leaf className="w-6 h-6 text-green-400" />
                      Network Sustainability Metrics
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={farmerNetworkData.sustainabilityMetrics}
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
                            dataKey="category"
                            stroke="#9CA3AF"
                            width={150}
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Bar
                            dataKey="value"
                            name="Current Score"
                            fill="#10B981"
                          />
                          <Bar
                            dataKey="improvement"
                            name="Improvement %"
                            fill="#3B82F6"
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Weather Impact Analysis */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Sun className="w-6 h-6 text-blue-400" />
                      Weather Impact - {selectedFarmer.farmName}
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={selectedFarmer.weatherData}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis dataKey="day" stroke="#9CA3AF" />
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
                            dataKey="temp"
                            name="Temperature (°C)"
                            fill="#F59E0B"
                          />
                          <Bar
                            yAxisId="left"
                            dataKey="humidity"
                            name="Humidity %"
                            fill="#3B82F6"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="rainfall"
                            name="Rainfall (mm)"
                            stroke="#06B6D4"
                            strokeWidth={3}
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="windSpeed"
                            name="Wind Speed (km/h)"
                            stroke="#10B981"
                            strokeWidth={2}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeAnalytics === "blockchain" && (
                <motion.div
                  key="blockchain"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Blockchain Analytics */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Database className="w-6 h-6 text-purple-400" />
                      Blockchain Network Analytics
                    </h3>
                    <div className="space-y-6">
                      {farmerNetworkData.blockchainAnalytics.map(
                        (metric, index) => (
                          <div
                            key={index}
                            className="border-l-4 border-purple-400/50 pl-6 py-4 bg-purple-900/10 rounded-r-xl"
                          >
                            <div className="flex justify-between items-center mb-2">
                              <h4 className="text-lg font-semibold text-white">
                                {metric.metric}
                              </h4>
                              <span
                                className={`text-sm font-bold ${
                                  metric.change.startsWith("+")
                                    ? "text-emerald-400"
                                    : "text-red-400"
                                }`}
                              >
                                {metric.change}
                              </span>
                            </div>
                            <div className="text-3xl font-bold text-purple-400 mb-1">
                              {metric.value}
                            </div>
                            <div className="text-slate-400 text-sm">
                              {metric.period}
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Monthly Production Tracking */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <BarChart3 className="w-6 h-6 text-emerald-400" />
                      {selectedFarmer.name} - Monthly Production
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={selectedFarmer.monthlyProduction}>
                          <defs>
                            <linearGradient
                              id="ashwagandhaGradient"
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
                              id="brahmiGradient"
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
                          <XAxis dataKey="month" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Area
                            type="monotone"
                            dataKey="ashwagandha"
                            stackId="1"
                            stroke="#10B981"
                            fill="url(#ashwagandhaGradient)"
                            name="Ashwagandha (kg)"
                          />
                          <Area
                            type="monotone"
                            dataKey="brahmi"
                            stackId="1"
                            stroke="#3B82F6"
                            fill="url(#brahmiGradient)"
                            name="Brahmi (kg)"
                          />
                          <Line
                            type="monotone"
                            dataKey="shankhpushpi"
                            stroke="#F59E0B"
                            strokeWidth={3}
                            name="Shankhpushpi (kg)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeAnalytics === "predictions" && (
                <motion.div
                  key="predictions"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Demand Forecast */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Zap className="w-6 h-6 text-amber-400" />
                      AI Demand Forecast
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={
                            farmerNetworkData.predictiveAnalytics.demandForecast
                          }
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis dataKey="month" stroke="#9CA3AF" />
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
                            dataKey="predictedDemand"
                            name="Predicted Demand"
                            fill="#F59E0B"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="confidence"
                            name="Confidence %"
                            stroke="#10B981"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Risk Assessment */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-red-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-red-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <AlertTriangle className="w-6 h-6 text-red-400" />
                      AI Risk Assessment
                    </h3>
                    <div className="space-y-6">
                      {farmerNetworkData.predictiveAnalytics.riskAssessment.map(
                        (risk, index) => (
                          <div
                            key={index}
                            className="border-l-4 border-red-400/50 pl-6 py-4 bg-red-900/10 rounded-r-xl"
                          >
                            <div className="flex justify-between items-start mb-3">
                              <h4 className="text-lg font-semibold text-white">
                                {risk.factor}
                              </h4>
                              <span
                                className={`px-3 py-1 rounded-full text-sm font-bold ${
                                  risk.impact === "High"
                                    ? "bg-red-500/20 text-red-400"
                                    : risk.impact === "Medium"
                                    ? "bg-amber-500/20 text-amber-400"
                                    : "bg-green-500/20 text-green-400"
                                }`}
                              >
                                {risk.impact}
                              </span>
                            </div>
                            <div className="mb-3">
                              <div className="flex justify-between text-sm mb-1">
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
                                    risk.probability > 70
                                      ? "bg-red-500"
                                      : risk.probability > 40
                                      ? "bg-amber-500"
                                      : "bg-green-500"
                                  }`}
                                  style={{ width: `${risk.probability}%` }}
                                />
                              </div>
                            </div>
                            <div className="text-slate-300 text-sm">
                              <span className="text-slate-400">
                                Mitigation:
                              </span>{" "}
                              {risk.mitigation}
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Featured Farmer Deep Dive */}
        <section className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-40">
            <Aurora
              colorStops={["#10B981", "#3B82F6", "#8B5CF6"]}
              amplitude={0.7}
              blend={0.4}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <BlurText
              text="Featured Farmer Deep Dive"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-4xl md:text-6xl font-bold text-center mb-16"
            />

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {/* Farmer Profile Card */}
              <div className="xl:col-span-1">
                <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 shadow-2xl shadow-emerald-500/20 overflow-hidden sticky top-8">
                  {/* Image Trail Background */}
                  <div className="absolute inset-0 opacity-20">
                    <ImageTrail
                      key={trailKey}
                      items={trailImages}
                      variant={1}
                    />
                  </div>

                  <div className="relative z-10 p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                      <div className="relative inline-block mb-6">
                        <img
                          src={selectedFarmer.avatar}
                          alt={selectedFarmer.name}
                          className="w-32 h-32 rounded-3xl object-cover border-4 border-emerald-500/30 shadow-xl mx-auto"
                        />
                        <div className="absolute -top-2 -right-2 w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center">
                          <CheckCircle2 className="w-7 h-7 text-white" />
                        </div>
                      </div>
                      <h3 className="text-3xl font-bold text-white mb-2">
                        {selectedFarmer.name}
                      </h3>
                      <p className="text-emerald-400 text-xl font-semibold mb-2">
                        {selectedFarmer.title}
                      </p>
                      <p className="text-slate-400 text-lg">
                        {selectedFarmer.farmName}
                      </p>
                    </div>

                    {/* Verification & Experience */}
                    <div className="space-y-4 mb-8">
                      <div className="flex items-center justify-between p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/30">
                        <div className="flex items-center gap-3">
                          <Award className="w-6 h-6 text-emerald-400" />
                          <span className="text-emerald-300 font-bold">
                            Verification Level
                          </span>
                        </div>
                        <span className="text-white font-bold">
                          {selectedFarmer.verificationLevel}
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-blue-500/10 rounded-2xl border border-blue-500/30">
                        <div className="flex items-center gap-3">
                          <GraduationCap className="w-6 h-6 text-blue-400" />
                          <span className="text-blue-300 font-bold">
                            Experience
                          </span>
                        </div>
                        <span className="text-white font-bold">
                          {selectedFarmer.experience}
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-purple-500/10 rounded-2xl border border-purple-500/30">
                        <div className="flex items-center gap-3">
                          <Calendar className="w-6 h-6 text-purple-400" />
                          <span className="text-purple-300 font-bold">
                            Member Since
                          </span>
                        </div>
                        <span className="text-white font-bold">
                          {selectedFarmer.joinDate}
                        </span>
                      </div>
                    </div>

                    {/* Key Metrics Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="text-center p-6 bg-slate-700/30 rounded-2xl border border-emerald-500/20">
                        <div className="text-3xl font-bold text-emerald-400 mb-2">
                          {String(selectedFarmer.location.area)}
                        </div>
                        <div className="text-slate-300 text-sm">Farm Size</div>
                      </div>
                      <div className="text-center p-6 bg-slate-700/30 rounded-2xl border border-blue-500/20">
                        <div className="text-3xl font-bold text-blue-400 mb-2">
                          {selectedFarmer.blockchainMetrics.reputationScore}%
                        </div>
                        <div className="text-slate-300 text-sm">Reputation</div>
                      </div>
                      <div className="text-center p-6 bg-slate-700/30 rounded-2xl border border-purple-500/20">
                        <div className="text-3xl font-bold text-purple-400 mb-2">
                          {selectedFarmer.primaryCrops.length}
                        </div>
                        <div className="text-slate-300 text-sm">
                          Herb Varieties
                        </div>
                      </div>
                      <div className="text-center p-6 bg-slate-700/30 rounded-2xl border border-amber-500/20">
                        <div className="text-3xl font-bold text-amber-400 mb-2">
                          {selectedFarmer.socialImpact.employeesSupported}
                        </div>
                        <div className="text-slate-300 text-sm">
                          Jobs Created
                        </div>
                      </div>
                    </div>

                    {/* Location Info */}
                    <div className="p-6 bg-gradient-to-r from-blue-900/20 to-cyan-900/20 rounded-2xl border border-blue-500/20 mb-8">
                      <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-blue-400" />
                        Farm Location
                      </h4>
                      <div className="space-y-2 text-sm">
                        <p className="text-slate-300">
                          {selectedFarmer.location.village},{" "}
                          {selectedFarmer.location.district}
                        </p>
                        <p className="text-slate-300">
                          {selectedFarmer.location.state}, India
                        </p>
                        <p className="text-blue-400 font-mono text-xs">
                          {selectedFarmer.location.coordinates}
                        </p>
                        <p className="text-amber-400 font-medium">
                          {selectedFarmer.location.elevation}
                        </p>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="space-y-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        className="w-full px-6 py-4 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 rounded-2xl font-bold text-white transition-all shadow-lg"
                      >
                        Connect with Farmer
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        className="w-full px-6 py-4 border-2 border-slate-600 hover:border-emerald-500 bg-slate-800/60 hover:bg-slate-700/80 rounded-2xl font-bold text-white transition-all"
                      >
                        View Full Profile
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Analytics */}
              <div className="xl:col-span-2 space-y-8">
                {/* Financial Performance */}
                <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                  <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <DollarSign className="w-6 h-6 text-green-400" />
                    Financial Performance Metrics
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {Object.entries(selectedFarmer.financialMetrics).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="text-center p-4 bg-green-500/10 rounded-2xl border border-green-500/20"
                        >
                          <div className="text-2xl font-bold text-green-400 mb-2">
                            {String(value)}
                          </div>
                          <div className="text-slate-300 text-sm capitalize">
                            {key.replace(/([A-Z])/g, " $1").trim()}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Crop Portfolio */}
                <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                  <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Sprout className="w-6 h-6 text-emerald-400" />
                    Primary Crop Portfolio
                  </h4>
                  <div className="space-y-6">
                    {selectedFarmer.primaryCrops.map((crop, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="border-l-4 border-emerald-400/50 pl-6 py-6 bg-emerald-900/10 rounded-r-2xl"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h5 className="text-xl font-bold text-white mb-1">
                              {crop.herb}
                            </h5>
                            <p className="text-emerald-400 italic mb-2">
                              {crop.scientificName}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-emerald-400">
                              {String(crop.pricePerKg)}
                            </div>
                            <div className="text-slate-400 text-sm">per kg</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                            <div className="text-white font-semibold">
                              {crop.areaUnderCultivation}
                            </div>
                            <div className="text-slate-400">
                              Cultivation Area
                            </div>
                          </div>
                          <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                            <div className="text-white font-semibold">
                              {crop.annualYield}
                            </div>
                            <div className="text-slate-400">Annual Yield</div>
                          </div>
                          <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                            <div className="text-emerald-400 font-semibold">
                              {crop.qualityGrade}
                            </div>
                            <div className="text-slate-400">Quality Grade</div>
                          </div>
                          <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                            <div className="text-purple-400 font-semibold">
                              {String(
                                Object.values(crop).find(
                                  (val) =>
                                    typeof val === "string" && val.includes("%")
                                ) || ""
                              )}
                            </div>
                            <div className="text-slate-400">
                              Active Compound
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-700/30">
                          <div className="flex items-center gap-4">
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                crop.marketDemand === "High"
                                  ? "bg-emerald-500/20 text-emerald-400"
                                  : crop.marketDemand === "Medium" ||
                                    crop.marketDemand === "Growing"
                                  ? "bg-amber-500/20 text-amber-400"
                                  : "bg-blue-500/20 text-blue-400"
                              }`}
                            >
                              Demand: {crop.marketDemand}
                            </span>
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                crop.exportPotential === "Excellent"
                                  ? "bg-green-500/20 text-green-400"
                                  : crop.exportPotential === "Good"
                                  ? "bg-blue-500/20 text-blue-400"
                                  : "bg-purple-500/20 text-purple-400"
                              }`}
                            >
                              Export: {crop.exportPotential}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Sustainability & Social Impact */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Sustainability */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Leaf className="w-6 h-6 text-green-400" />
                      Sustainability Impact
                    </h4>
                    <div className="space-y-4">
                      {Object.entries(selectedFarmer.sustainabilityMetrics).map(
                        ([key, value]) => (
                          <div
                            key={key}
                            className="flex justify-between items-center p-3 bg-green-500/10 rounded-xl"
                          >
                            <span className="text-slate-300 capitalize text-sm">
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </span>
                            <span className="text-green-400 font-bold">
                              {String(value)}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Social Impact */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Heart className="w-6 h-6 text-purple-400" />
                      Social Impact
                    </h4>
                    <div className="space-y-4">
                      {Object.entries(selectedFarmer.socialImpact).map(
                        ([key, value]) => (
                          <div
                            key={key}
                            className="flex justify-between items-center p-3 bg-purple-500/10 rounded-xl"
                          >
                            <span className="text-slate-300 capitalize text-sm">
                              {key.replace(/([A-Z])/g, " $1").trim()}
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

                {/* Recent Blockchain Activity */}
                <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                  <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Database className="w-6 h-6 text-blue-400" />
                    Recent Blockchain Activity
                  </h4>
                  <div className="space-y-4">
                    {selectedFarmer.recentActivity.map((activity, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-4 p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20"
                      >
                        <div className="w-3 h-3 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h5 className="text-lg font-semibold text-white">
                              {activity.activity}
                            </h5>
                            <span className="text-blue-400 text-sm font-mono">
                              {activity.date}
                            </span>
                          </div>
                          <div className="text-slate-300 mb-3">
                            {activity.quantity && (
                              <span>Quantity: {activity.quantity}</span>
                            )}
                            {activity.grade && (
                              <span>Grade: {activity.grade}</span>
                            )}
                            {activity.value && (
                              <span>Value: {activity.value}</span>
                            )}
                            {activity.qualityScore && (
                              <span>
                                {" "}
                                • Quality Score: {activity.qualityScore}%
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-blue-400 font-mono bg-blue-900/20 px-3 py-1 rounded-lg inline-block">
                            Hash: {activity.blockchainHash}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* 3D Farm Visualization */}
                <div className="relative h-80 rounded-3xl overflow-hidden shadow-2xl">
                  <Orb
                    hoverIntensity={0.8}
                    rotateOnHover={true}
                    hue={120}
                    forceHoverState={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end justify-center p-8">
                    <div className="text-center">
                      <h4 className="text-3xl font-bold text-white mb-3">
                        Virtual Farm Tour
                      </h4>
                      <p className="text-slate-200 text-lg mb-4">
                        {selectedFarmer.farmName}
                      </p>
                      <p className="text-emerald-400 font-semibold">
                        Experience immersive 3D farm visualization
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        className="mt-4 px-8 py-3 bg-emerald-600/80 hover:bg-emerald-600 rounded-2xl text-white font-semibold transition-all"
                      >
                        Start Virtual Tour
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Farmer Selection Carousel */}
            <div className="mt-20">
              <h4 className="text-3xl font-bold text-center text-white mb-12">
                Featured Network Partners
              </h4>
              <div className="flex justify-center gap-8 flex-wrap">
                {farmerNetworkData.featuredFarmers.map((farmer, index) => (
                  <motion.button
                    key={farmer.id}
                    onClick={() => {
                      setSelectedFarmer(farmer);
                      setTrailKey((prev) => prev + 1);
                    }}
                    whileHover={{ scale: 1.08, y: -8 }}
                    className={`flex items-center gap-6 p-8 rounded-3xl transition-all duration-500 min-w-[300px] ${
                      selectedFarmer.id === farmer.id
                        ? "bg-gradient-to-r from-emerald-600/40 via-emerald-500/30 to-green-600/40 border-2 border-emerald-400/60 shadow-2xl shadow-emerald-500/40"
                        : "bg-gradient-to-r from-slate-800/70 to-slate-700/70 border-2 border-slate-600/40 hover:border-emerald-500/50 shadow-xl hover:shadow-emerald-500/20"
                    } backdrop-blur-sm`}
                  >
                    <img
                      src={farmer.avatar}
                      alt={farmer.name}
                      className="w-20 h-20 rounded-2xl object-cover border-2 border-emerald-500/30 shadow-lg"
                    />
                    <div className="text-left flex-1">
                      <h5 className="text-white font-bold text-xl mb-1">
                        {farmer.name}
                      </h5>
                      <p className="text-emerald-400 font-semibold mb-1">
                        {farmer.specialization}
                      </p>
                      <p className="text-slate-400">
                        {farmer.location.state} • {farmer.experience}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <Award className="w-4 h-4 text-amber-400" />
                        <span className="text-amber-400 text-sm font-semibold">
                          {farmer.verificationLevel}
                        </span>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-6 h-6 transition-transform ${
                        selectedFarmer.id === farmer.id
                          ? "text-emerald-400 rotate-90"
                          : "text-slate-400"
                      }`}
                    />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Network Impact & Call to Action */}
        <section className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-50">
            <Aurora
              colorStops={["#10B981", "#059669", "#16A085", "#27AE60"]}
              amplitude={0.9}
              blend={0.4}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <BlurText
              text="Join the Revolution"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-5xl md:text-7xl font-bold mb-8"
            />

            <p className="text-2xl text-slate-300 mb-16 max-w-4xl mx-auto leading-relaxed">
              Be part of the world's largest blockchain-powered Ayurvedic
              farming network. Connect with verified farmers, access premium
              herbs, and contribute to sustainable agriculture while preserving
              ancient wisdom for future generations.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
              {[
                {
                  label: "Network Growth",
                  value: `+${realTimeStats.monthlyGrowthRate}`,
                  icon: <TrendingUp className="w-8 h-8" />,
                },
                {
                  label: "Women Farmers",
                  value: `${Math.round(
                    (realTimeStats.womenFarmers / realTimeStats.totalFarmers) *
                      100
                  )}%`,
                  icon: <Users className="w-8 h-8" />,
                },
                {
                  label: "Carbon Neutral",
                  value: `${Math.round(
                    (realTimeStats.carbonNeutralFarms /
                      realTimeStats.totalFarmers) *
                      100
                  )}%`,
                  icon: <Leaf className="w-8 h-8" />,
                },
                {
                  label: "Global Reach",
                  value: `${realTimeStats.globalReach} Countries`,
                  icon: <Globe className="w-8 h-8" />,
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-gradient-to-br from-emerald-800/40 to-green-800/40 rounded-3xl border border-emerald-500/30"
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
                className="px-16 py-6 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 rounded-3xl font-bold text-white text-xl shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-500/70 transition-all flex items-center gap-4"
              >
                <Users className="w-7 h-7" />
                Join as Partner Farmer
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-16 py-6 border-2 border-slate-600 hover:border-emerald-500 bg-slate-800/60 hover:bg-slate-700/80 rounded-3xl font-bold text-white text-xl backdrop-blur-sm transition-all flex items-center gap-4"
              >
                <Search className="w-7 h-7" />
                Explore Network
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-16 py-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-3xl font-bold text-white text-xl shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all flex items-center gap-4"
              >
                <Download className="w-7 h-7" />
                Download App
              </motion.button>
            </div>

            {/* Updated Footer Statistics */}
            <div className="mt-20 p-8 bg-gradient-to-r from-slate-800/60 via-emerald-900/30 to-slate-800/60 backdrop-blur-xl rounded-3xl border border-emerald-500/20 max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-emerald-400 mb-2">
                    {realTimeStats.totalRevenue}
                  </div>
                  <div className="text-slate-400">Total Network Revenue</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400 mb-2">
                    {realTimeStats.employmentCreated.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Jobs Created</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400 mb-2">
                    {realTimeStats.cooperatives}
                  </div>
                  <div className="text-slate-400">Active Cooperatives</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-400 mb-2">
                    2025-09-08 22:11:04
                  </div>
                  <div className="text-slate-400">Last Updated</div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <span className="text-slate-400">Powered by</span>
                <span className="text-emerald-400 font-bold ml-2">
                  OushadhiChain Blockchain Network
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-blue-400 font-bold">
                  Ministry of AYUSH Partnership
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

export default FarmerNetworkPage;
