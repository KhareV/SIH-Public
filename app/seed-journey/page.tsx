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
} from "recharts";
import {
  Leaf,
  TreePine,
  Flower2,
  Sparkles,
  FlaskConical,
  Shield,
  QrCode,
  Database,
  Globe,
  CheckCircle2,
  Sun,
  Moon,
  Droplets,
  Thermometer,
  Mountain,
  Truck,
  Package,
  Store,
  Award,
  Clock,
  MapPin,
  User,
  ArrowRight,
  ArrowDown,
  Play,
  Pause,
  RotateCcw,
  Zap,
  Target,
  Star,
  Heart,
  Eye,
  Search,
  Download,
  Share,
  Filter,
  Activity,
  TrendingUp,
  BarChart3,
  AlertTriangle,
  ChevronRight,
  ChevronDown,
  Info,
  Maximize2,
  Minimize2,
  CornerUpRight,
  CornerDownRight,
  CornerRightUp,
  ArrowUpRight,
  ArrowDownRight,
  CurlyBraces,
  Move3D,
} from "lucide-react";

// Doodle Art Components
const DoodlePath = ({
  startX,
  startY,
  endX,
  endY,
  style = "curvy",
  animated = true,
  className = "",
}: {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  style?: "curvy" | "zigzag" | "squiggly" | "loopy" | "spiral";
  animated?: boolean;
  className?: string;
}) => {
  const generatePath = () => {
    const midX = (startX + endX) / 2;
    const midY = (startY + endY) / 2;
    const deltaX = endX - startX;
    const deltaY = endY - startY;

    switch (style) {
      case "curvy":
        return `M ${startX} ${startY} Q ${midX + deltaY * 0.3} ${
          midY - deltaX * 0.2
        } ${endX} ${endY}`;
      case "zigzag":
        const steps = 4;
        let path = `M ${startX} ${startY}`;
        for (let i = 1; i <= steps; i++) {
          const x = startX + (deltaX * i) / steps;
          const y = startY + (deltaY * i) / steps;
          const offset = i % 2 === 0 ? 30 : -30;
          path += ` L ${x + offset} ${y}`;
        }
        return path + ` L ${endX} ${endY}`;
      case "squiggly":
        let squigglyPath = `M ${startX} ${startY}`;
        const segments = 8;
        for (let i = 1; i <= segments; i++) {
          const t = i / segments;
          const x = startX + deltaX * t;
          const y = startY + deltaY * t + Math.sin(t * Math.PI * 4) * 15;
          squigglyPath += ` L ${x} ${y}`;
        }
        return squigglyPath;
      case "loopy":
        return `M ${startX} ${startY} Q ${startX + deltaX * 0.25} ${
          startY - 40
        } ${startX + deltaX * 0.5} ${startY} Q ${startX + deltaX * 0.75} ${
          startY + 40
        } ${endX} ${endY}`;
      case "spiral":
        let spiralPath = `M ${startX} ${startY}`;
        const spiralSteps = 12;
        for (let i = 1; i <= spiralSteps; i++) {
          const t = i / spiralSteps;
          const angle = t * Math.PI * 4;
          const radius = 20 * (1 - t);
          const x = startX + deltaX * t + Math.cos(angle) * radius;
          const y = startY + deltaY * t + Math.sin(angle) * radius;
          spiralPath += ` L ${x} ${y}`;
        }
        return spiralPath;
      default:
        return `M ${startX} ${startY} L ${endX} ${endY}`;
    }
  };

  const pathLength = Math.sqrt(
    Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2)
  );

  return (
    <motion.path
      d={generatePath()}
      stroke="currentColor"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="8,4"
      className={`drop-shadow-lg ${className}`}
      initial={animated ? { pathLength: 0, opacity: 0 } : {}}
      animate={animated ? { pathLength: 1, opacity: 1 } : {}}
      transition={{
        pathLength: { duration: 1.5, ease: "easeInOut" },
        opacity: { duration: 0.5 },
      }}
      filter="url(#doodle-glow)"
    />
  );
};

