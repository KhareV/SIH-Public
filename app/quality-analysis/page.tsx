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
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
} from "recharts";
import {
  FlaskConical,
  Sparkles,
  Shield,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Database,
  Brain,
  Eye,
  Search,
  Camera,
  Microscope,
  Beaker,
  Atom,
  Dna,
  Gauge,
  TrendingUp,
  Activity,
  BarChart3,
  Target,
  Zap,
  Award,
  Star,
  User,
  Upload,
  Download,
  Share,
  Settings,
  RefreshCw,
  Play,
  Pause,
  RotateCcw,
  Filter,
  ArrowRight,
  ChevronRight,
  Info,
  AlertCircle,
  FileText,
  Code,
  Cpu,
  CloudLightning,
  Layers,
  Scan,
  CircuitBoard,
  DollarSign,
} from "lucide-react";
import qualityData from "../../public/data/quality-fingerprinting-data.json";

// Custom tooltip for all charts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-br from-purple-900/95 via-slate-900/95 to-blue-900/95 backdrop-blur-xl p-6 rounded-2xl border-2 border-purple-500/50 shadow-2xl">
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

// Herb status colors
const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "authenticated":
      return "#10B981";
    case "alert - potential adulteration":
      return "#F59E0B";
    case "rejected":
      return "#EF4444";
    default:
      return "#6B7280";
  }
};

// Chart color palette
const COLORS = [
  "#8B5CF6",
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#06B6D4",
  "#84CC16",
  "#EC4899",
];

