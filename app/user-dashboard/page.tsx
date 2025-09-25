"use client";
import { useState, useRef, useEffect } from "react";
import { useUser, useAuth } from "@clerk/nextjs";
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
} from "recharts";
import {
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Briefcase,
  Building,
  Award,
  Shield,
  CheckCircle2,
  Star,
  TrendingUp,
  Activity,
  Bell,
  Settings,
  Edit,
  Eye,
  Download,
  Share,
  Plus,
  Search,
  Filter,
  BarChart3,
  PieChart as PieChartIcon,
  Globe,
  Zap,
  Target,
  Users,
  FileText,
  Package,
  Truck,
  Clock,
  AlertTriangle,
  Info,
  ExternalLink,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Flame,
  Crown,
  Medal,
  Trophy,
  Database,
} from "lucide-react";

// Custom tooltip for charts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-br from-blue-900/95 via-slate-900/95 to-indigo-900/95 backdrop-blur-xl p-6 rounded-2xl border-2 border-blue-500/50 shadow-2xl">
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
              </span>
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Activity type colors
const getActivityColor = (type: string) => {
  switch (type) {
    case "trace_created":
      return "#10B981";
    case "qr_scan":
      return "#3B82F6";
    case "quality_test":
      return "#8B5CF6";
    case "collaboration":
      return "#F59E0B";
    case "blockchain_tx":
      return "#EF4444";
    default:
      return "#6B7280";
  }
};

// Status colors
const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "active":
    case "verified":
    case "completed":
      return "#10B981";
    case "in progress":
    case "pending":
      return "#F59E0B";
    case "planning":
      return "#3B82F6";
    default:
      return "#6B7280";
  }
};

// Chart colors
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

