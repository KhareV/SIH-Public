"use client";
import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Leaf,
  TreePine,
  Flower2,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Clock,
  Shield,
  FlaskConical,
  User,
  Calendar,
  Bell,
  RefreshCw,
  Search,
  Filter,
  Download,
  Eye,
  ChevronDown,
  ChevronUp,
  MapPin,
  Target,
  Award,
  Database,
  FileText,
  CheckCircle2,
  QrCode,
  Globe,
  Sun,
  Moon,
  Mountain,
  Droplets,
  Thermometer,
  Wind,
} from "lucide-react";
import Layout from "../components/layout/Layout";

// Type definitions
interface HerbBatch {
  id: string;
  herbName: string;
  scientificName: string;
  batchAge: number;
  cultivationType: string;
  partUsed: string;
  primarySource: string;
  purityScore: number;
  purityLevel: string;
  qualityTrend: string;
  lastTested: string;
  nextHarvest: string;
  alerts: number;
  botanicalProfile: {
    [key: string]: number | string | undefined;
  };
  certifications: string[];
  blockchainMetrics: {
    transactionHash: string;
    blockHeight: number;
    confirmations: number;
    smartContractAddress: string;
  };
  recentAnalysis: {
    [key: string]: string;
  };
  traceabilityRisk: number;
  carbonFootprint: string;
  location: string;
  qualityOfficer: string;
  farmLocation: {
    coordinates: string;
    elevation: string;
    soilType: string;
    climateZone: string;
  };
  harvestData: {
    harvestDate: string;
    moonPhase: string;
    harvestMethod: string;
    dryingProcess: string;
  };
}

interface RealTimeData {
  totalHerbBatches: number;
  premiumGradeBatches: number;
  criticalQualityAlerts: number;
  activeProcessing: number;
  systemLoad: number;
  networkUptime: string;
  avgPurityScore: number;
  qualityTestsToday: number;
  blockchainNodes: number;
  authenticityRate: number;
  carbonNeutralBatches: number;
  sacredSourceBatches: number;
}

// Enhanced Botanical Icons mapping
const PurityIcons = {
  premium: <Sparkles className="w-6 h-6 text-emerald-400" />,
  high: <TrendingUp className="w-6 h-6 text-blue-400" />,
  standard: <TreePine className="w-6 h-6 text-amber-400" />,
  testing: <FlaskConical className="w-6 h-6 text-purple-400" />,
  excellent: <CheckCircle2 className="w-6 h-6 text-emerald-400" />,
  stable: <Leaf className="w-6 h-6 text-green-400" />,
  improving: <TrendingUp className="w-6 h-6 text-emerald-400" />,
};

const getPurityColor = (purityLevel: string) => {
  const colors = {
    premium: "#10B981",
    high: "#3B82F6",
    standard: "#F59E0B",
    testing: "#8B5CF6",
  };
  return colors[purityLevel as keyof typeof colors] || colors.high;
};

const getTrendColor = (trend: string) => {
  const colors = {
    excellent: "#10B981",
    stable: "#3B82F6",
    improving: "#F59E0B",
    declining: "#EF4444",
  };
  return colors[trend as keyof typeof colors] || colors.stable;
};