const DoodleNode = ({
  x,
  y,
  stage,
  index,
  isActive,
  isCompleted,
  isCurrent,
  onClick,
  className = "",
}: {
  x: number;
  y: number;
  stage: any;
  index: number;
  isActive: boolean;
  isCompleted: boolean;
  isCurrent: boolean;
  onClick: () => void;
  className?: string;
}) => {
  const nodeVariants = {
    idle: { scale: 1, rotate: 0 },
    hover: { scale: 1.15, rotate: 5 },
    active: { scale: 1.2, rotate: -5 },
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.3, 1],
      opacity: [0.5, 0.8, 0.5],
    },
  };

  return (
    <g transform={`translate(${x}, ${y})`} className={className}>
      {/* Doodle Background Circle */}
      <motion.circle
        cx="0"
        cy="0"
        r="45"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="4,2"
        className={`${
          isActive
            ? "text-emerald-400"
            : isCurrent
            ? "text-blue-400"
            : isCompleted
            ? "text-green-400"
            : "text-slate-500"
        }`}
        variants={nodeVariants}
        initial="idle"
        whileHover="hover"
        animate={isActive ? "active" : "idle"}
        style={{
          filter: "drop-shadow(0 0 10px currentColor)",
        }}
      />

      {/* Pulse Effect for Current Stage */}
      {isCurrent && (
        <motion.circle
          cx="0"
          cy="0"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-blue-400"
          variants={pulseVariants}
          animate="animate"
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}

      {/* Main Node Circle */}
      <motion.circle
        cx="0"
        cy="0"
        r="35"
        className={`cursor-pointer transition-all duration-300 ${
          isActive
            ? "fill-emerald-500/90 stroke-emerald-300"
            : isCurrent
            ? "fill-blue-500/90 stroke-blue-300"
            : isCompleted
            ? "fill-green-500/90 stroke-green-300"
            : "fill-slate-600/90 stroke-slate-400"
        }`}
        strokeWidth="3"
        onClick={onClick}
        variants={nodeVariants}
        initial="idle"
        whileHover="hover"
        animate={isActive ? "active" : "idle"}
        style={{
          filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))",
        }}
      />

      {/* Doodle Decorations */}
      {isActive && (
        <>
          {/* Radiating doodle lines */}
          {[...Array(8)].map((_, i) => {
            const angle = (i * 45 * Math.PI) / 180;
            const x1 = Math.cos(angle) * 50;
            const y1 = Math.sin(angle) * 50;
            const x2 = Math.cos(angle) * 65;
            const y2 = Math.sin(angle) * 65;
            return (
              <motion.line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-400"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
              />
            );
          })}

          {/* Floating stars */}
          {[...Array(6)].map((_, i) => {
            const angle = (i * 60 * Math.PI) / 180;
            const radius = 75 + Math.sin(Date.now() * 0.001 + i) * 10;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            return (
              <motion.g
                key={i}
                transform={`translate(${x}, ${y})`}
                animate={{
                  rotate: [0, 360],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
              </motion.g>
            );
          })}
        </>
      )}

      {/* Stage Number */}
      <motion.circle
        cx="-25"
        cy="-25"
        r="15"
        className="fill-slate-800 stroke-emerald-400"
        strokeWidth="2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: index * 0.1 }}
      />
      <text
        x="-25"
        y="-20"
        textAnchor="middle"
        className="text-sm font-bold fill-emerald-400"
      >
        {index + 1}
      </text>

      {/* Stage Icon */}
      <foreignObject x="-15" y="-15" width="30" height="30">
        <div className="w-full h-full flex items-center justify-center text-white text-xl">
          {stage.icon}
        </div>
      </foreignObject>

      {/* Status Indicator */}
      {isCompleted && (
        <motion.circle
          cx="25"
          cy="-25"
          r="12"
          className="fill-green-500"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.5 }}
        />
      )}
      {isCompleted && (
        <foreignObject x="18" y="-32" width="14" height="14">
          <CheckCircle2 className="w-full h-full text-white" />
        </foreignObject>
      )}

      {isCurrent && (
        <motion.circle
          cx="25"
          cy="-25"
          r="12"
          className="fill-blue-500"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
      {isCurrent && (
        <foreignObject x="18" y="-32" width="14" height="14">
          <Activity className="w-full h-full text-white" />
        </foreignObject>
      )}
    </g>
  );
};

