"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Leaf,
  TreePine,
  Flower2,
  Shield,
  MapPin,
  TrendingUp,
  FlaskConical,
  Users,
  Database,
  Clock,
  User,
  QrCode,
  Globe,
  Bell,
  Sparkles,
  CheckCircle2,
  Award,
  Truck,
} from "lucide-react";

export default function AyurvedicWorkflow() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const currentDateTime = "2025-09-08 13:27:03";
  const currentUser = "vkhare2909";

  useEffect(() => {
    if (!timelineRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    // Enhanced botanical timeline animation
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: timelineRef.current,
        start: "top 75%",
        end: "bottom 25%",
        scrub: 1,
      },
    });

    // Botanical growth progress line
    timeline.to(".timeline-progress", {
      height: "100%",
      duration: 1.2,
      ease: "power3.inOut",
    });

    // Sacred pulsing botanical indicators
    timeline.to(
      ".botanical-pulse",
      {
        scale: 1.15,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        stagger: 0.4,
      },
      0
    );

    const steps = gsap.utils.toArray(".timeline-step");
    steps.forEach((step, i) => {
      gsap.to(step as Element, {
        scrollTrigger: {
          trigger: step as Element,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 1,
        x: 0,
        rotationY: 0,
        duration: 1.2,
        ease: "power4.out",
      });

      // Botanical icon animations
      gsap.from(`.botanical-icon-${i}`, {
        scale: 0,
        opacity: 0,
        rotation: -270,
        duration: 1,
        ease: "back.out(2.5)",
        scrollTrigger: {
          trigger: step as Element,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        stagger: 0.15,
      });

      // Blockchain data visualization
      gsap.from(`.blockchain-data-${i}`, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: step as Element,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      // Floating herbs animation
      gsap.to(`.floating-herb-${i}`, {
        y: -20,
        rotation: 360,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.3,
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const ayurvedicSteps = [
    {
      title: "Seed & Cultivation Tracking",
      description:
        "Complete blockchain registration of Ayurvedic herb seeds from certified organic farms, including soil quality analysis, traditional planting methods, and sacred timing according to Ayurvedic calendar principles.",
      image:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80",
      gradient: "from-emerald-600 to-green-700",
      icon: <TreePine className="h-6 w-6" />,
      purityLevel: "premium",
      blockchainData: {
        metric: "Verified Farms",
        value: "2,847",
        trend: "up",
      },
    },
    {
      title: "AI-Powered Quality Analysis",
      description:
        "Advanced machine learning algorithms analyze botanical DNA fingerprints, chemical compound profiles, potency levels, and traditional quality markers to ensure authentic Ayurvedic grade herbs meeting ancient standards.",
      image:
        "https://images.unsplash.com/photo-1583912267550-3e9754e6ea3c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80",
      gradient: "from-purple-600 to-violet-700",
      icon: <FlaskConical className="h-6 w-6" />,
      purityLevel: "high",
      blockchainData: {
        metric: "Purity Analysis",
        value: "98.7%",
        trend: "stable",
      },
    },
    {
      title: "Real-Time Harvest Monitoring",
      description:
        "Continuous monitoring of herb maturation through IoT sensors, satellite imagery, and traditional knowledge systems with intelligent alerts for optimal harvest timing based on Ayurvedic principles.",
      image:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80",
      gradient: "from-amber-600 to-orange-600",
      icon: <MapPin className="h-6 w-6" />,
      purityLevel: "premium",
      blockchainData: {
        metric: "Active Tracking",
        value: "156,429",
        trend: "up",
      },
    },
    {
      title: "Blockchain Authentication",
      description:
        "Immutable blockchain verification generates unique digital certificates for each herb batch, creating permanent authenticity records with smart contract validation and NFT-based quality assurance.",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80",
      gradient: "from-blue-600 to-cyan-600",
      icon: <QrCode className="h-6 w-6" />,
      purityLevel: "premium",
      blockchainData: {
        metric: "Certificates",
        value: "247,891",
        trend: "up",
      },
    },
    {
      title: "Traditional Processing Validation",
      description:
        "Integration of ancient Ayurvedic processing methods with modern quality control, ensuring authentic preparation techniques while maintaining therapeutic properties through verified blockchain protocols.",
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80",
      gradient: "from-teal-600 to-green-600",
      icon: <Award className="h-6 w-6" />,
      purityLevel: "high",
      blockchainData: {
        metric: "Processed Batches",
        value: "89,523",
        trend: "stable",
      },
    },
    {
      title: "Global Distribution Network",
      description:
        "Intelligent supply chain coordination with automated quality monitoring, real-time tracking, and blockchain verification ensuring authentic Ayurvedic herbs reach global markets with complete traceability.",
      image:
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80",
      gradient: "from-indigo-600 to-purple-600",
      icon: <Globe className="h-6 w-6" />,
      purityLevel: "premium",
      blockchainData: {
        metric: "Global Reach",
        value: "47 countries",
        trend: "up",
      },
    },
  ];

  const getPurityColor = (purityLevel: string) => {
    switch (purityLevel) {
      case "premium":
        return "border-emerald-500/50 bg-emerald-500/15";
      case "high":
        return "border-amber-500/50 bg-amber-500/15";
      default:
        return "border-blue-500/50 bg-blue-500/15";
    }
  };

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
    <section
      ref={sectionRef}
      id="ayurvedic-workflow"
      className="py-32 relative overflow-hidden"
      style={{
        background: `
          linear-gradient(135deg, 
            rgba(15, 23, 42, 1) 0%, 
            rgba(6, 78, 59, 0.15) 25%,
            rgba(30, 41, 59, 0.95) 50%, 
            rgba(120, 53, 15, 0.1) 75%,
            rgba(15, 23, 42, 1) 100%
          )
        `,
      }}
    >
      {/* Sacred Botanical Grid Background */}
      <div className="absolute inset-0 opacity-[0.04]">
        <svg
          viewBox="0 0 500 500"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="botanical-grid-pattern"
              patternUnits="userSpaceOnUse"
              width="80"
              height="80"
              patternTransform="rotate(30)"
            >
              <path
                d="M40,20 L40,60 M20,40 L60,40"
                stroke="#10B981"
                strokeWidth="1.5"
              />
              <circle
                cx="40"
                cy="40"
                r="12"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="1"
              />
              <path
                d="M30,30 Q40,25 50,30 Q45,40 40,50 Q35,40 30,30"
                fill="none"
                stroke="#8B5CF6"
                strokeWidth="1"
              />
              <path
                d="M35,35 L45,45 M45,35 L35,45"
                stroke="#059669"
                strokeWidth="1.2"
              />
            </pattern>
          </defs>
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="url(#botanical-grid-pattern)"
          />
        </svg>
      </div>

      {/* Floating Botanical Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse opacity-12"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 5}s`,
            }}
          >
            {i % 6 === 0 && (
              <Leaf className="w-8 h-8 text-emerald-400 transform rotate-12" />
            )}
            {i % 6 === 1 && <TreePine className="w-6 h-6 text-green-500" />}
            {i % 6 === 2 && <Flower2 className="w-7 h-7 text-amber-400" />}
            {i % 6 === 3 && (
              <FlaskConical className="w-6 h-6 text-purple-400" />
            )}
            {i % 6 === 4 && <Shield className="w-7 h-7 text-cyan-400" />}
            {i % 6 === 5 && <QrCode className="w-6 h-6 text-blue-400" />}
          </div>
        ))}
      </div>

      {/* Sacred Mandala Corner */}
      <div className="absolute top-20 right-20 w-40 h-40 opacity-[0.08] hidden xl:block">
        <svg
          viewBox="0 0 160 160"
          className="w-full h-full animate-spin"
          style={{ animationDuration: "60s" }}
        >
          <circle
            cx="80"
            cy="80"
            r="75"
            fill="none"
            stroke="rgba(16, 185, 129, 0.4)"
            strokeWidth="2"
          />
          <circle
            cx="80"
            cy="80"
            r="50"
            fill="none"
            stroke="rgba(245, 158, 11, 0.3)"
            strokeWidth="1.5"
          />
          <circle
            cx="80"
            cy="80"
            r="25"
            fill="none"
            stroke="rgba(168, 85, 247, 0.4)"
            strokeWidth="2"
          />
          <path
            d="M80,5 L85,35 L80,65 L75,35 Z M80,95 L85,125 L80,155 L75,125 Z M5,80 L35,85 L65,80 L35,75 Z M95,80 L125,85 L155,80 L125,75 Z"
            fill="rgba(16, 185, 129, 0.2)"
          />
          <path
            d="M80,30 Q95,50 80,70 Q65,50 80,30 Z M80,90 Q95,110 80,130 Q65,110 80,90 Z M30,80 Q50,65 70,80 Q50,95 30,80 Z M90,80 Q110,65 130,80 Q110,95 90,80 Z"
            fill="rgba(245, 158, 11, 0.15)"
          />
        </svg>
      </div>

      <div className="container mx-auto px-6">
        {/* Enhanced Section Header */}
        <div className="text-center mb-28">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="relative">
              <Leaf className="text-emerald-400 h-8 w-8 animate-pulse" />
              <div className="absolute -inset-2 bg-emerald-500/20 rounded-full blur-md" />
            </div>
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 uppercase tracking-wider">
              Ministry of AYUSH • Blockchain Workflow
            </span>
            <div className="relative">
              <TreePine className="text-green-400 h-8 w-8" />
              <div className="absolute -inset-2 bg-green-500/20 rounded-full blur-md" />
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mt-6 mb-12 leading-tight"
          >
            <span className="bg-gradient-to-r from-slate-200 via-white to-slate-200 bg-clip-text text-transparent block mb-4">
              How OushadhiChain Transforms
            </span>
            <span className="bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 bg-clip-text text-transparent">
              Herbal Traceability
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-slate-400 max-w-5xl mx-auto text-xl leading-relaxed"
          >
            Experience our revolutionary six-step blockchain workflow that
            preserves
            <span className="text-emerald-400 font-semibold mx-2">
              ancient Ayurvedic wisdom
            </span>
            through cutting-edge technology, ensuring
            <span className="text-amber-400 font-semibold">
              complete herb authenticity
            </span>
            from sacred cultivation to healing formulation with
            <span className="text-purple-400 font-semibold mx-2">
              immutable blockchain verification
            </span>
            .
          </motion.p>

          {/* Enhanced Real-time Status */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="inline-flex items-center gap-6 mt-10 px-10 py-5 bg-gradient-to-r from-emerald-900/80 via-slate-900/80 to-amber-900/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 shadow-2xl shadow-emerald-500/20"
          >
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full animate-pulse" />
              <span className="text-slate-400 font-medium">
                Platform Status:
              </span>
              <span className="text-emerald-400 font-bold">
                Live & Verified
              </span>
            </div>
            <div className="w-px h-6 bg-emerald-600/30" />
            <div className="flex items-center gap-3">
              <User className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 font-bold">{currentUser}</span>
            </div>
            <div className="w-px h-6 bg-emerald-600/30" />
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-amber-400" />
              <span className="text-amber-400 font-mono">
                {currentDateTime}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Enhanced Timeline */}
        <div ref={timelineRef} className="relative max-w-7xl mx-auto">
          {/* Botanical Growth Timeline */}
          <div className="absolute top-0 bottom-0 left-1/2 transform -translate-x-1/2 w-3 bg-gradient-to-b from-slate-800 via-emerald-800/30 to-slate-800 rounded-full overflow-hidden">
            <div
              className="timeline-progress absolute top-0 left-0 right-0 h-0 rounded-full"
              style={{
                background: `
                  linear-gradient(to bottom, 
                    #10B981 0%, 
                    #F59E0B 20%, 
                    #8B5CF6 40%, 
                    #3B82F6 60%,
                    #059669 80%,
                    #7C3AED 100%
                  )
                `,
              }}
            />
          </div>

          <div className="space-y-40">
            {ayurvedicSteps.map((step, index) => (
              <div
                key={index}
                className={`timeline-step flex items-center opacity-0 relative ${
                  index % 2 === 0
                    ? "flex-row -translate-x-12"
                    : "flex-row-reverse translate-x-12"
                } transform-gpu`}
                style={{ perspective: "1200px" }}
              >
                {/* Enhanced Content Section */}
                <div
                  className={`w-full xl:w-5/12 ${
                    index % 2 === 0 ? "text-right pr-16" : "text-left pl-16"
                  }`}
                >
                  <div
                    className={`flex items-center mb-6 gap-4 ${
                      index % 2 === 0 ? "justify-end" : "justify-start"
                    }`}
                  >
                    {index % 2 === 0 ? (
                      <>
                        <div>
                          <h3 className="text-3xl font-bold text-white leading-tight">
                            {step.title}
                          </h3>
                          <div className="text-lg text-emerald-400 mt-2 font-medium">
                            Stage {index + 1} of {ayurvedicSteps.length} •{" "}
                            {step.purityLevel.toUpperCase()}
                          </div>
                        </div>
                        <div
                          className={`text-white botanical-icon-${index} p-4 rounded-2xl bg-gradient-to-br ${step.gradient} shadow-xl border-2 border-white/20`}
                        >
                          {step.icon}
                        </div>
                      </>
                    ) : (
                      <>
                        <div
                          className={`text-white botanical-icon-${index} p-4 rounded-2xl bg-gradient-to-br ${step.gradient} shadow-xl border-2 border-white/20`}
                        >
                          {step.icon}
                        </div>
                        <div>
                          <h3 className="text-3xl font-bold text-white leading-tight">
                            {step.title}
                          </h3>
                          <div className="text-lg text-emerald-400 mt-2 font-medium">
                            Stage {index + 1} of {ayurvedicSteps.length} •{" "}
                            {step.purityLevel.toUpperCase()}
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <p className="text-slate-300 text-xl leading-relaxed mb-8">
                    {step.description}
                  </p>

                  {/* Enhanced Blockchain Data Card */}
                  <div
                    className={`blockchain-data-${index} p-6 rounded-2xl border-2 ${getPurityColor(
                      step.purityLevel
                    )} backdrop-blur-sm shadow-lg`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-lg text-slate-400 font-medium">
                          {step.blockchainData.metric}:
                        </div>
                        <div className="text-2xl font-bold text-white">
                          {step.blockchainData.value}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getTrendIcon(step.blockchainData.trend)}
                        <span className="text-sm text-slate-400 capitalize font-medium">
                          {step.blockchainData.trend}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced User & Time Info for first step */}
                  {index === 0 && (
                    <div className="mt-6 flex items-center gap-4 text-sm text-slate-500 justify-end">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-emerald-400" />
                        <span>Updated by:</span>
                        <span className="text-emerald-400 font-bold">
                          {currentUser}
                        </span>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-emerald-600/50" />
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-amber-400" />
                        <span className="text-amber-400 font-mono">
                          {currentDateTime}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                        <span className="text-emerald-400 font-medium">
                          Active
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Enhanced Timeline Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-20">
                  <div className="relative">
                    <div
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white font-bold text-2xl shadow-2xl botanical-pulse border-4 border-white/20`}
                    >
                      {index + 1}
                    </div>
                    <div className="absolute -inset-3 border-3 border-emerald-600/30 rounded-full" />
                    <div
                      className={`absolute -inset-4 border border-emerald-500/20 rounded-full ${
                        step.purityLevel === "premium" ? "animate-ping" : ""
                      }`}
                    />
                    {step.purityLevel === "premium" && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Enhanced Visual Section */}
                <div
                  className={`w-full xl:w-5/12 ${
                    index % 2 === 0 ? "pl-16" : "pr-16"
                  }`}
                >
                  <div className="relative w-full h-64 xl:h-96 bg-gradient-to-br from-slate-900/90 via-emerald-900/20 to-slate-900/90 backdrop-blur-xl border-2 border-emerald-500/30 rounded-3xl overflow-hidden group shadow-2xl shadow-emerald-500/15">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/30 to-transparent z-10" />

                    {/* Enhanced Blockchain Visualization Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center z-15">
                      <svg
                        viewBox="0 0 400 120"
                        className="w-full h-24 opacity-30"
                      >
                        <path
                          d="M0,60 L50,60 L60,30 L70,90 L80,60 L130,60 L140,40 L150,80 L160,60 L210,60 L220,35 L230,85 L240,60 L400,60"
                          stroke={
                            step.purityLevel === "premium"
                              ? "#10B981"
                              : step.purityLevel === "high"
                              ? "#F59E0B"
                              : "#3B82F6"
                          }
                          strokeWidth="3"
                          fill="none"
                          className="animate-pulse"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="4"
                          fill="#10B981"
                          className="animate-pulse"
                        />
                        <circle
                          cx="140"
                          cy="60"
                          r="4"
                          fill="#F59E0B"
                          className="animate-pulse"
                          opacity="0.8"
                        />
                        <circle
                          cx="220"
                          cy="60"
                          r="4"
                          fill="#8B5CF6"
                          className="animate-pulse"
                          opacity="0.6"
                        />
                      </svg>
                    </div>

                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-110 opacity-70"
                    />

                    {/* Enhanced Botanical Icons Overlay */}
                    <div className="absolute bottom-6 right-6 z-20">
                      <div
                        className={`flex items-center gap-3 botanical-icon-${index}`}
                      >
                        {[...Array(Math.min(index + 2, 4))].map((_, i) => (
                          <div
                            key={i}
                            className={`floating-herb-${index} p-3 rounded-2xl bg-gradient-to-br from-slate-900/90 via-emerald-900/30 to-slate-900/90 backdrop-blur-sm border border-emerald-500/20`}
                            style={{
                              transform: `rotate(${i * 20}deg)`,
                              animationDelay: `${i * 0.15}s`,
                            }}
                          >
                            {i % 4 === 0 && (
                              <Leaf className="w-4 h-4 text-emerald-400 transform rotate-12" />
                            )}
                            {i % 4 === 1 && (
                              <TreePine className="w-4 h-4 text-green-500" />
                            )}
                            {i % 4 === 2 && (
                              <Flower2 className="w-4 h-4 text-amber-400" />
                            )}
                            {i % 4 === 3 && (
                              <FlaskConical className="w-4 h-4 text-purple-400" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Enhanced Purity Level Indicator */}
                    <div className="absolute top-6 left-6 z-20">
                      <div
                        className={`px-4 py-2 rounded-xl text-sm font-bold border-2 ${getPurityColor(
                          step.purityLevel
                        )} backdrop-blur-sm flex items-center gap-2`}
                      >
                        {step.purityLevel === "premium" && (
                          <Award className="w-4 h-4 text-emerald-400" />
                        )}
                        {step.purityLevel.toUpperCase()} GRADE
                      </div>
                    </div>

                    {/* Blockchain verification badge */}
                    <div className="absolute top-6 right-6 z-20">
                      <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 backdrop-blur-sm">
                        <QrCode className="w-5 h-5 text-blue-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Ministry Alert Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="max-w-6xl mx-auto mt-32 bg-gradient-to-r from-emerald-900/40 via-amber-900/30 to-purple-900/40 backdrop-blur-xl rounded-3xl p-12 border-2 border-emerald-500/40 shadow-2xl shadow-emerald-500/20 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/8 via-amber-500/8 to-purple-500/8 animate-pulse" />
          <div className="relative z-10 flex flex-col xl:flex-row items-center gap-8">
            <div className="flex items-center gap-6">
              <div className="bg-emerald-500/20 p-6 rounded-3xl backdrop-blur-sm border-2 border-emerald-600/40">
                <Bell className="text-emerald-400 h-10 w-10 animate-bounce" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-emerald-300 mb-3 leading-tight">
                  Premium Herb Verification Network Active
                </h3>
                <p className="text-slate-300 text-xl leading-relaxed">
                  24/7 blockchain monitoring of premium Ayurvedic herbs with
                  real-time authenticity validation
                </p>
                <div className="flex items-center gap-6 mt-4 text-lg text-slate-400">
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span className="text-amber-400 font-mono">
                      {currentDateTime}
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
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-12 py-6 rounded-2xl transition-all duration-400 font-bold flex items-center gap-4 shadow-xl shadow-emerald-500/25 text-xl"
            >
              <FlaskConical className="w-6 h-6" />
              View Verification Dashboard
              <Sparkles className="w-5 h-5 animate-pulse" />
            </motion.button>
          </div>

          {/* Enhanced Sacred Geometry Pattern */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 opacity-[0.04]">
            <svg viewBox="0 0 160 160" width="100%" height="100%">
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="#10B981"
                strokeWidth="4"
              />
              <circle
                cx="80"
                cy="80"
                r="50"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3"
              />
              <circle
                cx="80"
                cy="80"
                r="30"
                fill="none"
                stroke="#8B5CF6"
                strokeWidth="4"
              />
              <path
                d="M80,10 L95,45 L80,80 L65,45 Z M80,80 L95,115 L80,150 L65,115 Z M10,80 L45,95 L80,80 L45,65 Z M80,80 L115,95 L150,80 L115,65 Z"
                fill="#10B981"
                opacity="0.6"
              />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Enhanced Sacred Botanical Lighting */}
      <div className="absolute -z-10 inset-0 pointer-events-none">
        <div className="absolute top-1/6 left-1/6 w-[400px] h-[400px] bg-emerald-500/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/6 right-1/6 w-[400px] h-[400px] bg-amber-500/12 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/8 rounded-full blur-[150px]" />
        <div className="absolute top-2/3 left-1/4 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[100px]" />
      </div>

      <style jsx global>{`
        @keyframes botanicalPulse {
          0%,
          100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4);
          }
          50% {
            transform: scale(1.08);
            box-shadow: 0 0 0 15px rgba(16, 185, 129, 0);
          }
        }

        @keyframes herbalGlow {
          0%,
          100% {
            box-shadow: 0 0 8px rgba(16, 185, 129, 0.3);
          }
          50% {
            box-shadow: 0 0 25px rgba(16, 185, 129, 0.6),
              0 0 35px rgba(16, 185, 129, 0.4), 0 0 45px rgba(245, 158, 11, 0.3);
          }
        }

        @keyframes sacredFloat {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(180deg);
          }
        }

        .botanical-pulse {
          animation: botanicalPulse 4s ease-in-out infinite;
        }

        .herbal-glow {
          animation: herbalGlow 3s ease-in-out infinite;
        }

        .sacred-float {
          animation: sacredFloat 6s ease-in-out infinite;
        }

        /* Enhanced backdrop blur for better browser support */
        .backdrop-blur-xl {
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }

        /* Custom gradient animations */
        @keyframes gradientShift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .animate-gradient {
          background-size: 400% 400%;
          animation: gradientShift 8s ease infinite;
        }
      `}</style>
    </section>
  );
}
