"use client";
import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "../components/layout/Layout";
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
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  Cell,
  ComposedChart,
  Pie,
  PieChart,
  ScatterChart,
  Scatter,
} from "recharts";
import {
  Leaf,
  TreePine,
  Flower2,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Users,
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
  Zap,
  Target,
  Award,
  Database,
  FileText,
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Sunrise,
  Sunset,
  ArrowUp,
  ArrowDown,
  ArrowRight,
  ChevronRight,
  PlusCircle,
  Minus,
  Plus,
  Globe,
  CheckCircle2,
  QrCode,
} from "lucide-react";

// Import data from JSON file

// Enhanced Botanical Icons mapping
const BotanicalIcons = {
  Premium: <Sparkles className="w-8 h-8 text-emerald-400" />,
  High: <TrendingUp className="w-8 h-8 text-blue-400" />,
  Standard: <TreePine className="w-8 h-8 text-amber-400" />,
  Testing: <FlaskConical className="w-8 h-8 text-purple-400" />,
  Excellent: <CheckCircle2 className="w-8 h-8 text-emerald-400" />,
  Stable: <Leaf className="w-8 h-8 text-green-400" />,
  Improving: <TrendingUp className="w-8 h-8 text-emerald-400" />,
  Default: <Leaf className="w-8 h-8 text-slate-400" />,
};

const getPurityColor = (purityLevel: string) => {
  const colors = {
    premium: "#10B981",
    high: "#3B82F6",
    standard: "#F59E0B",
    testing: "#8B5CF6",
    info: "#3B82F6",
    primary: "#8B5CF6",
  };
  return colors[purityLevel as keyof typeof colors] || colors.info;
};

const getPurityIcon = (purityLevel: string) => {
  return (
    BotanicalIcons[purityLevel as keyof typeof BotanicalIcons] ||
    BotanicalIcons.Default
  );
};

