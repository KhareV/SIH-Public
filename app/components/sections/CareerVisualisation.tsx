"use client";
import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Leaf,
  TreePine,
  Flower2,
  Sparkles,
  FlaskConical,
  Shield,
  MapPin,
  Calendar,
  QrCode,
  User,
  Zap,
  Eye,
  Database,
  CheckCircle2,
  Clock,
  Award,
  Globe,
  Truck,
} from "lucide-react";

export default function CareerVisualisation() {
  const [activeTab, setActiveTab] = useState(0);
  const [purityLevel, setPurityLevel] = useState(94.7);
  const [authenticityScore, setAuthenticityScore] = useState(98.2);
  const [blockchainNodes, setBlockchainNodes] = useState(247);
  const sectionRef = useRef<HTMLDivElement>(null);

  const currentDateTime = "2025-09-10 20:22:33";
  const currentUser = "vkhare2909";

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 80 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [-100, 100], [8, -8]);
  const rotateY = useTransform(smoothMouseX, [-100, 100], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    }
  };

  // Simulated real-time botanical data
  useEffect(() => {
    const interval = setInterval(() => {
      setPurityLevel(92 + Math.sin(Date.now() / 4000) * 3 + Math.random() * 2);
      setAuthenticityScore(
        96 + Math.sin(Date.now() / 3500) * 2 + Math.random() * 1.5
      );
      setBlockchainNodes((prev) =>
        Math.max(200, Math.min(300, prev + (Math.random() - 0.5) * 10))
      );
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const tabItems = [
    {
      id: "herb-authentication",
      title: "Herb Authentication",
      icon: <Leaf className="mr-2 h-4 w-4" />,
      description:
        "Advanced AI algorithms verify Ayurvedic herb authenticity through botanical fingerprinting, chemical analysis, and blockchain validation for complete purity assurance.",
      features: [
        "Botanical DNA fingerprinting",
        "Chemical compound analysis",
        "Geographic origin verification",
        "Blockchain authenticity proof",
      ],
      gradientColors: "from-emerald-600 to-green-500",
      gradientId: "herb-gradient",
    },
    {
      id: "quality-assessment",
      title: "Quality Assessment",
      icon: <FlaskConical className="mr-2 h-4 w-4" />,
      description:
        "Comprehensive quality evaluation using traditional Ayurvedic parameters combined with modern analytical techniques for optimal herb potency and safety verification.",
      features: [
        "Potency level analysis",
        "Contamination screening",
        "Age and freshness testing",
        "Traditional quality markers",
      ],
      gradientColors: "from-purple-600 to-violet-500",
      gradientId: "quality-gradient",
    },
    {
      id: "supply-chain-tracking",
      title: "Supply Chain Tracking",
      icon: <Truck className="mr-2 h-4 w-4" />,
      description:
        "Complete blockchain-powered traceability from seed to shelf, ensuring transparency and authenticity throughout the entire Ayurvedic herb supply chain journey.",
      features: [
        "Farm-to-pharmacy tracking",
        "Real-time location updates",
        "Temperature monitoring",
        "Handling verification",
      ],
      gradientColors: "from-amber-600 to-orange-500",
      gradientId: "supply-gradient",
    },
  ];

  const getQualityCategory = (score: number) => {
    if (score >= 95)
      return {
        label: "Premium Grade",
        color: "text-emerald-400",
        bg: "bg-emerald-500/20",
        border: "border-emerald-500/40",
      };
    if (score >= 85)
      return {
        label: "High Quality",
        color: "text-blue-400",
        bg: "bg-blue-500/20",
        border: "border-blue-500/40",
      };
    if (score >= 70)
      return {
        label: "Standard Grade",
        color: "text-amber-400",
        bg: "bg-amber-500/20",
        border: "border-amber-500/40",
      };
    return {
      label: "Below Standard",
      color: "text-red-400",
      bg: "bg-red-500/20",
      border: "border-red-500/40",
    };
  };

  const currentQuality = getQualityCategory(purityLevel);

  return (
    <>
      <style jsx>{`
        @keyframes mandalaRotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes botanicalFlow {
          0%,
          100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-20px) translateX(10px) rotate(90deg);
          }
          50% {
            transform: translateY(-15px) translateX(0px) rotate(180deg);
          }
          75% {
            transform: translateY(-25px) translateX(-10px) rotate(270deg);
          }
        }

        .botanical-particle {
          animation: botanicalFlow 8s ease-in-out infinite;
        }

        .mandala-rotate {
          animation: mandalaRotate 25s linear infinite;
        }
      `}</style>

      <section
        ref={sectionRef}
        id="career-visualization"
        className="py-32 relative overflow-hidden min-h-screen bg-slate-900"
        onMouseMove={handleMouseMove}
      >
        {/* Sacred Botanical Grid Background */}
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-slate-900 to-amber-950" />
          <svg width="100%" height="100%" className="absolute inset-0">
            <defs>
              <pattern
                id="botanical-pattern"
                x="0"
                y="0"
                width="80"
                height="80"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M40,20 L40,60 M20,40 L60,40"
                  stroke="#10B981"
                  strokeWidth="1"
                  opacity="0.3"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="12"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="0.8"
                  opacity="0.4"
                />
                <path
                  d="M30,30 Q40,25 50,30 Q45,40 40,50 Q35,40 30,30"
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="0.6"
                  opacity="0.3"
                />
              </pattern>
            </defs>
            <rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              fill="url(#botanical-pattern)"
            />
          </svg>
        </div>

        {/* Floating Botanical Particles */}
        <div className="absolute inset-0 z-10">
          {[...Array(18)].map((_, i) => (
            <div
              key={i}
              className="absolute botanical-particle opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
              }}
            >
              {i % 6 === 0 && <Leaf className="w-6 h-6 text-emerald-400" />}
              {i % 6 === 1 && <TreePine className="w-5 h-5 text-green-500" />}
              {i % 6 === 2 && <Flower2 className="w-4 h-4 text-amber-400" />}
              {i % 6 === 3 && <Sparkles className="w-4 h-4 text-purple-400" />}
              {i % 6 === 4 && (
                <FlaskConical className="w-4 h-4 text-blue-400" />
              )}
              {i % 6 === 5 && <Shield className="w-3 h-3 text-cyan-400" />}
            </div>
          ))}
        </div>

        {/* Sacred geometry background elements */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 opacity-5 pointer-events-none z-0">
          <div
            className="w-full h-full border-4 border-emerald-400 rounded-full mandala-rotate"
            style={{
              background: `
                conic-gradient(from 0deg, transparent, rgba(16, 185, 129, 0.1), transparent),
                conic-gradient(from 120deg, transparent, rgba(245, 158, 11, 0.1), transparent),
                conic-gradient(from 240deg, transparent, rgba(168, 85, 247, 0.1), transparent)
              `,
            }}
          />
        </div>

        <div className="container mx-auto px-6 relative z-20">
          {/* Enhanced Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-20"
          >
            {/* Ministry Status Bar */}
            <div className="inline-flex items-center text-sm text-slate-400 bg-gradient-to-r from-slate-900/60 via-emerald-900/20 to-slate-900/60 backdrop-blur-xl border-2 border-emerald-500/30 px-8 py-4 rounded-2xl mb-8 shadow-lg shadow-emerald-500/10">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full animate-pulse"></div>
                  <span className="font-semibold">System Status: Live</span>
                </div>
                <span className="mx-2 text-emerald-600">•</span>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span className="text-amber-400 font-mono">
                    {currentDateTime}
                  </span>
                </div>
                <span className="mx-2 text-emerald-600">•</span>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">
                    {currentUser}
                  </span>
                </div>
              </div>
            </div>

            {/* Ministry Badge */}
            <motion.span
              className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 uppercase tracking-wider block mb-4"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                backgroundSize: "300% 300%",
              }}
            >
              Ministry of AYUSH • Blockchain Verification Platform
            </motion.span>

            {/* Main Headline */}
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mt-6 mb-8 leading-tight">
              <span className="bg-gradient-to-r from-slate-200 via-white to-slate-200 bg-clip-text text-transparent block mb-2">
                Ayurvedic Herb Quality
              </span>
              <span className="bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 bg-clip-text text-transparent">
                Verification Engine
              </span>
            </h2>

            <p className="text-slate-400 max-w-4xl mx-auto text-xl leading-relaxed">
              Revolutionary blockchain-powered platform that combines
              traditional Ayurvedic wisdom with cutting-edge AI technology to
              ensure{" "}
              <span className="text-emerald-400 font-semibold">
                complete herb authenticity
              </span>
              ,
              <span className="text-amber-400 font-semibold">
                {" "}
                purity verification
              </span>
              , and
              <span className="text-purple-400 font-semibold">
                {" "}
                supply chain transparency
              </span>{" "}
              from sacred soil to healing formulation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="order-2 lg:order-1"
            >
              {/* Enhanced Ayurvedic Tabs */}
              <div className="bg-gradient-to-r from-emerald-900/50 via-slate-800/60 to-amber-900/50 backdrop-blur-xl border-2 border-emerald-500/30 p-2 rounded-3xl mb-10 shadow-2xl shadow-emerald-500/10">
                <div className="flex flex-col lg:flex-row">
                  {tabItems.map((tab, index) => (
                    <button
                      key={tab.id}
                      className={`flex-1 py-5 px-6 text-sm font-bold transition-all duration-600 relative overflow-hidden rounded-2xl ${
                        activeTab === index
                          ? "text-white shadow-xl"
                          : "text-slate-400 hover:text-emerald-300 hover:bg-emerald-500/10"
                      }`}
                      onClick={() => setActiveTab(index)}
                    >
                      {activeTab === index && (
                        <>
                          <motion.div
                            layoutId="activeTabBg"
                            className={`absolute inset-0 bg-gradient-to-r ${tab.gradientColors} opacity-25 rounded-2xl`}
                            transition={{
                              type: "spring",
                              duration: 0.8,
                              bounce: 0.2,
                            }}
                          />
                          <motion.div
                            layoutId="activeTabBorder"
                            className={`absolute inset-0 border-2 bg-gradient-to-r ${tab.gradientColors} opacity-50 rounded-2xl`}
                            style={{
                              background: `linear-gradient(135deg, transparent, rgba(16, 185, 129, 0.2), transparent)`,
                            }}
                            transition={{
                              type: "spring",
                              duration: 0.8,
                              bounce: 0.2,
                            }}
                          />
                        </>
                      )}
                      <span className="relative z-10 flex items-center justify-center">
                        {tab.icon}
                        <span className="hidden lg:inline">{tab.title}</span>
                        <span className="lg:hidden">
                          {tab.title.split(" ")[0]}
                        </span>
                      </span>
                      {activeTab === index && (
                        <motion.div
                          className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full animate-pulse"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3 }}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Enhanced Tab Content */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                key={activeTab}
                className="space-y-10"
              >
                <div>
                  <h3
                    className={`text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r ${tabItems[activeTab].gradientColors} bg-clip-text text-transparent leading-tight`}
                  >
                    {tabItems[activeTab].title}
                  </h3>

                  <p className="text-slate-300 text-xl leading-relaxed">
                    {tabItems[activeTab].description}
                  </p>
                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {tabItems[activeTab].features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.15 }}
                      className="flex items-center p-5 bg-gradient-to-r from-slate-800/40 via-emerald-900/20 to-slate-800/40 rounded-2xl border border-emerald-500/20 backdrop-blur-sm hover:bg-gradient-to-r hover:from-slate-800/60 hover:via-emerald-900/30 hover:to-slate-800/60 hover:border-emerald-500/40 transition-all duration-300 group"
                    >
                      <div
                        className={`w-3 h-3 rounded-full bg-gradient-to-r ${tabItems[activeTab].gradientColors} mr-4 group-hover:scale-110 transition-transform`}
                      />
                      <span className="text-slate-300 font-medium group-hover:text-white transition-colors">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-6 pt-6">
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      y: -3,
                      boxShadow: "0 15px 40px rgba(16, 185, 129, 0.3)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-10 py-5 bg-gradient-to-r ${tabItems[activeTab].gradientColors} text-white font-bold rounded-2xl shadow-xl transition-all duration-400 flex items-center justify-center relative overflow-hidden group`}
                  >
                    <div className="flex items-center gap-3 relative z-10">
                      <FlaskConical className="w-6 h-6" />
                      Verify Herb Quality
                      <Sparkles className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-10 py-5 bg-gradient-to-r from-slate-800/60 via-emerald-800/20 to-slate-800/60 hover:from-slate-700/70 hover:via-emerald-700/30 hover:to-slate-700/70 text-white font-bold rounded-2xl transition-all duration-400 flex items-center justify-center border-2 border-emerald-500/30 hover:border-emerald-500/50 backdrop-blur-sm"
                  >
                    <Eye className="mr-3 w-6 h-6" />
                    View Analysis Report
                  </motion.button>
                </div>

                {/* Compliance Footer */}
                <div className="text-xs text-slate-500 pt-8 border-t border-emerald-800/30">
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-emerald-400" />
                      <span>Ministry of AYUSH Certified</span>
                    </div>
                    <span className="text-emerald-600">•</span>
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-blue-400" />
                      <span>Blockchain Immutable Records</span>
                    </div>
                    <span className="text-emerald-600">•</span>
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-purple-400" />
                      <span>International Standards Compliant</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Enhanced 3D Visualization Panel */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="order-1 lg:order-2"
            >
              <motion.div
                style={{ rotateX, rotateY, perspective: 1500 }}
                className="h-[600px] bg-gradient-to-br from-emerald-900/90 via-slate-800/60 to-amber-900/90 backdrop-blur-xl border-2 border-emerald-500/30 rounded-3xl overflow-hidden relative shadow-2xl shadow-emerald-500/20"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent z-10" />

                {/* Herb Authentication View */}
                {activeTab === 0 && (
                  <div className="absolute inset-0 z-20 p-8">
                    <div className="h-full flex flex-col">
                      {/* Header */}
                      <div className="bg-gradient-to-r from-emerald-900/90 via-slate-900/80 to-emerald-800/90 backdrop-blur-sm rounded-2xl p-6 border-2 border-emerald-600/40 mb-6">
                        <div className="flex justify-between items-center mb-6">
                          <div className="text-emerald-300 text-xl font-bold flex items-center gap-3">
                            <Leaf className="w-6 h-6" />
                            Herb Authentication Dashboard
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                            <span className="text-sm text-emerald-400 font-medium">
                              Verifying
                            </span>
                          </div>
                        </div>

                        {/* Herb Sample Display */}
                        <div className="text-center mb-8">
                          <motion.div
                            className={`inline-flex items-center justify-center w-32 h-32 rounded-full border-4 ${currentQuality.bg} ${currentQuality.border} mb-4 relative`}
                            animate={{
                              scale: [1, 1.05, 1],
                              borderColor:
                                purityLevel >= 95
                                  ? "#10B981"
                                  : purityLevel >= 85
                                  ? "#3B82F6"
                                  : purityLevel >= 70
                                  ? "#F59E0B"
                                  : "#EF4444",
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <TreePine
                              className={`w-12 h-12 ${currentQuality.color}`}
                            />
                            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full flex items-center justify-center">
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            </div>
                          </motion.div>

                          <div className="space-y-2">
                            <div
                              className={`text-lg font-bold ${currentQuality.color}`}
                            >
                              {currentQuality.label}
                            </div>
                            <div className="text-2xl font-bold text-white">
                              {Math.round(purityLevel * 10) / 10}% Pure
                            </div>
                            <div className="text-sm text-emerald-400 font-medium">
                              Ashwagandha Premium Grade
                            </div>
                          </div>
                        </div>

                        {/* Authenticity Metrics */}
                        <div className="grid grid-cols-3 gap-4">
                          <div className="bg-slate-800/60 p-4 rounded-2xl text-center border border-emerald-500/20">
                            <div className="text-emerald-400 text-xs mb-2 flex items-center justify-center gap-1">
                              <Database className="w-3 h-3" />
                              DNA Match
                            </div>
                            <div className="text-white text-lg font-bold">
                              {Math.round(authenticityScore * 10) / 10}%
                            </div>
                            <div className="text-emerald-400 text-xs">
                              Verified
                            </div>
                          </div>

                          <div className="bg-slate-800/60 p-4 rounded-2xl text-center border border-amber-500/20">
                            <div className="text-amber-400 text-xs mb-2">
                              Location
                            </div>
                            <div className="text-white text-lg font-bold">
                              Kerala
                            </div>
                            <div className="text-amber-400 text-xs">India</div>
                          </div>

                          <div className="bg-slate-800/60 p-4 rounded-2xl text-center border border-purple-500/20">
                            <div className="text-purple-400 text-xs mb-2">
                              Age
                            </div>
                            <div className="text-white text-lg font-bold">
                              6 mos
                            </div>
                            <div className="text-purple-400 text-xs">Fresh</div>
                          </div>
                        </div>
                      </div>

                      {/* Blockchain Verification */}
                      <div className="bg-gradient-to-r from-slate-900/80 via-blue-900/20 to-slate-900/80 backdrop-blur-sm rounded-2xl p-6 border-2 border-blue-600/30 flex-1">
                        <div className="text-blue-400 text-lg font-bold mb-4 flex items-center gap-3">
                          <Shield className="w-5 h-5" />
                          Blockchain Verification
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center gap-3 text-sm">
                            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                            <span className="text-slate-300">
                              Smart contract validation complete
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-sm">
                            <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce" />
                            <span className="text-slate-300">
                              {Math.round(blockchainNodes)} network nodes
                              verified
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-sm">
                            <div className="w-3 h-3 bg-amber-400 rounded-full" />
                            <span className="text-slate-300">
                              Transaction ID: 0xAYUR...7a8d
                            </span>
                          </div>
                        </div>

                        {/* QR Code */}
                        <div className="mt-6 text-center">
                          <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-800/60 rounded-2xl border-2 border-dashed border-blue-500/40">
                            <QrCode className="w-8 h-8 text-blue-400" />
                          </div>
                          <div className="text-xs text-slate-400 mt-2">
                            Scan for full traceability
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quality Assessment View */}
                {activeTab === 1 && (
                  <div className="absolute inset-0 z-20 p-8">
                    <div className="bg-gradient-to-br from-purple-900/90 via-slate-900/80 to-violet-800/90 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-600/40 h-full">
                      <div className="text-purple-400 text-xl font-bold mb-6 flex items-center gap-3">
                        <FlaskConical className="w-6 h-6" />
                        Quality Assessment Laboratory
                      </div>

                      {/* Quality Score */}
                      <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-28 h-28 rounded-full border-4 border-purple-500/50 bg-purple-500/20 mb-4">
                          <span className="text-3xl font-bold text-purple-300">
                            A+
                          </span>
                        </div>
                        <div className="text-purple-400 text-lg font-bold">
                          Premium Quality Grade
                        </div>
                      </div>

                      {/* Quality Parameters */}
                      <div className="space-y-4 mb-6">
                        <div className="text-sm text-slate-300 mb-3">
                          Quality Parameters Analysis
                        </div>
                        {[
                          {
                            name: "Active Compounds",
                            score: 96,
                            color: "bg-emerald-500",
                          },
                          {
                            name: "Purity Level",
                            score: Math.round(purityLevel),
                            color: "bg-blue-500",
                          },
                          {
                            name: "Contamination Screen",
                            score: 99,
                            color: "bg-purple-500",
                          },
                          {
                            name: "Traditional Markers",
                            score: 92,
                            color: "bg-amber-500",
                          },
                        ].map((param, i) => (
                          <div key={i} className="space-y-2">
                            <div className="flex justify-between text-sm text-slate-400">
                              <span>{param.name}</span>
                              <span>{param.score}%</span>
                            </div>
                            <div className="bg-slate-700 h-3 rounded-full overflow-hidden">
                              <motion.div
                                className={`h-full ${param.color} rounded-full`}
                                initial={{ width: 0 }}
                                animate={{ width: `${param.score}%` }}
                                transition={{ duration: 1.5, delay: i * 0.3 }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Lab Certification */}
                      <div className="bg-slate-800/50 rounded-2xl p-4 border border-purple-500/20">
                        <div className="flex items-center gap-3 mb-2">
                          <Award className="w-5 h-5 text-purple-400" />
                          <span className="text-purple-300 font-bold">
                            AYUSH Lab Certified
                          </span>
                        </div>
                        <div className="text-xs text-slate-400">
                          Certificate ID: LAB-2025-AYR-8492
                        </div>
                        <div className="text-xs text-slate-400">
                          Valid until: 2026-09-08
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Supply Chain Tracking View */}
                {activeTab === 2 && (
                  <div className="absolute inset-0 z-20 p-8">
                    <div className="bg-gradient-to-br from-amber-900/90 via-slate-900/80 to-orange-800/90 backdrop-blur-sm rounded-2xl p-6 border-2 border-amber-600/40 h-full">
                      <div className="text-amber-400 text-xl font-bold mb-6 flex items-center gap-3">
                        <Truck className="w-6 h-6" />
                        Supply Chain Tracking
                      </div>

                      {/* Journey Timeline */}
                      <div className="space-y-4 mb-6">
                        <div className="text-sm text-slate-300 mb-4">
                          Herb Journey Timeline
                        </div>

                        {[
                          {
                            status: "Harvested",
                            location: "Organic Farm, Kerala",
                            time: "2025-08-15 06:30",
                            icon: <Leaf className="w-4 h-4" />,
                            color: "text-emerald-400",
                            bg: "bg-emerald-500/20",
                          },
                          {
                            status: "Quality Tested",
                            location: "AYUSH Lab, Kochi",
                            time: "2025-08-16 14:20",
                            icon: <FlaskConical className="w-4 h-4" />,
                            color: "text-purple-400",
                            bg: "bg-purple-500/20",
                          },
                          {
                            status: "In Transit",
                            location: "Distribution Hub",
                            time: "2025-09-05 09:15",
                            icon: <Truck className="w-4 h-4" />,
                            color: "text-amber-400",
                            bg: "bg-amber-500/20",
                          },
                          {
                            status: "Delivered",
                            location: "Pharmacy Network",
                            time: "2025-09-08 11:45",
                            icon: <CheckCircle2 className="w-4 h-4" />,
                            color: "text-blue-400",
                            bg: "bg-blue-500/20",
                          },
                        ].map((step, i) => (
                          <div
                            key={i}
                            className={`flex items-center gap-4 p-4 rounded-2xl border ${
                              i === 3
                                ? "border-blue-500/40 bg-blue-500/10"
                                : "border-slate-700/30 bg-slate-800/30"
                            }`}
                          >
                            <div
                              className={`p-2 rounded-full ${step.bg} ${step.color}`}
                            >
                              {step.icon}
                            </div>
                            <div className="flex-1">
                              <div
                                className={`font-bold ${step.color} text-sm`}
                              >
                                {step.status}
                              </div>
                              <div className="text-slate-400 text-xs">
                                {step.location}
                              </div>
                              <div className="text-slate-500 text-xs">
                                {step.time}
                              </div>
                            </div>
                            {i === 3 && (
                              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Real-time Stats */}
                      <div className="bg-slate-800/50 rounded-2xl p-4 border border-amber-500/20">
                        <div className="text-amber-300 font-bold text-sm mb-3 flex items-center gap-2">
                          <Globe className="w-4 h-4" />
                          Live Network Stats
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center">
                            <div className="text-white text-lg font-bold">
                              {Math.round(blockchainNodes)}
                            </div>
                            <div className="text-xs text-amber-400">
                              Active Nodes
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-white text-lg font-bold">
                              2.3s
                            </div>
                            <div className="text-xs text-amber-400">
                              Avg Response
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Enhanced Sacred Botanical Lighting */}
        <div
          className="absolute -z-10 bottom-0 left-0 w-full h-[800px] pointer-events-none"
          style={{
            background: `
              radial-gradient(circle at 15% 60%, rgba(16, 185, 129, 0.2) 0%, transparent 50%),
              radial-gradient(circle at 85% 40%, rgba(245, 158, 11, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 50% 90%, rgba(168, 85, 247, 0.12) 0%, transparent 60%),
              radial-gradient(circle at 30% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 40%)
            `,
          }}
        />
      </section>
    </>
  );
}
