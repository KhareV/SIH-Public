"use client";
import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  Leaf,
  TreePine,
  Flower2,
  Shield,
  Users,
  Sparkles,
  MapPin,
  TrendingUp,
  Database,
  Eye,
  Zap,
  Clock,
  User,
  Bell,
  FlaskConical,
  Globe,
  QrCode,
  Truck,
  CheckCircle2,
  Award,
} from "lucide-react";
import Image from "next/image";

type FeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
  currentUser?: string;
  currentTime?: string;
  purityLevel?: "premium" | "high" | "standard";
  herbCount?: number;
  authenticity?: number;
};

function FeatureCard({
  icon,
  title,
  description,
  delay,
  currentUser,
  currentTime,
  purityLevel = "standard",
  herbCount,
  authenticity,
}: FeatureCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  const getPurityColor = (purity: string) => {
    switch (purity) {
      case "premium":
        return "from-emerald-600 to-green-500";
      case "high":
        return "from-blue-600 to-cyan-500";
      default:
        return "from-amber-600 to-orange-500";
    }
  };

  const getPurityBorder = (purity: string) => {
    switch (purity) {
      case "premium":
        return "border-emerald-700/30";
      case "high":
        return "border-blue-700/30";
      default:
        return "border-amber-700/30";
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 60, scale: 0.9 }
      }
      transition={{ duration: 0.8, delay, type: "spring", bounce: 0.3 }}
      className={`bg-gradient-to-br from-slate-900/80 via-emerald-900/20 to-slate-900/80 backdrop-blur-xl border-2 ${getPurityBorder(
        purityLevel
      )} rounded-3xl p-10 hover:bg-gradient-to-br hover:from-slate-800/90 hover:via-emerald-900/30 hover:to-slate-800/90 transition-all duration-500 group flex flex-col h-full relative overflow-hidden shadow-2xl shadow-emerald-500/10`}
    >
      {/* Sacred Botanical Grid Background */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 2px 2px, rgba(16, 185, 129, 0.4) 2px, transparent 2px),
              radial-gradient(circle at 30px 30px, rgba(245, 158, 11, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px, 60px 60px",
          }}
        />
      </div>

      {/* Floating Botanical Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse opacity-15"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 3}s`,
            }}
          >
            {i % 4 === 0 && (
              <Leaf className="w-4 h-4 text-emerald-400 transform rotate-12" />
            )}
            {i % 4 === 1 && <TreePine className="w-3 h-3 text-green-500" />}
            {i % 4 === 2 && (
              <Flower2 className="w-4 h-4 text-amber-400 transform -rotate-12" />
            )}
            {i % 4 === 3 && <Sparkles className="w-3 h-3 text-purple-400" />}
          </div>
        ))}
      </div>

      {/* Enhanced Icon Container */}
      <div className="relative mb-8 w-20 h-20 flex items-center justify-center rounded-2xl overflow-hidden group-hover:scale-110 transition-transform duration-500">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${getPurityColor(
            purityLevel
          )} opacity-90`}
        />
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
        <div className="z-10 text-3xl text-white relative">
          {icon}
          <div className="absolute -inset-3 bg-white/10 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
        {purityLevel === "premium" && (
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-3 h-3 text-white" />
          </div>
        )}
      </div>

      {/* Enhanced Content */}
      <h3 className="text-2xl font-bold mb-6 transition-all duration-300 group-hover:text-emerald-400 relative z-10 leading-tight">
        {title}
        {purityLevel === "premium" && (
          <div className="inline-flex items-center ml-3">
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
          </div>
        )}
      </h3>

      <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300 leading-relaxed flex-grow text-lg">
        {description}
      </p>

      {/* Ayurvedic Stats */}
      {(herbCount || authenticity) && (
        <div className="mt-8 p-6 bg-gradient-to-r from-slate-800/60 via-emerald-900/30 to-slate-800/60 rounded-2xl border border-emerald-500/20">
          <div className="grid grid-cols-2 gap-6 text-center">
            {herbCount && (
              <div>
                <div className="text-emerald-400 text-2xl font-bold">
                  {herbCount.toLocaleString()}
                </div>
                <div className="text-sm text-emerald-300">Herbs Verified</div>
              </div>
            )}
            {authenticity && (
              <div>
                <div className="text-amber-400 text-2xl font-bold">
                  {authenticity}%
                </div>
                <div className="text-sm text-amber-300">Authenticity</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Enhanced User & Time Info */}
      {currentUser && currentTime && (
        <div className="mt-6 mb-2 flex items-center text-sm text-slate-500 border-t border-emerald-800/30 pt-6">
          <User className="w-4 h-4 mr-2 text-emerald-400" />
          <span className="text-emerald-400 font-bold">{currentUser}</span>
          <span className="mx-3 text-emerald-600">•</span>
          <Clock className="w-4 h-4 mr-2 text-amber-400" />
          <span className="text-amber-400 font-mono">{currentTime}</span>
          <div className="ml-auto flex items-center">
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse mr-2" />
            <span className="text-sm font-medium text-emerald-400">Live</span>
          </div>
        </div>
      )}

      {/* Enhanced Hover Action */}
      <div className="mt-auto pt-8 flex items-center text-emerald-400 font-bold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 text-lg">
        <span>Verify Now</span>
        <FlaskConical className="ml-3 w-5 h-5 group-hover:animate-pulse" />
      </div>

      {/* Enhanced Botanical Glow Effect */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${getPurityColor(
          purityLevel
        )} opacity-0 group-hover:opacity-8 transition-opacity duration-500 rounded-3xl`}
      />

      {/* Sacred Geometry Corner */}
      <div className="absolute -top-2 -right-2 w-8 h-8 opacity-10 group-hover:opacity-20 transition-opacity">
        <svg viewBox="0 0 32 32" className="w-full h-full">
          <circle
            cx="16"
            cy="16"
            r="14"
            fill="none"
            stroke="rgba(16, 185, 129, 0.6)"
            strokeWidth="2"
          />
          <path
            d="M16,4 L20,12 L16,20 L12,12 Z"
            fill="rgba(16, 185, 129, 0.3)"
          />
        </svg>
      </div>
    </motion.div>
  );
}