const HerbBatchCard = ({
  herbBatch,
  index,
  onSelect,
  isSelected,
}: {
  herbBatch: HerbBatch;
  index: number;
  onSelect: (batch: HerbBatch) => void;
  isSelected: boolean;
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        type: "spring",
        bounce: 0.3,
      }}
      onClick={() => onSelect(herbBatch)}
      className={`p-8 rounded-3xl border-2 cursor-pointer transition-all duration-500 shadow-2xl relative overflow-hidden ${
        isSelected
          ? "bg-gradient-to-br from-emerald-600/30 via-slate-800/60 to-emerald-600/30 border-emerald-500/60 shadow-emerald-500/40"
          : "bg-gradient-to-br from-slate-800/90 via-emerald-900/20 to-slate-800/90 border-emerald-700/40 hover:border-emerald-600/70 hover:shadow-emerald-500/20"
      }`}
    >
      {/* Sacred geometry background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
          />
          <path
            d="M50,5 L55,25 L50,45 L45,25 Z M50,55 L55,75 L50,95 L45,75 Z M5,50 L25,55 L45,50 L25,45 Z M55,50 L75,55 L95,50 L75,45 Z"
            fill="currentColor"
            opacity="0.1"
          />
        </svg>
      </div>

      {/* Header Section */}
      <div className="flex items-start justify-between mb-6 relative z-10">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-4">
            <motion.div
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Leaf className="w-8 h-8 text-emerald-400 fill-current transform rotate-12" />
            </motion.div>
            <div>
              <h4 className="font-bold text-white text-2xl mb-1">
                {herbBatch.herbName}
              </h4>
              <p className="text-emerald-300 text-lg italic">
                {herbBatch.scientificName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div
              className="px-4 py-2 rounded-2xl text-lg font-bold flex items-center gap-3 border-2"
              style={{
                backgroundColor: `${getPurityColor(herbBatch.purityLevel)}20`,
                color: getPurityColor(herbBatch.purityLevel),
                borderColor: `${getPurityColor(herbBatch.purityLevel)}40`,
              }}
            >
              {PurityIcons[herbBatch.purityLevel as keyof typeof PurityIcons]}
              {herbBatch.purityLevel.toUpperCase()}
            </div>

            <div
              className="px-4 py-2 rounded-2xl text-sm font-bold flex items-center gap-2"
              style={{
                backgroundColor: `${getTrendColor(herbBatch.qualityTrend)}15`,
                color: getTrendColor(herbBatch.qualityTrend),
              }}
            >
              {herbBatch.qualityTrend === "excellent" && (
                <CheckCircle2 className="w-4 h-4" />
              )}
              {herbBatch.qualityTrend === "improving" && (
                <TrendingUp className="w-4 h-4" />
              )}
              {herbBatch.qualityTrend === "stable" && (
                <TreePine className="w-4 h-4" />
              )}
              {herbBatch.qualityTrend.charAt(0).toUpperCase() +
                herbBatch.qualityTrend.slice(1)}
            </div>

            {herbBatch.alerts > 0 && (
              <div className="bg-amber-500/20 text-amber-400 px-3 py-2 rounded-2xl text-sm font-bold flex items-center gap-2 border border-amber-500/30">
                <Bell className="w-4 h-4 animate-bounce" />
                {herbBatch.alerts} Alert{herbBatch.alerts > 1 ? "s" : ""}
              </div>
            )}
          </div>
        </div>

        {/* Blockchain Badge */}
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="p-3 bg-blue-500/20 rounded-2xl border-2 border-blue-500/30"
          >
            <QrCode className="w-6 h-6 text-blue-400" />
          </motion.div>
          <div className="text-right">
            <div className="text-xs text-slate-400">Batch ID</div>
            <div className="text-white font-mono font-bold">{herbBatch.id}</div>
          </div>
        </div>
      </div>

      {/* Purity Score Display */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-gradient-to-br from-emerald-800/50 via-slate-800/40 to-emerald-700/50 rounded-2xl p-6 border-2 border-emerald-500/30">
          <div className="flex items-center gap-3 mb-3">
            <Target className="w-6 h-6 text-emerald-400" />
            <span className="text-emerald-300 font-bold text-lg">
              Purity Score
            </span>
          </div>
          <div
            className="text-3xl font-bold mb-2"
            style={{ color: getPurityColor(herbBatch.purityLevel) }}
          >
            {herbBatch.purityScore}%
          </div>
          <div className="text-xs text-emerald-400">Blockchain Verified</div>
        </div>

        <div className="bg-gradient-to-br from-blue-800/50 via-slate-800/40 to-cyan-700/50 rounded-2xl p-6 border-2 border-blue-500/30">
          <div className="flex items-center gap-3 mb-3">
            <Shield className="w-6 h-6 text-blue-400" />
            <span className="text-blue-300 font-bold text-lg">Trace Risk</span>
          </div>
          <div className="text-3xl font-bold text-blue-400 mb-2">
            {herbBatch.traceabilityRisk}%
          </div>
          <div className="text-xs text-blue-400">Supply Chain</div>
        </div>

        <div className="bg-gradient-to-br from-purple-800/50 via-slate-800/40 to-violet-700/50 rounded-2xl p-6 border-2 border-purple-500/30">
          <div className="flex items-center gap-3 mb-3">
            <Award className="w-6 h-6 text-purple-400" />
            <span className="text-purple-300 font-bold text-lg">
              Certifications
            </span>
          </div>
          <div className="text-3xl font-bold text-purple-400 mb-2">
            {herbBatch.certifications.length}
          </div>
          <div className="text-xs text-purple-400">Active Certs</div>
        </div>
      </div>

      {/* Botanical Profile Summary */}
      <div className="grid grid-cols-2 gap-4 mb-6 text-lg">
        <div className="flex items-center gap-3">
          <Droplets className="w-5 h-5 text-blue-400" />
          <span className="text-slate-400">Moisture:</span>
          <span className="text-white font-bold">
            {herbBatch.botanicalProfile.moistureLevel}%
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Thermometer className="w-5 h-5 text-red-400" />
          <span className="text-slate-400">Ash Value:</span>
          <span className="text-white font-bold">
            {herbBatch.botanicalProfile.ashValue}%
          </span>
        </div>
        <div className="flex items-center gap-3">
          <FlaskConical className="w-5 h-5 text-purple-400" />
          <span className="text-slate-400">Active Compounds:</span>
          <span className="text-white font-bold">
            {Object.keys(herbBatch.botanicalProfile).length - 3} compounds
          </span>
        </div>
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-slate-400">Carbon Impact:</span>
          <span className="text-white font-bold">
            {herbBatch.carbonFootprint}
          </span>
        </div>
      </div>

      {/* Location & Officer Info */}
      <div className="flex justify-between items-center text-lg text-slate-400 border-t-2 border-emerald-700/30 pt-6 mb-6">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-amber-400" />
            <span>Tested: {herbBatch.lastTested}</span>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-green-400" />
            <span>Next: {herbBatch.nextHarvest}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-blue-400" />
          <span className="text-white font-bold text-lg">
            {herbBatch.location.split(",")[0]}
          </span>
        </div>
      </div>

      {/* Expand/Collapse Button */}
      <button
        className="w-full text-lg text-emerald-400 hover:text-emerald-300 transition-colors flex items-center justify-center gap-3 py-3 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30"
        onClick={(e) => {
          e.stopPropagation();
          setExpanded(!expanded);
        }}
      >
        {expanded ? (
          <>
            Hide Details <ChevronUp className="w-5 h-5" />
          </>
        ) : (
          <>
            Show Full Analysis <ChevronDown className="w-5 h-5" />
          </>
        )}
      </button>

      {/* Extended Details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8 pt-8 border-t-2 border-emerald-700/30 space-y-8"
          >
            {/* Primary Source */}
            <div>
              <h5 className="text-2xl font-bold text-emerald-300 mb-4 flex items-center gap-3">
                <TreePine className="w-6 h-6 text-emerald-400" />
                Sacred Source Story
              </h5>
              <p className="text-lg text-slate-400 leading-relaxed bg-slate-800/30 p-6 rounded-2xl border border-emerald-500/20">
                {herbBatch.primarySource}
              </p>
            </div>

            {/* Farm Location Details */}
            <div>
              <h5 className="text-2xl font-bold text-emerald-300 mb-4 flex items-center gap-3">
                <Globe className="w-6 h-6 text-blue-400" />
                Sacred Geography
              </h5>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/40 rounded-2xl p-5">
                  <div className="text-sm text-slate-400 mb-2">Coordinates</div>
                  <div className="text-white font-mono text-lg">
                    {herbBatch.farmLocation.coordinates}
                  </div>
                </div>
                <div className="bg-slate-800/40 rounded-2xl p-5">
                  <div className="text-sm text-slate-400 mb-2">Elevation</div>
                  <div className="text-white font-bold text-lg">
                    {herbBatch.farmLocation.elevation}
                  </div>
                </div>
                <div className="bg-slate-800/40 rounded-2xl p-5">
                  <div className="text-sm text-slate-400 mb-2">Soil Type</div>
                  <div className="text-white font-medium text-lg">
                    {herbBatch.farmLocation.soilType}
                  </div>
                </div>
                <div className="bg-slate-800/40 rounded-2xl p-5">
                  <div className="text-sm text-slate-400 mb-2">
                    Climate Zone
                  </div>
                  <div className="text-white font-medium text-lg">
                    {herbBatch.farmLocation.climateZone}
                  </div>
                </div>
              </div>
            </div>

            {/* Harvest Data */}
            <div>
              <h5 className="text-2xl font-bold text-emerald-300 mb-4 flex items-center gap-3">
                <Moon className="w-6 h-6 text-amber-400" />
                Sacred Harvest Details
              </h5>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 rounded-2xl p-5 border border-amber-500/30">
                  <div className="text-sm text-amber-400 mb-2">
                    Harvest Date
                  </div>
                  <div className="text-white font-bold text-lg">
                    {herbBatch.harvestData.harvestDate}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 rounded-2xl p-5 border border-purple-500/30">
                  <div className="text-sm text-purple-400 mb-2">Moon Phase</div>
                  <div className="text-white font-bold text-lg">
                    {herbBatch.harvestData.moonPhase}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl p-5 border border-green-500/30">
                  <div className="text-sm text-green-400 mb-2">
                    Harvest Method
                  </div>
                  <div className="text-white font-medium text-lg">
                    {herbBatch.harvestData.harvestMethod}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl p-5 border border-blue-500/30">
                  <div className="text-sm text-blue-400 mb-2">
                    Drying Process
                  </div>
                  <div className="text-white font-medium text-lg">
                    {herbBatch.harvestData.dryingProcess}
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Analysis */}
            <div>
              <h5 className="text-2xl font-bold text-emerald-300 mb-4 flex items-center gap-3">
                <FlaskConical className="w-6 h-6 text-purple-400" />
                Laboratory Analysis
              </h5>
              <div className="grid grid-cols-3 gap-4">
                {Object.entries(herbBatch.recentAnalysis).map(
                  ([key, value]) => (
                    <div
                      key={key}
                      className="flex flex-col bg-slate-800/50 rounded-2xl p-4 border border-purple-500/20"
                    >
                      <span className="text-slate-400 text-sm capitalize mb-2">
                        {key.replace(/([A-Z])/g, " $1").trim()}:
                      </span>
                      <span className="text-white font-bold text-xl">
                        {String(value)}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h5 className="text-2xl font-bold text-emerald-300 mb-4 flex items-center gap-3">
                <Award className="w-6 h-6 text-amber-400" />
                Sacred Certifications
              </h5>
              <div className="flex flex-wrap gap-3">
                {herbBatch.certifications.map((cert: string, index: number) => (
                  <motion.span
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="px-5 py-3 bg-gradient-to-r from-emerald-500/20 to-green-500/20 text-emerald-300 rounded-2xl text-lg border-2 border-emerald-500/30 font-bold"
                  >
                    {cert}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Blockchain Metrics */}
            <div>
              <h5 className="text-2xl font-bold text-emerald-300 mb-4 flex items-center gap-3">
                <Database className="w-6 h-6 text-cyan-400" />
                Blockchain Verification
              </h5>
              <div className="bg-gradient-to-br from-slate-800/60 to-blue-900/30 rounded-2xl p-6 border-2 border-blue-500/30">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm text-blue-400 mb-2">
                      Transaction Hash
                    </div>
                    <div className="text-white font-mono text-lg">
                      {herbBatch.blockchainMetrics.transactionHash}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-blue-400 mb-2">
                      Block Height
                    </div>
                    <div className="text-white font-bold text-lg">
                      {herbBatch.blockchainMetrics.blockHeight.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-blue-400 mb-2">
                      Confirmations
                    </div>
                    <div className="text-white font-bold text-lg">
                      {herbBatch.blockchainMetrics.confirmations}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-blue-400 mb-2">
                      Smart Contract
                    </div>
                    <div className="text-white font-mono text-lg">
                      {herbBatch.blockchainMetrics.smartContractAddress}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quality Officer */}
            <div>
              <h5 className="text-2xl font-bold text-emerald-300 mb-4 flex items-center gap-3">
                <User className="w-6 h-6 text-cyan-400" />
                Quality Assurance Officer
              </h5>
              <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 rounded-2xl p-6 border-2 border-cyan-500/30">
                <div className="text-white font-bold text-xl">
                  {herbBatch.qualityOfficer}
                </div>
                <div className="text-cyan-400 text-lg mt-2">
                  Certified Ayurvedic Quality Specialist
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const HerbBatchesDashboard = () => {
  const [herbBatchesData, setHerbBatchesData] = useState<any>(null);
  const [selectedBatch, setSelectedBatch] = useState<HerbBatch | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterLevel, setFilterLevel] = useState("all");
  const [sortBy, setSortBy] = useState("purityScore");
  const [realTimeData, setRealTimeData] = useState<RealTimeData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/api/herb-batches");
      const data = await res.json();
      setHerbBatchesData(data[0]);
      setSelectedBatch(data[0].herbBatches[0]);
      setRealTimeData(data[0].realTimeGardenData);
    };
    fetchData();
  }, []);

  // Real-time data updates
  useEffect(() => {
    if (!realTimeData) return;
    const interval = setInterval(() => {
      setRealTimeData((prev: RealTimeData | null) => {
        if (!prev) return null;
        return {
          ...prev,
          totalHerbBatches:
            prev.totalHerbBatches + Math.floor(Math.random() * 3),
          qualityTestsToday:
            prev.qualityTestsToday + (Math.random() > 0.7 ? 1 : 0),
          avgPurityScore: Math.max(
            90,
            Math.min(99, prev.avgPurityScore + (Math.random() - 0.5) * 0.5)
          ),
        };
      });
    }, 8000);

    return () => clearInterval(interval);
  }, [realTimeData]);

  // Filtered and sorted batches
  const processedBatches = useMemo(() => {
    if (!herbBatchesData) return [];
    let filtered = (
      herbBatchesData.herbBatches as unknown as HerbBatch[]
    ).filter(
      (batch: HerbBatch) =>
        batch.herbName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        batch.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (filterLevel !== "all") {
      filtered = filtered.filter(
        (batch: HerbBatch) => batch.purityLevel === filterLevel
      );
    }

    return filtered.sort((a: HerbBatch, b: HerbBatch) => {
      if (sortBy === "purityScore") return b.purityScore - a.purityScore;
      if (sortBy === "name") return a.herbName.localeCompare(b.herbName);
      if (sortBy === "age") return b.batchAge - a.batchAge;
      return 0;
    });
  }, [searchTerm, filterLevel, sortBy, herbBatchesData]);

  if (!herbBatchesData || !realTimeData || !selectedBatch) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 text-white flex items-center justify-center">
          <div className="text-2xl">Loading...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 text-white">
        {/* Enhanced Header */}
        <motion.header
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-emerald-900/95 via-slate-900/90 to-amber-900/95 backdrop-blur-xl border-b-2 border-emerald-700/30 p-8 shadow-2xl shadow-emerald-500/20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col xl:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <motion.div
                  animate={{ rotate: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <TreePine className="w-16 h-16 text-emerald-400" />
                </motion.div>
                <div>
                  <h1 className="text-5xl font-bold bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 bg-clip-text text-transparent">
                    Sacred Herb Batches
                  </h1>
                  <p className="text-2xl text-emerald-300 mt-2">
                    Botanical Blockchain Registry
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-lg">
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-amber-400" />
                      <span className="text-amber-400 font-mono">
                        {herbBatchesData.systemInfo.currentDateTime}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-5 h-5 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">
                        {herbBatchesData.systemInfo.currentUser}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Controls */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search
                      className="absolute left-4 top-4 text-emerald-400"
                      size={20}
                    />
                    <input
                      type="text"
                      placeholder="Search herbs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 pr-4 py-3 w-80 rounded-2xl border-2 border-emerald-600/50 bg-slate-800/90 text-white focus:outline-none focus:border-emerald-400 text-lg"
                    />
                  </div>

                  <select
                    value={filterLevel}
                    onChange={(e) => setFilterLevel(e.target.value)}
                    className="px-6 py-3 rounded-2xl border-2 border-emerald-600/50 bg-slate-800/90 text-white focus:outline-none text-lg"
                  >
                    <option value="all">All Grades</option>
                    <option value="premium">Premium Only</option>
                    <option value="high">High Quality</option>
                    <option value="standard">Standard</option>
                  </select>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-6 py-3 rounded-2xl border-2 border-emerald-600/50 bg-slate-800/90 text-white focus:outline-none text-lg"
                  >
                    <option value="purityScore">Sort by Purity</option>
                    <option value="name">Sort by Name</option>
                    <option value="age">Sort by Age</option>
                  </select>
                </div>

                <div className="flex items-center gap-6 text-lg">
                  <div className="flex items-center gap-3 px-4 py-2 bg-emerald-600/20 rounded-2xl border-2 border-emerald-500/30">
                    <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-emerald-400 font-bold">
                      {processedBatches.length} Batches Found
                    </span>
                  </div>
                  <div className="text-slate-400">
                    Avg Purity:{" "}
                    <span className="text-white font-bold">
                      {realTimeData.avgPurityScore.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto p-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-emerald-800/60 to-green-800/60 rounded-3xl p-8 border-2 border-emerald-500/40 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <TreePine className="w-8 h-8 text-emerald-300" />
                <div>
                  <div className="text-3xl font-bold text-white">
                    {realTimeData.totalHerbBatches.toLocaleString()}
                  </div>
                  <div className="text-emerald-300 text-lg">Total Batches</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-blue-800/60 to-cyan-800/60 rounded-3xl p-8 border-2 border-blue-500/40 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <Sparkles className="w-8 h-8 text-blue-300" />
                <div>
                  <div className="text-3xl font-bold text-white">
                    {realTimeData.premiumGradeBatches}
                  </div>
                  <div className="text-blue-300 text-lg">Premium Grade</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-purple-800/60 to-violet-800/60 rounded-3xl p-8 border-2 border-purple-500/40 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <Database className="w-8 h-8 text-purple-300" />
                <div>
                  <div className="text-3xl font-bold text-white">
                    {realTimeData.blockchainNodes}
                  </div>
                  <div className="text-purple-300 text-lg">Network Nodes</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-amber-800/60 to-orange-800/60 rounded-3xl p-8 border-2 border-amber-500/40 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <CheckCircle2 className="w-8 h-8 text-amber-300" />
                <div>
                  <div className="text-3xl font-bold text-white">
                    {realTimeData.authenticityRate}%
                  </div>
                  <div className="text-amber-300 text-lg">
                    Authenticity Rate
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Herb Batches Grid */}
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-4xl font-bold text-white flex items-center gap-4">
                <Leaf className="w-8 h-8 text-emerald-400" />
                Sacred Botanical Collection
              </h2>
              <div className="flex items-center gap-4">
                <div className="text-lg text-slate-400">
                  Showing {processedBatches.length} of{" "}
                  {herbBatchesData.herbBatches.length} batches
                </div>
                <button className="p-3 bg-emerald-600/20 rounded-2xl border border-emerald-500/30 hover:bg-emerald-600/30 transition-colors">
                  <Download className="w-6 h-6 text-emerald-400" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              {processedBatches.map((batch: HerbBatch, index: number) => (
                <HerbBatchCard
                  key={batch.id}
                  herbBatch={batch}
                  index={index}
                  onSelect={setSelectedBatch}
                  isSelected={selectedBatch.id === batch.id}
                />
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-16 text-center text-slate-400 text-lg">
            <div className="flex items-center justify-center gap-8">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-emerald-400" />
                <span>Ministry of AYUSH Certified</span>
              </div>
              <div className="flex items-center gap-3">
                <Database className="w-5 h-5 text-blue-400" />
                <span>Blockchain Verified</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-purple-400" />
                <span>Global Standards Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HerbBatchesDashboard;
