"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useUser } from "@clerk/nextjs";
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
  Plus,
  FileText,
  Users,
  MapPin,
  Calendar,
  Clock,
  Activity,
  TrendingUp,
  BarChart3,
  PieChart as PieChartIcon,
  CheckCircle2,
  AlertTriangle,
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
  Package,
  Truck,
  Factory,
  Leaf,
  Beaker,
  Microscope,
  Globe,
  Navigation,
  QrCode,
  Shield,
  Award,
  Star,
  Gauge,
  CloudLightning,
  Layers,
  Link,
  Server,
  Wifi,
  Smartphone,
  Camera,
  Upload,
  Save,
  Edit,
  Trash2,
  Copy,
  ExternalLink,
  X,
  Mail,
  Send,
} from "lucide-react";
import traceData from "../../public/data/new-trace-data.json";

// Custom tooltip for all charts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-br from-emerald-900/95 via-slate-900/95 to-green-900/95 backdrop-blur-xl p-6 rounded-2xl border-2 border-emerald-500/50 shadow-2xl">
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

// Status colors
const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "active":
      return "#10B981";
    case "quality control":
      return "#3B82F6";
    case "field processing":
      return "#F59E0B";
    case "completed":
      return "#8B5CF6";
    case "pending":
      return "#6B7280";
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

// Get current date and time
const getCurrentDateTime = () => {
  const now = new Date();
  return now.toISOString().replace("T", " ").substring(0, 19);
};