const QualityFingerprintingPage = () => {
  const [selectedHerb, setSelectedHerb] = useState(
    qualityData.herbCategories[0]
  );
  const [activeView, setActiveView] = useState("overview");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [realTimeData, setRealTimeData] = useState(
    qualityData.fingerprintingOverview
  );
  const [trailKey, setTrailKey] = useState(0);

  const heroRef = useRef<HTMLDivElement>(null);
  const analysisRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef);
  const isAnalysisInView = useInView(analysisRef);

  // Real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData((prev) => ({
        ...prev,
        totalAnalyses: prev.totalAnalyses + Math.floor(Math.random() * 5),
        dailyAnalyses: prev.dailyAnalyses + Math.floor(Math.random() * 3),
        geminiApiCalls: prev.geminiApiCalls + Math.floor(Math.random() * 5),
      }));
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  // Simulate Gemini API analysis
  const performAnalysis = async (file: File) => {
    setIsAnalyzing(true);
    setTrailKey((prev) => prev + 1);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Mock Gemini API response
    const mockResults = {
      confidenceScore: 95.8 + Math.random() * 4,
      authenticityScore: 97.2 + Math.random() * 2,
      qualityGrade: "Premium",
      processingTime: (2.5 + Math.random() * 2).toFixed(1) + " seconds",
      keyFindings: {
        primaryCompound: selectedHerb.keyCompounds[0],
        compoundLevel: (8 + Math.random() * 4).toFixed(1) + "%",
        adulterationDetected: "None",
        visualCharacteristics: "Consistent with authentic samples",
        chemicalProfile: "Premium grade confirmed",
      },
      riskFactors: [],
      recommendations: [
        "Approved for premium grading",
        "Suitable for export market",
      ],
      geminiModel: "gemini-1.5-pro",
      timestamp: new Date().toISOString(),
    };

    setAnalysisResults(mockResults);
    setIsAnalyzing(false);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      performAnalysis(file);
    }
  };

  const trailImages = [
    "https://images.unsplash.com/photo-1583912267550-3e9754e6ea3c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/10 to-slate-900 text-white overflow-hidden">
        {/* Enhanced Hero Section */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <Aurora
              colorStops={["#8B5CF6", "#3B82F6", "#06B6D4", "#10B981"]}
              blend={0.8}
              amplitude={1.4}
            />
          </div>

          {/* Floating AI/ML elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
            {[...Array(18)].map((_, i) => (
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
                {i % 9 === 0 && <Brain className="w-12 h-12 text-purple-400" />}
                {i % 9 === 1 && (
                  <FlaskConical className="w-10 h-10 text-blue-400" />
                )}
                {i % 9 === 2 && (
                  <Microscope className="w-11 h-11 text-cyan-400" />
                )}
                {i % 9 === 3 && <Atom className="w-9 h-9 text-green-400" />}
                {i % 9 === 4 && <Dna className="w-8 h-8 text-pink-400" />}
                {i % 9 === 5 && (
                  <CircuitBoard className="w-7 h-7 text-amber-400" />
                )}
                {i % 9 === 6 && <Scan className="w-10 h-10 text-indigo-400" />}
                {i % 9 === 7 && <Layers className="w-9 h-9 text-violet-400" />}
                {i % 9 === 8 && (
                  <Sparkles className="w-8 h-8 text-emerald-400" />
                )}
              </motion.div>
            ))}
          </div>

          <div className="container mx-auto px-6 z-10 relative">
            <div className="max-w-7xl mx-auto text-center">
              {/* Enhanced Status Bar with ML Model Info */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex flex-wrap items-center gap-8 mb-12 px-12 py-6 bg-gradient-to-r from-purple-900/90 via-slate-900/90 to-blue-900/90 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-purple-400" />
                  <span className="text-purple-400 font-mono font-bold text-lg">
                    2025-09-09 11:58:45
                  </span>
                </div>
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <User className="w-6 h-6 text-blue-400" />
                  <span className="text-blue-400 font-bold text-lg">
                    vkhare2909
                  </span>
                </div>
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Brain className="w-6 h-6 text-cyan-400" />
                  <span className="text-cyan-400 font-bold">
                    Gemini API Active
                  </span>
                </div>
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Activity className="w-6 h-6 text-green-400" />
                  <span className="text-green-400 font-bold">
                    {realTimeData.authenticityRate} Success
                  </span>
                </div>
              </motion.div>

              {/* ML Model Transition Notice */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mb-8 px-8 py-4 bg-gradient-to-r from-amber-900/60 to-orange-900/60 backdrop-blur-sm rounded-2xl border border-amber-500/30 max-w-4xl mx-auto"
              >
                <div className="flex items-center gap-4">
                  <Info className="w-6 h-6 text-amber-400 flex-shrink-0" />
                  <div className="text-left">
                    <h4 className="text-amber-300 font-bold text-lg">
                      ML Model Development in Progress
                    </h4>
                    <p className="text-amber-100 text-sm">
                      Currently using Gemini API for AI analysis • Custom ML
                      model deployment: Q2 2026 • Expected 40% cost reduction &
                      15% accuracy improvement
                    </p>
                  </div>
                </div>
              </motion.div>

              <BlurText
                text="AI Quality Fingerprinting"
                delay={200}
                animateBy="words"
                direction="top"
                className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent"
              />

              <div className="relative h-32 w-full mb-12">
                <TextPressure
                  text="Gemini-Powered Authenticity Detection"
                  flex={true}
                  alpha={true}
                  stroke={true}
                  width={true}
                  weight={true}
                  italic={false}
                  textColor="#8B5CF6"
                  strokeColor="#5B21B6"
                  minFontSize={24}
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-2xl text-slate-300 mb-16 max-w-5xl mx-auto leading-relaxed"
              >
                Advanced AI-powered quality fingerprinting system using Google's
                Gemini API for herb authentication. Real-time analysis of
                visual, chemical, and physical characteristics with
                blockchain-verified results. Transitioning to custom ML model
                for enhanced accuracy and cost optimization.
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
                    label: "Total Analyses",
                    value: realTimeData.totalAnalyses.toLocaleString(),
                    icon: <FlaskConical className="w-8 h-8" />,
                    color: "purple",
                    change: realTimeData.monthlyGrowth,
                    trend: "up",
                  },
                  {
                    label: "Authenticity Rate",
                    value: realTimeData.authenticityRate,
                    icon: <CheckCircle2 className="w-8 h-8" />,
                    color: "green",
                    change: "+0.5%",
                    trend: "up",
                  },
                  {
                    label: "Avg Confidence",
                    value: realTimeData.avgConfidenceScore,
                    icon: <Brain className="w-8 h-8" />,
                    color: "blue",
                    change: "+2.1%",
                    trend: "up",
                  },
                  {
                    label: "Processing Time",
                    value: realTimeData.processingTimeAvg + "s",
                    icon: <Zap className="w-8 h-8" />,
                    color: "cyan",
                    change: "-0.8s",
                    trend: "up",
                  },
                ].map((metric, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`p-8 rounded-3xl border-2 bg-gradient-to-br shadow-2xl transition-all duration-500 ${
                      metric.color === "purple"
                        ? "from-purple-900/60 to-purple-800/60 border-purple-500/40 shadow-purple-500/20"
                        : metric.color === "green"
                        ? "from-green-900/60 to-emerald-800/60 border-green-500/40 shadow-green-500/20"
                        : metric.color === "blue"
                        ? "from-blue-900/60 to-blue-800/60 border-blue-500/40 shadow-blue-500/20"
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

              {/* Quick Upload Area */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="mb-12 p-8 bg-gradient-to-r from-purple-800/40 via-slate-800/40 to-blue-800/40 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 max-w-4xl mx-auto"
              >
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 justify-center">
                  <Camera className="w-6 h-6 text-purple-400" />
                  Quick Analysis Upload
                </h3>

                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    disabled={isAnalyzing}
                  />
                  <div
                    className={`p-12 border-2 border-dashed rounded-2xl transition-all duration-300 ${
                      isAnalyzing
                        ? "border-purple-500/50 bg-purple-500/10"
                        : "border-slate-600/50 hover:border-purple-500/50 hover:bg-purple-500/5"
                    }`}
                  >
                    {isAnalyzing ? (
                      <div className="text-center">
                        <div className="animate-spin w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4" />
                        <p className="text-purple-400 font-semibold">
                          Analyzing with Gemini API...
                        </p>
                        <p className="text-slate-400 text-sm">
                          Processing image and chemical data
                        </p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Upload className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                        <p className="text-white font-semibold text-lg">
                          Upload Herb Sample for Analysis
                        </p>
                        <p className="text-slate-400">
                          Supports: JPG, PNG, HEIC • Max 10MB
                        </p>
                      </div>
                    )}
                  </div>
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
                    Analysis View:
                  </span>
                  {[
                    {
                      id: "overview",
                      label: "Overview",
                      icon: <BarChart3 className="w-5 h-5" />,
                    },
                    {
                      id: "herbs",
                      label: "Herb Analysis",
                      icon: <Microscope className="w-5 h-5" />,
                    },
                    {
                      id: "gemini",
                      label: "Gemini Metrics",
                      icon: <Brain className="w-5 h-5" />,
                    },
                    {
                      id: "benchmarks",
                      label: "Quality Benchmarks",
                      icon: <Target className="w-5 h-5" />,
                    },
                    {
                      id: "roadmap",
                      label: "ML Roadmap",
                      icon: <Code className="w-5 h-5" />,
                    },
                  ].map((view) => (
                    <button
                      key={view.id}
                      onClick={() => setActiveView(view.id)}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                        activeView === view.id
                          ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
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

        {/* Analysis Results Modal */}
        <AnimatePresence>
          {analysisResults && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-gradient-to-br from-slate-800 via-purple-900/30 to-slate-800 rounded-3xl border-2 border-purple-500/50 p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              >
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-bold text-white flex items-center gap-3">
                    <CheckCircle2 className="w-8 h-8 text-green-400" />
                    Analysis Complete
                  </h3>
                  <button
                    onClick={() => setAnalysisResults(null)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    ×
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Results Overview */}
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-4">
                      Analysis Results
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-500/10 rounded-2xl border border-green-500/20">
                        <div className="text-4xl font-bold text-green-400 mb-1">
                          {analysisResults.confidenceScore.toFixed(1)}%
                        </div>
                        <div className="text-slate-300">Confidence Score</div>
                      </div>
                      <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                        <div className="text-4xl font-bold text-blue-400 mb-1">
                          {analysisResults.authenticityScore.toFixed(1)}%
                        </div>
                        <div className="text-slate-300">Authenticity Score</div>
                      </div>
                      <div className="p-4 bg-purple-500/10 rounded-2xl border border-purple-500/20">
                        <div className="text-2xl font-bold text-purple-400 mb-1">
                          {analysisResults.qualityGrade}
                        </div>
                        <div className="text-slate-300">Quality Grade</div>
                      </div>
                    </div>
                  </div>

                  {/* Key Findings */}
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-4">
                      Key Findings
                    </h4>
                    <div className="space-y-3">
                      {Object.entries(analysisResults.keyFindings).map(
                        ([key, value]) => (
                          <div
                            key={key}
                            className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl"
                          >
                            <span className="text-slate-300 capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}:
                            </span>
                            <span className="text-white font-semibold">
                              {value as string}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-2xl font-bold text-white mb-4">
                    Recommendations
                  </h4>
                  <div className="space-y-2">
                    {analysisResults.recommendations.map(
                      (rec: string, index: number) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-xl"
                        >
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          <span className="text-slate-300">{rec}</span>
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div className="mt-8 flex gap-4">
                  <button className="flex-1 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl text-white font-semibold transition-colors">
                    Save to Blockchain
                  </button>
                  <button className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-xl text-white font-semibold transition-colors">
                    Download Report
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Analytics Dashboard */}
        <section ref={analysisRef} className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-40">
            <Aurora
              colorStops={["#5B21B6", "#8B5CF6", "#3B82F6"]}
              amplitude={0.6}
              blend={0.3}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <BlurText
              text="Advanced Quality Analytics"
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
                  {/* Recent Analyses */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Activity className="w-8 h-8 text-purple-400" />
                      Recent Quality Analyses
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                      {qualityData.recentAnalyses.map((analysis, index) => (
                        <motion.div
                          key={analysis.id}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className={`p-6 rounded-2xl border-2 shadow-xl ${
                            analysis.status === "Authenticated"
                              ? "bg-green-500/10 border-green-500/30"
                              : "bg-amber-500/10 border-amber-500/30"
                          }`}
                        >
                          {/* Analysis Header */}
                          <div className="flex items-center gap-4 mb-4">
                            <img
                              src={analysis.image}
                              alt={analysis.herbName}
                              className="w-16 h-16 rounded-xl object-cover border-2 border-purple-500/30"
                            />
                            <div>
                              <h4 className="text-lg font-bold text-white">
                                {analysis.herbName}
                              </h4>
                              <p className="text-slate-400 text-sm">
                                {analysis.id}
                              </p>
                            </div>
                          </div>

                          {/* Status */}
                          <div
                            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold mb-4 ${
                              analysis.status === "Authenticated"
                                ? "bg-green-500/20 text-green-400"
                                : "bg-amber-500/20 text-amber-400"
                            }`}
                          >
                            {analysis.status === "Authenticated" ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              <AlertTriangle className="w-4 h-4" />
                            )}
                            {analysis.status}
                          </div>

                          {/* Key Metrics */}
                          <div className="grid grid-cols-2 gap-3 mb-4">
                            <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                              <div className="text-lg font-bold text-purple-400">
                                {analysis.confidenceScore.toFixed(1)}%
                              </div>
                              <div className="text-slate-400 text-xs">
                                Confidence
                              </div>
                            </div>
                            <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                              <div className="text-lg font-bold text-blue-400">
                                {analysis.authenticityScore.toFixed(1)}%
                              </div>
                              <div className="text-slate-400 text-xs">
                                Authenticity
                              </div>
                            </div>
                          </div>

                          {/* Processing Info */}
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Processing Time:
                              </span>
                              <span className="text-white font-semibold">
                                {analysis.processingTime}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Quality Grade:
                              </span>
                              <span className="text-emerald-400 font-semibold">
                                {analysis.qualityGrade}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Model Used:
                              </span>
                              <span className="text-cyan-400 font-semibold">
                                {analysis.geminiModel}
                              </span>
                            </div>
                          </div>

                          {/* Key Findings Preview */}
                          <div className="mt-4 p-3 bg-slate-900/40 rounded-xl">
                            <div className="text-xs text-slate-400 mb-2">
                              Key Finding:
                            </div>
                            <div className="text-sm text-white">
                              {
                                Object.entries(
                                  analysis.keyFindings
                                )[0][1] as string
                              }
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Overview Statistics */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Daily Analysis Trend */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <BarChart3 className="w-6 h-6 text-blue-400" />
                        Daily Analysis Volume
                      </h3>
                      <div className="text-center mb-6">
                        <div className="text-5xl font-bold text-blue-400 mb-2">
                          {realTimeData.dailyAnalyses}
                        </div>
                        <div className="text-slate-400">Analyses Today</div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300">Success Rate</span>
                          <span className="text-emerald-400 font-bold">
                            {realTimeData.successRate}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300">
                            False Positive Rate
                          </span>
                          <span className="text-amber-400 font-bold">
                            {realTimeData.falsePositiveRate}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300">
                            Avg Processing Time
                          </span>
                          <span className="text-purple-400 font-bold">
                            {realTimeData.processingTimeAvg}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Cost Analysis */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Target className="w-6 h-6 text-emerald-400" />
                        Cost Efficiency Analysis
                      </h3>
                      <div className="space-y-6">
                        <div className="text-center p-4 bg-emerald-500/10 rounded-2xl">
                          <div className="text-3xl font-bold text-emerald-400 mb-1">
                            {realTimeData.costPerAnalysis}
                          </div>
                          <div className="text-slate-300">
                            Cost per Analysis
                          </div>
                        </div>

                        <div className="text-center p-4 bg-green-500/10 rounded-2xl">
                          <div className="text-3xl font-bold text-green-400 mb-1">
                            {realTimeData.totalCostSavings}
                          </div>
                          <div className="text-slate-300">
                            Total Savings vs Manual
                          </div>
                        </div>

                        <div className="p-4 bg-slate-700/30 rounded-2xl">
                          <div className="text-sm text-slate-400 mb-2">
                            Projected ML Model Savings:
                          </div>
                          <div className="text-2xl font-bold text-purple-400">
                            ₹15,67,890
                          </div>
                          <div className="text-xs text-slate-400">
                            Annual savings when ML model deploys
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "herbs" && (
                <motion.div
                  key="herbs"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Herb Selection */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                    {qualityData.herbCategories.map((herb, index) => (
                      <motion.button
                        key={herb.id}
                        onClick={() => {
                          setSelectedHerb(herb);
                          setTrailKey((prev) => prev + 1);
                        }}
                        whileHover={{ scale: 1.03, y: -5 }}
                        className={`p-6 rounded-2xl border-2 transition-all duration-500 ${
                          selectedHerb.id === herb.id
                            ? "bg-gradient-to-br from-purple-600/40 via-purple-500/30 to-blue-600/40 border-purple-400/60 shadow-2xl shadow-purple-500/40"
                            : "bg-gradient-to-br from-slate-800/70 to-slate-700/70 border-slate-600/40 hover:border-purple-500/50 shadow-xl hover:shadow-purple-500/20"
                        } backdrop-blur-sm`}
                      >
                        <div className="text-4xl mb-4">{herb.icon}</div>
                        <h3 className="text-lg font-bold text-white mb-1">
                          {herb.name}
                        </h3>
                        <p className="text-slate-400 text-sm italic mb-3">
                          {herb.scientificName}
                        </p>
                        <div className="space-y-2">
                          <div className="text-emerald-400 font-bold">
                            {herb.authenticityRate}
                          </div>
                          <div className="text-slate-400 text-xs">
                            Authenticity Rate
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  {/* Selected Herb Analysis */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <div className="text-4xl">{selectedHerb.icon}</div>
                      {selectedHerb.name} - Quality Fingerprint Analysis
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Fingerprint Details */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Fingerprint Characteristics
                        </h4>

                        {/* Visual Characteristics */}
                        <div className="mb-6 p-6 bg-green-500/10 rounded-2xl border border-green-500/20">
                          <h5 className="text-lg font-semibold text-green-400 mb-4 flex items-center gap-2">
                            <Eye className="w-5 h-5" />
                            Visual Characteristics
                          </h5>
                          <div className="space-y-2">
                            {selectedHerb.fingerprints.visual.map(
                              (char, index) => (
                                <div
                                  key={index}
                                  className="flex items-center gap-2"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                                  <span className="text-slate-300">{char}</span>
                                </div>
                              )
                            )}
                          </div>
                        </div>

                        {/* Chemical Characteristics */}
                        <div className="mb-6 p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                          <h5 className="text-lg font-semibold text-blue-400 mb-4 flex items-center gap-2">
                            <Beaker className="w-5 h-5" />
                            Chemical Fingerprint
                          </h5>
                          <div className="space-y-2">
                            {selectedHerb.fingerprints.chemical.map(
                              (char, index) => (
                                <div
                                  key={index}
                                  className="flex items-center gap-2"
                                >
                                  <Atom className="w-4 h-4 text-blue-400" />
                                  <span className="text-slate-300">{char}</span>
                                </div>
                              )
                            )}
                          </div>
                        </div>

                        {/* Physical Characteristics */}
                        <div className="p-6 bg-purple-500/10 rounded-2xl border border-purple-500/20">
                          <h5 className="text-lg font-semibold text-purple-400 mb-4 flex items-center gap-2">
                            <Gauge className="w-5 h-5" />
                            Physical Properties
                          </h5>
                          <div className="space-y-2">
                            {selectedHerb.fingerprints.physical.map(
                              (char, index) => (
                                <div
                                  key={index}
                                  className="flex items-center gap-2"
                                >
                                  <Target className="w-4 h-4 text-purple-400" />
                                  <span className="text-slate-300">{char}</span>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Quality Distribution & 3D Visualization */}
                      <div className="space-y-8">
                        {/* Quality Grade Distribution */}
                        <div className="h-80">
                          <h4 className="text-2xl font-bold text-white mb-6">
                            Quality Grade Distribution
                          </h4>
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={[
                                  {
                                    name: "Premium",
                                    value: selectedHerb.qualityGrades.premium,
                                    color: "#10B981",
                                  },
                                  {
                                    name: "High",
                                    value: selectedHerb.qualityGrades.high,
                                    color: "#3B82F6",
                                  },
                                  {
                                    name: "Standard",
                                    value: selectedHerb.qualityGrades.standard,
                                    color: "#F59E0B",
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
                              >
                                {[
                                  {
                                    name: "Premium",
                                    value: selectedHerb.qualityGrades.premium,
                                    color: "#10B981",
                                  },
                                  {
                                    name: "High",
                                    value: selectedHerb.qualityGrades.high,
                                    color: "#3B82F6",
                                  },
                                  {
                                    name: "Standard",
                                    value: selectedHerb.qualityGrades.standard,
                                    color: "#F59E0B",
                                  },
                                ].map((entry, index) => (
                                  <Cell
                                    key={`cell-${index}`}
                                    fill={entry.color}
                                  />
                                ))}
                              </Pie>
                              <Tooltip content={<CustomTooltip />} />
                              <Legend />
                            </PieChart>
                          </ResponsiveContainer>
                        </div>

                        {/* 3D Herb Visualization */}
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
                              parseInt(
                                selectedHerb.color.replace("#", ""),
                                16
                              ) % 360
                            }
                            forceHoverState={false}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-6">
                            <div className="text-center">
                              <h4 className="text-2xl font-bold text-white mb-2">
                                3D Molecular Structure
                              </h4>
                              <p className="text-slate-200">
                                {selectedHerb.name}
                              </p>
                              <div className="mt-3 px-4 py-2 bg-purple-600/80 rounded-xl">
                                <span className="text-white font-semibold">
                                  {selectedHerb.totalSamples.toLocaleString()}{" "}
                                  Analyzed
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Key Compounds Analysis */}
                    <div className="mt-8">
                      <h4 className="text-2xl font-bold text-white mb-6">
                        Key Bioactive Compounds
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {selectedHerb.keyCompounds.map((compound, index) => (
                          <div
                            key={index}
                            className="p-6 bg-slate-700/30 rounded-2xl border border-slate-600/30"
                          >
                            <div className="flex items-center gap-3 mb-4">
                              <Dna className="w-6 h-6 text-cyan-400" />
                              <h5 className="text-lg font-semibold text-white">
                                {compound}
                              </h5>
                            </div>
                            <div className="space-y-3">
                              <div className="flex justify-between">
                                <span className="text-slate-400">
                                  Detection Rate:
                                </span>
                                <span className="text-emerald-400 font-bold">
                                  {(95 + Math.random() * 5).toFixed(1)}%
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-400">
                                  Avg Content:
                                </span>
                                <span className="text-blue-400 font-bold">
                                  {selectedHerb.fingerprints.chemical[
                                    index
                                  ]?.split(" ")[0] || "0%"}
                                </span>
                              </div>
                              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                                  style={{
                                    width: `${95 + Math.random() * 5}%`,
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Adulteration Detection */}
                    <div className="mt-8">
                      <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Shield className="w-6 h-6 text-red-400" />
                        Common Adulterants Detection
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedHerb.adulteration.map((adulterant, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-4 bg-red-500/10 rounded-xl border border-red-500/20"
                          >
                            <span className="text-slate-300">{adulterant}</span>
                            <div className="flex items-center gap-2">
                              <XCircle className="w-5 h-5 text-red-400" />
                              <span className="text-red-400 font-semibold">
                                Detected & Flagged
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "gemini" && (
                <motion.div
                  key="gemini"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-2 gap-8"
                >
                  {/* Gemini API Usage */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Brain className="w-6 h-6 text-blue-400" />
                      Gemini API Daily Usage
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={qualityData.geminiApiMetrics.dailyUsage}
                        >
                          <defs>
                            <linearGradient
                              id="callsGradient"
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
                            dataKey="calls"
                            name="API Calls"
                            stroke="#3B82F6"
                            fill="url(#callsGradient)"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="avgLatency"
                            name="Avg Latency (s)"
                            stroke="#F59E0B"
                            strokeWidth={3}
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="successRate"
                            name="Success Rate %"
                            stroke="#10B981"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Accuracy Trends */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Target className="w-6 h-6 text-purple-400" />
                      Accuracy Improvement Trends
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                          data={qualityData.geminiApiMetrics.accuracyTrends}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis dataKey="date" stroke="#9CA3AF" />
                          <YAxis domain={[95, 100]} stroke="#9CA3AF" />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Line
                            type="monotone"
                            dataKey="accuracy"
                            name="Accuracy %"
                            stroke="#8B5CF6"
                            strokeWidth={4}
                            dot={{ fill: "#8B5CF6", strokeWidth: 2, r: 6 }}
                          />
                          <Line
                            type="monotone"
                            dataKey="samples"
                            name="Samples Analyzed"
                            stroke="#06B6D4"
                            strokeWidth={3}
                            yAxisId="right"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Cost Analysis */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <DollarSign className="w-6 h-6 text-emerald-400" />
                      Gemini API Cost Analysis
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={qualityData.geminiApiMetrics.costAnalysis}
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
                            dataKey="cost"
                            name="Total Cost (₹)"
                            fill="#10B981"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="apiCalls"
                            name="API Calls"
                            stroke="#F59E0B"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* API Performance Metrics */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-cyan-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-cyan-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <CloudLightning className="w-6 h-6 text-cyan-400" />
                      API Performance Metrics
                    </h3>
                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-5xl font-bold text-cyan-400 mb-2">
                          {realTimeData.successRate}
                        </div>
                        <div className="text-slate-400 text-lg">
                          API Success Rate
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-cyan-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-cyan-400 mb-1">
                            {realTimeData.processingTimeAvg}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Avg Response Time
                          </div>
                        </div>
                        <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-blue-400 mb-1">
                            {realTimeData.geminiApiCalls.toLocaleString()}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Total API Calls
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                          <span className="text-slate-300">Model Version:</span>
                          <span className="text-cyan-400 font-bold">
                            gemini-1.5-pro
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                          <span className="text-slate-300">Rate Limit:</span>
                          <span className="text-green-400 font-bold">
                            1000 RPM
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                          <span className="text-slate-300">Error Rate:</span>
                          <span className="text-emerald-400 font-bold">
                            0.2%
                          </span>
                        </div>
                      </div>

                      <div className="p-4 bg-amber-900/30 rounded-xl border border-amber-500/30">
                        <div className="flex items-center gap-3 mb-2">
                          <Info className="w-5 h-5 text-amber-400" />
                          <span className="text-amber-300 font-semibold">
                            Migration Notice
                          </span>
                        </div>
                        <p className="text-amber-100 text-sm">
                          Transitioning to custom ML model in Q2 2026 for 40%
                          cost reduction and enhanced accuracy.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "benchmarks" && (
                <motion.div
                  key="benchmarks"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Quality Benchmarks Overview */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-green-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Gauge className="w-8 h-8 text-green-400" />
                      Quality Benchmarks & Standards
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                      {Object.entries(qualityData.qualityBenchmarks).map(
                        ([compound, benchmark]) => (
                          <motion.div
                            key={compound}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="p-6 bg-slate-700/30 rounded-2xl border border-slate-600/30"
                          >
                            <h4 className="text-xl font-bold text-white mb-4 capitalize flex items-center gap-2">
                              <Beaker className="w-5 h-5 text-green-400" />
                              {compound.replace(/([A-Z])/g, " $1").trim()}
                            </h4>

                            <div className="space-y-4">
                              {(benchmark as any).min !== undefined && (
                                <div className="flex justify-between items-center p-3 bg-red-500/10 rounded-xl">
                                  <span className="text-slate-300">
                                    Minimum:
                                  </span>
                                  <span className="text-red-400 font-bold">
                                    {(benchmark as any).min}
                                    {benchmark.unit}
                                  </span>
                                </div>
                              )}
                              {(benchmark as any).max !== undefined && (
                                <div className="flex justify-between items-center p-3 bg-red-500/10 rounded-xl">
                                  <span className="text-slate-300">
                                    Maximum:
                                  </span>
                                  <span className="text-red-400 font-bold">
                                    {(benchmark as any).max}
                                    {benchmark.unit}
                                  </span>
                                </div>
                              )}
                              {(benchmark as any).optimal !== undefined && (
                                <div className="flex justify-between items-center p-3 bg-blue-500/10 rounded-xl">
                                  <span className="text-slate-300">
                                    Optimal:
                                  </span>
                                  <span className="text-blue-400 font-bold">
                                    {(benchmark as any).optimal}
                                    {benchmark.unit}
                                  </span>
                                </div>
                              )}
                              {benchmark.premium !== undefined && (
                                <div className="flex justify-between items-center p-3 bg-emerald-500/10 rounded-xl">
                                  <span className="text-slate-300">
                                    Premium:
                                  </span>
                                  <span className="text-emerald-400 font-bold">
                                    {benchmark.premium}
                                    {benchmark.unit}
                                  </span>
                                </div>
                              )}
                              {(benchmark as any).ultra !== undefined && (
                                <div className="flex justify-between items-center p-3 bg-purple-500/10 rounded-xl">
                                  <span className="text-slate-300">
                                    Ultra Premium:
                                  </span>
                                  <span className="text-purple-400 font-bold">
                                    {(benchmark as any).ultra}
                                    {benchmark.unit}
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* Visual Quality Scale */}
                            <div className="mt-4">
                              <div className="text-sm text-slate-400 mb-2">
                                Quality Scale:
                              </div>
                              <div className="h-4 bg-gradient-to-r from-red-500 via-yellow-500 via-blue-500 to-emerald-500 to-purple-500 rounded-full" />
                              <div className="flex justify-between text-xs text-slate-400 mt-1">
                                <span>Min</span>
                                <span>Standard</span>
                                <span>Premium</span>
                                <span>Ultra</span>
                              </div>
                            </div>
                          </motion.div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Quality Distribution Radar */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Zap className="w-6 h-6 text-emerald-400" />
                        Gemini API Cost Analysis
                      </h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart
                            data={Object.entries(
                              qualityData.qualityBenchmarks
                            ).map(([key, value]) => ({
                              parameter: key.replace(/([A-Z])/g, " $1").trim(),
                              current:
                                value.premium ||
                                (value as any).optimal ||
                                (value as any).min ||
                                0,
                              benchmark:
                                (value as any).ultra ||
                                value.premium ||
                                (value as any).max ||
                                100,
                              minimum: (value as any).min || 0,
                            }))}
                          >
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
                              name="Current Standards"
                              dataKey="current"
                              stroke="#8B5CF6"
                              fill="#8B5CF6"
                              fillOpacity={0.4}
                              strokeWidth={3}
                            />
                            <Radar
                              name="Target Benchmarks"
                              dataKey="benchmark"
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

                    <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Award className="w-6 h-6 text-amber-400" />
                        Certification Standards
                      </h3>

                      <div className="space-y-6">
                        <div className="p-6 bg-amber-500/10 rounded-2xl border border-amber-500/20">
                          <div className="flex items-center gap-3 mb-4">
                            <Star className="w-6 h-6 text-amber-400" />
                            <h4 className="text-lg font-bold text-white">
                              AYUSH Premium Grade
                            </h4>
                          </div>
                          <p className="text-slate-300 text-sm mb-4">
                            Highest quality standard requiring ultra-premium
                            compound levels and zero adulterants.
                          </p>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Active Compounds:
                              </span>
                              <span className="text-amber-400 font-bold">
                                Ultra Premium Level
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Purity:</span>
                              <span className="text-amber-400 font-bold">
                                ≥ 99.5%
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Adulterants:
                              </span>
                              <span className="text-green-400 font-bold">
                                Not Detected
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="p-6 bg-green-500/10 rounded-2xl border border-green-500/20">
                          <div className="flex items-center gap-3 mb-4">
                            <CheckCircle2 className="w-6 h-6 text-green-400" />
                            <h4 className="text-lg font-bold text-white">
                              Organic Certified
                            </h4>
                          </div>
                          <p className="text-slate-300 text-sm mb-4">
                            Certified organic with premium compound levels
                            suitable for medicinal use.
                          </p>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Active Compounds:
                              </span>
                              <span className="text-green-400 font-bold">
                                Premium Level
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Pesticides:
                              </span>
                              <span className="text-green-400 font-bold">
                                Not Detected
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                          <div className="flex items-center gap-3 mb-4">
                            <Shield className="w-6 h-6 text-blue-400" />
                            <h4 className="text-lg font-bold text-white">
                              Standard Grade
                            </h4>
                          </div>
                          <p className="text-slate-300 text-sm mb-4">
                            Meets minimum quality requirements for commercial
                            use.
                          </p>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-slate-400">
                                Active Compounds:
                              </span>
                              <span className="text-blue-400 font-bold">
                                Above Minimum
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Safety:</span>
                              <span className="text-blue-400 font-bold">
                                Compliant
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "roadmap" && (
                <motion.div
                  key="roadmap"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* ML Development Roadmap */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-indigo-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Code className="w-8 h-8 text-indigo-400" />
                      ML Model Development Roadmap
                    </h3>

                    {/* Current Phase Highlight */}
                    <div className="mb-8 p-6 bg-gradient-to-r from-indigo-600/30 to-purple-600/30 rounded-2xl border border-indigo-500/40">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-indigo-500/20 rounded-full flex items-center justify-center">
                          <Brain className="w-6 h-6 text-indigo-400" />
                        </div>
                        <div>
                          <h4 className="text-2xl font-bold text-white">
                            Current Phase:{" "}
                            {qualityData.mlModelRoadmap.currentPhase}
                          </h4>
                          <p className="text-indigo-400">
                            Next: {qualityData.mlModelRoadmap.nextPhase}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-indigo-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-indigo-400">
                            {qualityData.mlModelRoadmap.datasetSize}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Training Dataset
                          </div>
                        </div>
                        <div className="text-center p-3 bg-purple-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-purple-400">
                            {qualityData.mlModelRoadmap.targetAccuracy}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Target Accuracy
                          </div>
                        </div>
                        <div className="text-center p-3 bg-emerald-500/10 rounded-xl">
                          <div className="text-2xl font-bold text-emerald-400">
                            {qualityData.mlModelRoadmap.estimatedCostSavings}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Est. Annual Savings
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="relative">
                      {/* Timeline Line */}
                      <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 via-purple-500 to-emerald-500 rounded-full" />

                      <div className="space-y-12">
                        {qualityData.mlModelRoadmap.timeline.map(
                          (phase, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: 50 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.6, delay: index * 0.1 }}
                              className={`relative pl-20 ${
                                phase.status === "Active"
                                  ? "bg-gradient-to-r from-indigo-500/10 to-transparent rounded-2xl p-6 -ml-4"
                                  : ""
                              }`}
                            >
                              {/* Timeline Node */}
                              <div
                                className={`absolute left-2 w-12 h-12 rounded-xl border-4 flex items-center justify-center text-2xl transition-all duration-300 ${
                                  phase.status === "Active"
                                    ? "bg-gradient-to-br from-indigo-600 to-purple-600 border-white shadow-2xl"
                                    : phase.completion === "100%"
                                    ? "bg-gradient-to-br from-emerald-600 to-green-600 border-emerald-400"
                                    : "bg-slate-700 border-slate-500"
                                }`}
                              >
                                {phase.status === "Active" && "🔄"}
                                {phase.completion === "100%" && "✅"}
                                {phase.status === "Planned" && "📅"}
                              </div>

                              {/* Content */}
                              <div>
                                <div className="flex items-center gap-4 mb-4">
                                  <h4 className="text-2xl font-bold text-white">
                                    {phase.phase}
                                  </h4>
                                  <span
                                    className={`px-3 py-1 rounded-full text-sm font-bold ${
                                      phase.status === "Active"
                                        ? "bg-indigo-500/20 text-indigo-400"
                                        : phase.status === "In Progress"
                                        ? "bg-amber-500/20 text-amber-400"
                                        : phase.completion === "100%"
                                        ? "bg-emerald-500/20 text-emerald-400"
                                        : "bg-slate-500/20 text-slate-400"
                                    }`}
                                  >
                                    {phase.status}
                                  </span>
                                  <span className="text-slate-400 text-sm">
                                    End: {phase.endDate}
                                  </span>
                                </div>

                                {/* Progress Bar */}
                                <div className="mb-4">
                                  <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-400">
                                      Progress
                                    </span>
                                    <span className="text-white font-semibold">
                                      {phase.completion}
                                    </span>
                                  </div>
                                  <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                                    <motion.div
                                      className={`h-full rounded-full ${
                                        phase.status === "Active"
                                          ? "bg-indigo-500"
                                          : "bg-emerald-500"
                                      }`}
                                      initial={{ width: 0 }}
                                      animate={{ width: phase.completion }}
                                      transition={{
                                        duration: 1.5,
                                        delay: index * 0.2,
                                      }}
                                    />
                                  </div>
                                </div>

                                {/* Phase Details */}
                                <div className="text-slate-300 text-lg">
                                  {phase.phase === "Gemini API (Current)" && (
                                    <p>
                                      Currently using Google's Gemini API for
                                      quality analysis while collecting training
                                      data for custom model.
                                    </p>
                                  )}
                                  {phase.phase === "Data Collection" && (
                                    <p>
                                      Gathering and labeling herb samples across
                                      all categories with expert verification
                                      for training dataset.
                                    </p>
                                  )}
                                  {phase.phase === "Model Training" && (
                                    <p>
                                      Training custom CNN/Vision Transformer
                                      models on collected dataset with
                                      hyperparameter optimization.
                                    </p>
                                  )}
                                  {phase.phase === "Model Validation" && (
                                    <p>
                                      Rigorous testing, validation, and
                                      comparison against Gemini API performance
                                      benchmarks.
                                    </p>
                                  )}
                                  {phase.phase === "Production Deployment" && (
                                    <p>
                                      Full deployment of custom ML model with
                                      gradual migration from Gemini API
                                      integration.
                                    </p>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Technical Specifications */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Current vs Future Comparison */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Cpu className="w-6 h-6 text-blue-400" />
                        Current vs Future Model Comparison
                      </h3>

                      <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                            <h4 className="text-lg font-bold text-blue-400 mb-2">
                              Current (Gemini API)
                            </h4>
                            <div className="space-y-2 text-sm">
                              <div>
                                Accuracy: {realTimeData.avgConfidenceScore}
                              </div>
                              <div>
                                Cost: {realTimeData.costPerAnalysis}/analysis
                              </div>
                              <div>
                                Latency: {realTimeData.processingTimeAvg}
                              </div>
                              <div>Customization: Limited</div>
                            </div>
                          </div>
                          <div className="text-center p-4 bg-emerald-500/10 rounded-xl">
                            <h4 className="text-lg font-bold text-emerald-400 mb-2">
                              Future (Custom ML)
                            </h4>
                            <div className="space-y-2 text-sm">
                              <div>Accuracy: 99.5%</div>
                              <div>Cost: ₹7.50/analysis</div>
                              <div>Latency: 1.8s</div>
                              <div>Customization: Full</div>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-slate-700/30 rounded-xl">
                          <h5 className="text-lg font-semibold text-white mb-3">
                            Improvement Metrics
                          </h5>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-slate-300">
                                Cost Reduction:
                              </span>
                              <span className="text-emerald-400 font-bold">
                                40%
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">
                                Accuracy Increase:
                              </span>
                              <span className="text-emerald-400 font-bold">
                                +5.3%
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">
                                Latency Improvement:
                              </span>
                              <span className="text-emerald-400 font-bold">
                                44% faster
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">
                                Customization:
                              </span>
                              <span className="text-emerald-400 font-bold">
                                100% control
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Technical Architecture */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Layers className="w-6 h-6 text-purple-400" />
                        Planned ML Architecture
                      </h3>

                      <div className="space-y-6">
                        <div className="p-4 bg-purple-500/10 rounded-xl border border-purple-500/20">
                          <h4 className="text-lg font-bold text-purple-400 mb-3 flex items-center gap-2">
                            <Eye className="w-5 h-5" />
                            Computer Vision Stack
                          </h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              <span className="text-slate-300">
                                Vision Transformer (ViT-Large)
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              <span className="text-slate-300">
                                ResNet-50 Feature Extractor
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              <span className="text-slate-300">
                                Multi-scale Image Analysis
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                          <h4 className="text-lg font-bold text-blue-400 mb-3 flex items-center gap-2">
                            <Brain className="w-5 h-5" />
                            ML Pipeline Components
                          </h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              <span className="text-slate-300">
                                Image Preprocessing & Augmentation
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              <span className="text-slate-300">
                                Feature Fusion Network
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              <span className="text-slate-300">
                                Ensemble Classification
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                          <h4 className="text-lg font-bold text-emerald-400 mb-3 flex items-center gap-2">
                            <CloudLightning className="w-5 h-5" />
                            Deployment Strategy
                          </h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              <span className="text-slate-300">
                                Edge Computing Integration
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              <span className="text-slate-300">
                                Real-time Inference API
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              <span className="text-slate-300">
                                Continuous Learning Pipeline
                              </span>
                            </div>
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
                className="flex items-center gap-3 px-8 py-4 bg-purple-600/80 hover:bg-purple-600 border border-purple-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <RefreshCw className="w-5 h-5" />
                Refresh Analytics
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-blue-600/80 hover:bg-blue-600 border border-blue-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Download className="w-5 h-5" />
                Export Quality Report
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-emerald-600/80 hover:bg-emerald-600 border border-emerald-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Camera className="w-5 h-5" />
                Bulk Analysis Upload
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-slate-700/80 hover:bg-slate-600/80 border border-slate-600/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Settings className="w-5 h-5" />
                Configure Parameters
              </motion.button>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-50">
            <Aurora
              colorStops={["#8B5CF6", "#3B82F6", "#06B6D4", "#10B981"]}
              amplitude={0.9}
              blend={0.4}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <BlurText
              text="AI-Powered Quality Assurance"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-5xl md:text-7xl font-bold mb-8"
            />

            <p className="text-2xl text-slate-300 mb-16 max-w-4xl mx-auto leading-relaxed">
              Experience the future of herb authentication with AI-powered
              quality fingerprinting. Transitioning from Gemini API to custom ML
              models for enhanced accuracy, reduced costs, and complete control
              over your quality assurance processes.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
              {[
                {
                  label: "Authenticity Rate",
                  value: realTimeData.authenticityRate,
                  icon: <CheckCircle2 className="w-8 h-8" />,
                },
                {
                  label: "Processing Speed",
                  value: realTimeData.processingTimeAvg,
                  icon: <Zap className="w-8 h-8" />,
                },
                {
                  label: "AI Confidence",
                  value: realTimeData.avgConfidenceScore,
                  icon: <Brain className="w-8 h-8" />,
                },
                {
                  label: "Cost Efficiency",
                  value: "Best in Class",
                  icon: <Target className="w-8 h-8" />,
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-gradient-to-br from-purple-800/40 to-blue-800/40 rounded-3xl border border-purple-500/30"
                >
                  <div className="text-purple-400 mb-4 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-purple-300 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col lg:flex-row gap-8 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                className="px-16 py-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-3xl font-bold text-white text-xl shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all flex items-center gap-4"
              >
                <FlaskConical className="w-7 h-7" />
                Start Quality Analysis
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-16 py-6 border-2 border-slate-600 hover:border-purple-500 bg-slate-800/60 hover:bg-slate-700/80 rounded-3xl font-bold text-white text-xl backdrop-blur-sm transition-all flex items-center gap-4"
              >
                <FileText className="w-7 h-7" />
                View ML Roadmap
              </motion.button>
            </div>

            {/* Updated Footer Statistics */}
            <div className="mt-20 p-8 bg-gradient-to-r from-slate-800/60 via-purple-900/30 to-slate-800/60 backdrop-blur-xl rounded-3xl border border-purple-500/20 max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-purple-400 mb-2">
                    {realTimeData.totalAnalyses.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Total Analyses Completed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400 mb-2">
                    {realTimeData.successRate}
                  </div>
                  <div className="text-slate-400">Gemini API Success Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    Q2 2026
                  </div>
                  <div className="text-slate-400">Custom ML Model Launch</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-400 mb-2">
                    2025-09-09 12:03:11
                  </div>
                  <div className="text-slate-400">Last Updated</div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <span className="text-slate-400">Powered by</span>
                <span className="text-purple-400 font-bold ml-2">
                  Google Gemini API (Temporary)
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-blue-400 font-bold">
                  Custom ML Model (In Development)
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

export default QualityFingerprintingPage;