const DoodleJourneyVisualization = ({
  stages,
  selectedStage,
  onStageClick,
  currentJourney,
  seedJourneyData,
}: {
  stages: any[];
  selectedStage: number | null;
  onStageClick: (index: number) => void;
  currentJourney: any;
  seedJourneyData: any;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 1200, height: 900 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({
          width: Math.max(rect.width, 1200),
          height: 900,
        });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // Calculate node positions in a flowing path
  const getNodePositions = () => {
    const { width, height } = dimensions;
    const margin = 120;
    const usableWidth = width - 2 * margin;
    const usableHeight = height - 2 * margin;

    return stages.map((_, index) => {
      const progress = index / (stages.length - 1);

      // Create a flowing S-curve path
      const baseX = margin + usableWidth * progress;
      const waveAmplitude = usableHeight * 0.3;
      const waveFrequency = 2;
      const baseY =
        height / 2 +
        Math.sin(progress * Math.PI * waveFrequency) * waveAmplitude;

      // Add some randomness for doodle effect
      const jitterX = Math.sin(index * 2.3) * 30;
      const jitterY = Math.cos(index * 1.7) * 20;

      return {
        x: baseX + jitterX,
        y: baseY + jitterY,
      };
    });
  };

  const nodePositions = getNodePositions();
  const currentStage =
    selectedStage !== null
      ? seedJourneyData.journeyStages[selectedStage]
      : null;

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-gradient-to-br from-slate-900/90 via-emerald-900/20 to-slate-900/90 rounded-3xl border-2 border-emerald-500/30 overflow-hidden"
      style={{ height: dimensions.height }}
    >
      {/* Background Doodle Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%">
          <defs>
            <pattern
              id="doodle-pattern"
              width="100"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M10,10 Q30,0 50,10 T90,10 M10,30 Q30,20 50,30 T90,30 M10,50 Q30,40 50,50 T90,50 M10,70 Q30,60 50,70 T90,70 M10,90 Q30,80 50,90 T90,90"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
                className="text-emerald-400"
              />
              <circle
                cx="20"
                cy="20"
                r="2"
                fill="currentColor"
                className="text-blue-400"
              />
              <circle
                cx="70"
                cy="40"
                r="1.5"
                fill="currentColor"
                className="text-purple-400"
              />
              <circle
                cx="40"
                cy="80"
                r="2.5"
                fill="currentColor"
                className="text-amber-400"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#doodle-pattern)" />
        </svg>
      </div>

      {/* Main SVG Canvas */}
      <svg
        width="100%"
        height="100%"
        className="relative z-10"
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
      >
        <defs>
          <filter id="doodle-glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="path-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="25%" stopColor="#059669" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="75%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        {/* Journey Paths */}
        {nodePositions.slice(0, -1).map((pos, index) => {
          const nextPos = nodePositions[index + 1];
          const isCompleted = currentJourney.stageDetails.completed.includes(
            index + 1
          );
          const pathStyles = ["curvy", "squiggly", "loopy", "zigzag", "spiral"];
          const pathStyle = pathStyles[index % pathStyles.length];

          return (
            <g key={`path-${index}`}>
              <DoodlePath
                startX={pos.x}
                startY={pos.y}
                endX={nextPos.x}
                endY={nextPos.y}
                style={pathStyle as any}
                className={`transition-colors duration-500 ${
                  isCompleted
                    ? "text-emerald-400"
                    : index === selectedStage
                    ? "text-blue-400"
                    : "text-slate-600"
                }`}
              />

              {/* Animated particles along the path */}
              {isCompleted && (
                <motion.circle
                  r="3"
                  className="fill-emerald-400"
                  initial={{ x: pos.x, y: pos.y }}
                  animate={{ x: nextPos.x, y: nextPos.y }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 0.3,
                  }}
                />
              )}
            </g>
          );
        })}

        {/* Journey Nodes */}
        {nodePositions.map((pos, index) => {
          const stage = stages[index];
          const isActive = selectedStage === index;
          const isCompleted = currentJourney.stageDetails.completed.includes(
            index + 1
          );
          const isCurrent = currentJourney.stageDetails.current === index + 1;

          return (
            <DoodleNode
              key={`node-${index}`}
              x={pos.x}
              y={pos.y}
              stage={stage}
              index={index}
              isActive={isActive}
              isCompleted={isCompleted}
              isCurrent={isCurrent}
              onClick={() => onStageClick(index)}
            />
          );
        })}

        {/* Stage Labels */}
        {nodePositions.map((pos, index) => {
          const stage = stages[index];
          const isActive = selectedStage === index;

          return (
            <g
              key={`label-${index}`}
              transform={`translate(${pos.x}, ${pos.y + 70})`}
            >
              <motion.rect
                x="-80"
                y="-15"
                width="160"
                height="30"
                rx="15"
                className={`transition-colors duration-300 ${
                  isActive
                    ? "fill-emerald-500/20 stroke-emerald-400"
                    : "fill-slate-800/80 stroke-slate-600"
                }`}
                strokeWidth="2"
                strokeDasharray="3,2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
              />
              <text
                x="0"
                y="-5"
                textAnchor="middle"
                className={`text-sm font-bold ${
                  isActive ? "fill-emerald-300" : "fill-slate-300"
                }`}
              >
                {stage.title}
              </text>
              <text
                x="0"
                y="8"
                textAnchor="middle"
                className="text-xs fill-slate-400"
              >
                {stage.duration}
              </text>
            </g>
          );
        })}

        {/* Floating Doodle Elements */}
        {[...Array(20)].map((_, i) => {
          const x = (dimensions.width / 20) * i + Math.random() * 50;
          const y = Math.random() * dimensions.height;
          const elements = [
            <Leaf className="w-4 h-4" />,
            <Sparkles className="w-3 h-3" />,
            <Heart className="w-3 h-3" />,
            <Star className="w-4 h-4" />,
          ];

          return (
            <motion.g
              key={`float-${i}`}
              transform={`translate(${x}, ${y})`}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 360],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
              className="text-emerald-400/50"
            >
              <foreignObject x="-8" y="-8" width="16" height="16">
                {elements[i % elements.length]}
              </foreignObject>
            </motion.g>
          );
        })}
      </svg>

      {/* Stage Detail Card */}
      <AnimatePresence>
        {selectedStage !== null && currentStage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            className="absolute bottom-6 left-6 right-6 z-20"
          >
            <div className="bg-gradient-to-br from-slate-800/95 via-emerald-900/30 to-slate-800/95 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/50 p-8 shadow-2xl relative">
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onStageClick(selectedStage!)}
                className="absolute top-4 right-4 w-10 h-10 bg-slate-700/50 hover:bg-red-500/20 border border-slate-600/50 hover:border-red-500/50 rounded-xl flex items-center justify-center text-slate-400 hover:text-red-400 transition-all duration-300 z-30"
                title="Close info panel"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </motion.button>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Stage Info */}
                <div className="lg:col-span-2">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center text-3xl text-white">
                      {currentStage.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {currentStage.title}
                      </h3>
                      <p className="text-emerald-400 text-lg">
                        {currentStage.subtitle}
                      </p>
                      <p className="text-slate-400">{currentStage.duration}</p>
                    </div>
                  </div>

                  <p className="text-slate-300 leading-relaxed mb-6">
                    {currentStage.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                      <MapPin className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                      <div className="text-emerald-400 font-bold text-lg">
                        {currentStage.location.split(",")[0]}
                      </div>
                      <div className="text-slate-400 text-sm">Location</div>
                    </div>
                    <div className="text-center p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                      <Clock className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <div className="text-blue-400 font-bold text-lg">
                        {currentStage.duration}
                      </div>
                      <div className="text-slate-400 text-sm">Duration</div>
                    </div>
                    <div className="text-center p-4 bg-purple-500/10 rounded-xl border border-purple-500/20">
                      <Database className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                      <div className="text-purple-400 font-bold text-sm font-mono">
                        {currentStage.blockchain.hash.slice(0, 8)}...
                      </div>
                      <div className="text-slate-400 text-sm">Block Hash</div>
                    </div>
                  </div>
                </div>

                {/* Live Metrics */}
                <div>
                  <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-400" />
                    Live Metrics
                  </h4>
                  <div className="space-y-3">
                    {Object.entries(currentJourney.realTimeMetrics).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl"
                        >
                          <span className="text-slate-400 text-sm capitalize">
                            {key.replace(/([A-Z])/g, " $1").trim()}:
                          </span>
                          <span className="text-white font-semibold">
                            {String(value)}
                          </span>
                        </div>
                      )
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-400 text-sm">
                        Journey Progress
                      </span>
                      <span className="text-emerald-400 font-bold">
                        {currentJourney.progress}%
                      </span>
                    </div>
                    <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-emerald-500 to-green-400 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${currentJourney.progress}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Buttons */}
      <div className="absolute top-6 right-6 flex flex-col gap-3 z-20">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 bg-emerald-500/20 backdrop-blur-sm border border-emerald-500/30 rounded-xl flex items-center justify-center text-emerald-400 hover:bg-emerald-500/30 transition-colors"
          title="Fullscreen"
        >
          <Maximize2 className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 rounded-xl flex items-center justify-center text-blue-400 hover:bg-blue-500/30 transition-colors"
          title="Share"
        >
          <Share className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded-xl flex items-center justify-center text-purple-400 hover:bg-purple-500/30 transition-colors"
          title="Download"
        >
          <Download className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
};