const UserDashboardPage = () => {
  const { user, isLoaded: userLoaded } = useUser();
  const { isSignedIn, isLoaded: authLoaded } = useAuth();

  const [activeView, setActiveView] = useState("overview");
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [isProfileExpanded, setIsProfileExpanded] = useState(false);
  const [trailKey, setTrailKey] = useState(0);
  const [dashboardData, setDashboardData] = useState<any>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef);
  const isDashboardInView = useInView(dashboardRef);

  // Mark notification as read
  const markAsRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  // Fetch dashboard data from MongoDB
  useEffect(() => {
    const fetchData = async () => {
      if (user) {
        try {
          const response = await fetch("/api/user-dashboard");
          if (response.ok) {
            const result = await response.json();
            if (result.success) {
              const mongoData = result.data;
              const transformedData = {
                userProfile: {
                  ...mongoData,
                  OushadhiChainScore: mongoData.OushadhiChainScore || 850,
                  profileCompleteness: mongoData.profileCompleteness || 95,
                  memberSince: new Date(
                    mongoData.registrationDate
                  ).getFullYear(),
                  verificationStatus: mongoData.status,
                  onboardingDate: mongoData.registrationDate,
                  lastLogin: new Date().toISOString(),
                  accountStatus: mongoData.status,
                },
                activeProjects: [],
                recentActivity: [],
                notifications: [],
                dashboardStats: {
                  activeTraces: 0,
                  networkConnections: 0,
                  qrScans: 0,
                  totalTraces: 0,
                  qualityTests: 0,
                  collaborations: 0,
                  dataPoints: 0,
                },
                quickActions: [],
                achievements: [],
                networkConnections: [],
              };
              setDashboardData(transformedData);
              setNotifications(transformedData.notifications);
              if (transformedData.activeProjects.length > 0) {
                setSelectedProject(transformedData.activeProjects[0]);
              } else {
                setSelectedProject(null);
              }
            } else {
              console.error("Failed to fetch user data:", result.message);
              setDashboardData(null);
            }
          } else {
            console.error("Failed to fetch user data:", response.statusText);
            setDashboardData(null);
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          setDashboardData(null);
        }
      }
    };

    fetchData();

    const interval = setInterval(() => {
      setTrailKey((prev) => prev + 1);
    }, 30000);

    return () => clearInterval(interval);
  }, [user]);

  // Loading state
  if (!authLoaded || !userLoaded || !dashboardData) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/10 to-slate-900 text-white flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Loading Dashboard...
            </h2>
            <p className="text-slate-400">
              Preparing your OushadhiChain experience
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  // Redirect if not signed in
  if (!isSignedIn) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/10 to-slate-900 text-white flex items-center justify-center">
          <div className="text-center">
            <Shield className="w-16 h-16 text-blue-400 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-white mb-4">
              Authentication Required
            </h2>
            <p className="text-slate-400 mb-8">
              Please sign in to access your dashboard.
            </p>
            <button
              onClick={() => (window.location.href = "/sign-in")}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-xl text-white font-semibold transition-colors"
            >
              Sign In to Continue
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  const trailImages = [
    "https://images.unsplash.com/photo-1583912267550-3e9754e6ea3c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=300&h=300&fit=crop",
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
              colorStops={["#3B82F6", "#1E40AF", "#6366F1", "#4F46E5"]}
              blend={0.8}
              amplitude={1.4}
            />
          </div>

          {/* Floating dashboard elements */}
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
                {i % 10 === 0 && (
                  <BarChart3 className="w-12 h-12 text-blue-400" />
                )}
                {i % 10 === 1 && (
                  <Activity className="w-10 h-10 text-indigo-400" />
                )}
                {i % 10 === 2 && (
                  <Award className="w-11 h-11 text-purple-400" />
                )}
                {i % 10 === 3 && <Target className="w-9 h-9 text-cyan-400" />}
                {i % 10 === 4 && <Star className="w-8 h-8 text-yellow-400" />}
                {i % 10 === 5 && <Trophy className="w-7 h-7 text-amber-400" />}
                {i % 10 === 6 && <Users className="w-10 h-10 text-green-400" />}
                {i % 10 === 7 && <Package className="w-9 h-9 text-rose-400" />}
                {i % 10 === 8 && <Zap className="w-8 h-8 text-orange-400" />}
                {i % 10 === 9 && <Sparkles className="w-7 h-7 text-pink-400" />}
              </motion.div>
            ))}
          </div>

          <div className="container mx-auto px-6 z-10 relative">
            <div className="max-w-7xl mx-auto text-center">
              {/* Enhanced Status Bar */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex flex-wrap items-center gap-8 mb-12 px-12 py-6 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-indigo-900/90 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-blue-400" />
                  <span className="text-blue-400 font-mono font-bold text-lg">
                    2025-09-10 09:47:56
                  </span>
                </div>
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  {dashboardData.userProfile.profileImageUrl && (
                    <img
                      src={dashboardData.userProfile.profileImageUrl}
                      alt="Profile"
                      className="w-8 h-8 rounded-full border-2 border-indigo-400"
                    />
                  )}
                  <User className="w-6 h-6 text-indigo-400" />
                  <span className="text-indigo-400 font-bold text-lg">
                    {dashboardData.userProfile.firstName}{" "}
                    {dashboardData.userProfile.lastName}
                  </span>
                </div>
                <div className="w-3 h-3 bg-indigo-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400" />
                  <span className="text-green-400 font-bold">
                    Verified Account
                  </span>
                </div>
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Trophy className="w-6 h-6 text-amber-400" />
                  <span className="text-amber-400 font-bold">
                    Score: {dashboardData.userProfile.OushadhiChainScore}
                  </span>
                </div>
              </motion.div>

              <BlurText
                text={`Welcome Back, ${dashboardData.userProfile.firstName}!`}
                delay={200}
                animateBy="words"
                direction="top"
                className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent"
              />

              <div className="relative h-32 w-full mb-12">
                <TextPressure
                  text="Your OushadhiChain Dashboard"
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
                Welcome to your comprehensive OushadhiChain dashboard! Track
                your research projects, monitor supply chain activities, manage
                quality verifications, and collaborate with network partners.
                Your profile is {dashboardData.userProfile.profileCompleteness}%
                complete with {dashboardData.dashboardStats.activeTraces} active
                traces and {dashboardData.dashboardStats.networkConnections}{" "}
                network connections.
              </motion.p>

              {/* Key Dashboard Metrics */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
              >
                {[
                  {
                    label: "Active Projects",
                    value: dashboardData.activeProjects
                      .filter((p) => p.status !== "Planning")
                      .length.toString(),
                    icon: <Activity className="w-8 h-8" />,
                    color: "blue",
                    change: "+2 this month",
                  },
                  {
                    label: "QR Scans",
                    value: dashboardData.dashboardStats.qrScans.toString(),
                    icon: <Package className="w-8 h-8" />,
                    color: "indigo",
                    change: "+23 today",
                  },
                  {
                    label: "Network Score",
                    value:
                      dashboardData.userProfile.OushadhiChainScore.toString(),
                    icon: <Star className="w-8 h-8" />,
                    color: "purple",
                    change: "+45 points",
                  },
                  {
                    label: "Connections",
                    value:
                      dashboardData.dashboardStats.networkConnections.toString(),
                    icon: <Users className="w-8 h-8" />,
                    color: "cyan",
                    change: "+3 this week",
                  },
                ].map((metric, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`p-8 rounded-3xl border-2 bg-gradient-to-br shadow-2xl transition-all duration-500 ${
                      metric.color === "blue"
                        ? "from-blue-900/60 to-blue-800/60 border-blue-500/40 shadow-blue-500/20"
                        : metric.color === "indigo"
                        ? "from-indigo-900/60 to-indigo-800/60 border-indigo-500/40 shadow-indigo-500/20"
                        : metric.color === "purple"
                        ? "from-purple-900/60 to-purple-800/60 border-purple-500/40 shadow-purple-500/20"
                        : "from-cyan-900/60 to-cyan-800/60 border-cyan-500/40 shadow-cyan-500/20"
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
                    <div className="text-emerald-400 text-sm font-semibold">
                      {metric.change}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="mb-16 p-8 bg-gradient-to-r from-blue-800/40 via-slate-800/40 to-indigo-800/40 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 max-w-6xl mx-auto"
              >
                <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4 justify-center">
                  <Zap className="w-8 h-8 text-blue-400" />
                  Quick Actions
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {dashboardData.quickActions.map((action, index) => (
                    <motion.button
                      key={action.id}
                      onClick={() => (window.location.href = action.action)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-6 rounded-2xl border-2 transition-all bg-${action.color}-500/20 hover:bg-${action.color}-500/30 border-${action.color}-500/30 hover:border-${action.color}-400/50`}
                    >
                      <div className="text-4xl mb-4">{action.icon}</div>
                      <h4 className="text-lg font-bold text-white mb-2">
                        {action.title}
                      </h4>
                      <p className="text-slate-300 text-sm">
                        {action.description}
                      </p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* View Mode Controls */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 }}
                className="flex flex-wrap items-center justify-center gap-6"
              >
                <div className="flex items-center gap-4 px-8 py-4 bg-slate-800/60 rounded-2xl border border-slate-600/40">
                  <span className="text-slate-400 font-medium">
                    Dashboard View:
                  </span>
                  {[
                    {
                      id: "overview",
                      label: "Overview",
                      icon: <BarChart3 className="w-5 h-5" />,
                    },
                    {
                      id: "projects",
                      label: "Projects",
                      icon: <FileText className="w-5 h-5" />,
                    },
                    {
                      id: "activity",
                      label: "Activity",
                      icon: <Activity className="w-5 h-5" />,
                    },
                    {
                      id: "network",
                      label: "Network",
                      icon: <Users className="w-5 h-5" />,
                    },
                    {
                      id: "profile",
                      label: "Profile",
                      icon: <User className="w-5 h-5" />,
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

        {/* Main Dashboard Content */}
        <section ref={dashboardRef} className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-40">
            <Aurora
              colorStops={["#1E40AF", "#3B82F6", "#6366F1"]}
              amplitude={0.6}
              blend={0.3}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <BlurText
              text="Dashboard Analytics"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-4xl md:text-6xl font-bold text-center mb-16"
            />

            <AnimatePresence mode="wait">
              {/* Overview Dashboard */}
              {activeView === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {/* Recent Activity Feed */}
                    <div className="xl:col-span-2 bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Activity className="w-6 h-6 text-blue-400" />
                        Recent Activity
                      </h3>

                      <div className="space-y-4">
                        {dashboardData.recentActivity
                          .slice(0, 6)
                          .map((activity, index) => (
                            <motion.div
                              key={activity.id}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-start gap-4 p-4 bg-slate-700/30 rounded-xl hover:bg-slate-600/30 transition-colors"
                            >
                              <div className="text-2xl">{activity.icon}</div>
                              <div className="flex-1">
                                <h4 className="text-white font-semibold mb-1">
                                  {activity.title}
                                </h4>
                                <p className="text-slate-300 text-sm mb-2">
                                  {activity.description}
                                </p>
                                <div className="flex justify-between items-center">
                                  <span className="text-slate-400 text-xs">
                                    {new Date(
                                      activity.timestamp
                                    ).toLocaleString()}
                                  </span>
                                  <div
                                    className={`px-2 py-1 rounded-full text-xs font-semibold`}
                                    style={{
                                      backgroundColor: `${getActivityColor(
                                        activity.type
                                      )}20`,
                                      color: getActivityColor(activity.type),
                                    }}
                                  >
                                    {activity.status}
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                      </div>
                    </div>

                    {/* Profile Summary & Notifications */}
                    <div className="space-y-8">
                      {/* Profile Quick View */}
                      <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-6 shadow-2xl">
                        <div className="flex items-center gap-4 mb-6">
                          {dashboardData.userProfile.profileImageUrl && (
                            <img
                              src={dashboardData.userProfile.profileImageUrl}
                              alt="Profile"
                              className="w-16 h-16 rounded-full border-4 border-green-400"
                            />
                          )}
                          <div>
                            <h3 className="text-xl font-bold text-white">
                              {dashboardData.userProfile.firstName}{" "}
                              {dashboardData.userProfile.lastName}
                            </h3>
                            <p className="text-green-400 font-semibold capitalize">
                              {dashboardData.userProfile.role}
                            </p>
                            <p className="text-slate-400 text-sm">
                              {dashboardData.userProfile.organization}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-slate-300">
                              Profile Completeness:
                            </span>
                            <span className="text-green-400 font-bold">
                              {dashboardData.userProfile.profileCompleteness}%
                            </span>
                          </div>
                          <div className="h-2 bg-slate-700 rounded-full">
                            <div
                              className="h-full bg-green-500 rounded-full"
                              style={{
                                width: `${dashboardData.userProfile.profileCompleteness}%`,
                              }}
                            />
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-300">
                              OushadhiChain Score:
                            </span>
                            <span className="text-blue-400 font-bold">
                              {dashboardData.userProfile.OushadhiChainScore}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-300">
                              Member Since:
                            </span>
                            <span className="text-purple-400 font-bold">
                              {dashboardData.userProfile.memberSince}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Notifications */}
                      <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-6 shadow-2xl">
                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                          <Bell className="w-5 h-5 text-amber-400" />
                          Notifications
                          <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full">
                            {notifications.filter((n) => !n.read).length}
                          </span>
                        </h3>

                        <div className="space-y-3">
                          {notifications
                            .slice(0, 3)
                            .map((notification, index) => (
                              <motion.div
                                key={notification.id}
                                onClick={() => markAsRead(notification.id)}
                                className={`p-3 rounded-xl cursor-pointer transition-colors ${
                                  notification.read
                                    ? "bg-slate-700/30"
                                    : "bg-amber-500/10 border border-amber-500/20"
                                }`}
                              >
                                <div className="flex justify-between items-start mb-2">
                                  <h4 className="text-white font-semibold text-sm">
                                    {notification.title}
                                  </h4>
                                  {notification.type === "urgent" && (
                                    <AlertTriangle className="w-4 h-4 text-red-400" />
                                  )}
                                  {notification.type === "info" && (
                                    <Info className="w-4 h-4 text-blue-400" />
                                  )}
                                  {notification.type === "success" && (
                                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                                  )}
                                </div>
                                <p className="text-slate-300 text-xs mb-2">
                                  {notification.message}
                                </p>
                                <div className="flex justify-between items-center">
                                  <span className="text-slate-400 text-xs">
                                    {new Date(
                                      notification.timestamp
                                    ).toLocaleString()}
                                  </span>
                                  {notification.actionRequired && (
                                    <span className="text-amber-400 text-xs font-semibold">
                                      Action Required
                                    </span>
                                  )}
                                </div>
                              </motion.div>
                            ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stats Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                    {[
                      {
                        label: "Total Traces",
                        value: dashboardData.dashboardStats.totalTraces,
                        icon: <FileText className="w-8 h-8" />,
                        color: "emerald",
                      },
                      {
                        label: "Quality Tests",
                        value: dashboardData.dashboardStats.qualityTests,
                        icon: <Shield className="w-8 h-8" />,
                        color: "purple",
                      },
                      {
                        label: "Collaborations",
                        value: dashboardData.dashboardStats.collaborations,
                        icon: <Users className="w-8 h-8" />,
                        color: "cyan",
                      },
                      {
                        label: "Data Points",
                        value: dashboardData.dashboardStats.dataPoints,
                        icon: <Database className="w-8 h-8" />,
                        color: "amber",
                      },
                    ].map((stat, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.02 }}
                        className={`p-6 rounded-2xl border-2 bg-${stat.color}-500/10 border-${stat.color}-500/20 text-center`}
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
                        <div className="text-slate-400">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Projects View */}
              {activeView === "projects" && (
                <motion.div
                  key="projects"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Active Projects Grid */}
                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {dashboardData.activeProjects.map((project, index) => (
                      <motion.div
                        key={project.id}
                        onClick={() => setSelectedProject(project)}
                        whileHover={{ scale: 1.02, y: -5 }}
                        className={`cursor-pointer p-6 rounded-3xl border-2 transition-all duration-500 ${
                          selectedProject.id === project.id
                            ? "bg-gradient-to-br from-blue-600/40 via-blue-500/30 to-indigo-600/40 border-blue-400/60 shadow-2xl shadow-blue-500/40"
                            : "bg-gradient-to-br from-slate-800/70 to-slate-700/70 border-slate-600/40 hover:border-blue-500/50 shadow-xl hover:shadow-blue-500/20"
                        } backdrop-blur-sm`}
                      >
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-xl font-bold text-white">
                            {project.name}
                          </h3>
                          <div
                            className={`px-3 py-1 rounded-full text-sm font-semibold`}
                            style={{
                              backgroundColor: `${getStatusColor(
                                project.status
                              )}20`,
                              color: getStatusColor(project.status),
                            }}
                          >
                            {project.status}
                          </div>
                        </div>

                        <p className="text-slate-300 text-sm mb-4">
                          {project.description}
                        </p>

                        {/* Progress Bar */}
                        <div className="mb-4">
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-slate-400">Progress</span>
                            <span className="text-white font-semibold">
                              {project.progress}%
                            </span>
                          </div>
                          <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${project.progress}%` }}
                              transition={{ duration: 1.5, delay: index * 0.2 }}
                            />
                          </div>
                        </div>

                        {/* Project Stats */}
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                            <div className="text-lg font-bold text-blue-400">
                              {project.activeTraces}
                            </div>
                            <div className="text-slate-400 text-xs">
                              Active Traces
                            </div>
                          </div>
                          <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                            <div className="text-lg font-bold text-green-400">
                              {project.teamMembers}
                            </div>
                            <div className="text-slate-400 text-xs">
                              Team Members
                            </div>
                          </div>
                        </div>

                        {/* Additional Details */}
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Budget:</span>
                            <span className="text-emerald-400 font-semibold">
                              {project.budget}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Location:</span>
                            <span className="text-purple-400 font-semibold">
                              {project.location}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">
                              Est. Completion:
                            </span>
                            <span className="text-amber-400 font-semibold">
                              {project.estimatedCompletion}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Selected Project Details */}
                  {selectedProject && (
                    <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                      <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                        <FileText className="w-8 h-8 text-blue-400" />
                        {selectedProject.name} - Detailed Overview
                      </h3>

                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                        {/* Project Information */}
                        <div>
                          <h4 className="text-2xl font-bold text-white mb-6">
                            Project Details
                          </h4>

                          <div className="space-y-4">
                            <div className="p-4 bg-slate-700/30 rounded-xl">
                              <h5 className="text-lg font-semibold text-white mb-2">
                                Project Type
                              </h5>
                              <p className="text-blue-400 font-semibold">
                                {selectedProject.type}
                              </p>
                            </div>

                            <div className="p-4 bg-slate-700/30 rounded-xl">
                              <h5 className="text-lg font-semibold text-white mb-2">
                                Description
                              </h5>
                              <p className="text-slate-300">
                                {selectedProject.description}
                              </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div className="text-center p-4 bg-emerald-500/10 rounded-xl">
                                <div className="text-2xl font-bold text-emerald-400 mb-1">
                                  {selectedProject.totalTraces}
                                </div>
                                <div className="text-slate-400 text-sm">
                                  Total Traces
                                </div>
                              </div>
                              <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                                <div className="text-2xl font-bold text-blue-400 mb-1">
                                  {selectedProject.activeTraces}
                                </div>
                                <div className="text-slate-400 text-sm">
                                  Active Traces
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Project Progress Visualization */}
                        <div className="space-y-6">
                          {/* 3D Project Model */}
                          <div className="relative h-64 rounded-2xl overflow-hidden">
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
                              hue={240}
                              forceHoverState={false}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-6">
                              <div className="text-center">
                                <h4 className="text-2xl font-bold text-white mb-2">
                                  3D Project Visualization
                                </h4>
                                <p className="text-slate-200">
                                  {selectedProject.name}
                                </p>
                                <div className="mt-3 px-4 py-2 bg-blue-600/80 rounded-xl">
                                  <span className="text-white font-semibold">
                                    {selectedProject.progress}% Complete
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Timeline */}
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-slate-300">
                                Start Date:
                              </span>
                              <span className="text-white font-semibold">
                                {selectedProject.startDate}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">
                                Est. Completion:
                              </span>
                              <span className="text-amber-400 font-semibold">
                                {selectedProject.estimatedCompletion}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">
                                Budget Allocated:
                              </span>
                              <span className="text-emerald-400 font-semibold">
                                {selectedProject.budget}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">Team Size:</span>
                              <span className="text-purple-400 font-semibold">
                                {selectedProject.teamMembers} members
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Activity View */}
              {activeView === "activity" && (
                <motion.div
                  key="activity"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Activity Timeline */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Activity className="w-6 h-6 text-green-400" />
                      Complete Activity Timeline
                    </h3>

                    <div className="relative">
                      <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-green-500 via-blue-500 to-purple-500 rounded-full" />

                      <div className="space-y-6">
                        {dashboardData.recentActivity.map((activity, index) => (
                          <motion.div
                            key={activity.id}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="relative pl-12"
                          >
                            <div
                              className={`absolute left-0 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center text-sm shadow-lg`}
                              style={{
                                backgroundColor: getActivityColor(
                                  activity.type
                                ),
                              }}
                            >
                              {activity.icon}
                            </div>

                            <div className="bg-slate-700/30 rounded-xl p-6">
                              <div className="flex justify-between items-start mb-4">
                                <h4 className="text-xl font-bold text-white">
                                  {activity.title}
                                </h4>
                                <div
                                  className={`px-3 py-1 rounded-full text-sm font-semibold`}
                                  style={{
                                    backgroundColor: `${getActivityColor(
                                      activity.type
                                    )}20`,
                                    color: getActivityColor(activity.type),
                                  }}
                                >
                                  {activity.status}
                                </div>
                              </div>
                              <p className="text-slate-300 mb-4">
                                {activity.description}
                              </p>
                              <div className="flex justify-between items-center">
                                <span className="text-slate-400 text-sm">
                                  {new Date(
                                    activity.timestamp
                                  ).toLocaleDateString()}{" "}
                                  at{" "}
                                  {new Date(
                                    activity.timestamp
                                  ).toLocaleTimeString()}
                                </span>
                                <button className="text-blue-400 hover:text-blue-300 flex items-center gap-2 text-sm">
                                  View Details{" "}
                                  <ExternalLink className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Activity Analytics */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Activity by Type */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <PieChartIcon className="w-6 h-6 text-purple-400" />
                        Activity Distribution
                      </h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={[
                                {
                                  name: "Trace Created",
                                  value: 35,
                                  fill: "#10B981",
                                },
                                {
                                  name: "QR Scans",
                                  value: 28,
                                  fill: "#3B82F6",
                                },
                                {
                                  name: "Quality Tests",
                                  value: 20,
                                  fill: "#8B5CF6",
                                },
                                {
                                  name: "Collaborations",
                                  value: 12,
                                  fill: "#F59E0B",
                                },
                                {
                                  name: "Blockchain Tx",
                                  value: 5,
                                  fill: "#EF4444",
                                },
                              ]}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={120}
                              paddingAngle={5}
                              dataKey="value"
                              label={(entry) =>
                                `${entry.name}: ${entry.value}%`
                              }
                            ></Pie>
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Recent Achievements */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Trophy className="w-6 h-6 text-amber-400" />
                        Recent Achievements
                      </h3>

                      <div className="space-y-4">
                        {dashboardData.achievements.map(
                          (achievement, index) => (
                            <motion.div
                              key={achievement.id}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.1 }}
                              className={`p-4 rounded-xl border-2 ${
                                achievement.rarity === "Platinum"
                                  ? "bg-slate-500/10 border-slate-400/30"
                                  : achievement.rarity === "Gold"
                                  ? "bg-amber-500/10 border-amber-400/30"
                                  : "bg-blue-500/10 border-blue-400/30"
                              }`}
                            >
                              <div className="flex items-center gap-4">
                                <div className="text-4xl">
                                  {achievement.icon}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h4 className="text-white font-bold">
                                      {achievement.title}
                                    </h4>
                                    <div
                                      className={`px-2 py-1 rounded-full text-xs font-bold ${
                                        achievement.rarity === "Platinum"
                                          ? "bg-slate-400/20 text-slate-300"
                                          : achievement.rarity === "Gold"
                                          ? "bg-amber-400/20 text-amber-300"
                                          : "bg-blue-400/20 text-blue-300"
                                      }`}
                                    >
                                      {achievement.rarity}
                                    </div>
                                  </div>
                                  <p className="text-slate-300 text-sm mb-2">
                                    {achievement.description}
                                  </p>
                                  <div className="flex justify-between items-center">
                                    <span className="text-slate-400 text-xs">
                                      Earned:{" "}
                                      {new Date(
                                        achievement.earnedDate
                                      ).toLocaleDateString()}
                                    </span>
                                    <span
                                      className={`text-xs font-semibold ${
                                        achievement.rarity === "Platinum"
                                          ? "text-slate-400"
                                          : achievement.rarity === "Gold"
                                          ? "text-amber-400"
                                          : "text-blue-400"
                                      }`}
                                    >
                                      {achievement.category}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Network View */}
              {activeView === "network" && (
                <motion.div
                  key="network"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Network Connections */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-cyan-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-cyan-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Users className="w-6 h-6 text-cyan-400" />
                      Professional Network (
                      {dashboardData.dashboardStats.networkConnections}{" "}
                      Connections)
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {dashboardData.networkConnections.map(
                        (connection, index) => (
                          <motion.div
                            key={connection.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 bg-slate-700/30 rounded-2xl border border-slate-600/30 hover:border-cyan-400/50 transition-all cursor-pointer"
                          >
                            <div className="flex items-center gap-4 mb-4">
                              <img
                                src={connection.avatar}
                                alt={connection.name}
                                className="w-12 h-12 rounded-full border-2 border-cyan-400"
                              />
                              <div>
                                <h4 className="text-white font-bold">
                                  {connection.name}
                                </h4>
                                <p className="text-cyan-400 text-sm capitalize">
                                  {connection.role}
                                </p>
                              </div>
                            </div>

                            <div className="space-y-2 mb-4">
                              <div className="flex justify-between text-sm">
                                <span className="text-slate-400">
                                  Organization:
                                </span>
                                <span className="text-white font-semibold text-right">
                                  {connection.organization}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-slate-400">
                                  Connection:
                                </span>
                                <span className="text-purple-400 font-semibold">
                                  {connection.connection}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-slate-400">
                                  Projects:
                                </span>
                                <span className="text-emerald-400 font-semibold">
                                  {connection.projectsShared}
                                </span>
                              </div>
                            </div>

                            {/* Trust Score */}
                            <div className="mb-4">
                              <div className="flex justify-between text-sm mb-2">
                                <span className="text-slate-400">
                                  Trust Score:
                                </span>
                                <span className="text-green-400 font-semibold">
                                  {connection.trustScore}%
                                </span>
                              </div>
                              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-green-500 rounded-full transition-all duration-1000"
                                  style={{ width: `${connection.trustScore}%` }}
                                />
                              </div>
                            </div>

                            <div className="text-xs text-slate-400">
                              Last interaction:{" "}
                              {new Date(
                                connection.lastInteraction
                              ).toLocaleDateString()}
                            </div>
                          </motion.div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Network Statistics */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Connection Types */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-indigo-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Globe className="w-6 h-6 text-indigo-400" />
                        Connection Distribution
                      </h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={[
                              {
                                type: "Direct Collaborators",
                                count: 12,
                                color: "#10B981",
                              },
                              {
                                type: "Supply Partners",
                                count: 8,
                                color: "#3B82F6",
                              },
                              {
                                type: "Trade Partners",
                                count: 6,
                                color: "#8B5CF6",
                              },
                              {
                                type: "Research Associates",
                                count: 4,
                                color: "#F59E0B",
                              },
                            ]}
                          >
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="#374151"
                              opacity={0.3}
                            />
                            <XAxis
                              dataKey="type"
                              stroke="#9CA3AF"
                              angle={-45}
                              textAnchor="end"
                              height={100}
                            />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar
                              dataKey="count"
                              name="Connections"
                              fill="#6366F1"
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Network Growth */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <TrendingUp className="w-6 h-6 text-emerald-400" />
                        Network Growth
                      </h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart
                            data={[
                              { month: "Jan", connections: 8 },
                              { month: "Feb", connections: 12 },
                              { month: "Mar", connections: 15 },
                              { month: "Apr", connections: 18 },
                              { month: "May", connections: 20 },
                              { month: "Jun", connections: 23 },
                            ]}
                          >
                            <defs>
                              <linearGradient
                                id="networkGradient"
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
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                              type="monotone"
                              dataKey="connections"
                              stroke="#10B981"
                              fill="url(#networkGradient)"
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Profile View */}
              {activeView === "profile" && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Complete Profile Information */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <div className="flex justify-between items-center mb-8">
                      <h3 className="text-3xl font-bold text-white flex items-center gap-4">
                        <User className="w-8 h-8 text-green-400" />
                        Complete Profile Information
                      </h3>
                      <div className="flex gap-4">
                        <button className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 rounded-xl text-white font-semibold transition-colors">
                          <Edit className="w-5 h-5" />
                          Edit Profile
                        </button>
                        <button
                          onClick={() =>
                            setIsProfileExpanded(!isProfileExpanded)
                          }
                          className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-xl text-white font-semibold transition-colors"
                        >
                          {isProfileExpanded ? (
                            <ChevronUp className="w-5 h-5" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                          {isProfileExpanded ? "Collapse" : "Expand"}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                      {/* Profile Image & Basic Info */}
                      <div className="text-center">
                        {dashboardData.userProfile.profileImageUrl && (
                          <img
                            src={dashboardData.userProfile.profileImageUrl}
                            alt="Profile"
                            className="w-32 h-32 rounded-full border-4 border-green-400 mx-auto mb-6 shadow-2xl"
                          />
                        )}
                        <h4 className="text-2xl font-bold text-white mb-2">
                          {dashboardData.userProfile.firstName}{" "}
                          {dashboardData.userProfile.lastName}
                        </h4>
                        <p className="text-green-400 font-semibold text-lg capitalize mb-2">
                          {dashboardData.userProfile.role}
                        </p>
                        <p className="text-slate-400 mb-4">
                          {dashboardData.userProfile.organization}
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-3 bg-green-500/10 rounded-xl">
                            <div className="text-xl font-bold text-green-400">
                              {dashboardData.userProfile.profileCompleteness}%
                            </div>
                            <div className="text-slate-400 text-sm">
                              Complete
                            </div>
                          </div>
                          <div className="text-center p-3 bg-blue-500/10 rounded-xl">
                            <div className="text-xl font-bold text-blue-400">
                              {dashboardData.userProfile.OushadhiChainScore}
                            </div>
                            <div className="text-slate-400 text-sm">Score</div>
                          </div>
                        </div>
                      </div>

                      {/* Contact & Personal Information */}
                      <div className="space-y-4">
                        <h4 className="text-xl font-bold text-white mb-4">
                          Contact Information
                        </h4>

                        <div className="space-y-3">
                          <div className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-xl">
                            <Mail className="w-5 h-5 text-blue-400" />
                            <div>
                              <span className="text-slate-400 text-sm">
                                Email:
                              </span>
                              <p className="text-white font-semibold">
                                {dashboardData.userProfile.email}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-xl">
                            <Phone className="w-5 h-5 text-green-400" />
                            <div>
                              <span className="text-slate-400 text-sm">
                                Phone:
                              </span>
                              <p className="text-white font-semibold">
                                {dashboardData.userProfile.phone}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-xl">
                            <Calendar className="w-5 h-5 text-purple-400" />
                            <div>
                              <span className="text-slate-400 text-sm">
                                Date of Birth:
                              </span>
                              <p className="text-white font-semibold">
                                {new Date(
                                  dashboardData.userProfile.dateOfBirth
                                ).toLocaleDateString()}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-3 bg-slate-700/30 rounded-xl">
                            <MapPin className="w-5 h-5 text-cyan-400 mt-1" />
                            <div>
                              <span className="text-slate-400 text-sm">
                                Address:
                              </span>
                              <p className="text-white font-semibold">
                                {dashboardData.userProfile.address.street}
                                <br />
                                {dashboardData.userProfile.address.city},{" "}
                                {dashboardData.userProfile.address.state}
                                <br />
                                {
                                  dashboardData.userProfile.address.country
                                } - {dashboardData.userProfile.address.pincode}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Professional Information */}
                      <div className="space-y-4">
                        <h4 className="text-xl font-bold text-white mb-4">
                          Professional Details
                        </h4>

                        <div className="space-y-3">
                          <div className="p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-400 text-sm">
                              Experience:
                            </span>
                            <p className="text-white font-semibold">
                              {dashboardData.userProfile.experience} years
                            </p>
                          </div>

                          <div className="p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-400 text-sm">
                              Business Type:
                            </span>
                            <p className="text-white font-semibold">
                              {dashboardData.userProfile.businessType}
                            </p>
                          </div>

                          <div className="p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-400 text-sm">
                              Registration #:
                            </span>
                            <p className="text-white font-semibold font-mono">
                              {dashboardData.userProfile.registrationNumber}
                            </p>
                          </div>

                          <div className="p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-400 text-sm">
                              GST Number:
                            </span>
                            <p className="text-white font-semibold font-mono">
                              {dashboardData.userProfile.gstNumber}
                            </p>
                          </div>

                          <div className="p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-400 text-sm">
                              Specializations:
                            </span>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {dashboardData.userProfile.specialization.map(
                                (spec, index) => (
                                  <span
                                    key={index}
                                    className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs"
                                  >
                                    {spec}
                                  </span>
                                )
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Profile Details */}
                    <AnimatePresence>
                      {isProfileExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-8 pt-8 border-t border-slate-600/30"
                        >
                          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                            {/* Certifications */}
                            <div>
                              <h4 className="text-xl font-bold text-white mb-4">
                                Certifications
                              </h4>
                              <div className="space-y-3">
                                {dashboardData.userProfile.certifications.map(
                                  (cert, index) => (
                                    <div
                                      key={index}
                                      className="flex items-center gap-3 p-3 bg-amber-500/10 rounded-xl border border-amber-500/20"
                                    >
                                      <Award className="w-5 h-5 text-amber-400" />
                                      <span className="text-white font-semibold">
                                        {cert}
                                      </span>
                                    </div>
                                  )
                                )}
                              </div>
                            </div>

                            {/* Documents */}
                            <div>
                              <h4 className="text-xl font-bold text-white mb-4">
                                Uploaded Documents
                              </h4>
                              <div className="space-y-3">
                                {dashboardData.userProfile.documents.map(
                                  (doc, index) => (
                                    <div
                                      key={index}
                                      className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl"
                                    >
                                      <div className="flex items-center gap-3">
                                        <FileText className="w-5 h-5 text-blue-400" />
                                        <div>
                                          <span className="text-white font-semibold">
                                            {doc.name}
                                          </span>
                                          <p className="text-slate-400 text-sm">
                                            {(doc.size / 1024 / 1024).toFixed(
                                              2
                                            )}{" "}
                                            MB •{" "}
                                            {new Date(
                                              doc.uploadDate
                                            ).toLocaleDateString()}
                                          </p>
                                        </div>
                                      </div>
                                      <button className="text-blue-400 hover:text-blue-300">
                                        <Download className="w-5 h-5" />
                                      </button>
                                    </div>
                                  )
                                )}
                              </div>
                            </div>
                          </div>

                          {/* System Information */}
                          <div className="mt-8 p-6 bg-slate-700/30 rounded-2xl">
                            <h4 className="text-xl font-bold text-white mb-4">
                              System Information
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                              <div className="text-center p-3 bg-purple-500/10 rounded-xl">
                                <div className="text-lg font-bold text-purple-400">
                                  {dashboardData.userProfile.userId}
                                </div>
                                <div className="text-slate-400 text-xs">
                                  User ID
                                </div>
                              </div>
                              <div className="text-center p-3 bg-blue-500/10 rounded-xl">
                                <div className="text-lg font-bold text-blue-400">
                                  {dashboardData.userProfile.verificationStatus}
                                </div>
                                <div className="text-slate-400 text-xs">
                                  Status
                                </div>
                              </div>
                              <div className="text-center p-3 bg-green-500/10 rounded-xl">
                                <div className="text-lg font-bold text-green-400">
                                  {new Date(
                                    dashboardData.userProfile.onboardingDate
                                  ).toLocaleDateString()}
                                </div>
                                <div className="text-slate-400 text-xs">
                                  Onboarded
                                </div>
                              </div>
                              <div className="text-center p-3 bg-amber-500/10 rounded-xl">
                                <div className="text-lg font-bold text-amber-400">
                                  {new Date(
                                    dashboardData.userProfile.lastLogin
                                  ).toLocaleTimeString()}
                                </div>
                                <div className="text-slate-400 text-xs">
                                  Last Login
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Profile Analytics */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Profile Completion Radar */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Target className="w-6 h-6 text-blue-400" />
                        Profile Completion Analysis
                      </h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart
                            data={[
                              {
                                category: "Personal Info",
                                completed: 100,
                                target: 100,
                              },
                              {
                                category: "Professional",
                                completed: 100,
                                target: 100,
                              },
                              {
                                category: "Business",
                                completed: 95,
                                target: 100,
                              },
                              {
                                category: "Documents",
                                completed: 85,
                                target: 100,
                              },
                              {
                                category: "Verification",
                                completed: 100,
                                target: 100,
                              },
                              {
                                category: "Network",
                                completed: 75,
                                target: 100,
                              },
                            ]}
                          >
                            <PolarGrid stroke="#374151" />
                            <PolarAngleAxis
                              dataKey="category"
                              tick={{ fill: "#9CA3AF", fontSize: 12 }}
                            />
                            <PolarRadiusAxis
                              angle={30}
                              domain={[0, 100]}
                              tick={{ fill: "#9CA3AF", fontSize: 10 }}
                            />
                            <Radar
                              name="Completed"
                              dataKey="completed"
                              stroke="#3B82F6"
                              fill="#3B82F6"
                              fillOpacity={0.4}
                              strokeWidth={3}
                            />
                            <Radar
                              name="Target"
                              dataKey="target"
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

                    {/* Account Statistics */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-indigo-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <BarChart3 className="w-6 h-6 text-indigo-400" />
                        Account Statistics
                      </h3>

                      <div className="space-y-6">
                        <div className="text-center">
                          <div className="text-5xl font-bold text-indigo-400 mb-2">
                            {dashboardData.userProfile.OushadhiChainScore}
                          </div>
                          <div className="text-slate-400 text-lg">
                            OushadhiChain Score
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-indigo-500/10 rounded-xl">
                            <div className="text-2xl font-bold text-indigo-400 mb-1">
                              {dashboardData.dashboardStats.totalTraces}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Total Traces
                            </div>
                          </div>
                          <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {dashboardData.dashboardStats.qrScans}
                            </div>
                            <div className="text-slate-400 text-sm">
                              QR Scans
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-300">
                              Completion Time:
                            </span>
                            <span className="text-green-400 font-bold">
                              {dashboardData.userProfile.completionTime} minutes
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-300">
                              Account Status:
                            </span>
                            <span className="text-emerald-400 font-bold capitalize">
                              {dashboardData.userProfile.accountStatus}
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-300">
                              Auth Provider:
                            </span>
                            <span className="text-blue-400 font-bold capitalize">
                              Clerk
                            </span>
                          </div>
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
                onClick={() => (window.location.href = "/new-trace")}
                className="flex items-center gap-3 px-8 py-4 bg-emerald-600/80 hover:bg-emerald-600 border border-emerald-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Create New Trace
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => (window.location.href = "/qr-scanner")}
                className="flex items-center gap-3 px-8 py-4 bg-blue-600/80 hover:bg-blue-600 border border-blue-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Package className="w-5 h-5" />
                Scan QR Code
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => (window.location.href = "/supply-network")}
                className="flex items-center gap-3 px-8 py-4 bg-orange-600/80 hover:bg-orange-600 border border-orange-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Truck className="w-5 h-5" />
                View Supply Network
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-slate-700/80 hover:bg-slate-600/80 border border-slate-600/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Settings className="w-5 h-5" />
                Account Settings
              </motion.button>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-50">
            <Aurora
              colorStops={["#3B82F6", "#1E40AF", "#6366F1", "#4F46E5"]}
              amplitude={0.9}
              blend={0.4}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <BlurText
              text="Dashboard Excellence"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-5xl md:text-7xl font-bold mb-8"
            />

            <p className="text-2xl text-slate-300 mb-16 max-w-4xl mx-auto leading-relaxed">
              Experience the most comprehensive user dashboard for
              OushadhiChain. Track your research projects, monitor supply chain
              activities, manage quality verifications, and collaborate with
              network partners. Your profile is 100% complete with advanced
              analytics and real-time insights into your Ayurvedic supply chain
              journey.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
              {[
                {
                  label: "Profile Score",
                  value:
                    dashboardData.userProfile.OushadhiChainScore.toString(),
                  icon: <Star className="w-8 h-8" />,
                },
                {
                  label: "Active Projects",
                  value: dashboardData.activeProjects
                    .filter((p) => p.status !== "Planning")
                    .length.toString(),
                  icon: <Activity className="w-8 h-8" />,
                },
                {
                  label: "Network Size",
                  value:
                    dashboardData.dashboardStats.networkConnections.toString(),
                  icon: <Users className="w-8 h-8" />,
                },
                {
                  label: "Data Security",
                  value: "Military Grade",
                  icon: <Shield className="w-8 h-8" />,
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-gradient-to-br from-blue-800/40 to-indigo-800/40 rounded-3xl border border-blue-500/30"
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
                onClick={() => setActiveView("projects")}
                whileHover={{ scale: 1.05, y: -3 }}
                className="px-16 py-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-3xl font-bold text-white text-xl shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all flex items-center gap-4"
              >
                <FileText className="w-7 h-7" />
                Manage Projects
              </motion.button>

              <motion.button
                onClick={() => setActiveView("network")}
                whileHover={{ scale: 1.05 }}
                className="px-16 py-6 border-2 border-slate-600 hover:border-blue-500 bg-slate-800/60 hover:bg-slate-700/80 rounded-3xl font-bold text-white text-xl backdrop-blur-sm transition-all flex items-center gap-4"
              >
                <Users className="w-7 h-7" />
                Expand Network
              </motion.button>
            </div>

            {/* Updated Footer Statistics */}
            <div className="mt-20 p-8 bg-gradient-to-r from-slate-800/60 via-blue-900/30 to-slate-800/60 backdrop-blur-xl rounded-3xl border border-blue-500/20 max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-400 mb-2">
                    {dashboardData.dashboardStats.totalTraces}
                  </div>
                  <div className="text-slate-400">Total Traces</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-indigo-400 mb-2">
                    {dashboardData.dashboardStats.qrScans}
                  </div>
                  <div className="text-slate-400">QR Scans</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400 mb-2">
                    {dashboardData.dashboardStats.qualityTests}
                  </div>
                  <div className="text-slate-400">Quality Tests</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    2025-09-10 09:51:24
                  </div>
                  <div className="text-slate-400">Last Dashboard Update</div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <span className="text-slate-400">Powered by</span>
                <span className="text-blue-400 font-bold ml-2">
                  Advanced Analytics Engine
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-indigo-400 font-bold">
                  Real-time Data Processing
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-purple-400 font-bold">
                  User: {dashboardData.userProfile.firstName}{" "}
                  {dashboardData.userProfile.lastName}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default UserDashboardPage;