const formatTime = (time: string, format: string = "short") => {
  const date = new Date(`2024-01-01 ${time}`);
  if (format === "short") {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  return date.toLocaleTimeString();
};

const CustomBotanicalTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-br from-emerald-900/95 via-slate-900/95 to-amber-900/95 backdrop-blur-xl p-5 rounded-2xl border-2 border-emerald-500/40 shadow-2xl shadow-emerald-500/20">
        <p className="text-white font-bold mb-3 text-lg">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-3 text-lg mb-2">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-slate-300">
              {entry.name}:{" "}
              {typeof entry.value === "number"
                ? entry.value.toFixed(1)
                : entry.value}
              {entry.unit && (
                <span className="text-slate-400 ml-2">{entry.unit}</span>
              )}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const HerbBatchCard = ({
  herbBatch,
  index,
  onSelect,
  isSelected,
}: {
  herbBatch: any;
  index: number;
  onSelect: (herbBatch: any) => void;
  isSelected: boolean;
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={() => onSelect(herbBatch)}
      className={`p-6 rounded-2xl border cursor-pointer transition-all duration-400 shadow-xl ${
        isSelected
          ? "bg-gradient-to-br from-emerald-600/30 via-slate-800/50 to-emerald-600/30 border-emerald-500/60 shadow-emerald-500/30"
          : "bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 border-emerald-700/40 hover:border-emerald-600/60 hover:bg-gradient-to-br hover:from-slate-700/90 hover:via-emerald-900/30 hover:to-slate-700/90"
      }`}
    >
      <div className="flex items-start justify-between mb-5">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <h4 className="font-bold text-white text-xl">
              {herbBatch.herbName}
            </h4>
            <div
              className="px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2"
              style={{
                backgroundColor: `${getPurityColor(herbBatch.purityLevel)}20`,
                color: getPurityColor(herbBatch.purityLevel),
              }}
            >
              {React.cloneElement(getPurityIcon(herbBatch.purityLevel), {
                className: "w-4 h-4",
              })}
              {herbBatch.purityLevel.toUpperCase()}
            </div>
            {herbBatch.alerts > 0 && (
              <div className="bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2">
                <Bell className="w-3 h-3" />
                {herbBatch.alerts}
              </div>
            )}
          </div>
          <p className="text-sm text-slate-400 mb-2 italic">
            {herbBatch.scientificName} • ID: {herbBatch.id}
          </p>
          <p className="text-sm text-emerald-300 font-medium">
            {herbBatch.condition}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 mb-5">
        <div className="bg-gradient-to-br from-emerald-800/40 via-slate-800/30 to-emerald-700/40 rounded-2xl p-4 border border-emerald-500/30">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-5 h-5 text-emerald-400" />
            <span className="text-sm text-emerald-300 font-medium">
              Purity Score
            </span>
          </div>
          <div
            className="text-2xl font-bold"
            style={{ color: getPurityColor(herbBatch.purityLevel) }}
          >
            {herbBatch.purityScore}%
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-800/40 via-slate-800/30 to-cyan-700/40 rounded-2xl p-4 border border-blue-500/30">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 text-blue-400" />
            <span className="text-sm text-blue-300 font-medium">
              Trace Risk
            </span>
          </div>
          <div className="text-2xl font-bold text-blue-400">
            {herbBatch.traceabilityRisk}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-5 text-sm">
        <div className="flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-red-400" />
          <span className="text-slate-400">Moisture:</span>
          <span className="text-white font-medium">
            {herbBatch.botanicalData.moistureLevel}%
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Droplets className="w-4 h-4 text-blue-400" />
          <span className="text-slate-400">Ash:</span>
          <span className="text-white font-medium">
            {herbBatch.botanicalData.ashValue}%
          </span>
        </div>
        <div className="flex items-center gap-2">
          <FlaskConical className="w-4 h-4 text-purple-400" />
          <span className="text-slate-400">Active:</span>
          <span className="text-white font-medium">
            {String(Object.values(herbBatch.botanicalData)[0] || "N/A")}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span className="text-slate-400">Certs:</span>
          <span className="text-white font-medium">
            {herbBatch.certifications.length}
          </span>
        </div>
      </div>

      <div className="flex justify-between items-center text-sm text-slate-400 border-t border-emerald-700/30 pt-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Clock className="w-3 h-3" />
            <span>Last tested: {herbBatch.lastTested}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-3 h-3" />
            <span>Next: {herbBatch.nextHarvest}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-3 h-3" />
          <span>{herbBatch.location}</span>
        </div>
      </div>

      <button
        className="w-full mt-4 text-sm text-emerald-400 hover:text-emerald-300 transition-colors flex items-center justify-center gap-2"
        onClick={(e) => {
          e.stopPropagation();
          setExpanded(!expanded);
        }}
      >
        {expanded ? (
          <>
            Show less <ChevronUp className="w-4 h-4" />
          </>
        ) : (
          <>
            Show more <ChevronDown className="w-4 h-4" />
          </>
        )}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-5 pt-5 border-t border-emerald-700/30 space-y-4"
          >
            <div>
              <h5 className="text-lg font-bold text-emerald-300 mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-400" />
                Primary Source
              </h5>
              <p className="text-sm text-slate-400 leading-relaxed">
                {herbBatch.primarySource}
              </p>
            </div>

            <div>
              <h5 className="text-lg font-bold text-emerald-300 mb-3 flex items-center gap-2">
                <Database className="w-5 h-5 text-green-400" />
                Recent Analysis
              </h5>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {Object.entries(herbBatch.recentAnalysis).map(
                  ([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between bg-slate-800/50 rounded-lg px-3 py-2"
                    >
                      <span className="text-slate-400 capitalize">{key}:</span>
                      <span className="text-white font-medium">
                        {String(value)}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>

            <div>
              <h5 className="text-lg font-bold text-emerald-300 mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                Certifications
              </h5>
              <div className="flex flex-wrap gap-2">
                {herbBatch.certifications.map((cert: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gradient-to-r from-emerald-500/20 to-green-500/20 text-emerald-300 rounded-full text-sm border border-emerald-500/30"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h5 className="text-lg font-bold text-emerald-300 mb-3 flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-cyan-400" />
                Quality Officer
              </h5>
              <p className="text-sm text-slate-400">
                {herbBatch.qualityOfficer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const PurityBadge = ({ purityLevel }: { purityLevel: string }) => {
  const getColorClasses = () => {
    switch (purityLevel.toLowerCase()) {
      case "premium":
        return "bg-emerald-900/30 text-emerald-400 border-emerald-600/30";
      case "high":
        return "bg-blue-900/30 text-blue-400 border-blue-600/30";
      case "standard":
        return "bg-amber-900/30 text-amber-400 border-amber-600/30";
      case "testing":
        return "bg-purple-900/30 text-purple-400 border-purple-600/30";
      default:
        return "bg-slate-800/30 text-slate-400 border-slate-600/30";
    }
  };

  return (
    <div
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-lg border font-bold ${getColorClasses()}`}
    >
      {getPurityIcon(purityLevel)}
      <span>{purityLevel.toUpperCase()}</span>
    </div>
  );
};

const StatCard = ({
  title,
  value,
  change,
  icon,
  color = "#10B981",
  trend = "stable",
  description = "",
}: {
  title: string;
  value: string | number;
  change: string;
  icon: React.ReactNode;
  color?: string;
  trend?: "up" | "down" | "stable";
  description?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.02, y: -5 }}
    className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl p-8 border-2 border-emerald-700/30 hover:border-emerald-600/50 transition-all duration-400 shadow-2xl shadow-emerald-500/10"
  >
    <div className="flex items-start justify-between mb-6">
      <div
        className="p-4 rounded-2xl"
        style={{ backgroundColor: `${color}20` }}
      >
        <div style={{ color }}>{icon}</div>
      </div>
      <div className="flex items-center gap-2 text-lg">
        {trend === "up" && <TrendingUp className="w-5 h-5 text-emerald-400" />}
        {trend === "down" && <TrendingDown className="w-5 h-5 text-red-400" />}
        {trend === "stable" && <Leaf className="w-5 h-5 text-blue-400" />}
        <span
          className={`font-bold ${
            trend === "up"
              ? "text-emerald-400"
              : trend === "down"
              ? "text-red-400"
              : "text-blue-400"
          }`}
        >
          {change}
        </span>
      </div>
    </div>
    <h3 className="text-4xl font-bold text-white mb-3">{value}</h3>
    <p className="text-slate-400 text-lg mb-2">{title}</p>
    {description && <p className="text-slate-500 text-sm">{description}</p>}
  </motion.div>
);

const FacilityButton = ({
  facility,
  onClick,
  isLoading,
}: {
  facility: any;
  onClick: (facilityName: string) => void;
  isLoading: boolean;
}) => {
  return (
    <button
      className="bg-gradient-to-br from-slate-800/90 via-emerald-900/30 to-slate-800/90 hover:bg-gradient-to-br hover:from-slate-700/95 hover:via-emerald-900/40 hover:to-slate-700/95 transition-all duration-400 rounded-2xl p-6 text-left flex flex-col border-2 border-emerald-700/30 hover:border-emerald-600/50 shadow-xl shadow-emerald-500/10"
      onClick={() => onClick(facility.name)}
      disabled={isLoading}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
        <span className="text-white font-bold text-lg">{facility.name}</span>
      </div>
      <span className="text-sm text-slate-400">
        {facility.city}, {facility.country}
      </span>
      <span className="text-sm text-emerald-400 mt-2 font-medium">
        {facility.specialty}
      </span>
    </button>
  );
};

const AyurvedicDashboard = () => {
  const [ayurvedicData, setAyurvedicData] = useState<any>(null);
  const [selectedHerbBatch, setSelectedHerbBatch] = useState<any>(null);
  const [activeView, setActiveView] = useState("dashboard");
  const [activeTab, setActiveTab] = useState("environment");
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Real-time data simulation
  const [realTimeData, setRealTimeData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/dashboard");
        const data = await response.json();
        setAyurvedicData(data[0]);
        setSelectedHerbBatch(data[0].herbBatches[0]);
        setRealTimeData(data[0].realTimeData);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch ayurvedic data", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (!realTimeData) return;
    const interval = setInterval(() => {
      setRealTimeData((prev: any) => ({
        ...prev,
        totalHerbBatches: prev.totalHerbBatches + Math.floor(Math.random() * 2),
        criticalAlerts: Math.max(
          0,
          prev.criticalAlerts +
            (Math.random() > 0.9 ? 1 : Math.random() > 0.7 ? -1 : 0)
        ),
        systemLoad: Math.max(
          0,
          Math.min(100, prev.systemLoad + (Math.random() - 0.5) * 6)
        ),
        qualityTests: prev.qualityTests + (Math.random() > 0.8 ? 1 : 0),
      }));
    }, 6000);

    return () => clearInterval(interval);
  }, [realTimeData]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (searchTerm.trim()) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        if (!recentSearches.includes(searchTerm)) {
          setRecentSearches((prev) => [searchTerm, ...prev].slice(0, 5));
        }
      }, 1500);
    }
  };

  const handleFacilitySelect = (facilityName: string) => {
    setSearchTerm(facilityName);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  // Enhanced radar data for selected herb batch
  const herbRadarData = useMemo(() => {
    if (!selectedHerbBatch) return [];

    return [
      {
        subject: "Purity Level",
        A: selectedHerbBatch.purityScore,
        fullMark: 100,
      },
      {
        subject: "Authentication",
        A: Math.max(0, 100 - selectedHerbBatch.traceabilityRisk * 2),
        fullMark: 100,
      },
      {
        subject: "Processing Quality",
        A: Math.max(0, selectedHerbBatch.purityScore * 0.95),
        fullMark: 100,
      },
      {
        subject: "Botanical Integrity",
        A: Math.max(0, selectedHerbBatch.purityScore * 1.02),
        fullMark: 100,
      },
      {
        subject: "Certification Status",
        A: (selectedHerbBatch.certifications.length / 6) * 100,
        fullMark: 100,
      },
      {
        subject: "Supply Chain",
        A: Math.max(0, 100 - selectedHerbBatch.traceabilityRisk * 1.5),
        fullMark: 100,
      },
    ];
  }, [selectedHerbBatch]);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 text-white">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Loading Dashboard...</h2>
            <p className="text-lg text-slate-400">
              Please wait while we fetch the latest data.
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!ayurvedicData) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 text-white">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Error</h2>
            <p className="text-lg text-slate-400">
              Could not load dashboard data.
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 text-white">
        {/* Enhanced Header with Search */}
        <motion.header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-emerald-900/90 via-slate-900/90 to-amber-900/90 backdrop-blur-xl border-b-2 border-emerald-700/30 p-6 sticky top-0 z-50 shadow-2xl shadow-emerald-500/20"
        >
          <div className="flex flex-col xl:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-4">
                <Leaf className="w-12 h-12 text-emerald-400 fill-current animate-pulse transform rotate-12" />
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 bg-clip-text text-transparent">
                    {ayurvedicData.systemInfo.platformName}
                  </h1>
                  <p className="text-lg text-emerald-300">
                    {ayurvedicData.systemInfo.subtitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Enhanced Search Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex w-full xl:w-2/5 max-w-3xl"
            >
              <div className="relative flex-grow mr-4">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={handleInputChange}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() =>
                    setTimeout(() => setShowSuggestions(false), 200)
                  }
                  placeholder="Search herbs, facilities, or formulations..."
                  className="w-full px-6 py-4 pl-14 rounded-2xl border-2 border-emerald-600/50 bg-slate-800/90 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-400 backdrop-blur-sm text-lg"
                />
                <Search
                  className="absolute left-5 top-4.5 text-emerald-400"
                  size={20}
                />

                {showSuggestions && (
                  <div className="absolute top-full mt-3 left-0 w-full bg-gradient-to-br from-slate-800/95 via-emerald-900/20 to-slate-800/95 backdrop-blur-xl border-2 border-emerald-700/50 rounded-2xl shadow-2xl shadow-emerald-500/20 z-20 max-h-96 overflow-y-auto">
                    {recentSearches.length > 0 && (
                      <>
                        <div className="px-6 py-4 text-sm text-emerald-400 border-b border-emerald-700/50 font-bold">
                          Recent Searches
                        </div>
                        {recentSearches.map((item, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => {
                              setSearchTerm(item);
                              setShowSuggestions(false);
                            }}
                            className="w-full text-left px-6 py-4 hover:bg-emerald-700/30 flex items-center border-b border-emerald-700/30 last:border-b-0 transition-colors"
                          >
                            <Clock
                              className="text-emerald-400 mr-3 flex-shrink-0"
                              size={18}
                            />
                            <span className="text-white text-lg">{item}</span>
                          </button>
                        ))}
                      </>
                    )}

                    <div className="px-6 py-4 text-sm text-emerald-400 border-b border-emerald-700/50 font-bold">
                      Ayurvedic Facilities
                    </div>
                    {ayurvedicData.ayurvedicFacilities
                      .slice(0, 4)
                      .map((facility: any, index: number) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => {
                            handleFacilitySelect(facility.name);
                            setShowSuggestions(false);
                          }}
                          className="w-full text-left px-6 py-4 hover:bg-emerald-700/30 flex items-center border-b border-emerald-700/30 last:border-b-0 transition-colors"
                        >
                          <FlaskConical
                            className="text-emerald-400 mr-4 flex-shrink-0"
                            size={18}
                          />
                          <div>
                            <div className="text-white font-bold text-lg">
                              {facility.name}
                            </div>
                            <div className="text-emerald-400 text-sm">
                              {facility.city} • {facility.specialty}
                            </div>
                          </div>
                        </button>
                      ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-bold rounded-2xl transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
                disabled={loading || !searchTerm.trim()}
              >
                {loading ? (
                  <RefreshCw className="animate-spin" size={20} />
                ) : (
                  <Search size={20} />
                )}
                <span className="hidden sm:inline text-lg">
                  {loading ? "Searching..." : "Search"}
                </span>
              </button>
            </form>

            {/* System Status & User Info */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-lg">
                <div className="flex items-center gap-3 px-4 py-3 bg-emerald-600/20 rounded-2xl border-2 border-emerald-600/30">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-emerald-400 font-bold">
                    Live Garden
                  </span>
                </div>
                <div className="text-slate-400 hidden xl:block">
                  {realTimeData.totalHerbBatches.toLocaleString()} batches
                  monitored
                </div>
              </div>

              <div className="flex items-center gap-3 px-4 py-3 bg-slate-800/70 rounded-2xl border-2 border-emerald-700/30">
                <User className="w-5 h-5 text-emerald-400" />
                <span className="text-lg font-bold">
                  {ayurvedicData.systemInfo.currentUser}
                </span>
              </div>

              <button className="p-3 hover:bg-slate-800/50 rounded-2xl transition-colors relative">
                <Bell className="w-6 h-6 text-slate-400" />
                {realTimeData.criticalAlerts > 0 && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-amber-500 text-white text-sm rounded-full flex items-center justify-center">
                    {realTimeData.criticalAlerts}
                  </div>
                )}
              </button>
            </div>
          </div>
        </motion.header>

        {/* Main Dashboard Content */}
        <div className="p-8 space-y-10">
          {/* Real-time System Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            <StatCard
              title="Herb Batches Tracked"
              value={realTimeData.totalHerbBatches.toLocaleString()}
              change="+23 today"
              icon={<TreePine className="w-8 h-8" />}
              color="#10B981"
              trend="up"
              description="Active monitoring across all gardens"
            />
            <StatCard
              title="Quality Alerts"
              value={realTimeData.criticalAlerts}
              change="-3 from yesterday"
              icon={<Sparkles className="w-8 h-8" />}
              color="#F59E0B"
              trend="down"
              description="Batches requiring attention"
            />
            <StatCard
              title="Blockchain Nodes"
              value={realTimeData.blockchainNodes}
              change="99.94% uptime"
              icon={<Database className="w-8 h-8" />}
              color="#3B82F6"
              trend="stable"
              description="Network verification status"
            />
            <StatCard
              title="Authenticity Rate"
              value={`${realTimeData.authenticityRate}%`}
              change="+12 verified"
              icon={<CheckCircle2 className="w-8 h-8" />}
              color="#8B5CF6"
              trend="up"
              description="Blockchain-verified authenticity"
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
            {/* Herb Batches Panel - Enhanced */}
            <div className="xl:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gradient-to-br from-slate-800/70 via-emerald-900/20 to-slate-800/70 backdrop-blur-xl rounded-3xl border-2 border-emerald-700/30 shadow-2xl shadow-emerald-500/20"
              >
                <div className="p-8 border-b border-emerald-700/30">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                      <Leaf className="w-6 h-6 text-emerald-400" />
                      Premium Herbs
                    </h2>
                    <div className="flex items-center gap-3">
                      <button className="p-2 hover:bg-emerald-700/30 rounded-2xl transition-colors">
                        <Filter className="w-5 h-5 text-slate-400" />
                      </button>
                      <button className="p-2 hover:bg-emerald-700/30 rounded-2xl transition-colors">
                        <RefreshCw className="w-5 h-5 text-slate-400" />
                      </button>
                    </div>
                  </div>

                  {/* Enhanced Quality Distribution */}
                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-emerald-400 mb-5">
                      Quality Distribution
                    </h3>
                    <div className="space-y-4">
                      {ayurvedicData.qualityDistribution.map((item: any) => (
                        <div
                          key={item.name}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="w-4 h-4 rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                            <span className="text-lg text-slate-300 font-medium">
                              {item.name}
                            </span>
                          </div>
                          <span className="text-lg font-bold text-white">
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-emerald-900/30 rounded-2xl p-4 border border-emerald-700/30">
                      <div className="text-sm text-emerald-400 mb-2">
                        Premium
                      </div>
                      <div className="text-2xl font-bold text-emerald-300">
                        156
                      </div>
                    </div>
                    <div className="bg-blue-900/30 rounded-2xl p-4 border border-blue-700/30">
                      <div className="text-sm text-blue-400 mb-2">Testing</div>
                      <div className="text-2xl font-bold text-blue-300">67</div>
                    </div>
                  </div>
                </div>

                <div className="p-8 space-y-6 max-h-[900px] overflow-y-auto">
                  {ayurvedicData.herbBatches.map(
                    (herbBatch: any, index: number) => (
                      <HerbBatchCard
                        key={herbBatch.id}
                        herbBatch={herbBatch}
                        index={index}
                        onSelect={setSelectedHerbBatch}
                        isSelected={selectedHerbBatch.id === herbBatch.id}
                      />
                    )
                  )}
                </div>
              </motion.div>
            </div>

            {/* Main Analytics Panel - Enhanced */}
            <div className="xl:col-span-3 space-y-10">
              {/* Herb Purity Prediction with Enhanced Timeline */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-slate-800/70 via-emerald-900/20 to-slate-800/70 backdrop-blur-xl rounded-3xl border-2 border-emerald-700/30 p-10 shadow-2xl shadow-emerald-500/20"
              >
                <div className="flex items-center justify-between mb-10">
                  <div>
                    <h2 className="text-3xl font-bold text-white flex items-center gap-4">
                      <TreePine className="w-8 h-8 text-emerald-400" />
                      Purity Trends: {selectedHerbBatch.herbName}
                    </h2>
                    <p className="text-slate-400 mt-3 flex items-center gap-6">
                      <span>
                        Current Purity Score:{" "}
                        <span
                          className="font-bold text-2xl"
                          style={{
                            color: getPurityColor(
                              selectedHerbBatch.purityLevel
                            ),
                          }}
                        >
                          {selectedHerbBatch.purityScore}%
                        </span>
                      </span>
                      <PurityBadge
                        purityLevel={selectedHerbBatch.purityLevel}
                      />
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="px-6 py-3 bg-emerald-600/20 rounded-2xl border-2 border-emerald-500/30">
                      <span className="text-emerald-400 text-lg font-bold flex items-center gap-3">
                        <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                        Live Monitoring
                      </span>
                    </div>
                    <button className="p-3 hover:bg-slate-700/50 rounded-2xl transition-colors">
                      <Download className="w-6 h-6 text-slate-400" />
                    </button>
                  </div>
                </div>

                <div className="h-[500px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={ayurvedicData.enhancedPurityTrendData}>
                      <defs>
                        <linearGradient
                          id="purityGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#10B981"
                            stopOpacity={0.6}
                          />
                          <stop
                            offset="95%"
                            stopColor="#10B981"
                            stopOpacity={0.1}
                          />
                        </linearGradient>
                        <linearGradient
                          id="authenticationGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#3B82F6"
                            stopOpacity={0.4}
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
                        opacity={0.4}
                      />
                      <XAxis
                        dataKey="day"
                        stroke="#9CA3AF"
                        fontSize={14}
                        tick={{ fill: "#9CA3AF" }}
                      />
                      <YAxis
                        stroke="#9CA3AF"
                        fontSize={14}
                        tick={{ fill: "#9CA3AF" }}
                        label={{
                          value: "Quality Score (%)",
                          angle: -90,
                          position: "insideLeft",
                        }}
                      />
                      <Tooltip content={<CustomBotanicalTooltip />} />
                      <Legend />

                      <Area
                        type="monotone"
                        dataKey="purity"
                        name="Purity Score"
                        stroke="#10B981"
                        strokeWidth={4}
                        fill="url(#purityGradient)"
                      />
                      <Area
                        type="monotone"
                        dataKey="authentication"
                        name="Authentication Score"
                        stroke="#3B82F6"
                        strokeWidth={3}
                        fill="url(#authenticationGradient)"
                      />
                      <Line
                        type="monotone"
                        dataKey="processing"
                        name="Processing Quality"
                        stroke="#F59E0B"
                        strokeWidth={3}
                        dot={{ fill: "#F59E0B", r: 5 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="certification"
                        name="Certification Status"
                        stroke="#8B5CF6"
                        strokeWidth={3}
                        strokeDasharray="5 5"
                        dot={{ fill: "#8B5CF6", r: 4 }}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>

                {/* Enhanced prediction insights */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
                  <div className="bg-emerald-900/30 rounded-2xl p-6 border-2 border-emerald-700/40">
                    <div className="flex items-center gap-3 mb-3">
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                      <span className="text-emerald-300 font-bold text-lg">
                        Quality Status
                      </span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      Herb batch meets premium standards with excellent purity
                      scores
                    </p>
                  </div>
                  <div className="bg-blue-900/30 rounded-2xl p-6 border-2 border-blue-700/40">
                    <div className="flex items-center gap-3 mb-3">
                      <Target className="w-6 h-6 text-blue-400" />
                      <span className="text-blue-300 font-bold text-lg">
                        Trace Verification
                      </span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      Complete blockchain traceability from source to processing
                    </p>
                  </div>
                  <div className="bg-amber-900/30 rounded-2xl p-6 border-2 border-amber-700/40">
                    <div className="flex items-center gap-3 mb-3">
                      <Shield className="w-6 h-6 text-amber-400" />
                      <span className="text-amber-300 font-bold text-lg">
                        Confidence Level
                      </span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      Authentication confidence: {realTimeData.authenticityRate}
                      %
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Enhanced Detailed Analysis Tabs */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-slate-800/70 via-emerald-900/20 to-slate-800/70 backdrop-blur-xl rounded-3xl border-2 border-emerald-700/30 p-10 shadow-2xl shadow-emerald-500/20"
              >
                <div className="flex justify-between items-center mb-10">
                  <h2 className="text-3xl font-bold text-white flex items-center gap-4">
                    <FlaskConical className="w-8 h-8 text-purple-400" />
                    Botanical Analysis: {selectedHerbBatch.herbName}
                  </h2>

                  <div className="flex bg-slate-700/50 p-2 rounded-2xl border-2 border-emerald-600/30">
                    {[
                      { id: "environment", label: "Environment", icon: Sun },
                      {
                        id: "certifications",
                        label: "Certifications",
                        icon: Award,
                      },
                      {
                        id: "trends",
                        label: "Growth Trends",
                        icon: TrendingUp,
                      },
                      { id: "radar", label: "Overview", icon: Target },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        className={`flex items-center gap-3 px-6 py-3 text-lg rounded-2xl transition-all duration-300 ${
                          activeTab === tab.id
                            ? "bg-emerald-600 text-white shadow-xl shadow-emerald-500/30"
                            : "text-slate-400 hover:text-white hover:bg-slate-700/60"
                        }`}
                        onClick={() => setActiveTab(tab.id)}
                      >
                        <tab.icon className="w-5 h-5" />
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-[500px]">
                  {activeTab === "environment" && (
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={ayurvedicData.botanicalGrowthData}>
                        <defs>
                          <linearGradient
                            id="temperatureGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#EF4444"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="95%"
                              stopColor="#EF4444"
                              stopOpacity={0.1}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="time" stroke="#9CA3AF" />
                        <YAxis yAxisId="left" stroke="#9CA3AF" />
                        <YAxis
                          yAxisId="right"
                          orientation="right"
                          stroke="#9CA3AF"
                        />
                        <Tooltip content={<CustomBotanicalTooltip />} />
                        <Legend />

                        <Area
                          yAxisId="left"
                          type="monotone"
                          dataKey="temperature"
                          name="Temperature (°C)"
                          stroke="#EF4444"
                          fill="url(#temperatureGradient)"
                        />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="humidity"
                          name="Humidity (%)"
                          stroke="#3B82F6"
                          strokeWidth={3}
                        />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="soilMoisture"
                          name="Soil Moisture (%)"
                          stroke="#10B981"
                          strokeWidth={3}
                        />
                        <Bar
                          yAxisId="left"
                          dataKey="lightIntensity"
                          name="Light Intensity"
                          fill="#F59E0B"
                          opacity={0.7}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  )}

                  {activeTab === "certifications" && (
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={ayurvedicData.certificationData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="date" stroke="#9CA3AF" />
                        <YAxis yAxisId="left" stroke="#9CA3AF" />
                        <YAxis
                          yAxisId="right"
                          orientation="right"
                          stroke="#9CA3AF"
                        />
                        <Tooltip content={<CustomBotanicalTooltip />} />
                        <Legend />

                        <Line
                          yAxisId="left"
                          type="monotone"
                          dataKey="organic"
                          name="Organic Cert (%)"
                          stroke="#10B981"
                          strokeWidth={4}
                        />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="ayush"
                          name="AYUSH Cert (%)"
                          stroke="#F59E0B"
                          strokeWidth={4}
                        />
                        <Bar
                          yAxisId="left"
                          dataKey="iso"
                          name="ISO Compliance"
                          fill="#3B82F6"
                          opacity={0.7}
                        />
                        <Line
                          yAxisId="left"
                          type="monotone"
                          dataKey="fairTrade"
                          name="Fair Trade (%)"
                          stroke="#8B5CF6"
                          strokeWidth={3}
                          strokeDasharray="5 5"
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  )}

                  {activeTab === "trends" && (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={ayurvedicData.enhancedPurityTrendData.slice(-7)}
                      >
                        <defs>
                          <linearGradient
                            id="multiTrendGradient"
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
                              offset="50%"
                              stopColor="#3B82F6"
                              stopOpacity={0.4}
                            />
                            <stop
                              offset="95%"
                              stopColor="#8B5CF6"
                              stopOpacity={0.1}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="day" stroke="#9CA3AF" />
                        <YAxis stroke="#9CA3AF" />
                        <Tooltip content={<CustomBotanicalTooltip />} />
                        <Legend />

                        <Area
                          type="monotone"
                          dataKey="botanical"
                          stackId="1"
                          stroke="#10B981"
                          fill="#10B981"
                          fillOpacity={0.6}
                          name="Botanical Score"
                        />
                        <Area
                          type="monotone"
                          dataKey="certification"
                          stackId="1"
                          stroke="#3B82F6"
                          fill="#3B82F6"
                          fillOpacity={0.6}
                          name="Certification Status"
                        />
                        <Line
                          type="monotone"
                          dataKey="contamination"
                          stroke="#EF4444"
                          strokeWidth={4}
                          dot={{ fill: "#EF4444", r: 6 }}
                          name="Contamination Risk"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}

                  {activeTab === "radar" && (
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={herbRadarData}>
                        <PolarGrid stroke="#4B5563" />
                        <PolarAngleAxis
                          dataKey="subject"
                          tick={{ fill: "#9CA3AF", fontSize: 14 }}
                        />
                        <PolarRadiusAxis
                          angle={30}
                          domain={[0, 100]}
                          tick={{ fill: "#9CA3AF", fontSize: 12 }}
                        />
                        <Radar
                          name="Botanical Status"
                          dataKey="A"
                          stroke="#10B981"
                          fill="#10B981"
                          fillOpacity={0.4}
                          strokeWidth={4}
                          dot={{ fill: "#10B981", r: 5 }}
                        />
                        <Tooltip content={<CustomBotanicalTooltip />} />
                      </RadarChart>
                    </ResponsiveContainer>
                  )}
                </div>

                {/* Enhanced Botanical Insights */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
                  <div className="bg-slate-700/40 rounded-2xl p-8 border-2 border-emerald-600/30">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <FlaskConical className="w-6 h-6 text-purple-400" />
                      Botanical Summary
                    </h3>
                    <div className="space-y-4 text-lg">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Primary Herb:</span>
                        <span className="text-white font-bold">
                          {selectedHerbBatch.herbName}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Quality Trend:</span>
                        <span
                          className={`font-bold flex items-center gap-2 ${
                            selectedHerbBatch.qualityTrend === "excellent"
                              ? "text-emerald-400"
                              : selectedHerbBatch.qualityTrend === "stable"
                              ? "text-blue-400"
                              : "text-amber-400"
                          }`}
                        >
                          {selectedHerbBatch.qualityTrend === "excellent" && (
                            <TrendingUp className="w-5 h-5" />
                          )}
                          {selectedHerbBatch.qualityTrend === "stable" && (
                            <Leaf className="w-5 h-5" />
                          )}
                          {selectedHerbBatch.qualityTrend === "improving" && (
                            <TrendingUp className="w-5 h-5" />
                          )}
                          {selectedHerbBatch.qualityTrend
                            .charAt(0)
                            .toUpperCase() +
                            selectedHerbBatch.qualityTrend.slice(1)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Quality Officer:</span>
                        <span className="text-white font-bold">
                          {selectedHerbBatch.qualityOfficer}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Location:</span>
                        <span className="text-white font-bold">
                          {selectedHerbBatch.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-700/40 rounded-2xl p-8 border-2 border-emerald-600/30">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <Target className="w-6 h-6 text-emerald-400" />
                      Blockchain Recommendations
                    </h3>
                    <div className="space-y-4">
                      {selectedHerbBatch.purityLevel === "premium" && (
                        <>
                          <div className="flex items-start gap-4 p-4 bg-emerald-900/30 rounded-2xl border border-emerald-700/40">
                            <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
                            <div>
                              <p className="text-emerald-300 font-bold text-lg">
                                Premium Status Maintained
                              </p>
                              <p className="text-slate-300 text-sm mt-2">
                                Continue current quality protocols and
                                monitoring
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-4 p-4 bg-blue-900/30 rounded-2xl border border-blue-700/40">
                            <Globe className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
                            <div>
                              <p className="text-blue-300 font-bold text-lg">
                                Global Export Ready
                              </p>
                              <p className="text-slate-300 text-sm mt-2">
                                Meets international standards for premium
                                markets
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                      {selectedHerbBatch.purityLevel === "high" && (
                        <>
                          <div className="flex items-start gap-4 p-4 bg-blue-900/30 rounded-2xl border border-blue-700/40">
                            <Eye className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
                            <div>
                              <p className="text-blue-300 font-bold text-lg">
                                Enhanced Monitoring
                              </p>
                              <p className="text-slate-300 text-sm mt-2">
                                Increase testing frequency for premium upgrade
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-4 p-4 bg-amber-900/30 rounded-2xl border border-amber-700/40">
                            <Award className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                            <div>
                              <p className="text-amber-300 font-bold text-lg">
                                Certification Review
                              </p>
                              <p className="text-slate-300 text-sm mt-2">
                                Consider additional organic certifications
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                      {selectedHerbBatch.purityLevel === "standard" && (
                        <>
                          <div className="flex items-start gap-4 p-4 bg-amber-900/30 rounded-2xl border border-amber-700/40">
                            <TrendingUp className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                            <div>
                              <p className="text-amber-300 font-bold text-lg">
                                Quality Improvement
                              </p>
                              <p className="text-slate-300 text-sm mt-2">
                                Focus on processing optimization for higher
                                grade
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-4 p-4 bg-purple-900/30 rounded-2xl border border-purple-700/40">
                            <Shield className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                            <div>
                              <p className="text-purple-300 font-bold text-lg">
                                Supply Chain Audit
                              </p>
                              <p className="text-slate-300 text-sm mt-2">
                                Review traceability for blockchain optimization
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Enhanced Blockchain Performance & Network Status */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Enhanced Blockchain Performance */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-gradient-to-br from-slate-800/70 via-emerald-900/20 to-slate-800/70 backdrop-blur-xl rounded-3xl border-2 border-emerald-700/30 p-10 shadow-2xl shadow-emerald-500/20"
                >
                  <h3 className="text-2xl font-bold text-white flex items-center gap-4 mb-10">
                    <Database className="w-8 h-8 text-cyan-400" />
                    Blockchain Performance Metrics
                  </h3>

                  <div className="space-y-8">
                    {[
                      {
                        metric: "Network Nodes",
                        value: ayurvedicData.blockchainMetrics.networkNodes,
                        color: "#10B981",
                        description: "Active Verification Nodes",
                      },
                      {
                        metric: "Transaction Rate",
                        value:
                          ayurvedicData.blockchainMetrics.transactionThroughput,
                        color: "#3B82F6",
                        description: "Transactions Per Hour",
                      },
                      {
                        metric: "NFT Certificates",
                        value: ayurvedicData.blockchainMetrics.nftCertificates,
                        color: "#8B5CF6",
                        description: "Digital Certificates Issued",
                      },
                      {
                        metric: "Data Integrity",
                        value: `${ayurvedicData.blockchainMetrics.dataIntegrity}%`,
                        color: "#F59E0B",
                        description: "Blockchain Reliability",
                      },
                      {
                        metric: "Global Reach",
                        value: `${ayurvedicData.blockchainMetrics.globalReach} countries`,
                        color: "#EF4444",
                        description: "International Coverage",
                      },
                      {
                        metric: "Consensus Time",
                        value: ayurvedicData.blockchainMetrics.consensusTime,
                        color: "#06B6D4",
                        description: "Average Block Time",
                      },
                    ].map((item, index) => (
                      <div
                        key={item.metric}
                        className="flex items-center justify-between"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-white font-bold text-lg">
                              {item.metric}
                            </span>
                            <span className="text-sm text-slate-400">
                              ({item.description})
                            </span>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="flex-1 h-4 bg-slate-700 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{
                                  width:
                                    typeof item.value === "string" &&
                                    item.value.includes("%")
                                      ? item.value
                                      : "100%",
                                }}
                                transition={{
                                  duration: 2,
                                  delay: index * 0.15,
                                }}
                                className="h-full rounded-full"
                                style={{ backgroundColor: item.color }}
                              />
                            </div>
                            <span className="font-bold text-white min-w-[6rem] text-right text-lg">
                              {item.value}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 p-8 bg-emerald-600/10 rounded-2xl border-2 border-emerald-600/20">
                    <div className="flex items-center gap-4 text-emerald-400 text-lg font-bold mb-3">
                      <CheckCircle2 className="w-6 h-6" />
                      Ministry of AYUSH Blockchain Certified
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Network performance exceeds Ministry of AYUSH requirements
                      for botanical authentication. Verified across 47+
                      countries with sustained reliability over 24+ months of
                      operations.
                    </p>
                    <div className="flex items-center gap-6 mt-4 text-sm">
                      <span className="text-emerald-400">
                        ✓ AYUSH Compliant
                      </span>
                      <span className="text-blue-400">
                        ✓ ISO 27001 Certified
                      </span>
                      <span className="text-purple-400">
                        ✓ Carbon Neutral Network
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Enhanced Network Facilities */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-gradient-to-br from-slate-800/70 via-emerald-900/20 to-slate-800/70 backdrop-blur-xl rounded-3xl border-2 border-emerald-700/30 p-10 shadow-2xl shadow-emerald-500/20"
                >
                  <h3 className="text-2xl font-bold text-white flex items-center gap-4 mb-10">
                    <Globe className="w-8 h-8 text-blue-400" />
                    Ayurvedic Network Partners
                  </h3>

                  <div className="space-y-5">
                    {ayurvedicData.ayurvedicFacilities
                      .slice(0, 6)
                      .map((partner: any, index: number) => (
                        <div key={partner.name} className="group">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-4 flex-1">
                              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-emerald-400 to-green-400" />
                              <span className="text-lg text-slate-300 flex-1">
                                {partner.name}
                              </span>
                              <div
                                className={`px-3 py-1 rounded-full text-sm font-bold ${
                                  partner.specialty === "Classical Ayurveda"
                                    ? "bg-emerald-900/30 text-emerald-400"
                                    : partner.specialty ===
                                      "Phytochemistry Research"
                                    ? "bg-purple-900/30 text-purple-400"
                                    : partner.specialty ===
                                      "Traditional Medicine"
                                    ? "bg-amber-900/30 text-amber-400"
                                    : "bg-blue-900/30 text-blue-400"
                                }`}
                              >
                                {partner.specialty}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex-1 h-3 bg-slate-700 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{
                                  width: `${85 + Math.random() * 15}%`,
                                }}
                                transition={{
                                  duration: 1.5,
                                  delay: index * 0.2,
                                }}
                                className="h-full bg-gradient-to-r from-emerald-400 to-blue-400 rounded-full"
                              />
                            </div>
                            <span className="text-sm text-slate-400 min-w-[4rem] text-right">
                              {partner.city}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 mt-2 ml-8">
                            Status: Active Network Partner
                          </div>
                        </div>
                      ))}
                  </div>

                  <div className="mt-10 p-8 bg-blue-600/10 rounded-2xl border-2 border-blue-600/20">
                    <div className="flex items-center gap-4 text-blue-400 text-lg font-bold mb-3">
                      <Globe className="w-6 h-6" />
                      Global Ayurvedic Network
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Connected with leading Ayurvedic institutions across India
                      and internationally. Real-time data sharing enables
                      comprehensive quality verification and authentic botanical
                      sourcing.
                    </p>
                    <div className="flex items-center gap-3 mt-4">
                      <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                      <span className="text-sm text-blue-400">
                        Real-time network synchronization active
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Enhanced System Integration Status */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-slate-800/70 via-emerald-900/20 to-slate-800/70 backdrop-blur-xl rounded-3xl border-2 border-emerald-700/30 p-10 shadow-2xl shadow-emerald-500/20"
              >
                <h3 className="text-2xl font-bold text-white flex items-center gap-4 mb-10">
                  <Database className="w-8 h-8 text-cyan-400" />
                  Garden Network Integration & Live Status
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {ayurvedicData.ayurvedicFacilities
                    .slice(0, 4)
                    .map((facility: any, index: number) => (
                      <FacilityButton
                        key={index}
                        facility={facility}
                        onClick={handleFacilitySelect}
                        isLoading={loading}
                      />
                    ))}
                </div>

                <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-slate-700/40 rounded-2xl p-8 border-2 border-emerald-600/30">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-emerald-600/20 rounded-2xl">
                        <Shield className="w-6 h-6 text-emerald-400" />
                      </div>
                      <h4 className="font-bold text-white text-xl">
                        Network Health
                      </h4>
                    </div>
                    <div className="space-y-3 text-lg">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Uptime:</span>
                        <span className="text-emerald-400 font-bold">
                          {realTimeData.uptime}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Load:</span>
                        <span className="text-blue-400 font-bold">
                          {realTimeData.systemLoad}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Response:</span>
                        <span className="text-emerald-400 font-bold">
                          125ms
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-700/40 rounded-2xl p-8 border-2 border-blue-600/30">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-blue-600/20 rounded-2xl">
                        <Users className="w-6 h-6 text-blue-400" />
                      </div>
                      <h4 className="font-bold text-white text-xl">
                        Active Sessions
                      </h4>
                    </div>
                    <div className="space-y-3 text-lg">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Researchers:</span>
                        <span className="text-blue-400 font-bold">89</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">
                          Quality Officers:
                        </span>
                        <span className="text-blue-400 font-bold">156</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Administrators:</span>
                        <span className="text-blue-400 font-bold">23</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-700/40 rounded-2xl p-8 border-2 border-purple-600/30">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-purple-600/20 rounded-2xl">
                        <FlaskConical className="w-6 h-6 text-purple-400" />
                      </div>
                      <h4 className="font-bold text-white text-xl">
                        Quality Processing
                      </h4>
                    </div>
                    <div className="space-y-3 text-lg">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Tests/hour:</span>
                        <span className="text-purple-400 font-bold">
                          {realTimeData.qualityTests}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Queue:</span>
                        <span className="text-emerald-400 font-bold">
                          Optimal
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Avg Process:</span>
                        <span className="text-blue-400 font-bold">3.2min</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Enhanced Footer with Real-time Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col xl:flex-row items-center justify-between text-lg text-slate-500 bg-gradient-to-r from-slate-800/40 via-emerald-900/20 to-slate-800/40 rounded-3xl p-8 border-2 border-emerald-700/20"
          >
            <div className="flex flex-col xl:flex-row items-center gap-8 mb-6 xl:mb-0">
              <div className="flex items-center gap-6">
                <span className="flex items-center gap-3">
                  <Clock className="w-5 h-5" />
                  Last updated: 2025-09-08 18:52:19
                </span>
                <span>•</span>
                <span className="flex items-center gap-3">
                  <User className="w-5 h-5 text-emerald-400" />
                  User: vkhare2909
                </span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/vkhare2909/OushadhiChain"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-2"
                >
                  <Database className="w-5 h-5" />
                  OushadhiChain Repository
                </a>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                <span>Garden Network Operational</span>
              </div>
              <div className="text-slate-400">
                Processing {realTimeData.totalHerbBatches.toLocaleString()} herb
                batches
              </div>
              <div className="flex items-center gap-3 px-4 py-2 bg-emerald-600/20 rounded-2xl border-2 border-emerald-600/30">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400 font-bold text-sm">
                  Ministry AYUSH Certified
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default AyurvedicDashboard;
