"use client";
import { useState, useRef, useEffect, useCallback } from "react";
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
  QrCode,
  Camera,
  Scan,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Activity,
  TrendingUp,
  BarChart3,
  PieChart as PieChartIcon,
  Shield,
  Award,
  MapPin,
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
  Smartphone,
  Monitor,
  Upload,
  FileText,
  Star,
  Gauge,
  CloudLightning,
  Layers,
  Link,
  Server,
  Wifi,
  Package,
  Truck,
  Factory,
  Leaf,
  Beaker,
  Microscope,
  Globe,
  Navigation,
} from "lucide-react";
import qrData from "../../public/data/qr-scanner-data.json";

// Custom tooltip for all charts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-br from-indigo-900/95 via-slate-900/95 to-purple-900/95 backdrop-blur-xl p-6 rounded-2xl border-2 border-indigo-500/50 shadow-2xl">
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
    case "authentic":
      return "#10B981";
    case "verified":
      return "#059669";
    case "counterfeit":
      return "#EF4444";
    case "suspicious":
      return "#F59E0B";
    case "processing":
      return "#3B82F6";
    default:
      return "#6B7280";
  }
};

// Chart color palette
const COLORS = [
  "#6366F1",
  "#8B5CF6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#06B6D4",
  "#84CC16",
  "#EC4899",
];