const NewTracePage = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(
    traceData.traceTemplates[0]
  );
  const [activeView, setActiveView] = useState("create");
  const [formData, setFormData] = useState({
    productName: "",
    template: "",
    batchSize: "",
    location: "",
    description: "",
    stakeholders: [],
    estimatedDuration: "",
  });
  const [isCreatingTrace, setIsCreatingTrace] = useState(false);
  const [isEmailSending, setIsEmailSending] = useState(false);
  const [emailStatus, setEmailStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });
  const [realTimeData, setRealTimeData] = useState(traceData.traceOverview);
  const [trailKey, setTrailKey] = useState(0);
  const [currentDateTime, setCurrentDateTime] = useState(getCurrentDateTime());

  const heroRef = useRef<HTMLDivElement>(null);
  const createRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef);
  const isCreateInView = useInView(createRef);

  // Get user from Clerk
  const { user } = useUser();

  // Update current time every second
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentDateTime(getCurrentDateTime());
    }, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  // Real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData((prev) => ({
        ...prev,
        activeTraces: prev.activeTraces + Math.floor(Math.random() * 3),
        completedToday: prev.completedToday + Math.floor(Math.random() * 2),
        pendingRegistration: Math.max(
          0,
          prev.pendingRegistration + Math.floor(Math.random() * 3) - 1
        ),
      }));
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  // Handle form submission with email notification
  const handleCreateTrace = async () => {
    if (!formData.productName || !formData.template) {
      setEmailStatus({
        type: "error",
        message: "Please fill in required fields: Product Name and Template",
      });
      return;
    }

    if (!user) {
      setEmailStatus({
        type: "error",
        message: "You must be logged in to create a trace",
      });
      return;
    }

    setIsCreatingTrace(true);
    setIsEmailSending(true);
    setEmailStatus({ type: null, message: "" });
    setTrailKey((prev) => prev + 1);

    try {
      // Generate trace ID
      const traceId = `TRACE-2025-${Date.now()}`;
      const submissionTime = getCurrentDateTime() + " UTC";

      // Get template name
      const selectedTemplateData = traceData.traceTemplates.find(
        (t) => t.id === formData.template
      );

      // Prepare email data
      const emailData = {
        userName: user.firstName || user.username || "User",
        userEmail: user.primaryEmailAddress?.emailAddress || "",
        traceId: traceId,
        productName: formData.productName,
        template: selectedTemplateData?.name || formData.template,
        batchSize: formData.batchSize,
        location: formData.location,
        description: formData.description,
        submissionTime: submissionTime,
      };

      // Send email notification
      const emailResponse = await fetch("/api/send-trace-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailData),
      });

      const emailResult = await emailResponse.json();

      // Simulate processing time
      setTimeout(() => {
        setIsCreatingTrace(false);
        setIsEmailSending(false);

        if (emailResponse.ok) {
          setEmailStatus({
            type: "success",
            message: `🎉 Trace ${traceId} created successfully! Confirmation email sent to ${user.primaryEmailAddress?.emailAddress}`,
          });

          // Reset form on success
          setFormData({
            productName: "",
            template: "",
            batchSize: "",
            location: "",
            description: "",
            stakeholders: [],
            estimatedDuration: "",
          });
        } else {
          setEmailStatus({
            type: "error",
            message: `⚠️ Trace created but email failed to send: ${
              emailResult.error || "Unknown error"
            }`,
          });
        }
      }, 3000);
    } catch (error) {
      console.error("Error creating trace:", error);
      setEmailStatus({
        type: "error",
        message: "❌ Failed to create trace. Please try again.",
      });
      setIsCreatingTrace(false);
      setIsEmailSending(false);
    }
  };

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
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 text-white overflow-hidden">
        {/* Enhanced Hero Section */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <Aurora
              colorStops={["#10B981", "#059669", "#047857", "#065F46"]}
              blend={0.8}
              amplitude={1.4}
            />
          </div>

          {/* Floating trace elements */}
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
                  <Plus className="w-12 h-12 text-emerald-400" />
                )}
                {i % 10 === 1 && (
                  <FileText className="w-10 h-10 text-green-400" />
                )}
                {i % 10 === 2 && <Users className="w-11 h-11 text-cyan-400" />}
                {i % 10 === 3 && <MapPin className="w-9 h-9 text-blue-400" />}
                {i % 10 === 4 && <QrCode className="w-8 h-8 text-teal-400" />}
                {i % 10 === 5 && <Database className="w-7 h-7 text-lime-400" />}
                {i % 10 === 6 && <Shield className="w-10 h-10 text-mint-400" />}
                {i % 10 === 7 && (
                  <Package className="w-9 h-9 text-forest-400" />
                )}
                {i % 10 === 8 && <Activity className="w-8 h-8 text-sage-400" />}
                {i % 10 === 9 && <Target className="w-7 h-7 text-jade-400" />}
              </motion.div>
            ))}
          </div>

          <div className="container mx-auto px-6 z-10 relative">
            <div className="max-w-7xl mx-auto text-center">
              {/* Enhanced Status Bar */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex flex-wrap items-center gap-8 mb-12 px-12 py-6 bg-gradient-to-r from-emerald-900/90 via-slate-900/90 to-green-900/90 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-emerald-400" />
                  <span className="text-emerald-400 font-mono font-bold text-lg">
                    {currentDateTime}
                  </span>
                </div>
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <User className="w-6 h-6 text-green-400" />
                  <span className="text-green-400 font-bold text-lg">
                    {user?.username || user?.firstName || "vkhare2909"}
                  </span>
                </div>
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Activity className="w-6 h-6 text-cyan-400" />
                  <span className="text-cyan-400 font-bold">
                    {realTimeData.activeTraces.toLocaleString()} Active Traces
                  </span>
                </div>
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-lime-400" />
                  <span className="text-lime-400 font-bold">
                    {realTimeData.registrationSuccess} Success
                  </span>
                </div>
                {user?.primaryEmailAddress && (
                  <>
                    <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
                    <div className="flex items-center gap-3">
                      <Mail className="w-6 h-6 text-purple-400" />
                      <span className="text-purple-400 font-bold text-sm">
                        Email: {user.primaryEmailAddress.emailAddress}
                      </span>
                    </div>
                  </>
                )}
              </motion.div>

              <BlurText
                text="New Trace Registration"
                delay={200}
                animateBy="words"
                direction="top"
                className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-emerald-400 via-green-400 to-cyan-400 bg-clip-text text-transparent"
              />

              <div className="relative h-32 w-full mb-12">
                <TextPressure
                  text="Initialize Product Traceability Journey"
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
                Advanced product trace initialization system for comprehensive
                Ayurvedic supply chain tracking. Create new traceability records
                with blockchain integration, stakeholder management, IoT sensor
                connectivity, automated email notifications, and workflow
                orchestration with 99.8% registration success rate.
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
                    label: "Total Traces",
                    value: realTimeData.totalTraces.toLocaleString(),
                    icon: <FileText className="w-8 h-8" />,
                    color: "emerald",
                    change: "+" + realTimeData.completedToday,
                    trend: "up",
                  },
                  {
                    label: "Active Traces",
                    value: realTimeData.activeTraces.toLocaleString(),
                    icon: <Activity className="w-8 h-8" />,
                    color: "green",
                    change: "+12.3%",
                    trend: "up",
                  },
                  {
                    label: "Setup Time",
                    value: realTimeData.averageSetupTime,
                    icon: <Zap className="w-8 h-8" />,
                    color: "cyan",
                    change: "-0.8 min",
                    trend: "up",
                  },
                  {
                    label: "Success Rate",
                    value: realTimeData.registrationSuccess,
                    icon: <CheckCircle2 className="w-8 h-8" />,
                    color: "lime",
                    change: "+0.2%",
                    trend: "up",
                  },
                ].map((metric, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`p-8 rounded-3xl border-2 bg-gradient-to-br shadow-2xl transition-all duration-500 ${
                      metric.color === "emerald"
                        ? "from-emerald-900/60 to-emerald-800/60 border-emerald-500/40 shadow-emerald-500/20"
                        : metric.color === "green"
                        ? "from-green-900/60 to-green-800/60 border-green-500/40 shadow-green-500/20"
                        : metric.color === "cyan"
                        ? "from-cyan-900/60 to-cyan-800/60 border-cyan-500/40 shadow-cyan-500/20"
                        : "from-lime-900/60 to-lime-800/60 border-lime-500/40 shadow-lime-500/20"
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

              {/* Quick Start Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="mb-16 p-8 bg-gradient-to-r from-emerald-800/40 via-slate-800/40 to-green-800/40 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 max-w-4xl mx-auto"
              >
                <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4 justify-center">
                  <Plus className="w-8 h-8 text-emerald-400" />
                  Quick Trace Creation
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Template Selection */}
                  <motion.button
                    onClick={() => setActiveView("templates")}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-8 bg-emerald-500/20 hover:bg-emerald-500/30 rounded-2xl border-2 border-emerald-500/30 hover:border-emerald-400/50 transition-all"
                  >
                    <FileText className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">
                      Use Template
                    </h4>
                    <p className="text-slate-300 text-sm">
                      Start with pre-configured templates
                    </p>
                  </motion.button>

                  {/* Custom Creation */}
                  <motion.button
                    onClick={() => setActiveView("create")}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-8 bg-green-500/20 hover:bg-green-500/30 rounded-2xl border-2 border-green-500/30 hover:border-green-400/50 transition-all"
                  >
                    <Plus className="w-12 h-12 text-green-400 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">
                      Custom Trace
                    </h4>
                    <p className="text-slate-300 text-sm">
                      Create custom traceability workflow
                    </p>
                  </motion.button>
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
                    Trace View:
                  </span>
                  {[
                    {
                      id: "create",
                      label: "Create Trace",
                      icon: <Plus className="w-5 h-5" />,
                    },
                    {
                      id: "templates",
                      label: "Templates",
                      icon: <FileText className="w-5 h-5" />,
                    },
                    {
                      id: "recent",
                      label: "Recent Traces",
                      icon: <Activity className="w-5 h-5" />,
                    },
                    {
                      id: "analytics",
                      label: "Analytics",
                      icon: <BarChart3 className="w-5 h-5" />,
                    },
                    {
                      id: "stakeholders",
                      label: "Stakeholders",
                      icon: <Users className="w-5 h-5" />,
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

        {/* Creating Trace Animation */}
        <AnimatePresence>
          {isCreatingTrace && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            >
              <div className="text-center">
                <div className="relative mb-8">
                  <div className="w-32 h-32 border-4 border-emerald-500 rounded-2xl mx-auto flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-16 h-16 border-4 border-emerald-400 border-t-transparent rounded-full"
                    />
                  </div>
                  <div className="absolute inset-0 opacity-20">
                    <ImageTrail
                      key={trailKey}
                      items={trailImages}
                      variant={1}
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {isEmailSending
                    ? "Sending Email Notification..."
                    : "Creating New Trace..."}
                </h3>
                <p className="text-slate-300 text-lg">
                  {isEmailSending
                    ? `Sending confirmation to ${user?.primaryEmailAddress?.emailAddress}`
                    : "Initializing blockchain registration"}
                </p>
                <div className="mt-6 flex items-center justify-center gap-2">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse delay-75" />
                  <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse delay-150" />
                </div>
                {isEmailSending && (
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <Mail className="w-5 h-5 text-purple-400 animate-bounce" />
                    <span className="text-purple-400 font-semibold">
                      Preparing email notification...
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Email Status Display */}
        <AnimatePresence>
          {emailStatus.type && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="fixed bottom-6 right-6 z-50 max-w-md"
            >
              <div
                className={`p-6 rounded-2xl border-2 backdrop-blur-xl shadow-2xl ${
                  emailStatus.type === "success"
                    ? "bg-gradient-to-br from-emerald-900/95 to-green-900/95 border-emerald-500/50 shadow-emerald-500/30"
                    : "bg-gradient-to-br from-red-900/95 to-rose-900/95 border-red-500/50 shadow-red-500/30"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      emailStatus.type === "success"
                        ? "bg-emerald-500"
                        : "bg-red-500"
                    }`}
                  >
                    {emailStatus.type === "success" ? (
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4
                      className={`font-bold text-lg mb-1 ${
                        emailStatus.type === "success"
                          ? "text-emerald-300"
                          : "text-red-300"
                      }`}
                    >
                      {emailStatus.type === "success" ? "Success!" : "Warning"}
                    </h4>
                    <p className="text-white text-sm leading-relaxed">
                      {emailStatus.message}
                    </p>
                  </div>
                  <button
                    onClick={() => setEmailStatus({ type: null, message: "" })}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                {isEmailSending && (
                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span className="text-white/80 text-sm">
                      Sending email notification...
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Trace Creation Dashboard */}
        <section ref={createRef} className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-40">
            <Aurora
              colorStops={["#059669", "#10B981", "#047857"]}
              amplitude={0.6}
              blend={0.3}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <BlurText
              text="Advanced Trace Management"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-4xl md:text-6xl font-bold text-center mb-16"
            />

            <AnimatePresence mode="wait">
              {activeView === "create" && (
                <motion.div
                  key="create"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="max-w-6xl mx-auto"
                >
                  {/* Trace Creation Form */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Plus className="w-8 h-8 text-emerald-400" />
                      Create New Product Trace
                      {user?.primaryEmailAddress && (
                        <div className="ml-auto flex items-center gap-2 text-lg">
                          <Mail className="w-6 h-6 text-purple-400" />
                          <span className="text-purple-400 font-normal">
                            Email notifications enabled
                          </span>
                        </div>
                      )}
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Form Fields */}
                      <div className="space-y-6">
                        {/* Product Name */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Product Name *
                          </label>
                          <input
                            type="text"
                            value={formData.productName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                productName: e.target.value,
                              })
                            }
                            placeholder="Enter product name..."
                            className="w-full p-4 bg-slate-700/50 border border-slate-600/40 rounded-xl text-white placeholder-slate-400 focus:border-emerald-500/50 focus:outline-none transition-colors"
                          />
                        </div>

                        {/* Template Selection */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Trace Template *
                          </label>
                          <select
                            value={formData.template}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                template: e.target.value,
                              })
                            }
                            className="w-full p-4 bg-slate-700/50 border border-slate-600/40 rounded-xl text-white focus:border-emerald-500/50 focus:outline-none transition-colors"
                          >
                            <option value="">Select template...</option>
                            {traceData.traceTemplates.map((template) => (
                              <option key={template.id} value={template.id}>
                                {template.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Batch Size */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Batch Size
                          </label>
                          <input
                            type="text"
                            value={formData.batchSize}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                batchSize: e.target.value,
                              })
                            }
                            placeholder="e.g., 1000 kg, 500 units..."
                            className="w-full p-4 bg-slate-700/50 border border-slate-600/40 rounded-xl text-white placeholder-slate-400 focus:border-emerald-500/50 focus:outline-none transition-colors"
                          />
                        </div>

                        {/* Location */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Primary Location
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              value={formData.location}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  location: e.target.value,
                                })
                              }
                              placeholder="Enter location or use GPS..."
                              className="w-full p-4 pr-12 bg-slate-700/50 border border-slate-600/40 rounded-xl text-white placeholder-slate-400 focus:border-emerald-500/50 focus:outline-none transition-colors"
                            />
                            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-emerald-400 hover:text-emerald-300">
                              <MapPin className="w-5 h-5" />
                            </button>
                          </div>
                        </div>

                        {/* Description */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Description
                          </label>
                          <textarea
                            value={formData.description}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                description: e.target.value,
                              })
                            }
                            placeholder="Brief description of the product and trace objectives..."
                            rows={4}
                            className="w-full p-4 bg-slate-700/50 border border-slate-600/40 rounded-xl text-white placeholder-slate-400 focus:border-emerald-500/50 focus:outline-none transition-colors resize-none"
                          />
                        </div>
                      </div>

                      {/* Preview & Configuration */}
                      <div className="space-y-6">
                        {/* Email Notification Preview */}
                        {user?.primaryEmailAddress && (
                          <div className="p-6 bg-purple-500/10 rounded-2xl border border-purple-500/20">
                            <h4 className="text-xl font-bold text-purple-400 mb-4 flex items-center gap-2">
                              <Mail className="w-5 h-5" />
                              Email Notification
                            </h4>
                            <div className="space-y-3">
                              <div className="flex items-center gap-3 text-sm">
                                <Send className="w-4 h-4 text-purple-400" />
                                <span className="text-slate-300">
                                  Confirmation email will be sent to:
                                </span>
                              </div>
                              <div className="bg-slate-700/30 rounded-xl p-3">
                                <div className="text-purple-400 font-mono text-sm">
                                  {user.primaryEmailAddress.emailAddress}
                                </div>
                              </div>
                              <div className="text-xs text-slate-400">
                                ✅ Includes trace ID, submission details, and
                                review timeline
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Template Preview */}
                        {formData.template && (
                          <div className="p-6 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                            <h4 className="text-xl font-bold text-emerald-400 mb-4">
                              Template Preview
                            </h4>
                            {(() => {
                              const template = traceData.traceTemplates.find(
                                (t) => t.id === formData.template
                              );
                              return template ? (
                                <div className="space-y-4">
                                  <div className="flex items-center gap-3">
                                    <div className="text-2xl">
                                      {template.icon}
                                    </div>
                                    <div>
                                      <h5 className="text-lg font-semibold text-white">
                                        {template.name}
                                      </h5>
                                      <p className="text-slate-300 text-sm">
                                        {template.category}
                                      </p>
                                    </div>
                                  </div>

                                  <p className="text-slate-300 text-sm">
                                    {template.description}
                                  </p>

                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                                      <div className="text-lg font-bold text-emerald-400">
                                        {template.stages.length}
                                      </div>
                                      <div className="text-slate-400 text-xs">
                                        Stages
                                      </div>
                                    </div>
                                    <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                                      <div className="text-lg font-bold text-blue-400">
                                        {template.estimatedDuration}
                                      </div>
                                      <div className="text-slate-400 text-xs">
                                        Duration
                                      </div>
                                    </div>
                                  </div>

                                  <div>
                                    <h6 className="text-sm font-semibold text-white mb-2">
                                      Key Stages:
                                    </h6>
                                    <div className="space-y-1">
                                      {template.stages
                                        .slice(0, 5)
                                        .map((stage, idx) => (
                                          <div
                                            key={idx}
                                            className="flex items-center gap-2 text-sm"
                                          >
                                            <div className="w-2 h-2 rounded-full bg-emerald-400" />
                                            <span className="text-slate-300">
                                              {stage.stage}
                                            </span>
                                          </div>
                                        ))}
                                      {template.stages.length > 5 && (
                                        <div className="text-slate-400 text-xs">
                                          +{template.stages.length - 5} more
                                          stages...
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              ) : null;
                            })()}
                          </div>
                        )}

                        {/* Stakeholder Selection */}
                        <div className="p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                          <h4 className="text-xl font-bold text-blue-400 mb-4">
                            Stakeholder Roles
                          </h4>
                          <div className="space-y-3">
                            {traceData.stakeholderRoles
                              .slice(0, 3)
                              .map((role, index) => (
                                <label
                                  key={role.role}
                                  className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-xl cursor-pointer hover:bg-slate-600/30 transition-colors"
                                >
                                  <input
                                    type="checkbox"
                                    className="w-5 h-5 text-emerald-500 rounded focus:ring-emerald-500 focus:ring-2"
                                  />
                                  <div className="text-2xl">{role.icon}</div>
                                  <div>
                                    <div className="text-white font-semibold">
                                      {role.role}
                                    </div>
                                    <div className="text-slate-400 text-sm">
                                      {role.activeUsers} active users
                                    </div>
                                  </div>
                                </label>
                              ))}
                          </div>
                        </div>

                        {/* Integration Options */}
                        <div className="p-6 bg-purple-500/10 rounded-2xl border border-purple-500/20">
                          <h4 className="text-xl font-bold text-purple-400 mb-4">
                            Integration Options
                          </h4>
                          <div className="grid grid-cols-2 gap-3">
                            <label className="flex items-center gap-2 text-sm">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-purple-500 rounded"
                              />
                              <span className="text-slate-300">
                                IoT Sensors
                              </span>
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-purple-500 rounded"
                              />
                              <span className="text-slate-300">
                                Lab Integration
                              </span>
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-purple-500 rounded"
                              />
                              <span className="text-slate-300">
                                Supply Chain
                              </span>
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-purple-500 rounded"
                              />
                              <span className="text-slate-300">
                                External APIs
                              </span>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-8 flex flex-wrap gap-4">
                      <button
                        onClick={handleCreateTrace}
                        disabled={isCreatingTrace || isEmailSending}
                        className={`flex-1 px-8 py-4 rounded-2xl text-white font-bold text-lg transition-colors flex items-center gap-3 justify-center ${
                          isCreatingTrace || isEmailSending
                            ? "bg-slate-600 cursor-not-allowed"
                            : "bg-emerald-600 hover:bg-emerald-700"
                        }`}
                      >
                        {isCreatingTrace || isEmailSending ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            {isEmailSending
                              ? "Sending Email..."
                              : "Creating Trace..."}
                          </>
                        ) : (
                          <>
                            <Plus className="w-6 h-6" />
                            Create Trace & Send Email
                          </>
                        )}
                      </button>
                      <button className="px-8 py-4 bg-slate-700 hover:bg-slate-600 rounded-2xl text-white font-semibold transition-colors flex items-center gap-3">
                        <Save className="w-5 h-5" />
                        Save Draft
                      </button>
                      <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl text-white font-semibold transition-colors flex items-center gap-3">
                        <Eye className="w-5 h-5" />
                        Preview
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Other views remain the same as your original code */}
              {activeView === "templates" && (
                <motion.div
                  key="templates"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Template Selection Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {traceData.traceTemplates.map((template, index) => (
                      <motion.div
                        key={template.id}
                        onClick={() => {
                          setSelectedTemplate(template);
                          setTrailKey((prev) => prev + 1);
                        }}
                        whileHover={{ scale: 1.02, y: -5 }}
                        className={`cursor-pointer p-8 rounded-3xl border-2 transition-all duration-500 ${
                          selectedTemplate.id === template.id
                            ? "bg-gradient-to-br from-emerald-600/40 via-emerald-500/30 to-green-600/40 border-emerald-400/60 shadow-2xl shadow-emerald-500/40"
                            : "bg-gradient-to-br from-slate-800/70 to-slate-700/70 border-slate-600/40 hover:border-emerald-500/50 shadow-xl hover:shadow-emerald-500/20"
                        } backdrop-blur-sm`}
                      >
                        {/* Template Header */}
                        <div className="flex items-center gap-6 mb-6">
                          <div
                            className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-lg border-2"
                            style={{
                              backgroundColor: `${template.color}20`,
                              borderColor: `${template.color}40`,
                            }}
                          >
                            {template.icon}
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-1">
                              {template.name}
                            </h3>
                            <p className="text-slate-400 text-lg">
                              {template.category}
                            </p>
                            <div
                              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold mt-2 ${
                                template.complexity === "Very High"
                                  ? "bg-red-500/20 text-red-400"
                                  : template.complexity === "High"
                                  ? "bg-orange-500/20 text-orange-400"
                                  : template.complexity === "Medium"
                                  ? "bg-amber-500/20 text-amber-400"
                                  : "bg-green-500/20 text-green-400"
                              }`}
                            >
                              {template.complexity}
                            </div>
                          </div>
                        </div>

                        {/* Template Metrics */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center p-4 bg-emerald-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-emerald-400 mb-1">
                              {template.stages.length}
                            </div>
                            <div className="text-slate-400 text-sm">Stages</div>
                          </div>
                          <div className="text-center p-4 bg-blue-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {template.usageCount.toLocaleString()}
                            </div>
                            <div className="text-slate-400 text-sm">Usage</div>
                          </div>
                          <div className="text-center p-4 bg-green-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-green-400 mb-1">
                              {template.averageSuccessRate}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Success Rate
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-slate-300 mb-6 leading-relaxed">
                          {template.description}
                        </p>

                        {/* Duration & Stages Preview */}
                        <div className="space-y-4">
                          <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-300">
                              Estimated Duration:
                            </span>
                            <span className="text-white font-bold">
                              {template.estimatedDuration}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-lg font-semibold text-white mb-3">
                              Key Stages
                            </h4>
                            <div className="space-y-2">
                              {template.stages.slice(0, 4).map((stage, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center gap-3 text-sm"
                                >
                                  <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center">
                                    <span className="text-emerald-400 font-bold text-xs">
                                      {idx + 1}
                                    </span>
                                  </div>
                                  <span className="text-slate-300 flex-1">
                                    {stage.stage}
                                  </span>
                                  <span className="text-slate-400 text-xs">
                                    {stage.duration}
                                  </span>
                                </div>
                              ))}
                              {template.stages.length > 4 && (
                                <div className="text-slate-400 text-xs ml-9">
                                  +{template.stages.length - 4} more stages...
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Use Template Button */}
                        <div className="mt-6">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setFormData({
                                ...formData,
                                template: template.id,
                              });
                              setActiveView("create");
                            }}
                            className="w-full px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white font-semibold transition-colors flex items-center gap-2 justify-center"
                          >
                            <Plus className="w-5 h-5" />
                            Use This Template
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Selected Template Deep Dive */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <div className="text-4xl">{selectedTemplate.icon}</div>
                      {selectedTemplate.name} - Detailed Workflow
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Complete Stage Breakdown */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Complete Workflow Stages
                        </h4>

                        <div className="relative">
                          <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 via-green-500 to-cyan-500 rounded-full" />

                          <div className="space-y-6">
                            {selectedTemplate.stages.map((stage, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: 0.6,
                                  delay: index * 0.1,
                                }}
                                className="relative pl-12"
                              >
                                <div className="absolute left-0 w-8 h-8 rounded-full bg-emerald-600 border-4 border-white flex items-center justify-center text-xs font-bold text-white">
                                  {index + 1}
                                </div>

                                <div className="bg-slate-700/30 rounded-xl p-4">
                                  <div className="flex justify-between items-start mb-2">
                                    <h6 className="text-lg font-bold text-white">
                                      {stage.stage}
                                    </h6>
                                    <span
                                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                        stage.required
                                          ? "bg-red-500/20 text-red-400"
                                          : "bg-blue-500/20 text-blue-400"
                                      }`}
                                    >
                                      {stage.required ? "Required" : "Optional"}
                                    </span>
                                  </div>
                                  <div className="text-slate-300 text-sm">
                                    Duration:{" "}
                                    <span className="text-emerald-400 font-semibold">
                                      {stage.duration}
                                    </span>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Data Fields & 3D Visualization */}
                      <div className="space-y-6">
                        {/* Interactive 3D Template Model */}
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
                            hue={
                              selectedTemplate.color
                                ? parseInt(
                                    selectedTemplate.color.replace("#", ""),
                                    16
                                  ) % 360
                                : 160
                            }
                            forceHoverState={false}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-6">
                            <div className="text-center">
                              <h4 className="text-2xl font-bold text-white mb-2">
                                3D Template Visualization
                              </h4>
                              <p className="text-slate-200">
                                {selectedTemplate.name}
                              </p>
                              <div className="mt-3 px-4 py-2 bg-emerald-600/80 rounded-xl">
                                <span className="text-white font-semibold">
                                  Interactive Model
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Data Fields */}
                        <div className="p-4 bg-slate-700/30 rounded-xl">
                          <h5 className="text-lg font-semibold text-white mb-3">
                            Required Data Fields
                          </h5>
                          <div className="grid grid-cols-1 gap-2">
                            {selectedTemplate.dataFields
                              .slice(0, 6)
                              .map((field, index) => (
                                <div
                                  key={index}
                                  className="flex items-center gap-3 text-sm"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                  <span className="text-slate-300">
                                    {field}
                                  </span>
                                </div>
                              ))}
                            {selectedTemplate.dataFields.length > 6 && (
                              <div className="text-slate-400 text-sm">
                                +{selectedTemplate.dataFields.length - 6} more
                                fields...
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Template Statistics */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-emerald-500/10 rounded-xl">
                            <div className="text-xl font-bold text-emerald-400">
                              {selectedTemplate.usageCount.toLocaleString()}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Times Used
                            </div>
                          </div>
                          <div className="text-center p-4 bg-green-500/10 rounded-xl">
                            <div className="text-xl font-bold text-green-400">
                              {selectedTemplate.averageSuccessRate}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Success Rate
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "recent" && (
                <motion.div
                  key="recent"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Recent Traces */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Activity className="w-6 h-6 text-blue-400" />
                      Recent Trace Activities
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                      {traceData.recentTraces.map((trace, index) => (
                        <motion.div
                          key={trace.traceId}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-6 rounded-2xl border-2 bg-gradient-to-br from-slate-800/70 to-slate-700/70 border-slate-600/40 hover:border-blue-500/50 shadow-xl hover:shadow-blue-500/20 transition-all duration-500 backdrop-blur-sm"
                        >
                          {/* Trace Header */}
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h4 className="text-lg font-bold text-white">
                                {trace.productName}
                              </h4>
                              <p className="text-slate-400 text-sm">
                                {trace.traceId}
                              </p>
                            </div>
                            <div
                              className={`px-3 py-1 rounded-full text-sm font-semibold`}
                              style={{
                                backgroundColor: `${getStatusColor(
                                  trace.status
                                )}20`,
                                color: getStatusColor(trace.status),
                              }}
                            >
                              {trace.status}
                            </div>
                          </div>

                          {/* Progress Bar */}
                          <div className="mb-4">
                            <div className="flex justify-between text-sm mb-2">
                              <span className="text-slate-400">Progress</span>
                              <span className="text-white font-semibold">
                                {trace.progress}%
                              </span>
                            </div>
                            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: `${trace.progress}%` }}
                                transition={{
                                  duration: 1.5,
                                  delay: index * 0.2,
                                }}
                              />
                            </div>
                          </div>

                          {/* Current Stage */}
                          <div className="mb-4 p-3 bg-slate-700/30 rounded-xl">
                            <div className="text-sm text-slate-400 mb-1">
                              Current Stage:
                            </div>
                            <div className="text-white font-semibold">
                              {trace.currentStage}
                            </div>
                          </div>

                          {/* Trace Details */}
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Initiated By:
                              </span>
                              <span className="text-white font-semibold">
                                {trace.initiatedBy}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Organization:
                              </span>
                              <span className="text-cyan-400 font-semibold">
                                {trace.organization}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Batch Size:
                              </span>
                              <span className="text-emerald-400 font-semibold">
                                {trace.batchSize}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Location:</span>
                              <span className="text-purple-400 font-semibold">
                                {trace.location}
                              </span>
                            </div>
                          </div>

                          {/* Timestamps */}
                          <div className="mt-4 pt-4 border-t border-slate-600/30 space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-slate-400">Started:</span>
                              <span className="text-white">
                                {trace.startDate}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Est. Completion:
                              </span>
                              <span className="text-emerald-400">
                                {trace.estimatedCompletion}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Last Update:
                              </span>
                              <span className="text-blue-400">
                                {trace.lastUpdate}
                              </span>
                            </div>
                          </div>

                          {/* QR Code & Blockchain */}
                          <div className="mt-4 p-3 bg-slate-900/40 rounded-xl">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs text-slate-400">
                                QR Code:
                              </span>
                              <QrCode className="w-4 h-4 text-purple-400" />
                            </div>
                            <div className="text-purple-400 font-mono text-xs mb-2">
                              {trace.qrCode}
                            </div>
                            <div className="text-xs text-slate-400 mb-1">
                              Blockchain:
                            </div>
                            <div className="text-purple-400 font-mono text-xs break-all">
                              {trace.blockchainHash}
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="mt-4 flex gap-2">
                            <button className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm font-semibold transition-colors">
                              View Details
                            </button>
                            <button className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white text-sm transition-colors">
                              <Share className="w-4 h-4" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Trace Timeline Visualization */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Recent Activity Timeline */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Clock className="w-6 h-6 text-emerald-400" />
                        Recent Activity Timeline
                      </h3>

                      <div className="relative">
                        <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 via-blue-500 to-purple-500 rounded-full" />

                        <div className="space-y-6">
                          {[
                            {
                              time: "09:20:12",
                              event: "New trace created",
                              trace: "Ashwagandha Premium",
                              type: "create",
                            },
                            {
                              time: "09:17:33",
                              event: "Stage completed",
                              trace: "Triphala Supreme",
                              type: "progress",
                            },
                            {
                              time: "09:15:15",
                              event: "Quality check passed",
                              trace: "Wild Brahmi",
                              type: "quality",
                            },
                            {
                              time: "09:10:47",
                              event: "Location updated",
                              trace: "Turmeric Export",
                              type: "location",
                            },
                            {
                              time: "09:05:22",
                              event: "Stakeholder added",
                              trace: "Sacred Tulsi",
                              type: "stakeholder",
                            },
                          ].map((activity, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: 50 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.6, delay: index * 0.1 }}
                              className="relative pl-12"
                            >
                              <div
                                className={`absolute left-0 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center ${
                                  activity.type === "create"
                                    ? "bg-emerald-600"
                                    : activity.type === "progress"
                                    ? "bg-blue-600"
                                    : activity.type === "quality"
                                    ? "bg-green-600"
                                    : activity.type === "location"
                                    ? "bg-purple-600"
                                    : "bg-cyan-600"
                                }`}
                              >
                                {activity.type === "create" && (
                                  <Plus className="w-4 h-4 text-white" />
                                )}
                                {activity.type === "progress" && (
                                  <Activity className="w-4 h-4 text-white" />
                                )}
                                {activity.type === "quality" && (
                                  <CheckCircle2 className="w-4 h-4 text-white" />
                                )}
                                {activity.type === "location" && (
                                  <MapPin className="w-4 h-4 text-white" />
                                )}
                                {activity.type === "stakeholder" && (
                                  <Users className="w-4 h-4 text-white" />
                                )}
                              </div>

                              <div className="bg-slate-700/30 rounded-xl p-4">
                                <div className="flex justify-between items-start mb-2">
                                  <h6 className="text-lg font-bold text-white">
                                    {activity.event}
                                  </h6>
                                  <span className="text-slate-400 text-sm">
                                    2025-09-22 {activity.time}
                                  </span>
                                </div>
                                <p className="text-slate-300 text-sm">
                                  {activity.trace}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Trace Statistics */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <BarChart3 className="w-6 h-6 text-purple-400" />
                        Trace Statistics
                      </h3>

                      <div className="space-y-6">
                        <div className="text-center">
                          <div className="text-5xl font-bold text-purple-400 mb-2">
                            {realTimeData.activeTraces.toLocaleString()}
                          </div>
                          <div className="text-slate-400 text-lg">
                            Active Traces
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-purple-500/10 rounded-xl">
                            <div className="text-2xl font-bold text-purple-400 mb-1">
                              {realTimeData.completedToday}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Completed Today
                            </div>
                          </div>
                          <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {realTimeData.pendingRegistration}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Pending
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-300">
                              Avg Setup Time:
                            </span>
                            <span className="text-emerald-400 font-bold">
                              {realTimeData.averageSetupTime}
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-300">
                              QR Codes Generated:
                            </span>
                            <span className="text-blue-400 font-bold">
                              {realTimeData.qrCodesGenerated.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-300">
                              Blockchain Coverage:
                            </span>
                            <span className="text-purple-400 font-bold">
                              {realTimeData.blockchainIntegration}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "analytics" && (
                <motion.div
                  key="analytics"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Daily Registration Trends */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-cyan-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-cyan-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <TrendingUp className="w-6 h-6 text-cyan-400" />
                      Daily Registration Trends
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={traceData.traceMetrics.dailyRegistrations}
                        >
                          <defs>
                            <linearGradient
                              id="newTracesGradient"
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
                          <XAxis dataKey="date" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Area
                            type="monotone"
                            dataKey="newTraces"
                            name="New Traces"
                            stroke="#10B981"
                            fill="url(#newTracesGradient)"
                          />
                          <Line
                            type="monotone"
                            dataKey="completed"
                            name="Completed"
                            stroke="#3B82F6"
                            strokeWidth={3}
                          />
                          <Line
                            type="monotone"
                            dataKey="pending"
                            name="Pending"
                            stroke="#F59E0B"
                            strokeWidth={2}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Template Usage Distribution */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-indigo-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <PieChartIcon className="w-6 h-6 text-indigo-400" />
                      Template Usage Distribution
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={traceData.traceMetrics.templateUsage}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={120}
                            paddingAngle={5}
                            dataKey="traces"
                            label={(entry) =>
                              `${entry.template}: ${entry.usage}%`
                            }
                          >
                            {traceData.traceMetrics.templateUsage.map(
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

                  {/* Category Performance */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Target className="w-6 h-6 text-amber-400" />
                      Category Distribution
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={traceData.traceMetrics.categoryDistribution}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis
                            dataKey="category"
                            stroke="#9CA3AF"
                            angle={-45}
                            textAnchor="end"
                            height={100}
                          />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Bar
                            dataKey="traces"
                            name="Total Traces"
                            fill="#F59E0B"
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* System Performance Metrics */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-rose-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-rose-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Gauge className="w-6 h-6 text-rose-400" />
                      System Performance
                    </h3>

                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-5xl font-bold text-rose-400 mb-2">
                          {realTimeData.registrationSuccess}
                        </div>
                        <div className="text-slate-400 text-lg">
                          Registration Success Rate
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-rose-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-rose-400 mb-1">
                            {realTimeData.averageSetupTime}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Avg Setup Time
                          </div>
                        </div>
                        <div className="text-center p-4 bg-pink-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-pink-400 mb-1">
                            {realTimeData.dataIntegrity}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Data Integrity
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                          <span className="text-slate-300">
                            Real-time Sync:
                          </span>
                          <span className="text-emerald-400 font-bold">
                            {realTimeData.realTimeSync}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                          <span className="text-slate-300">
                            Batches Tracked:
                          </span>
                          <span className="text-blue-400 font-bold">
                            {realTimeData.batchesTracked.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                          <span className="text-slate-300">
                            Suppliers Onboarded:
                          </span>
                          <span className="text-purple-400 font-bold">
                            {realTimeData.suppliersOnboarded.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "stakeholders" && (
                <motion.div
                  key="stakeholders"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Stakeholder Roles Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {traceData.stakeholderRoles.map((role, index) => (
                      <motion.div
                        key={role.role}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-8 bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-xl rounded-3xl border-2 border-slate-600/40 hover:border-emerald-500/50 shadow-xl hover:shadow-emerald-500/20 transition-all duration-500"
                        style={{
                          borderColor: `${role.color}40`,
                          boxShadow: `0 0 20px ${role.color}20`,
                        }}
                      >
                        <div
                          className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-6 mx-auto shadow-lg border-2"
                          style={{
                            backgroundColor: `${role.color}20`,
                            borderColor: `${role.color}40`,
                          }}
                        >
                          {role.icon}
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-4 text-center">
                          {role.role}
                        </h3>
                        <p className="text-slate-300 mb-6 leading-relaxed text-center">
                          {role.description}
                        </p>

                        <div className="text-center mb-6">
                          <div
                            className="text-3xl font-bold mb-2"
                            style={{ color: role.color }}
                          >
                            {role.activeUsers.toLocaleString()}
                          </div>
                          <div className="text-slate-400">Active Users</div>
                        </div>

                        <div>
                          <h4 className="text-lg font-semibold text-white mb-3">
                            Permissions
                          </h4>
                          <div className="space-y-2">
                            {role.permissions.map((permission, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-3 text-sm"
                              >
                                <CheckCircle2
                                  className="w-4 h-4"
                                  style={{ color: role.color }}
                                />
                                <span className="text-slate-300">
                                  {permission}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Data Requirements Overview */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-teal-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-teal-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Database className="w-8 h-8 text-teal-400" />
                      Data Requirements & Integration
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                      {/* Mandatory Data */}
                      <div className="p-6 bg-red-500/10 rounded-2xl border border-red-500/20">
                        <h4 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5" />
                          Mandatory Data
                        </h4>
                        <div className="space-y-2">
                          {traceData.dataRequirements.mandatory.map(
                            (field, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-3 text-sm"
                              >
                                <div className="w-2 h-2 rounded-full bg-red-400" />
                                <span className="text-slate-300">{field}</span>
                              </div>
                            )
                          )}
                        </div>
                      </div>

                      {/* Optional Data */}
                      <div className="p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                        <h4 className="text-xl font-bold text-blue-400 mb-4 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5" />
                          Optional Data
                        </h4>
                        <div className="space-y-2">
                          {traceData.dataRequirements.optional.map(
                            (field, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-3 text-sm"
                              >
                                <div className="w-2 h-2 rounded-full bg-blue-400" />
                                <span className="text-slate-300">{field}</span>
                              </div>
                            )
                          )}
                        </div>
                      </div>

                      {/* Blockchain Data */}
                      <div className="p-6 bg-purple-500/10 rounded-2xl border border-purple-500/20">
                        <h4 className="text-xl font-bold text-purple-400 mb-4 flex items-center gap-2">
                          <Shield className="w-5 h-5" />
                          Blockchain Data
                        </h4>
                        <div className="space-y-2">
                          {traceData.dataRequirements.blockchain.map(
                            (field, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-3 text-sm"
                              >
                                <div className="w-2 h-2 rounded-full bg-purple-400" />
                                <span className="text-slate-300">{field}</span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Integration & Automation Features */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Integration Options */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-indigo-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Link className="w-6 h-6 text-indigo-400" />
                        Integration Ecosystem
                      </h3>

                      <div className="space-y-6">
                        {Object.entries(traceData.integrationOptions).map(
                          ([category, options]) => (
                            <div
                              key={category}
                              className="p-4 bg-slate-700/30 rounded-xl"
                            >
                              <h4 className="text-lg font-semibold text-white mb-3 capitalize">
                                {category.replace(/([A-Z])/g, " $1").trim()}
                              </h4>
                              <div className="space-y-2">
                                {Object.entries(
                                  options as Record<string, string>
                                ).map(([key, value]) => (
                                  <div
                                    key={key}
                                    className="flex items-start gap-3 text-sm"
                                  >
                                    <Link className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                      <span className="text-white font-semibold capitalize">
                                        {key.replace(/([A-Z])/g, " $1").trim()}:
                                      </span>
                                      <span className="text-slate-300 ml-2">
                                        {value}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    {/* Automation Features */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Zap className="w-6 h-6 text-green-400" />
                        Automation & AI Features
                      </h3>

                      <div className="space-y-6">
                        {Object.entries(traceData.automationFeatures).map(
                          ([category, features]) => (
                            <div
                              key={category}
                              className="p-4 bg-slate-700/30 rounded-xl"
                            >
                              <h4 className="text-lg font-semibold text-white mb-3 capitalize">
                                {category.replace(/([A-Z])/g, " $1").trim()}
                              </h4>
                              <div className="space-y-2">
                                {Object.entries(
                                  features as Record<string, string>
                                ).map(([key, value]) => (
                                  <div
                                    key={key}
                                    className="flex items-start gap-3 text-sm"
                                  >
                                    <Zap className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                      <span className="text-white font-semibold capitalize">
                                        {key.replace(/([A-Z])/g, " $1").trim()}:
                                      </span>
                                      <span className="text-slate-300 ml-2">
                                        {value}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )
                        )}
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
                onClick={() => setActiveView("create")}
                className="flex items-center gap-3 px-8 py-4 bg-emerald-600/80 hover:bg-emerald-600 border border-emerald-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Create New Trace
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-blue-600/80 hover:bg-blue-600 border border-blue-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Download className="w-5 h-5" />
                Export Templates
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-purple-600/80 hover:bg-purple-600 border border-purple-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Users className="w-5 h-5" />
                Manage Stakeholders
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-slate-700/80 hover:bg-slate-600/80 border border-slate-600/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Settings className="w-5 h-5" />
                System Settings
              </motion.button>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-50">
            <Aurora
              colorStops={["#10B981", "#059669", "#047857", "#065F46"]}
              amplitude={0.9}
              blend={0.4}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <BlurText
              text="Trace Creation Excellence"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-5xl md:text-7xl font-bold mb-8"
            />

            <p className="text-2xl text-slate-300 mb-16 max-w-4xl mx-auto leading-relaxed">
              Experience the most advanced product trace initialization system
              for Ayurvedic supply chains. Comprehensive templates, stakeholder
              management, blockchain integration, IoT connectivity, automated
              email notifications, and workflow orchestration with 99.8%
              registration success rate in just 3.2 minutes.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
              {[
                {
                  label: "Active Traces",
                  value: realTimeData.activeTraces.toLocaleString(),
                  icon: <Activity className="w-8 h-8" />,
                },
                {
                  label: "Success Rate",
                  value: realTimeData.registrationSuccess,
                  icon: <CheckCircle2 className="w-8 h-8" />,
                },
                {
                  label: "Setup Time",
                  value: realTimeData.averageSetupTime,
                  icon: <Zap className="w-8 h-8" />,
                },
                {
                  label: "Data Integrity",
                  value: realTimeData.dataIntegrity,
                  icon: <Shield className="w-8 h-8" />,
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
                onClick={() => setActiveView("create")}
                whileHover={{ scale: 1.05, y: -3 }}
                className="px-16 py-6 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 rounded-3xl font-bold text-white text-xl shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-500/70 transition-all flex items-center gap-4"
              >
                <Plus className="w-7 h-7" />
                Create New Trace
              </motion.button>

              <motion.button
                onClick={() => setActiveView("templates")}
                whileHover={{ scale: 1.05 }}
                className="px-16 py-6 border-2 border-slate-600 hover:border-emerald-500 bg-slate-800/60 hover:bg-slate-700/80 rounded-3xl font-bold text-white text-xl backdrop-blur-sm transition-all flex items-center gap-4"
              >
                <FileText className="w-7 h-7" />
                Browse Templates
              </motion.button>
            </div>

            {/* Updated Footer Statistics */}
            <div className="mt-20 p-8 bg-gradient-to-r from-slate-800/60 via-emerald-900/30 to-slate-800/60 backdrop-blur-xl rounded-3xl border border-emerald-500/20 max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-emerald-400 mb-2">
                    {realTimeData.totalTraces.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Total Traces Created</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-400 mb-2">
                    {realTimeData.batchesTracked.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Batches Tracked</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    {realTimeData.suppliersOnboarded.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Suppliers Onboarded</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-lime-400 mb-2">
                    {currentDateTime}
                  </div>
                  <div className="text-slate-400">Last System Update</div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <span className="text-slate-400">Powered by</span>
                <span className="text-emerald-400 font-bold ml-2">
                  Advanced Trace Orchestration Engine
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-green-400 font-bold">
                  Smart Contract Automation
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-cyan-400 font-bold">
                  Email Notification System
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-purple-400 font-bold">
                  User: {user?.username || user?.firstName || "vkhare2909"}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default NewTracePage;