const EnhancedSeedJourneyPage = () => {
  const [seedJourneyData, setSeedJourneyData] = useState<any>(null);
  const [selectedStage, setSelectedStage] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedJourney, setSelectedJourney] = useState<any>(null);
  const [viewMode, setViewMode] = useState<
    "diagram" | "timeline" | "analytics"
  >("diagram");
  const [trailKey, setTrailKey] = useState(0);
  const [expandedDetails, setExpandedDetails] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef);
  const isDiagramInView = useInView(diagramRef);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/seed-journey");
        const data = await response.json();
        setSeedJourneyData(data[0]);
        setSelectedJourney(data[0].sampleJourneys[0]);
      } catch (error) {
        console.error("Error fetching seed journey data:", error);
      }
    };

    fetchData();
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (!seedJourneyData) return;
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setSelectedStage(
          (prev) => ((prev ?? -1) + 1) % seedJourneyData.journeyStages.length
        );
        setTrailKey((prev) => prev + 1);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, seedJourneyData]);

  // Handle stage selection
  const handleStageClick = useCallback((stageIndex: number) => {
    setSelectedStage((prev) => (prev === stageIndex ? null : stageIndex));
    setTrailKey((prev) => prev + 1);
  }, []);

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
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  if (!seedJourneyData || !selectedJourney) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 text-white flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Loading Journey Data...</h2>
            <p className="text-slate-400">Please wait a moment.</p>
          </div>
        </div>
      </Layout>
    );
  }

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
              colorStops={["#10B981", "#059669", "#3B82F6", "#8B5CF6"]}
              blend={0.8}
              amplitude={1.5}
            />
          </div>

          {/* Sacred geometry background with animated particles */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
            <svg viewBox="0 0 1200 800" className="w-full h-full">
              <defs>
                <pattern
                  id="sacred-pattern"
                  patternUnits="userSpaceOnUse"
                  width="120"
                  height="120"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <path
                    d="M60,10 L85,35 L60,60 L35,35 Z M60,60 L85,85 L60,110 L35,85 Z M10,60 L35,85 L60,60 L35,35 Z M60,60 L85,85 L110,60 L85,35 Z"
                    fill="currentColor"
                    opacity="0.3"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#sacred-pattern)" />
            </svg>
          </div>

          <div className="container mx-auto px-6 z-10 relative">
            <div className="max-w-7xl mx-auto text-center">
              {/* Enhanced Status Bar with Real-time Data */}

              <BlurText
                text="Sacred Journey Analytics"
                delay={200}
                animateBy="words"
                direction="top"
                className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 bg-clip-text text-transparent"
              />

              <div className="relative h-32 w-full mb-12">
                <TextPressure
                  text="From Sacred Seed to Global Healing"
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
                Experience the most advanced blockchain-powered journey tracking
                system for Ayurvedic herbs. From sacred seed selection to global
                distribution, every step is monitored, verified, and permanently
                recorded with complete transparency and traceability.
              </motion.p>

              {/* Journey Selection Cards */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto"
              >
                {seedJourneyData.sampleJourneys.map((journey, index) => (
                  <motion.button
                    key={journey.id}
                    onClick={() => setSelectedJourney(journey)}
                    whileHover={{ scale: 1.03, y: -5 }}
                    className={`p-8 rounded-3xl border-2 transition-all duration-500 ${
                      selectedJourney.id === journey.id
                        ? "bg-gradient-to-br from-emerald-600/40 via-emerald-500/30 to-green-600/40 border-emerald-400/60 shadow-2xl shadow-emerald-500/40"
                        : "bg-gradient-to-br from-slate-800/70 to-slate-700/70 border-slate-600/40 hover:border-emerald-500/50 shadow-xl hover:shadow-emerald-500/20"
                    } backdrop-blur-sm`}
                  >
                    <div className="flex items-center gap-6 mb-6">
                      <img
                        src={journey.image}
                        alt={journey.herbName}
                        className="w-20 h-20 rounded-2xl object-cover border-3 border-emerald-500/30 shadow-lg"
                      />
                      <div className="text-left flex-1">
                        <h3 className="text-white font-bold text-2xl mb-1">
                          {journey.herbName}
                        </h3>
                        <p className="text-emerald-400 text-lg italic">
                          {journey.scientificName}
                        </p>
                        <p className="text-slate-400 text-sm">
                          {journey.id} • {journey.batchSize}
                        </p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <div className="flex justify-between text-sm text-slate-400 mb-2">
                        <span>Journey Progress</span>
                        <span>{journey.progress}%</span>
                      </div>
                      <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-emerald-500 to-green-400 rounded-full transition-all duration-1000"
                          style={{ width: `${journey.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="text-center p-3 bg-emerald-500/10 rounded-xl">
                        <div className="text-emerald-400 font-bold text-lg">
                          {journey.status}
                        </div>
                        <div className="text-slate-400">Current Status</div>
                      </div>
                      <div className="text-center p-3 bg-blue-500/10 rounded-xl">
                        <div className="text-blue-400 font-bold text-lg">
                          {journey.qualityGrade}
                        </div>
                        <div className="text-slate-400">Quality Grade</div>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-600/30 flex justify-between text-sm">
                      <span className="text-slate-400">Destination:</span>
                      <span className="text-white font-semibold">
                        {journey.destinationCountry}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </motion.div>

              {/* Enhanced Controls */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="flex flex-wrap items-center justify-center gap-6"
              >
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 rounded-2xl font-bold text-white text-xl transition-all shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 hover:scale-105"
                >
                  {isPlaying ? (
                    <Pause className="w-7 h-7" />
                  ) : (
                    <Play className="w-7 h-7" />
                  )}
                  {isPlaying ? "Pause Journey" : "Start Auto-Journey"}
                </button>

                <button
                  onClick={() => {
                    setSelectedStage(null);
                    setIsPlaying(false);
                  }}
                  className="flex items-center gap-3 px-10 py-5 bg-slate-800/80 hover:bg-slate-700/80 border-2 border-slate-600/50 hover:border-emerald-500/50 rounded-2xl font-bold text-white text-xl transition-all shadow-xl backdrop-blur-sm"
                >
                  <RotateCcw className="w-7 h-7" />
                  Reset Journey
                </button>

                <div className="flex items-center gap-4 px-8 py-4 bg-slate-800/60 rounded-2xl border border-slate-600/40">
                  <span className="text-slate-400 font-medium">View Mode:</span>
                  {[
                    {
                      id: "diagram",
                      label: "Doodle Journey",
                      icon: <Move3D className="w-5 h-5" />,
                    },
                    {
                      id: "timeline",
                      label: "Timeline View",
                      icon: <BarChart3 className="w-5 h-5" />,
                    },
                    {
                      id: "analytics",
                      label: "Deep Analytics",
                      icon: <Activity className="w-5 h-5" />,
                    },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setViewMode(mode.id as any)}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                        viewMode === mode.id
                          ? "bg-emerald-600 text-white shadow-lg"
                          : "bg-slate-700/50 text-slate-400 hover:bg-slate-600/50 hover:text-slate-200"
                      }`}
                    >
                      {mode.icon}
                      {mode.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Floating sacred elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [-30, 30, -30],
                  x: [-20, 20, -20],
                  rotate: [0, 360, 0],
                }}
                transition={{
                  duration: 12 + Math.random() * 8,
                  repeat: Infinity,
                  delay: Math.random() * 10,
                }}
                className="absolute opacity-10"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              >
                {i % 5 === 0 && <Leaf className="w-12 h-12 text-emerald-400" />}
                {i % 5 === 1 && (
                  <TreePine className="w-10 h-10 text-green-400" />
                )}
                {i % 5 === 2 && (
                  <Flower2 className="w-11 h-11 text-amber-400" />
                )}
                {i % 5 === 3 && (
                  <Sparkles className="w-9 h-9 text-purple-400" />
                )}
                {i % 5 === 4 && (
                  <FlaskConical className="w-8 h-8 text-blue-400" />
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Main Content Section */}
        <section ref={diagramRef} className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-30">
            <Aurora
              colorStops={[
                seedJourneyData.journeyStages[selectedStage ?? 0].color,
                "#1e293b",
                seedJourneyData.journeyStages[selectedStage ?? 0].color,
              ]}
              amplitude={0.8}
              blend={0.4}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <BlurText
              text="Doodle Journey Visualization"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-4xl md:text-6xl font-bold text-center mb-16"
            />

            {/* Main Visualization Area */}
            <AnimatePresence mode="wait">
              {viewMode === "diagram" && (
                <motion.div
                  key="diagram"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="mb-16"
                >
                  <DoodleJourneyVisualization
                    stages={seedJourneyData.journeyStages}
                    selectedStage={selectedStage}
                    onStageClick={handleStageClick}
                    currentJourney={selectedJourney}
                    seedJourneyData={seedJourneyData}
                  />
                </motion.div>
              )}

              {viewMode === "timeline" && (
                <motion.div
                  key="timeline"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="mb-16"
                >
                  {/* Enhanced Timeline View */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <div className="relative">
                      {/* Main Timeline Line */}
                      <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 via-blue-500 to-purple-500 rounded-full"></div>

                      <div className="space-y-16">
                        {seedJourneyData.journeyStages.map((stage, index) => (
                          <motion.div
                            key={stage.id}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative pl-20 ${
                              selectedStage === index
                                ? "bg-gradient-to-r from-emerald-500/10 to-transparent rounded-2xl p-6 -ml-4"
                                : ""
                            }`}
                          >
                            {/* Timeline Node */}
                            <motion.div
                              whileHover={{ scale: 1.2 }}
                              onClick={() => handleStageClick(index)}
                              className={`absolute left-2 w-12 h-12 rounded-xl border-4 flex items-center justify-center text-2xl cursor-pointer transition-all duration-300 ${
                                selectedStage === index
                                  ? `bg-gradient-to-br ${stage.gradient} border-white shadow-2xl`
                                  : selectedJourney.stageDetails.completed.includes(
                                      index + 1
                                    )
                                  ? "bg-gradient-to-br from-green-600 to-emerald-600 border-green-400"
                                  : selectedJourney.stageDetails.current ===
                                    index + 1
                                  ? "bg-gradient-to-br from-blue-600 to-cyan-600 border-blue-400 animate-pulse"
                                  : "bg-slate-700 border-slate-500"
                              }`}
                            >
                              {stage.icon}
                            </motion.div>

                            {/* Content */}
                            <div className="ml-8">
                              <div className="flex items-center gap-4 mb-4">
                                <h3 className="text-2xl font-bold text-white">
                                  {stage.title}
                                </h3>
                                <span className="text-lg text-emerald-400 font-semibold">
                                  {stage.subtitle}
                                </span>
                                <div className="text-sm text-slate-400 px-3 py-1 bg-slate-700/50 rounded-full">
                                  {stage.duration}
                                </div>
                              </div>

                              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                                {expandedDetails
                                  ? stage.detailedProcess
                                  : stage.description}
                              </p>

                              {/* Stage Metrics Grid */}
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                {Object.entries(stage.qualityMetrics)
                                  .slice(0, 4)
                                  .map(([key, value]) => (
                                    <div
                                      key={key}
                                      className="text-center p-4 bg-slate-700/30 rounded-xl"
                                    >
                                      <div className="text-lg font-bold text-emerald-400">
                                        {String(value)}
                                      </div>
                                      <div className="text-slate-400 text-xs capitalize">
                                        {key.replace(/([A-Z])/g, " $1").trim()}
                                      </div>
                                    </div>
                                  ))}
                              </div>

                              {/* Location and Blockchain Info */}
                              <div className="flex flex-wrap gap-6 text-sm">
                                <div className="flex items-center gap-2">
                                  <MapPin className="w-4 h-4 text-blue-400" />
                                  <span className="text-slate-400">
                                    Location:
                                  </span>
                                  <span className="text-white font-semibold">
                                    {stage.location}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Database className="w-4 h-4 text-purple-400" />
                                  <span className="text-slate-400">Hash:</span>
                                  <span className="text-purple-400 font-mono">
                                    {stage.blockchain.hash}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-amber-400" />
                                  <span className="text-slate-400">Block:</span>
                                  <span className="text-amber-400 font-bold">
                                    {stage.blockchain.block.toLocaleString()}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {viewMode === "analytics" && (
                <motion.div
                  key="analytics"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  className="space-y-8"
                >
                  {/* Analytics Dashboard */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Quality Metrics Chart */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <BarChart3 className="w-6 h-6 text-emerald-400" />
                        Stage Quality Metrics
                      </h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart
                            data={seedJourneyData.journeyStages.map(
                              (stage, index) => ({
                                stage: stage.title,
                                quality:
                                  parseFloat(
                                    Object.values(stage.qualityMetrics)[0]
                                      ?.toString()
                                      .replace("%", "")
                                  ) || 95 + Math.random() * 5,
                                efficiency: 85 + Math.random() * 15,
                                compliance: 90 + Math.random() * 10,
                                sustainability: 88 + Math.random() * 12,
                              })
                            )}
                          >
                            <PolarGrid stroke="#374151" />
                            <PolarAngleAxis
                              dataKey="stage"
                              tick={{ fill: "#9CA3AF", fontSize: 12 }}
                            />
                            <PolarRadiusAxis
                              angle={30}
                              domain={[0, 100]}
                              tick={{ fill: "#9CA3AF", fontSize: 10 }}
                            />
                            <Radar
                              name="Quality Score"
                              dataKey="quality"
                              stroke="#10B981"
                              fill="#10B981"
                              fillOpacity={0.4}
                              strokeWidth={3}
                            />
                            <Radar
                              name="Efficiency"
                              dataKey="efficiency"
                              stroke="#3B82F6"
                              fill="#3B82F6"
                              fillOpacity={0.3}
                              strokeWidth={2}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Network Analytics */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Globe className="w-6 h-6 text-blue-400" />
                        Network Performance
                      </h3>
                      <div className="space-y-6">
                        {[
                          {
                            label: "Total Journeys",
                            value:
                              seedJourneyData.networkAnalytics.totalJourneys.toLocaleString(),
                            color: "#10B981",
                          },
                          {
                            label: "Success Rate",
                            value:
                              seedJourneyData.networkAnalytics
                                .qualitySuccessRate,
                            color: "#3B82F6",
                          },
                          {
                            label: "Global Reach",
                            value: `${seedJourneyData.networkAnalytics.globalReach} countries`,
                            color: "#8B5CF6",
                          },
                          {
                            label: "Customer Satisfaction",
                            value:
                              seedJourneyData.networkAnalytics
                                .customerSatisfaction,
                            color: "#F59E0B",
                          },
                          {
                            label: "Sustainability Score",
                            value:
                              seedJourneyData.networkAnalytics
                                .sustainabilityScore,
                            color: "#059669",
                          },
                        ].map((metric, index) => (
                          <div
                            key={metric.label}
                            className="flex items-center justify-between p-4 rounded-xl"
                            style={{ backgroundColor: `${metric.color}10` }}
                          >
                            <span className="text-slate-300 font-medium">
                              {metric.label}
                            </span>
                            <span
                              className="text-2xl font-bold"
                              style={{ color: metric.color }}
                            >
                              {metric.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Predictive Analytics */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Zap className="w-6 h-6 text-purple-400" />
                        AI Predictions & Insights
                      </h3>
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-4">
                            Demand Forecast
                          </h4>
                          <div className="space-y-3">
                            {seedJourneyData.predictiveInsights.demandForecast.map(
                              (prediction, index) => (
                                <div
                                  key={prediction.herb}
                                  className="flex items-center justify-between p-3 bg-purple-500/10 rounded-xl"
                                >
                                  <span className="text-slate-300">
                                    {prediction.herb}
                                  </span>
                                  <div className="flex items-center gap-3">
                                    <span className="text-purple-400 font-bold">
                                      {prediction.nextMonth}%
                                    </span>
                                    <span
                                      className={`text-sm px-2 py-1 rounded-full ${
                                        prediction.trend === "increasing"
                                          ? "bg-emerald-500/20 text-emerald-400"
                                          : prediction.trend === "stable"
                                          ? "bg-blue-500/20 text-blue-400"
                                          : "bg-amber-500/20 text-amber-400"
                                      }`}
                                    >
                                      {prediction.trend}
                                    </span>
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-lg font-semibold text-white mb-4">
                            Optimization Suggestions
                          </h4>
                          <div className="space-y-2">
                            {seedJourneyData.predictiveInsights.optimizationSuggestions.map(
                              (suggestion, index) => (
                                <div
                                  key={index}
                                  className="flex items-start gap-3 p-3 bg-slate-700/30 rounded-xl"
                                >
                                  <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5" />
                                  <span className="text-slate-300 text-sm">
                                    {suggestion}
                                  </span>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Current Stage Deep Dive */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Target className="w-6 h-6 text-amber-400" />
                        {selectedStage !== null ? (
                          <>
                            Stage {selectedStage + 1}:{" "}
                            {seedJourneyData.journeyStages[selectedStage].title}
                          </>
                        ) : (
                          "Select a Stage to View Details"
                        )}
                      </h3>

                      {selectedStage !== null ? (
                        <>
                          {/* Stage Image with Trail Effect */}
                          <div className="relative h-48 rounded-2xl overflow-hidden mb-6">
                            <img
                              src={
                                seedJourneyData.journeyStages[selectedStage]
                                  .images[0]
                              }
                              alt={
                                seedJourneyData.journeyStages[selectedStage]
                                  .title
                              }
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 opacity-30">
                              <ImageTrail
                                key={trailKey}
                                items={
                                  seedJourneyData.journeyStages[selectedStage]
                                    .images
                                }
                                variant={1}
                              />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-4 left-4">
                              <h4 className="text-xl font-bold text-white">
                                {
                                  seedJourneyData.journeyStages[selectedStage]
                                    .title
                                }
                              </h4>
                              <p className="text-amber-400">
                                {
                                  seedJourneyData.journeyStages[selectedStage]
                                    .location
                                }
                              </p>
                            </div>
                          </div>

                          {/* Detailed Metrics */}
                          <div className="grid grid-cols-2 gap-4 mb-6">
                            {Object.entries(
                              seedJourneyData.journeyStages[selectedStage]
                                .environmentalConditions
                            )
                              .slice(0, 4)
                              .map(([key, value]) => (
                                <div
                                  key={key}
                                  className="text-center p-3 bg-amber-500/10 rounded-xl"
                                >
                                  <div className="text-lg font-bold text-amber-400">
                                    {String(value)}
                                  </div>
                                  <div className="text-slate-400 text-xs capitalize">
                                    {key.replace(/([A-Z])/g, " $1").trim()}
                                  </div>
                                </div>
                              ))}
                          </div>

                          {/* Stakeholders */}
                          <div>
                            <h5 className="text-lg font-semibold text-white mb-3">
                              Key Stakeholders
                            </h5>
                            <div className="space-y-2">
                              {seedJourneyData.journeyStages[
                                selectedStage
                              ].stakeholders.map((stakeholder, index) => (
                                <div
                                  key={index}
                                  className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl"
                                >
                                  <span className="text-slate-300">
                                    {stakeholder.role}
                                  </span>
                                  <span className="text-amber-400 font-semibold">
                                    {stakeholder.name}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="text-center py-12">
                          <div className="text-6xl mb-4">🌱</div>
                          <p className="text-slate-400 text-lg">
                            Click on any stage in the diagram or timeline to see
                            detailed information
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Controls */}
            <div className="flex flex-wrap justify-center gap-4 mt-12">
              <button
                onClick={() => setExpandedDetails(!expandedDetails)}
                className="flex items-center gap-2 px-6 py-3 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600/50 rounded-xl text-white transition-all"
              >
                {expandedDetails ? (
                  <Minimize2 className="w-5 h-5" />
                ) : (
                  <Maximize2 className="w-5 h-5" />
                )}
                {expandedDetails ? "Show Less Detail" : "Show More Detail"}
              </button>

              <button className="flex items-center gap-2 px-6 py-3 bg-blue-700/50 hover:bg-blue-600/50 border border-blue-600/50 rounded-xl text-white transition-all">
                <Download className="w-5 h-5" />
                Export Report
              </button>

              <button className="flex items-center gap-2 px-6 py-3 bg-emerald-700/50 hover:bg-emerald-600/50 border border-emerald-600/50 rounded-xl text-white transition-all">
                <Share className="w-5 h-5" />
                Share Journey
              </button>
            </div>
          </div>
        </section>

        {/* Enhanced Call to Action */}
        <section className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-50">
            <Aurora
              colorStops={["#10B981", "#059669", "#3B82F6", "#8B5CF6"]}
              amplitude={0.9}
              blend={0.4}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <BlurText
              text="Experience Sacred Traceability"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-5xl md:text-7xl font-bold mb-8"
            />

            <p className="text-2xl text-slate-300 mb-16 max-w-4xl mx-auto leading-relaxed">
              Join the revolution in Ayurvedic herb traceability. Track your
              sacred journey from seed to shelf with unprecedented transparency,
              quality assurance, and blockchain-verified authenticity.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
              {[
                {
                  label: "Journey Success Rate",
                  value: seedJourneyData.networkAnalytics.qualitySuccessRate,
                  icon: <CheckCircle2 className="w-8 h-8" />,
                },
                {
                  label: "Global Delivery",
                  value: seedJourneyData.networkAnalytics.onTimeDelivery,
                  icon: <Globe className="w-8 h-8" />,
                },
                {
                  label: "Blockchain Verified",
                  value: `${(
                    seedJourneyData.networkAnalytics.blockchainTransactions /
                    1000000
                  ).toFixed(1)}M+`,
                  icon: <Database className="w-8 h-8" />,
                },
                {
                  label: "Customer Satisfaction",
                  value: seedJourneyData.networkAnalytics.customerSatisfaction,
                  icon: <Star className="w-8 h-8" />,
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
                <Search className="w-7 h-7" />
                Track Your Herb Journey
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-16 py-6 border-2 border-slate-600 hover:border-emerald-500 bg-slate-800/60 hover:bg-slate-700/80 rounded-3xl font-bold text-white text-xl backdrop-blur-sm transition-all flex items-center gap-4"
              >
                <Eye className="w-7 h-7" />
                Explore Demo Journey
              </motion.button>
            </div>

            {/* Enhanced Footer Statistics */}
            <div className="mt-20 p-8 bg-gradient-to-r from-slate-800/60 via-emerald-900/30 to-slate-800/60 backdrop-blur-xl rounded-3xl border border-emerald-500/20 max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-emerald-400 mb-2">
                    {
                      (seedJourneyData.networkAnalytics as any)
                        .totalValueTransacted
                    }
                  </div>
                  <div className="text-slate-400">Total Value Transacted</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400 mb-2">
                    {
                      (seedJourneyData.networkAnalytics as any)
                        .averageJourneyTime
                    }
                  </div>
                  <div className="text-slate-400">Average Journey Time</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400 mb-2">
                    {seedJourneyData.networkAnalytics.activeJourneys.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Currently Active</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-400 mb-2">
                    2025-09-09 10:41:46
                  </div>
                  <div className="text-slate-400">Last Updated</div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <span className="text-slate-400">Powered by</span>
                <span className="text-emerald-400 font-bold ml-2">
                  OushadhiChain Sacred Journey Network
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-blue-400 font-bold">
                  Ministry of AYUSH Certified
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-purple-400 font-bold">
                  User: abeergupta0
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-amber-400 font-bold">
                  Connected to Soil Classification Research
                </span>
              </div>
            </div>

            {/* Doodle Art Footer Elements */}
            <div className="mt-16 relative">
              <svg viewBox="0 0 800 200" className="w-full h-32 opacity-30">
                <defs>
                  <linearGradient
                    id="doodle-footer-gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="25%" stopColor="#3B82F6" />
                    <stop offset="50%" stopColor="#8B5CF6" />
                    <stop offset="75%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>

                {/* Doodle border design */}
                <motion.path
                  d="M50,100 Q100,50 150,100 T250,100 Q300,150 350,100 T450,100 Q500,50 550,100 T650,100 Q700,150 750,100"
                  stroke="url(#doodle-footer-gradient)"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray="8,4"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 3, ease: "easeInOut" }}
                />

                {/* Decorative elements */}
                {[...Array(12)].map((_, i) => {
                  const x = 70 + i * 55;
                  const y = 100 + Math.sin(i * 0.8) * 20;
                  const elements = [
                    <circle
                      cx={x}
                      cy={y}
                      r="3"
                      fill="currentColor"
                      className="text-emerald-400"
                    />,
                    <rect
                      x={x - 2}
                      y={y - 2}
                      width="4"
                      height="4"
                      fill="currentColor"
                      className="text-blue-400"
                      transform={`rotate(45 ${x} ${y})`}
                    />,
                    <polygon
                      points={`${x},${y - 4} ${x + 3},${y + 2} ${x - 3},${
                        y + 2
                      }`}
                      fill="currentColor"
                      className="text-purple-400"
                    />,
                  ];

                  return (
                    <motion.g
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                    >
                      {elements[i % 3]}
                    </motion.g>
                  );
                })}
              </svg>
            </div>
          </div>
        </section>

        {/* Floating Doodle Action Button */}
        <motion.div
          className="fixed bottom-8 right-8 z-50"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 2, type: "spring", stiffness: 200 }}
        >
          <motion.button
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl shadow-2xl shadow-emerald-500/50 flex items-center justify-center text-white border-4 border-white/20"
            style={{
              background:
                "conic-gradient(from 0deg, #10B981, #059669, #3B82F6, #8B5CF6, #10B981)",
            }}
          >
            <Heart className="w-8 h-8" />
          </motion.button>

          {/* Doodle decoration around button */}
          <svg className="absolute inset-0 w-16 h-16 pointer-events-none">
            <motion.circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4,2"
              className="text-emerald-400"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            {[...Array(8)].map((_, i) => {
              const angle = (i * 45 * Math.PI) / 180;
              const x = 32 + Math.cos(angle) * 35;
              const y = 32 + Math.sin(angle) * 35;
              return (
                <motion.circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="2"
                  className="fill-emerald-400"
                  animate={{
                    scale: [0.5, 1.5, 0.5],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.25,
                  }}
                />
              );
            })}
          </svg>
        </motion.div>
      </div>
    </Layout>
  );
};

export default EnhancedSeedJourneyPage;