const QRScannerPage = () => {
  const [selectedScan, setSelectedScan] = useState(qrData.recentScans[0]);
  const [activeView, setActiveView] = useState("scanner");
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const [realTimeData, setRealTimeData] = useState(qrData.scannerOverview);
  const [cameraActive, setCameraActive] = useState(false);
  const [trailKey, setTrailKey] = useState(0);

  const heroRef = useRef<HTMLDivElement>(null);
  const scannerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isHeroInView = useInView(heroRef);
  const isScannerInView = useInView(scannerRef);

  // Real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData((prev) => ({
        ...prev,
        dailyScans: prev.dailyScans + Math.floor(Math.random() * 5),
        totalScans: prev.totalScans + Math.floor(Math.random() * 5),
        counterfeitDetected:
          prev.counterfeitDetected + Math.floor(Math.random() * 0.3),
      }));
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  // Camera initialization
  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
        setIsScanning(true);
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
    }
  }, []);

  // Stop camera
  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
      setCameraActive(false);
      setIsScanning(false);
    }
  }, []);

  // Simulate QR scan with JSON data
  const simulateScan = useCallback(() => {
    setIsScanning(true);
    setTrailKey((prev) => prev + 1);

    setTimeout(() => {
      const mockScan = {
        productName: "Premium Tulsi Capsules",
        scanTime: new Date(1758603516657).toISOString(),
        scanId: `SCAN-2025-${Date.now()}`,
        verificationStatus: "Authentic",
        batchNumber: "TUL-2025-430",
        manufacturer: "OushadhiChain",
        userRating: 4.8,
        blockchainHash:
          "aac378b4da89e4eb9a146eb5cbaa13c1470a4d17f5606ac05f32b9c2c77d2222",
        location: {
          address: "Unknown Location",
          lat: 0,
          lng: 0,
        },
        deviceType: "Web Scanner",
        productDetails: {
          herbTokenId: "1",
          processedLotIds: ["1", "2", "3"],
          manufacturingDate: "2025-09-23T04:58:36.657Z",
          expiryDate: "2026-09-23T04:58:36.657Z",
          certifications: ["Organic", "Ayush Certified"],
          mlVerification: {
            species: "Tulsi",
            confidence: 98,
            qualityScore: 92,
          },
          zkpVerification: {
            enabled: true,
            proofsGenerated: 4,
            overallValid: true,
          },
          traceabilityScore: 99,
          ipfsHashes: {
            herb: "QmUQNXj2tRtCDVgYYo5v2izUaeyJ1BA23G63TaxrA6ftDD",
            processing: [
              "QmQ71gdKYZ67CEiHVMWCrKK5kPNCTUFRCmX3fE7o5BEEGq",
              "QmUFp2g1Zhs6mydrY4ur6cBXmPQ8HbccEKBH2p2nCBtSo3",
              "QmeP8SQoXhS6aSKdh5XnANxAbcVCVhjfJKWYstpWsHP6MX",
            ],
          },
        },
        supplyChainSteps: [
          {
            step: "Herb Sourcing",
            date: "2025-09-20",
            location: "Organic Farm, Kerala, India",
            status: "Verified",
          },
          {
            step: "Processing",
            date: "2025-09-21",
            location: "Processing Unit, Coimbatore, India",
            status: "Verified",
          },
          {
            step: "Packaging",
            date: "2025-09-22",
            location: "Packaging Facility, Bangalore, India",
            status: "Verified",
          },
          {
            step: "Distribution",
            date: "2025-09-23",
            location: "Distribution Center, Mumbai, India",
            status: "Verified",
          },
        ],
      };
      setScanResult(mockScan);
      setIsScanning(false);
    }, 2000);
  }, []);

  // Handle file upload
  const handleFileUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        setIsScanning(true);
        setTrailKey((prev) => prev + 1);

        setTimeout(() => {
          simulateScan();
        }, 1500);
      }
    },
    [simulateScan]
  );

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
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900/10 to-slate-900 text-white overflow-hidden">
        {/* Enhanced Hero Section */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <Aurora
              colorStops={["#6366F1", "#4F46E5", "#8B5CF6", "#7C3AED"]}
              blend={0.8}
              amplitude={1.4}
            />
          </div>

          {/* Floating QR/scanning elements */}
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
                  <QrCode className="w-12 h-12 text-indigo-400" />
                )}
                {i % 10 === 1 && (
                  <Camera className="w-10 h-10 text-purple-400" />
                )}
                {i % 10 === 2 && <Scan className="w-11 h-11 text-blue-400" />}
                {i % 10 === 3 && <Shield className="w-9 h-9 text-cyan-400" />}
                {i % 10 === 4 && (
                  <CheckCircle2 className="w-8 h-8 text-green-400" />
                )}
                {i % 10 === 5 && (
                  <Database className="w-7 h-7 text-violet-400" />
                )}
                {i % 10 === 6 && (
                  <Package className="w-10 h-10 text-emerald-400" />
                )}
                {i % 10 === 7 && (
                  <Smartphone className="w-9 h-9 text-rose-400" />
                )}
                {i % 10 === 8 && <Eye className="w-8 h-8 text-amber-400" />}
                {i % 10 === 9 && <Zap className="w-7 h-7 text-yellow-400" />}
              </motion.div>
            ))}
          </div>

          <div className="container mx-auto px-6 z-10 relative">
            <div className="max-w-7xl mx-auto text-center">
              {/* Enhanced Status Bar */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex flex-wrap items-center gap-8 mb-12 px-12 py-6 bg-gradient-to-r from-indigo-900/90 via-slate-900/90 to-purple-900/90 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-indigo-400" />
                  <span className="text-indigo-400 font-mono font-bold text-lg">
                    2025-09-09 21:32:19
                  </span>
                </div>
                <div className="w-3 h-3 bg-indigo-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <User className="w-6 h-6 text-purple-400" />
                  <span className="text-purple-400 font-bold text-lg">
                    vkhare2909
                  </span>
                </div>
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <QrCode className="w-6 h-6 text-cyan-400" />
                  <span className="text-cyan-400 font-bold">
                    {realTimeData.dailyScans} Scans Today
                  </span>
                </div>
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400" />
                  <span className="text-green-400 font-bold">
                    {realTimeData.verificationSuccess} Success
                  </span>
                </div>
              </motion.div>

              <BlurText
                text="QR Scanner & Authentication"
                delay={200}
                animateBy="words"
                direction="top"
                className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
              />

              <div className="relative h-32 w-full mb-12">
                <TextPressure
                  text="Instant Product Verification & Traceability"
                  flex={true}
                  alpha={true}
                  stroke={true}
                  width={true}
                  weight={true}
                  italic={false}
                  textColor="#6366F1"
                  strokeColor="#4F46E5"
                  minFontSize={24}
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-2xl text-slate-300 mb-16 max-w-5xl mx-auto leading-relaxed"
              >
                Advanced QR code scanning system with real-time blockchain
                verification, instant product authentication, and comprehensive
                supply chain traceability. Scan any OushadhiChain product for
                complete transparency, quality assurance, and fraud detection
                with 99.7% verification success rate.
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
                    label: "Total Scans",
                    value: realTimeData.totalScans.toLocaleString(),
                    icon: <QrCode className="w-8 h-8" />,
                    color: "indigo",
                    change: "+" + realTimeData.dailyScans,
                    trend: "up",
                  },
                  {
                    label: "Verification Success",
                    value: realTimeData.verificationSuccess,
                    icon: <CheckCircle2 className="w-8 h-8" />,
                    color: "green",
                    change: "+0.3%",
                    trend: "up",
                  },
                  {
                    label: "Scan Speed",
                    value: realTimeData.averageScanTime,
                    icon: <Zap className="w-8 h-8" />,
                    color: "purple",
                    change: "-0.2s",
                    trend: "up",
                  },
                  {
                    label: "Camera Accuracy",
                    value: realTimeData.cameraAccuracy,
                    icon: <Camera className="w-8 h-8" />,
                    color: "cyan",
                    change: "99.99%",
                    trend: "up",
                  },
                ].map((metric, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`p-8 rounded-3xl border-2 bg-gradient-to-br shadow-2xl transition-all duration-500 ${
                      metric.color === "indigo"
                        ? "from-indigo-900/60 to-indigo-800/60 border-indigo-500/40 shadow-indigo-500/20"
                        : metric.color === "green"
                        ? "from-green-900/60 to-green-800/60 border-green-500/40 shadow-green-500/20"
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

              {/* Quick Scan Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="mb-16 p-8 bg-gradient-to-r from-indigo-800/40 via-slate-800/40 to-purple-800/40 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 max-w-4xl mx-auto"
              >
                <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4 justify-center">
                  <Scan className="w-8 h-8 text-indigo-400" />
                  Quick Product Scan
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Camera Scan */}
                  <motion.button
                    onClick={startCamera}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-8 bg-indigo-500/20 hover:bg-indigo-500/30 rounded-2xl border-2 border-indigo-500/30 hover:border-indigo-400/50 transition-all"
                  >
                    <Camera className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">
                      Camera Scan
                    </h4>
                    <p className="text-slate-300 text-sm">
                      Use camera to scan QR codes
                    </p>
                  </motion.button>

                  {/* File Upload */}
                  <motion.button
                    onClick={() => fileInputRef.current?.click()}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-8 bg-purple-500/20 hover:bg-purple-500/30 rounded-2xl border-2 border-purple-500/30 hover:border-purple-400/50 transition-all"
                  >
                    <Upload className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">
                      Upload Image
                    </h4>
                    <p className="text-slate-300 text-sm">
                      Upload QR code image
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </motion.button>

                  {/* Demo Scan */}
                  <motion.button
                    onClick={simulateScan}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-8 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-2xl border-2 border-cyan-500/30 hover:border-cyan-400/50 transition-all"
                  >
                    <Eye className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">
                      Demo Scan
                    </h4>
                    <p className="text-slate-300 text-sm">
                      Try demo product scan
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
                    Scanner View:
                  </span>
                  {[
                    {
                      id: "scanner",
                      label: "QR Scanner",
                      icon: <QrCode className="w-5 h-5" />,
                    },
                    {
                      id: "analytics",
                      label: "Scan Analytics",
                      icon: <BarChart3 className="w-5 h-5" />,
                    },
                    {
                      id: "products",
                      label: "Product Categories",
                      icon: <Package className="w-5 h-5" />,
                    },
                    {
                      id: "security",
                      label: "Fraud Detection",
                      icon: <Shield className="w-5 h-5" />,
                    },
                    {
                      id: "technology",
                      label: "Tech Stack",
                      icon: <Server className="w-5 h-5" />,
                    },
                  ].map((view) => (
                    <button
                      key={view.id}
                      onClick={() => setActiveView(view.id)}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                        activeView === view.id
                          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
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

        {/* Camera Modal */}
        <AnimatePresence>
          {cameraActive && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-gradient-to-br from-slate-800 via-indigo-900/30 to-slate-800 rounded-3xl border-2 border-indigo-500/50 p-8 max-w-2xl w-full shadow-2xl"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-3xl font-bold text-white flex items-center gap-3">
                    <Camera className="w-8 h-8 text-indigo-400" />
                    QR Scanner Camera
                  </h3>
                  <button
                    onClick={stopCamera}
                    className="text-slate-400 hover:text-white transition-colors text-3xl"
                  >
                    ×
                  </button>
                </div>

                <div className="relative mb-6">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-64 bg-slate-900 rounded-xl object-cover"
                  />
                  <canvas ref={canvasRef} className="hidden" />

                  {/* Scanning Overlay */}
                  <div className="absolute inset-0 rounded-xl pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-4 border-indigo-400 rounded-2xl">
                      <motion.div
                        animate={{ y: [0, 180, 0] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="w-full h-1 bg-indigo-400 rounded-full shadow-glow"
                      />
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-slate-300 mb-4">
                    Position QR code within the scanning area
                  </p>
                  <div className="flex justify-center gap-4">
                    <button
                      onClick={simulateScan}
                      className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-white font-semibold transition-colors"
                    >
                      Simulate Scan
                    </button>
                    <button
                      onClick={stopCamera}
                      className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-xl text-white font-semibold transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scan Result Modal */}
        <AnimatePresence>
          {scanResult && (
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
                className="bg-gradient-to-br from-slate-800 via-emerald-900/30 to-slate-800 rounded-3xl border-2 border-emerald-500/50 p-8 max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              >
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-3xl font-bold text-white flex items-center gap-3 mb-2">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                      Product Verified Successfully
                    </h3>
                    <p className="text-slate-400">{scanResult.productName}</p>
                  </div>
                  <button
                    onClick={() => setScanResult(null)}
                    className="text-slate-400 hover:text-white transition-colors text-3xl"
                  >
                    ×
                  </button>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  {/* Product Information */}
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-6">
                      Product Information
                    </h4>

                    {/* Authentication Status */}
                    <div className="mb-6 p-6 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center">
                          <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                        </div>
                        <div>
                          <h5 className="text-xl font-bold text-emerald-400">
                            Product Authenticated
                          </h5>
                          <p className="text-slate-300">
                            Blockchain verified •{" "}
                            {new Date(scanResult.scanTime).toLocaleString()}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-emerald-500/10 rounded-xl">
                          <div className="text-lg font-bold text-emerald-400">
                            {scanResult.productDetails.traceabilityScore}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Traceability Score
                          </div>
                        </div>
                        <div className="text-center p-3 bg-blue-500/10 rounded-xl">
                          <div className="text-lg font-bold text-blue-400">
                            {scanResult.batchNumber}
                          </div>
                          <div className="text-slate-400 text-sm">
                            Batch Number
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="space-y-4">
                      {[
                        {
                          key: "Herb Token ID",
                          value: scanResult.productDetails.herbTokenId,
                        },
                        {
                          key: "Processed Lot IDs",
                          value:
                            scanResult.productDetails.processedLotIds.join(
                              ", "
                            ),
                        },
                        {
                          key: "Manufacturing Date",
                          value: new Date(
                            scanResult.productDetails.manufacturingDate
                          ).toLocaleDateString(),
                        },
                        {
                          key: "Expiry Date",
                          value: new Date(
                            scanResult.productDetails.expiryDate
                          ).toLocaleDateString(),
                        },
                        {
                          key: "ML Species",
                          value:
                            scanResult.productDetails.mlVerification.species,
                        },
                        {
                          key: "ML Confidence",
                          value: `${scanResult.productDetails.mlVerification.confidence}%`,
                        },
                        {
                          key: "Quality Score",
                          value:
                            scanResult.productDetails.mlVerification
                              .qualityScore,
                        },
                        {
                          key: "ZKP Proofs",
                          value:
                            scanResult.productDetails.zkpVerification
                              .proofsGenerated,
                        },
                        {
                          key: "ZKP Valid",
                          value: scanResult.productDetails.zkpVerification
                            .overallValid
                            ? "Yes"
                            : "No",
                        },
                      ].map(({ key, value }) => (
                        <div
                          key={key}
                          className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl"
                        >
                          <span className="text-slate-300">{key}:</span>
                          <span className="text-white font-semibold">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Certifications */}
                    <div className="mt-6">
                      <h5 className="text-lg font-semibold text-white mb-3">
                        Certifications
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {scanResult.productDetails.certifications.map(
                          (cert: string, index: number) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm"
                            >
                              {cert}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    {/* IPFS Hashes */}
                    <div className="mt-6">
                      <h5 className="text-lg font-semibold text-white mb-3">
                        IPFS Hashes
                      </h5>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                          <span className="text-slate-300">Herb:</span>
                          <span className="text-white font-mono text-sm truncate">
                            {scanResult.productDetails.ipfsHashes.herb}
                          </span>
                        </div>
                        {scanResult.productDetails.ipfsHashes.processing.map(
                          (hash: string, index: number) => (
                            <div
                              key={index}
                              className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl"
                            >
                              <span className="text-slate-300">
                                Processing {index + 1}:
                              </span>
                              <span className="text-white font-mono text-sm truncate">
                                {hash}
                              </span>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Supply Chain Timeline */}
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-6">
                      Supply Chain Journey
                    </h4>

                    <div className="relative">
                      <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 via-purple-500 to-emerald-500 rounded-full" />

                      <div className="space-y-6">
                        {scanResult.supplyChainSteps.map(
                          (step: any, index: number) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: 50 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.6, delay: index * 0.1 }}
                              className="relative pl-12"
                            >
                              <div className="absolute left-0 w-8 h-8 rounded-full bg-emerald-600 border-4 border-white flex items-center justify-center text-xs font-bold text-white">
                                ✓
                              </div>

                              <div className="bg-slate-700/30 rounded-xl p-4">
                                <div className="flex justify-between items-start mb-2">
                                  <h6 className="text-lg font-bold text-white">
                                    {step.step}
                                  </h6>
                                  <span className="text-slate-400 text-sm">
                                    {step.date}
                                  </span>
                                </div>
                                <p className="text-slate-300 text-sm mb-2">
                                  {step.location}
                                </p>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold bg-emerald-500/20 text-emerald-400">
                                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                                  {step.status}
                                </div>
                              </div>
                            </motion.div>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Location Information */}
                <div className="mt-8 p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                  <h5 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Scan Location & Details
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <span className="text-slate-400 text-sm">Address:</span>
                      <p className="text-white font-semibold">
                        {scanResult.location.address}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-400 text-sm">
                        Coordinates:
                      </span>
                      <p className="text-white font-mono text-sm">
                        {scanResult.location.lat.toFixed(4)},{" "}
                        {scanResult.location.lng.toFixed(4)}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-400 text-sm">Device:</span>
                      <p className="text-white font-semibold">
                        {scanResult.deviceType}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Blockchain Hash */}
                <div className="mt-6 p-4 bg-purple-500/10 rounded-xl border border-purple-500/20">
                  <div className="text-sm text-slate-400 mb-1">
                    Blockchain Hash:
                  </div>
                  <div className="text-purple-400 font-mono text-sm break-all">
                    {scanResult.blockchainHash}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap gap-4">
                  <button className="flex-1 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-white font-semibold transition-colors flex items-center gap-2">
                    <Share className="w-5 h-5" />
                    Share Result
                  </button>
                  <button className="flex-1 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white font-semibold transition-colors flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Download Report
                  </button>
                  <button className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-xl text-white font-semibold transition-colors">
                    Save to History
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scanning Animation Overlay */}
        <AnimatePresence>
          {isScanning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            >
              <div className="text-center">
                <div className="relative mb-8">
                  <div className="w-32 h-32 border-4 border-indigo-500 rounded-2xl mx-auto">
                    <motion.div
                      animate={{ y: [0, 112, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="w-full h-1 bg-indigo-400 rounded-full shadow-glow"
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
                  Scanning QR Code...
                </h3>
                <p className="text-slate-300 text-lg">
                  Verifying product authenticity
                </p>
                <div className="mt-6 flex items-center justify-center gap-2">
                  <div className="w-3 h-3 bg-indigo-400 rounded-full animate-pulse" />
                  <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse delay-75" />
                  <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse delay-150" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Scanner Dashboard */}
        <section ref={scannerRef} className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-40">
            <Aurora
              colorStops={["#4F46E5", "#6366F1", "#8B5CF6"]}
              amplitude={0.6}
              blend={0.3}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <BlurText
              text="Advanced Scanner Analytics"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-4xl md:text-6xl font-bold text-center mb-16"
            />

            <AnimatePresence mode="wait">
              {activeView === "scanner" && (
                <motion.div
                  key="scanner"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Recent Scans */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-indigo-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Activity className="w-6 h-6 text-indigo-400" />
                      Recent Scan Results
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                      {qrData.recentScans.map((scan, index) => (
                        <motion.div
                          key={scan.scanId}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          onClick={() => setSelectedScan(scan)}
                          className={`cursor-pointer p-6 rounded-2xl border-2 transition-all duration-500 ${
                            selectedScan.scanId === scan.scanId
                              ? "bg-gradient-to-br from-indigo-600/40 via-indigo-500/30 to-purple-600/40 border-indigo-400/60 shadow-2xl shadow-indigo-500/40"
                              : "bg-gradient-to-br from-slate-800/70 to-slate-700/70 border-slate-600/40 hover:border-indigo-500/50 shadow-xl hover:shadow-indigo-500/20"
                          } backdrop-blur-sm`}
                        >
                          {/* Scan Header */}
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h4 className="text-lg font-bold text-white">
                                {scan.productName}
                              </h4>
                              <p className="text-slate-400 text-sm">
                                {scan.scanId}
                              </p>
                            </div>
                            <div
                              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                scan.verificationStatus === "Authentic"
                                  ? "bg-emerald-500/20 text-emerald-400"
                                  : "bg-red-500/20 text-red-400"
                              }`}
                            >
                              {scan.verificationStatus}
                            </div>
                          </div>

                          {/* Product Info */}
                          <div className="mb-4 p-3 bg-slate-700/30 rounded-xl">
                            <div className="text-sm text-slate-400 mb-1">
                              Manufacturer:
                            </div>
                            <div className="text-white font-semibold">
                              {scan.manufacturer}
                            </div>
                          </div>

                          {/* Scan Details */}
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-400">Batch:</span>
                              <span className="text-white font-semibold">
                                {scan.batchNumber}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Scan Time:</span>
                              <span className="text-cyan-400 font-semibold">
                                {scan.scanTime}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Location:</span>
                              <span className="text-purple-400 font-semibold">
                                {scan.location.address}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Rating:</span>
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                <span className="text-yellow-400 font-semibold">
                                  {scan.userRating}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Blockchain Hash Preview */}
                          <div className="mt-4 p-3 bg-slate-900/40 rounded-xl">
                            <div className="text-xs text-slate-400 mb-1">
                              Blockchain:
                            </div>
                            <div className="text-purple-400 font-mono text-xs truncate">
                              {scan.blockchainHash}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Scanner Performance */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Performance Metrics */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Gauge className="w-6 h-6 text-purple-400" />
                        Scanner Performance
                      </h3>

                      <div className="space-y-6">
                        <div className="text-center">
                          <div className="text-5xl font-bold text-purple-400 mb-2">
                            {realTimeData.verificationSuccess}
                          </div>
                          <div className="text-slate-400 text-lg">
                            Verification Success Rate
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-purple-500/10 rounded-xl">
                            <div className="text-2xl font-bold text-purple-400 mb-1">
                              {realTimeData.averageScanTime}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Avg Scan Time
                            </div>
                          </div>
                          <div className="text-center p-4 bg-indigo-500/10 rounded-xl">
                            <div className="text-2xl font-bold text-indigo-400 mb-1">
                              {realTimeData.cameraAccuracy}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Camera Accuracy
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-300">
                              Offline Support:
                            </span>
                            <span className="text-green-400 font-bold">
                              {realTimeData.offlineCapability}
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-300">Languages:</span>
                            <span className="text-blue-400 font-bold">
                              {realTimeData.multiLanguageSupport}
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-300">
                              Real-time Updates:
                            </span>
                            <span className="text-emerald-400 font-bold">
                              {realTimeData.realTimeUpdates}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* User Experience Metrics */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Star className="w-6 h-6 text-emerald-400" />
                        User Experience Analytics
                      </h3>

                      <div className="space-y-6">
                        <div className="text-center">
                          <div className="text-5xl font-bold text-emerald-400 mb-2">
                            {qrData.userExperience.userSatisfaction}
                          </div>
                          <div className="text-slate-400 text-lg">
                            User Satisfaction Score
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-emerald-500/10 rounded-xl">
                            <div className="text-2xl font-bold text-emerald-400 mb-1">
                              {qrData.userExperience.averageSessionTime}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Avg Session Time
                            </div>
                          </div>
                          <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {qrData.userExperience.scanSuccessFirstAttempt}%
                            </div>
                            <div className="text-slate-400 text-sm">
                              First Attempt Success
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-lg font-semibold text-white mb-3">
                            Feature Usage
                          </h4>
                          <div className="space-y-2">
                            {Object.entries(
                              qrData.userExperience.featureUsage
                            ).map(([feature, usage]) => (
                              <div
                                key={feature}
                                className="flex justify-between items-center"
                              >
                                <span className="text-slate-300 capitalize">
                                  {feature.replace(/([A-Z])/g, " $1").trim()}:
                                </span>
                                <div className="flex items-center gap-3">
                                  <span className="text-emerald-400 font-bold">
                                    {usage}%
                                  </span>
                                  <div className="h-2 bg-slate-700 rounded-full w-16">
                                    <div
                                      className="h-full bg-emerald-500 rounded-full"
                                      style={{ width: `${usage}%` }}
                                    />
                                  </div>
                                </div>
                              </div>
                            ))}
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
                  {/* Daily Scanning Activity */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Activity className="w-6 h-6 text-blue-400" />
                      24H Scanning Activity
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={qrData.scanningMetrics.dailyActivity}
                        >
                          <defs>
                            <linearGradient
                              id="scansGradient"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="5%"
                                stopColor="#6366F1"
                                stopOpacity={0.8}
                              />
                              <stop
                                offset="95%"
                                stopColor="#6366F1"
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
                            dataKey="scans"
                            name="Total Scans"
                            stroke="#6366F1"
                            fill="url(#scansGradient)"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="success"
                            name="Success Rate %"
                            stroke="#10B981"
                            strokeWidth={3}
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="authenticity"
                            name="Authenticity Rate %"
                            stroke="#F59E0B"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Device Usage Distribution */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Smartphone className="w-6 h-6 text-purple-400" />
                      Device Usage Distribution
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={qrData.scanningMetrics.deviceUsage}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={120}
                            paddingAngle={5}
                            dataKey="scans"
                            label={(entry) =>
                              `${entry.device}: ${entry.percentage}%`
                            }
                          >
                            {qrData.scanningMetrics.deviceUsage.map(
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

                  {/* Location Analytics */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Globe className="w-6 h-6 text-emerald-400" />
                      Geographic Distribution
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={qrData.scanningMetrics.locationDistribution}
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
                            dataKey="scans"
                            name="Total Scans"
                            fill="#10B981"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="authenticity"
                            name="Authenticity %"
                            stroke="#F59E0B"
                            strokeWidth={3}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Performance Radar */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-indigo-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Target className="w-6 h-6 text-indigo-400" />
                      Performance Radar Analysis
                    </h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart
                          data={[
                            { metric: "Scan Speed", current: 95, target: 100 },
                            {
                              metric: "Accuracy",
                              current: parseFloat(
                                realTimeData.cameraAccuracy.replace("%", "")
                              ),
                              target: 100,
                            },
                            {
                              metric: "Success Rate",
                              current: parseFloat(
                                realTimeData.verificationSuccess.replace(
                                  "%",
                                  ""
                                )
                              ),
                              target: 100,
                            },
                            {
                              metric: "User Satisfaction",
                              current:
                                qrData.userExperience.userSatisfaction * 20,
                              target: 100,
                            },
                            {
                              metric: "Offline Support",
                              current: 100,
                              target: 100,
                            },
                            {
                              metric: "Multi-platform",
                              current: 98,
                              target: 100,
                            },
                          ]}
                        >
                          <PolarGrid stroke="#374151" />
                          <PolarAngleAxis
                            dataKey="metric"
                            tick={{ fill: "#9CA3AF", fontSize: 12 }}
                          />
                          <PolarRadiusAxis
                            angle={30}
                            domain={[0, 100]}
                            tick={{ fill: "#9CA3AF", fontSize: 10 }}
                          />
                          <Radar
                            name="Current Performance"
                            dataKey="current"
                            stroke="#6366F1"
                            fill="#6366F1"
                            fillOpacity={0.4}
                            strokeWidth={3}
                          />
                          <Radar
                            name="Target Performance"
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
                </motion.div>
              )}

              {activeView === "products" && (
                <motion.div
                  key="products"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Product Categories Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                    {qrData.productCategories.map((category, index) => (
                      <motion.div
                        key={category.category}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-8 bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-xl rounded-3xl border-2 border-slate-600/40 hover:border-emerald-500/50 shadow-xl hover:shadow-emerald-500/20 transition-all duration-500"
                      >
                        <div
                          className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-6 mx-auto shadow-lg border-2"
                          style={{
                            backgroundColor: `${category.color}20`,
                            borderColor: `${category.color}40`,
                          }}
                        >
                          {category.icon}
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-4 text-center">
                          {category.category}
                        </h3>

                        <div className="grid grid-cols-1 gap-4 mb-6">
                          <div className="text-center p-4 bg-slate-700/30 rounded-xl">
                            <div className="text-2xl font-bold text-emerald-400 mb-1">
                              {category.totalScans.toLocaleString()}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Total Scans
                            </div>
                          </div>
                          <div className="text-center p-4 bg-slate-700/30 rounded-xl">
                            <div className="text-2xl font-bold text-green-400 mb-1">
                              {category.authenticityRate}%
                            </div>
                            <div className="text-slate-400 text-sm">
                              Authenticity Rate
                            </div>
                          </div>
                          <div className="text-center p-4 bg-slate-700/30 rounded-xl">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {category.avgVerificationTime}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Avg Verification
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-lg font-semibold text-white mb-3">
                            Top Products
                          </h4>
                          <div className="space-y-2">
                            {category.topProducts.map((product, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-2 text-sm"
                              >
                                <div
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: category.color }}
                                />
                                <span className="text-slate-300">
                                  {product}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Category Performance Analysis */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-cyan-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-cyan-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <BarChart3 className="w-8 h-8 text-cyan-400" />
                      Category Performance Analysis
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Scans vs Authenticity */}
                      <div className="h-80">
                        <h4 className="text-xl font-bold text-white mb-4">
                          Scans vs Authenticity Rate
                        </h4>
                        <ResponsiveContainer width="100%" height="100%">
                          <ComposedChart data={qrData.productCategories}>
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
                              dataKey="totalScans"
                              name="Total Scans"
                              fill="#06B6D4"
                            />
                            <Line
                              yAxisId="right"
                              type="monotone"
                              dataKey="authenticityRate"
                              name="Authenticity %"
                              stroke="#10B981"
                              strokeWidth={3}
                            />
                          </ComposedChart>
                        </ResponsiveContainer>
                      </div>

                      {/* Verification Time Analysis */}
                      <div className="h-80">
                        <h4 className="text-xl font-bold text-white mb-4">
                          Verification Time Analysis
                        </h4>
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={qrData.productCategories.map((cat) => ({
                              ...cat,
                              verificationTime: parseFloat(
                                cat.avgVerificationTime.replace("s", "")
                              ),
                            }))}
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
                              dataKey="verificationTime"
                              name="Avg Time (seconds)"
                              fill="#8B5CF6"
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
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
                  className="space-y-8"
                >
                  {/* Fraud Detection Overview */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-red-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-red-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Shield className="w-8 h-8 text-red-400" />
                      Fraud Detection & Security Analytics
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Security Metrics */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Security Performance
                        </h4>

                        <div className="space-y-6">
                          <div className="text-center p-6 bg-red-500/10 rounded-2xl border border-red-500/20">
                            <AlertTriangle className="w-12 h-12 text-red-400 mx-auto mb-4" />
                            <div className="text-4xl font-bold text-red-400 mb-2">
                              {qrData.fraudDetection.totalCounterfeits}
                            </div>
                            <div className="text-slate-400 text-lg">
                              Total Counterfeits Detected
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-4 bg-green-500/10 rounded-xl">
                              <div className="text-2xl font-bold text-green-400 mb-1">
                                {qrData.fraudDetection.detectionRate}
                              </div>
                              <div className="text-slate-400 text-sm">
                                Detection Rate
                              </div>
                            </div>
                            <div className="text-center p-4 bg-blue-500/10 rounded-xl">
                              <div className="text-2xl font-bold text-blue-400 mb-1">
                                {realTimeData.authenticProducts.toLocaleString()}
                              </div>
                              <div className="text-slate-400 text-sm">
                                Authentic Products
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="text-lg font-semibold text-white mb-4">
                              Prevention Actions
                            </h5>
                            <div className="space-y-3">
                              {qrData.fraudDetection.preventionActions.map(
                                (action, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center gap-3 p-3 bg-green-500/10 rounded-xl"
                                  >
                                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                                    <span className="text-slate-300">
                                      {action}
                                    </span>
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Fraud Types Analysis */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Common Fraud Types
                        </h4>

                        <div className="space-y-4">
                          {qrData.fraudDetection.commonFraudTypes.map(
                            (fraud, index) => (
                              <motion.div
                                key={fraud.type}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className={`p-6 rounded-2xl border ${
                                  fraud.severity === "Critical"
                                    ? "bg-red-500/10 border-red-500/20"
                                    : fraud.severity === "High"
                                    ? "bg-orange-500/10 border-orange-500/20"
                                    : "bg-yellow-500/10 border-yellow-500/20"
                                }`}
                              >
                                <div className="flex justify-between items-start mb-4">
                                  <h5 className="text-lg font-bold text-white">
                                    {fraud.type}
                                  </h5>
                                  <span
                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                      fraud.severity === "Critical"
                                        ? "bg-red-500/20 text-red-400"
                                        : fraud.severity === "High"
                                        ? "bg-orange-500/20 text-orange-400"
                                        : "bg-yellow-500/20 text-yellow-400"
                                    }`}
                                  >
                                    {fraud.severity}
                                  </span>
                                </div>

                                <div className="flex justify-between items-center">
                                  <span className="text-slate-300">
                                    Instances Detected:
                                  </span>
                                  <span
                                    className={`text-2xl font-bold ${
                                      fraud.severity === "Critical"
                                        ? "text-red-400"
                                        : fraud.severity === "High"
                                        ? "text-orange-400"
                                        : "text-yellow-400"
                                    }`}
                                  >
                                    {fraud.instances}
                                  </span>
                                </div>
                              </motion.div>
                            )
                          )}
                        </div>

                        {/* Reporting Mechanism */}
                        <div className="mt-6 p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                          <h5 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
                            <Database className="w-5 h-5" />
                            Automated Reporting
                          </h5>
                          <p className="text-slate-300">
                            {qrData.fraudDetection.reportingMechanism}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Security Features */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {[
                      {
                        title: "Blockchain Verification",
                        description:
                          "Every scan is verified against immutable blockchain records",
                        icon: <Database className="w-8 h-8 text-purple-400" />,
                        features: [
                          "Smart contract validation",
                          "Immutable records",
                          "Real-time verification",
                        ],
                        color: "purple",
                      },
                      {
                        title: "AI-Powered Detection",
                        description:
                          "Machine learning algorithms detect sophisticated fraud patterns",
                        icon: <Eye className="w-8 h-8 text-cyan-400" />,
                        features: [
                          "Pattern recognition",
                          "Anomaly detection",
                          "Predictive analytics",
                        ],
                        color: "cyan",
                      },
                      {
                        title: "Zero-Knowledge Proofs",
                        description:
                          "Privacy-preserving verification using advanced cryptography",
                        icon: <Shield className="w-8 h-8 text-emerald-400" />,
                        features: [
                          "ZKP-based authentication",
                          "Privacy protection",
                          "Secure data sharing",
                        ],
                        color: "emerald",
                      },
                    ].map((feature, index) => (
                      <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`p-6 rounded-2xl border-2 bg-gradient-to-br from-slate-800/80 to-${feature.color}-900/20 border-${feature.color}-500/30 hover:border-${feature.color}-400/50 shadow-xl hover:shadow-${feature.color}-500/20 transition-all duration-500`}
                      >
                        <div className="flex items-center gap-4 mb-4">
                          {feature.icon}
                          <h5 className="text-xl font-bold text-white">
                            {feature.title}
                          </h5>
                        </div>
                        <p className="text-slate-300 mb-4">
                          {feature.description}
                        </p>
                        <div className="space-y-2">
                          {feature.features.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-2 text-sm text-slate-300"
                            >
                              <div
                                className={`w-2 h-2 rounded-full bg-${feature.color}-400`}
                              />
                              {item}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeView === "technology" && (
                <motion.div
                  key="technology"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Tech Stack Overview */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-indigo-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-indigo-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Server className="w-8 h-8 text-indigo-400" />
                      Technology Stack
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                      {[
                        {
                          title: "Blockchain",
                          description:
                            "Decentralized ledger for immutable product records",
                          icon: (
                            <Database className="w-8 h-8 text-purple-400" />
                          ),
                          technologies: [
                            "Ethereum Smart Contracts",
                            "IPFS Storage",
                            "Polygon Layer 2",
                          ],
                          color: "purple",
                        },
                        {
                          title: "AI/ML",
                          description:
                            "Advanced algorithms for fraud detection and quality assessment",
                          icon: (
                            <Microscope className="w-8 h-8 text-cyan-400" />
                          ),
                          technologies: [
                            "TensorFlow",
                            "Deep Learning Models",
                            "Anomaly Detection",
                          ],
                          color: "cyan",
                        },
                        {
                          title: "Web & Mobile",
                          description:
                            "Cross-platform scanning with real-time updates",
                          icon: (
                            <Smartphone className="w-8 h-8 text-emerald-400" />
                          ),
                          technologies: [
                            "React/Next.js",
                            "React Native",
                            "WebRTC",
                          ],
                          color: "emerald",
                        },
                      ].map((tech, index) => (
                        <motion.div
                          key={tech.title}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className={`p-6 rounded-2xl border-2 bg-gradient-to-br from-slate-800/80 to-${tech.color}-900/20 border-${tech.color}-500/30 hover:border-${tech.color}-400/50 shadow-xl hover:shadow-${tech.color}-500/20 transition-all duration-500`}
                        >
                          <div className="flex items-center gap-4 mb-4">
                            {tech.icon}
                            <h5 className="text-xl font-bold text-white">
                              {tech.title}
                            </h5>
                          </div>
                          <p className="text-slate-300 mb-4">
                            {tech.description}
                          </p>
                          <div className="space-y-2">
                            {tech.technologies.map((item, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-2 text-sm text-slate-300"
                              >
                                <div
                                  className={`w-2 h-2 rounded-full bg-${tech.color}-400`}
                                />
                                {item}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* System Architecture */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                    <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Layers className="w-6 h-6 text-blue-400" />
                      System Architecture
                    </h4>
                    <div className="relative h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={qrData.technologyMetrics.performance}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                            opacity={0.3}
                          />
                          <XAxis dataKey="month" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend />
                          <Line
                            type="monotone"
                            dataKey="throughput"
                            name="System Throughput (scans/s)"
                            stroke="#6366F1"
                            strokeWidth={3}
                          />
                          <Line
                            type="monotone"
                            dataKey="latency"
                            name="Latency (ms)"
                            stroke="#10B981"
                            strokeWidth={3}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Floating Action Buttons */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed bottom-8 right-8 flex flex-col gap-4 z-50"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={startCamera}
            className="p-4 bg-indigo-600 rounded-full shadow-lg shadow-indigo-500/50"
          >
            <Camera className="w-6 h-6 text-white" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => fileInputRef.current?.click()}
            className="p-4 bg-purple-600 rounded-full shadow-lg shadow-purple-500/50"
          >
            <Upload className="w-6 h-6 text-white" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={simulateScan}
            className="p-4 bg-cyan-600 rounded-full shadow-lg shadow-cyan-500/50"
          >
            <Eye className="w-6 h-6 text-white" />
          </motion.button>
        </motion.div>

        {/* Floating Orb Animation */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <Orb
            color="#6366F1"
            size={120}
            opacity={0.3}
            blur={20}
            speed={0.5}
            initialX={0.2}
            initialY={0.8}
          />
          <Orb
            color="#8B5CF6"
            size={80}
            opacity={0.2}
            blur={15}
            speed={0.3}
            initialX={0.8}
            initialY={0.3}
          />
          <Orb
            color="#10B981"
            size={100}
            opacity={0.25}
            blur={18}
            speed={0.4}
            initialX={0.5}
            initialY={0.5}
          />
        </div>
      </div>
    </Layout>
  );
};

export default QRScannerPage;