type SupplyChainCardProps = {
  title: string;
  description: string;
  delay: number;
  traceabilityData: {
    metric: string;
    value: string;
    trend: "up" | "down" | "stable";
    color: string;
  }[];
};

function SupplyChainCard({
  title,
  description,
  delay,
  traceabilityData,
}: SupplyChainCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-emerald-400" />;
      case "down":
        return <TrendingUp className="w-4 h-4 text-red-400 rotate-180" />;
      default:
        return <Sparkles className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60, rotateX: -15 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, rotateX: 0 }
          : { opacity: 0, y: 60, rotateX: -15 }
      }
      transition={{ duration: 0.8, delay, type: "spring" }}
      className="bg-gradient-to-br from-slate-900/90 via-emerald-900/20 to-amber-900/90 backdrop-blur-xl border-2 border-emerald-500/30 rounded-3xl overflow-hidden hover:bg-gradient-to-br hover:from-slate-800/95 hover:via-emerald-900/30 hover:to-amber-800/95 transition-all duration-500 group h-full flex flex-col relative shadow-2xl shadow-emerald-500/15"
      style={{ perspective: "1200px" }}
    >
      {/* Enhanced Supply Chain Visualization */}
      <div className="relative h-80 w-full overflow-hidden bg-gradient-to-br from-emerald-800/60 via-slate-800/50 to-amber-800/60">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent z-10" />

        {/* Blockchain Network Animation */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 500 120" className="w-full h-32 opacity-40">
            <path
              d="M0,60 L60,60 L70,30 L80,90 L90,60 L150,60 L160,45 L170,75 L180,60 L240,60 L250,40 L260,80 L270,60 L500,60"
              stroke="url(#blockchainGradient)"
              strokeWidth="3"
              fill="none"
              className="animate-pulse"
            />
            <defs>
              <linearGradient
                id="blockchainGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="50%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Enhanced Supply Chain Metrics Overlay */}
        <div className="absolute bottom-6 left-6 right-6 z-20">
          <div className="grid grid-cols-2 gap-4">
            {traceabilityData.map((data, i) => (
              <div
                key={i}
                className="bg-gradient-to-r from-slate-900/90 via-emerald-900/30 to-slate-900/90 rounded-2xl p-4 backdrop-blur-sm border border-emerald-500/20"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-emerald-300 font-medium">
                    {data.metric}
                  </span>
                  {getTrendIcon(data.trend)}
                </div>
                <div className={`text-xl font-bold ${data.color}`}>
                  {data.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating herbs */}
        <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
          <TreePine className="w-8 h-8 text-emerald-400 animate-bounce" />
        </div>
        <div className="absolute bottom-16 left-4 opacity-15 group-hover:opacity-30 transition-opacity">
          <Leaf className="w-6 h-6 text-amber-400 transform rotate-45" />
        </div>
      </div>

      {/* Enhanced Card Content */}
      <div className="p-10 flex flex-col flex-grow relative">
        <h3 className="text-2xl font-bold mb-6 transition-colors duration-300 group-hover:text-emerald-400 flex items-center gap-3 leading-tight">
          {title}
          <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
        </h3>

        <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300 leading-relaxed text-lg">
          {description}
        </p>

        <div className="mt-auto pt-8 flex items-center text-emerald-400 font-bold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 text-lg">
          <span>View Traceability</span>
          <Eye className="ml-3 w-5 h-5" />
        </div>
      </div>
    </motion.div>
  );
}

export default function AyurvedicFeatures() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const currentUser = "vkhare2909";
  const currentTime = "2025-09-08 13:22:15";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Enhanced title animation
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
        },
        opacity: 0,
        y: 80,
        duration: 1,
        ease: "power4.out",
      });

      // Botanical growth line animation
      gsap.to(".growth-line", {
        height: "100%",
        duration: 5,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: ".growth-container",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Floating botanical symbols
      gsap.to(".floating-botanical", {
        y: -25,
        rotation: 10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.4,
      });

      // Sacred mandala rotation
      gsap.to(".sacred-mandala", {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: "none",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const ayurvedicFeatures = [
    {
      icon: <QrCode />,
      title: "Blockchain Herb Verification",
      description:
        "Revolutionary blockchain technology ensures complete authenticity of every Ayurvedic herb from seed to shelf, with immutable quality certificates and origin verification.",
      purityLevel: "premium" as const,
      herbCount: 2847,
      authenticity: 98,
    },
    {
      icon: <FlaskConical />,
      title: "AI-Powered Quality Analysis",
      description:
        "Advanced machine learning algorithms analyze chemical fingerprints, potency levels, and traditional quality markers to ensure premium grade Ayurvedic herbs meet ancient standards.",
      purityLevel: "high" as const,
      herbCount: 1523,
      authenticity: 96,
    },
    {
      icon: <MapPin />,
      title: "Real-Time Geo-Tracking",
      description:
        "Continuous monitoring of herb journey from sacred cultivation sites through processing facilities to final distribution, with GPS verification and environmental condition tracking.",
      purityLevel: "standard" as const,
      herbCount: 4291,
      authenticity: 94,
    },
    {
      icon: <Shield />,
      title: "Ministry AYUSH Compliance",
      description:
        "Full compliance with Ministry of AYUSH regulations and international quality standards, ensuring safety, purity, and therapeutic efficacy of traditional Ayurvedic formulations.",
      purityLevel: "premium" as const,
      authenticity: 99,
    },
    {
      icon: <Database />,
      title: "Traditional Knowledge Integration",
      description:
        "Seamless integration of ancient Ayurvedic texts, traditional preparation methods, and modern quality control to preserve heritage while ensuring contemporary safety standards.",
      herbCount: 8756,
      authenticity: 97,
    },
  ];

  const supplyChainCards = [
    {
      title: "Sacred Cultivation Tracking",
      description:
        "Monitor herbs from sacred soil to harvest with traditional farming practices validated through blockchain technology and environmental sensor integration.",
      delay: 0.6,
      traceabilityData: [
        {
          metric: "Organic Farms",
          value: "2,847",
          trend: "up" as const,
          color: "text-emerald-400",
        },
        {
          metric: "Soil Purity",
          value: "98.7%",
          trend: "up" as const,
          color: "text-green-400",
        },
        {
          metric: "Harvest Time",
          value: "Optimal",
          trend: "stable" as const,
          color: "text-blue-400",
        },
        {
          metric: "Quality Grade",
          value: "Premium",
          trend: "up" as const,
          color: "text-amber-400",
        },
      ],
    },
    {
      title: "Processing & Authentication",
      description:
        "Traditional processing methods combined with modern quality control, ensuring authentic preparation while maintaining therapeutic properties through verified blockchain records.",
      delay: 0.7,
      traceabilityData: [
        {
          metric: "Processing Labs",
          value: "156",
          trend: "up" as const,
          color: "text-purple-400",
        },
        {
          metric: "Purity Tests",
          value: "100%",
          trend: "stable" as const,
          color: "text-emerald-400",
        },
        {
          metric: "Authenticity",
          value: "97.2%",
          trend: "up" as const,
          color: "text-blue-400",
        },
        {
          metric: "Traditional Methods",
          value: "Verified",
          trend: "stable" as const,
          color: "text-amber-400",
        },
      ],
    },
    {
      title: "Global Distribution Network",
      description:
        "Intelligent supply chain management with automated quality monitoring, real-time tracking, and blockchain verification ensuring authentic Ayurvedic herbs reach global markets.",
      delay: 0.8,
      traceabilityData: [
        {
          metric: "Distribution Centers",
          value: "247",
          trend: "up" as const,
          color: "text-cyan-400",
        },
        {
          metric: "Delivery Time",
          value: "2.3 days",
          trend: "down" as const,
          color: "text-emerald-400",
        },
        {
          metric: "Customer Satisfaction",
          value: "4.9/5",
          trend: "up" as const,
          color: "text-amber-400",
        },
        {
          metric: "Global Reach",
          value: "47 countries",
          trend: "up" as const,
          color: "text-purple-400",
        },
      ],
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="ayurvedic-features"
      className="py-32 relative overflow-hidden"
    >
      {/* Enhanced Botanical Gradient Overlays */}
      <div
        className="absolute top-0 left-0 w-full h-48 z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15, 23, 42, 1), rgba(15, 23, 42, 0))",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-full h-48 z-10"
        style={{
          background:
            "linear-gradient(to top, rgba(15, 23, 42, 1), rgba(15, 23, 42, 0))",
        }}
      />

      {/* Sacred Growth Line */}
      <div className="absolute left-0 top-0 bottom-0 w-16 overflow-hidden hidden lg:block">
        <div className="growth-container h-full relative">
          <div className="absolute bottom-0 left-0 w-full growth-line h-0">
            <svg
              viewBox="0 0 64 1200"
              width="64"
              height="100%"
              preserveAspectRatio="none"
              className="opacity-30"
            >
              <path
                d="M32,0 Q50,150 20,250 Q10,350 40,450 Q55,550 25,650 Q15,750 45,850 Q60,950 30,1050 Q20,1150 32,1200"
                stroke="#10B981"
                strokeWidth="4"
                fill="none"
                strokeDasharray="30 10"
              />
              {/* Botanical growth points */}
              <circle cx="32" cy="250" r="6" fill="#F59E0B" opacity="0.8" />
              <circle cx="32" cy="450" r="8" fill="#10B981" opacity="0.8" />
              <circle cx="32" cy="650" r="6" fill="#8B5CF6" opacity="0.8" />
              <circle cx="32" cy="850" r="7" fill="#10B981" opacity="0.8" />

              {/* Leaf symbols */}
              <path
                d="M28,245 Q32,240 36,245 Q32,255 28,245"
                fill="#10B981"
                opacity="0.6"
              />
              <path
                d="M27,445 Q32,435 37,445 Q32,460 27,445"
                fill="#F59E0B"
                opacity="0.6"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Floating Botanical Symbols */}
      <div className="absolute right-10 top-32 bottom-0 w-20 overflow-hidden hidden lg:block">
        <div className="h-full relative">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute floating-botanical opacity-20"
              style={{
                top: `${i * 10}%`,
                left: `${i % 2 === 0 ? "0" : "60%"}`,
                animationDelay: `${i * 0.7}s`,
              }}
            >
              {i % 5 === 0 && (
                <Leaf className="w-8 h-8 text-emerald-400 transform rotate-12" />
              )}
              {i % 5 === 1 && <TreePine className="w-6 h-6 text-green-500" />}
              {i % 5 === 2 && <Flower2 className="w-7 h-7 text-amber-400" />}
              {i % 5 === 3 && (
                <FlaskConical className="w-6 h-6 text-purple-400" />
              )}
              {i % 5 === 4 && <Globe className="w-7 h-7 text-blue-400" />}
            </div>
          ))}
        </div>
      </div>

      {/* Sacred Mandala */}
      <div className="absolute top-24 right-24 z-0 hidden xl:block">
        <div className="relative w-32 h-32">
          <div className="absolute inset-0 sacred-mandala opacity-10">
            <svg viewBox="0 0 128 128" width="100%" height="100%">
              <circle
                cx="64"
                cy="64"
                r="60"
                fill="none"
                stroke="rgba(16, 185, 129, 0.5)"
                strokeWidth="2"
              />
              <circle
                cx="64"
                cy="64"
                r="40"
                fill="none"
                stroke="rgba(245, 158, 11, 0.4)"
                strokeWidth="1.5"
              />
              <circle
                cx="64"
                cy="64"
                r="20"
                fill="none"
                stroke="rgba(168, 85, 247, 0.5)"
                strokeWidth="2"
              />
              <path
                d="M64,4 L72,32 L64,60 L56,32 Z M64,68 L72,96 L64,124 L56,96 Z M4,64 L32,72 L60,64 L32,56 Z M68,64 L96,72 L124,64 L96,56 Z"
                fill="rgba(16, 185, 129, 0.2)"
              />
              <path
                d="M64,24 Q80,40 64,56 Q48,40 64,24 Z M64,72 Q80,88 64,104 Q48,88 64,72 Z M24,64 Q40,48 56,64 Q40,80 24,64 Z M72,64 Q88,48 104,64 Q88,80 72,64 Z"
                fill="rgba(245, 158, 11, 0.15)"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-20">
        {/* Enhanced Section Header */}
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 uppercase tracking-wider flex items-center justify-center gap-4"
          >
            <Leaf className="w-6 h-6 text-emerald-400 animate-pulse" />
            Ministry of AYUSH • Blockchain Innovation Platform
            <TreePine className="w-6 h-6 text-green-400" />
          </motion.span>

          <h2
            ref={titleRef}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mt-8 mb-10 leading-tight"
          >
            <span className="bg-gradient-to-r from-slate-200 via-white to-slate-200 bg-clip-text text-transparent block mb-4">
              Revolutionizing Ayurvedic Heritage with
            </span>
            <span className="bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 bg-clip-text text-transparent">
              Blockchain Traceability
            </span>
          </h2>

          <p className="text-slate-400 max-w-5xl mx-auto text-xl leading-relaxed">
            OushadhiChain combines ancient Ayurvedic wisdom with cutting-edge
            blockchain technology, ensuring{" "}
            <span className="text-emerald-400 font-semibold">
              complete herb authenticity
            </span>
            ,
            <span className="text-amber-400 font-semibold mx-2">
              supply chain transparency
            </span>
            , and
            <span className="text-purple-400 font-semibold">
              traditional quality preservation
            </span>
            from sacred cultivation to healing formulation.
          </p>
        </div>

        {/* Enhanced Main Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 mb-24">
          {ayurvedicFeatures.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.2}
              currentUser={index === 0 ? currentUser : undefined}
              currentTime={index === 0 ? currentTime : undefined}
              purityLevel={feature.purityLevel}
              herbCount={feature.herbCount}
              authenticity={feature.authenticity}
            />
          ))}
        </div>

        {/* Enhanced Ministry Alert Banner */}
        <div className="mb-24 relative overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-900/40 via-amber-900/30 to-purple-900/40 backdrop-blur-xl rounded-3xl p-10 border-2 border-emerald-500/40 shadow-2xl shadow-emerald-500/20">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/8 via-amber-500/8 to-purple-500/8 animate-pulse" />
            <div className="flex flex-col xl:flex-row items-center justify-between relative z-10">
              <div className="flex items-center mb-8 xl:mb-0">
                <div className="bg-emerald-500/20 p-6 rounded-2xl mr-8 backdrop-blur-sm border-2 border-emerald-600/40">
                  <Award className="text-emerald-400 text-4xl animate-pulse" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-emerald-300 mb-3 flex items-center gap-3">
                    Premium Herb Verification System
                    <Bell className="w-6 h-6 animate-bounce" />
                  </h3>
                  <p className="text-slate-300 text-xl leading-relaxed">
                    2,847 premium Ayurvedic herbs currently verified and tracked
                    through our blockchain network
                  </p>
                  <div className="flex items-center gap-6 mt-3 text-lg text-slate-400">
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-400" />
                      <span className="text-amber-400 font-mono">
                        {currentTime}
                      </span>
                    </span>
                    <span className="flex items-center gap-2">
                      <User className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">
                        {currentUser}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-10 py-5 rounded-2xl transition-all duration-400 font-bold flex items-center gap-3 shadow-xl shadow-emerald-500/25 text-lg"
              >
                <FlaskConical className="w-6 h-6" />
                Verify Herbs Now
                <Sparkles className="w-5 h-5 animate-pulse" />
              </motion.button>
            </div>

            {/* Enhanced Sacred Geometry Pattern */}
            <div className="absolute -right-16 -bottom-16 w-64 h-64 opacity-5">
              <svg viewBox="0 0 120 120" width="100%" height="100%">
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="3"
                />
                <path
                  d="M60,10 L80,40 L60,70 L40,40 Z M60,50 L80,80 L60,110 L40,80 Z M10,60 L40,80 L70,60 L40,40 Z M50,60 L80,80 L110,60 L80,40 Z"
                  fill="#10B981"
                  opacity="0.8"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Enhanced Supply Chain Cards */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          {supplyChainCards.map((card, index) => (
            <SupplyChainCard
              key={index}
              title={card.title}
              description={card.description}
              delay={card.delay}
              traceabilityData={card.traceabilityData}
            />
          ))}
        </div>
      </div>

      {/* Enhanced Sacred Botanical Lighting */}
      <div
        className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] rounded-full blur-[200px] pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 25% 35%, rgba(16, 185, 129, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 75% 65%, rgba(245, 158, 11, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 50% 15%, rgba(168, 85, 247, 0.12) 0%, transparent 50%),
            radial-gradient(circle at 15% 85%, rgba(59, 130, 246, 0.1) 0%, transparent 40%)
          `,
        }}
      />

      <style jsx>{`
        @keyframes botanicalPulse {
          0%,
          100% {
            opacity: 0.4;
            transform: scale(1) rotate(0deg);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.08) rotate(180deg);
          }
        }

        @keyframes herbalGrow {
          0%,
          100% {
            transform: scale(1) translateY(0px);
          }
          25% {
            transform: scale(1.1) translateY(-10px);
          }
          50% {
            transform: scale(1.05) translateY(-5px);
          }
          75% {
            transform: scale(1.12) translateY(-15px);
          }
        }

        @keyframes sacredRotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        .botanical-heartbeat {
          animation: herbalGrow 4s infinite;
        }

        .botanical-glow {
          animation: botanicalPulse 5s ease-in-out infinite;
        }

        .sacred-mandala {
          animation: sacredRotate 20s linear infinite;
        }

        /* Enhanced backdrop blur for better browser support */
        .backdrop-blur-xl {
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }

        /* Custom gradient animations */
        .animate-gradient {
          background-size: 400% 400%;
          animation: gradient-shift 8s ease infinite;
        }

        @keyframes gradient-shift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
    </section>
  );
}
