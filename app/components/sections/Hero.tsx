"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import gsap from "gsap";

import GlobeVisualization from "../3d/GlobeVisualization";
import SparkleButton from "../ui/SparkleButton";
import {
  Leaf,
  TreePine,
  Flower2,
  Shield,
  Users,
  AlertTriangle,
  TrendingUp,
  Sparkles,
  Clock,
  User,
  MapPin,
  QrCode,
  FlaskConical,
  Truck,
  Globe,
  Database,
  CheckCircle,
} from "lucide-react";

export default function AyurvedicHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const gradientTextRef = useRef<HTMLSpanElement>(null);

  const currentTime = "2025-09-08 13:01:17";
  const currentUser = "vkhare2909";

  useEffect(() => {
    const tl = gsap.timeline();

    const animateText = async () => {
      try {
        if (headlineRef.current && subtitleRef.current) {
          await new Promise((resolve) => setTimeout(resolve, 100));

          // Enhanced botanical animation with sacred geometry
          tl.fromTo(
            headlineRef.current.querySelectorAll("span"),
            {
              opacity: 0,
              y: 60,
              rotationX: -60,
              scale: 0.8,
              filter: "blur(10px)",
            },
            {
              opacity: 1,
              y: 0,
              rotationX: 0,
              scale: 1,
              filter: "blur(0px)",
              stagger: 0.2,
              duration: 1.8,
              ease: "power4.out",
            }
          );

          // Organic growth effect for subtitle
          tl.fromTo(
            subtitleRef.current,
            {
              opacity: 0,
              y: 40,
              scale: 0.9,
              filter: "blur(5px)",
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 1.2,
              ease: "power3.out",
            },
            "-=1.2"
          );
        }
      } catch (error) {
        console.error("Animation error:", error);
      }
    };

    animateText();

    // Botanical parallax effect
    const parallaxEffect = gsap.to(".parallax-bg", {
      yPercent: -30,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Floating botanical elements with natural movement
    gsap.to(".floating-herb", {
      y: -20,
      x: 5,
      rotation: 3,
      duration: 3.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: {
        amount: 1.5,
        from: "random",
      },
    });

    // Blockchain pulse animation
    gsap.to(".blockchain-node", {
      scale: 1.2,
      opacity: 0.8,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
      stagger: 0.4,
    });

    return () => {
      tl.kill();
      if (parallaxEffect && parallaxEffect.scrollTrigger) {
        parallaxEffect.scrollTrigger.kill();
      }
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center py-24 overflow-hidden"
    >
      {/* Ayurvedic Background with Sacred Patterns */}
      <div
        className="absolute inset-0 -z-10 parallax-bg"
        style={{ height: "150%" }}
      >
        {/* Sacred botanical gradient overlay */}
        <div
          className="absolute inset-0 opacity-50"
          style={{
            background: `
              radial-gradient(circle at 20% 30%, rgba(16, 185, 129, 0.4) 0%, rgba(34, 197, 94, 0.25) 25%, rgba(21, 128, 61, 0.15) 50%, transparent 80%),
              radial-gradient(circle at 80% 70%, rgba(245, 158, 11, 0.35) 0%, rgba(217, 119, 6, 0.2) 25%, rgba(180, 83, 9, 0.1) 50%, transparent 80%),
              radial-gradient(circle at 50% 10%, rgba(168, 85, 247, 0.25) 0%, rgba(147, 51, 234, 0.15) 40%, rgba(126, 34, 206, 0.08) 70%, transparent 90%),
              radial-gradient(circle at 30% 80%, rgba(59, 130, 246, 0.2) 0%, rgba(37, 99, 235, 0.1) 30%, transparent 60%)
            `,
            height: "150%",
            width: "100%",
          }}
        />

        {/* Sacred geometry pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                radial-gradient(circle at 2px 2px, rgba(16, 185, 129, 0.6) 2px, transparent 2px),
                radial-gradient(circle at 30px 30px, rgba(245, 158, 11, 0.4) 1px, transparent 1px),
                radial-gradient(circle at 60px 15px, rgba(168, 85, 247, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px, 60px 60px, 90px 45px",
              animation: "sacredFlow 25s linear infinite",
            }}
          />
        </div>

        {/* Floating botanical elements */}
        <div className="absolute inset-0">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse opacity-15 floating-herb"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${4 + Math.random() * 6}s`,
              }}
            >
              {i % 6 === 0 && (
                <Leaf className="w-6 h-6 text-emerald-400 transform rotate-12" />
              )}
              {i % 6 === 1 && <TreePine className="w-5 h-5 text-green-500" />}
              {i % 6 === 2 && (
                <Flower2 className="w-4 h-4 text-amber-400 transform -rotate-12" />
              )}
              {i % 6 === 3 && <Sparkles className="w-3 h-3 text-purple-400" />}
              {i % 6 === 4 && (
                <div className="w-2 h-2 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full" />
              )}
              {i % 6 === 5 && (
                <div className="w-3 h-3 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full blockchain-node" />
              )}
            </div>
          ))}
        </div>

        {/* Mandala-inspired background decoration */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 opacity-[0.02]">
          <div
            className="w-full h-full border-4 border-emerald-400 rounded-full"
            style={{
              background: `
                conic-gradient(from 0deg, transparent, rgba(16, 185, 129, 0.1), transparent),
                conic-gradient(from 120deg, transparent, rgba(245, 158, 11, 0.1), transparent),
                conic-gradient(from 240deg, transparent, rgba(168, 85, 247, 0.1), transparent)
              `,
              animation: "mandalaRotate 30s linear infinite",
            }}
          />
        </div>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.3,
            type: "spring",
            bounce: 0.2,
          }}
          className="z-10"
        >
          {/* Ministry Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              delay: 0.5,
              duration: 1,
              type: "spring",
              bounce: 0.3,
            }}
            className="mb-10"
          >
            <div className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-900/90 via-slate-900/90 to-amber-900/90 backdrop-blur-xl text-sm font-semibold border-2 border-emerald-500/30 inline-flex items-center shadow-2xl shadow-emerald-500/20">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse" />
                  <div className="absolute inset-0 w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-ping opacity-40" />
                </div>
                <span className="bg-gradient-to-r from-emerald-300 via-amber-300 to-purple-300 bg-clip-text text-transparent font-bold text-base">
                  Ministry of Ayush • Smart India Hackathon 2025
                </span>
                <div className="px-3 py-1 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-full border border-amber-500/30">
                  <span className="text-amber-300 text-xs font-bold">
                    SIH25027
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Headline */}
          <div className="mb-10">
            <h1
              ref={headlineRef}
              className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.9] headline-text"
            >
              <span
                ref={gradientTextRef}
                className="ayurvedic-gradient-text block mb-4"
              >
                OushadhiChain
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <span className="botanical-text inline-block">Tracing</span>
                <span className="blockchain-text relative inline-block group">
                  Pure Heritage
                  {/* Sacred herb underline */}
                  <svg
                    className="absolute -bottom-4 left-0 w-full opacity-90 group-hover:opacity-100 transition-opacity"
                    viewBox="0 0 500 16"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M0,8 Q50,2 100,8 T200,8 Q250,12 300,8 T400,8 Q450,4 500,8"
                      fill="none"
                      stroke="url(#botanicalGradient)"
                      strokeWidth="4"
                      className="animate-pulse"
                    />
                    <circle
                      cx="100"
                      cy="8"
                      r="3"
                      fill="url(#botanicalGradient)"
                      className="animate-pulse"
                    />
                    <circle
                      cx="300"
                      cy="8"
                      r="3"
                      fill="url(#botanicalGradient)"
                      className="animate-pulse"
                      opacity="0.7"
                    />
                    <defs>
                      <linearGradient
                        id="botanicalGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#10B981" />
                        <stop offset="35%" stopColor="#F59E0B" />
                        <stop offset="70%" stopColor="#8B5CF6" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                    </defs>
                  </svg>
                  {/* Floating leaves decoration */}
                  <div className="absolute -top-6 -right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <Leaf className="w-4 h-4 text-emerald-400 animate-bounce" />
                  </div>
                  <div className="absolute -bottom-8 -left-2 opacity-0 group-hover:opacity-100 transition-all duration-700">
                    <Flower2 className="w-3 h-3 text-amber-400 animate-pulse" />
                  </div>
                </span>
              </div>
            </h1>
          </div>

          {/* Ayurvedic Description */}
          <p
            ref={subtitleRef}
            className="text-xl md:text-2xl text-slate-300 mb-14 max-w-2xl leading-relaxed"
          >
            Revolutionary blockchain platform ensuring
            <span className="text-emerald-400 font-semibold mx-2 relative">
              complete traceability
              <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full" />
            </span>
            of Ayurvedic herbs from
            <span className="text-amber-400 font-semibold mx-2">
              sacred soil to healing formulation
            </span>
            , preserving ancient wisdom through
            <span className="text-purple-400 font-semibold ml-2">
              cutting-edge technology
            </span>
            .
          </p>

          {/* Enhanced Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 mb-14">
            <SparkleButton
              href="/trace-journey"
              className="px-10 py-5 rounded-2xl bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 hover:from-emerald-700 hover:via-green-700 hover:to-emerald-800 text-white font-bold shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105 transition-all duration-400 text-lg relative overflow-hidden group"
            >
              <div className="flex items-center gap-4 relative z-10">
                <TreePine className="w-6 h-6" />
                Trace Herb Journey
                <Sparkles className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </SparkleButton>

            <Link
              href="/qr-scanner-demo"
              className="px-10 py-5 rounded-2xl bg-gradient-to-r from-amber-800/60 via-orange-800/60 to-amber-800/60 backdrop-blur-sm border-2 border-amber-500/40 text-white font-semibold hover:bg-gradient-to-r hover:from-amber-700/70 hover:via-orange-700/70 hover:to-amber-700/70 hover:border-amber-400/60 transition-all duration-400 flex items-center justify-center group shadow-lg shadow-amber-500/20"
            >
              <QrCode className="mr-4 w-6 h-6 text-amber-300 group-hover:animate-pulse" />
              Scan & Verify Herbs
              <div className="ml-3 flex gap-1">
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse delay-200" />
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse delay-400" />
              </div>
            </Link>
          </div>

          {/* Ayurvedic Feature Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <motion.div
              className="floating-herb bg-gradient-to-br from-emerald-900/80 via-slate-900/80 to-emerald-800/80 backdrop-blur-xl border-2 border-emerald-600/30 rounded-3xl p-6 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-emerald-800/90 hover:via-slate-800/90 hover:to-emerald-700/90 hover:border-emerald-500/50 transition-all duration-500 group cursor-pointer shadow-xl shadow-emerald-500/10"
              whileHover={{ scale: 1.08, y: -8, rotateY: 5 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity scale-110" />
                <div className="relative bg-gradient-to-br from-emerald-500/20 to-green-600/30 p-4 rounded-2xl">
                  <MapPin
                    className="text-emerald-300 group-hover:animate-pulse"
                    size={32}
                  />
                </div>
              </div>
              <h3 className="text-sm font-bold text-emerald-100 mb-2">
                Geo-Traceability
              </h3>
              <p className="text-xs text-emerald-300/80">
                From farm to formulation
              </p>
              <div className="mt-2 px-2 py-1 bg-emerald-500/20 rounded-full">
                <span className="text-xs text-emerald-300 font-semibold">
                  100% Tracked
                </span>
              </div>
            </motion.div>

            <motion.div
              className="floating-herb bg-gradient-to-br from-blue-900/80 via-slate-900/80 to-cyan-800/80 backdrop-blur-xl border-2 border-blue-600/30 rounded-3xl p-6 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-blue-800/90 hover:via-slate-800/90 hover:to-cyan-700/90 hover:border-blue-500/50 transition-all duration-500 group cursor-pointer shadow-xl shadow-blue-500/10"
              whileHover={{ scale: 1.08, y: -8, rotateY: 5 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity scale-110" />
                <div className="relative bg-gradient-to-br from-blue-500/20 to-cyan-600/30 p-4 rounded-2xl">
                  <Shield className="text-blue-300" size={32} />
                </div>
              </div>
              <h3 className="text-sm font-bold text-blue-100 mb-2">
                Blockchain Security
              </h3>
              <p className="text-xs text-blue-300/80">Immutable records</p>
              <div className="mt-2 px-2 py-1 bg-blue-500/20 rounded-full">
                <span className="text-xs text-blue-300 font-semibold">
                  Verified Safe
                </span>
              </div>
            </motion.div>

            <motion.div
              className="floating-herb bg-gradient-to-br from-purple-900/80 via-slate-900/80 to-violet-800/80 backdrop-blur-xl border-2 border-purple-600/30 rounded-3xl p-6 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-purple-800/90 hover:via-slate-800/90 hover:to-violet-700/90 hover:border-purple-500/50 transition-all duration-500 group cursor-pointer shadow-xl shadow-purple-500/10"
              whileHover={{ scale: 1.08, y: -8, rotateY: 5 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-violet-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity scale-110" />
                <div className="relative bg-gradient-to-br from-purple-500/20 to-violet-600/30 p-4 rounded-2xl">
                  <FlaskConical className="text-purple-300" size={32} />
                </div>
              </div>
              <h3 className="text-sm font-bold text-purple-100 mb-2">
                Quality Analysis
              </h3>
              <p className="text-xs text-purple-300/80">AI-powered testing</p>
              <div className="mt-2 px-2 py-1 bg-purple-500/20 rounded-full">
                <span className="text-xs text-purple-300 font-semibold">
                  Lab Verified
                </span>
              </div>
            </motion.div>

            <motion.div
              className="floating-herb bg-gradient-to-br from-amber-900/80 via-slate-900/80 to-orange-800/80 backdrop-blur-xl border-2 border-amber-600/30 rounded-3xl p-6 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-amber-800/90 hover:via-slate-800/90 hover:to-orange-700/90 hover:border-amber-500/50 transition-all duration-500 group cursor-pointer shadow-xl shadow-amber-500/10"
              whileHover={{ scale: 1.08, y: -8, rotateY: 5 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity scale-110" />
                <div className="relative bg-gradient-to-br from-amber-500/20 to-orange-600/30 p-4 rounded-2xl">
                  <CheckCircle className="text-amber-300" size={32} />
                </div>
              </div>
              <h3 className="text-sm font-bold text-amber-100 mb-2">
                Purity Certified
              </h3>
              <p className="text-xs text-amber-300/80">Authentic guarantee</p>
              <div className="mt-2 px-2 py-1 bg-amber-500/20 rounded-full">
                <span className="text-xs text-amber-300 font-semibold">
                  100% Pure
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Enhanced 3D Globe with Ayurvedic Overlays */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.8, delay: 0.7 }}
          className="relative h-[700px] w-full z-0"
        >
          <div className="absolute inset-0">
            <GlobeVisualization />
          </div>

          {/* Ayurvedic Supply Chain Data Overlays */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.5, duration: 1, type: "spring" }}
            className="absolute top-[10%] left-[10%] bg-gradient-to-br from-emerald-900/95 via-slate-900/95 to-emerald-800/95 backdrop-blur-xl border-2 border-emerald-600/50 p-5 rounded-3xl shadow-2xl shadow-emerald-500/20"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 rounded-2xl blur-md opacity-50" />
                <div className="relative bg-gradient-to-br from-emerald-500/30 to-green-600/40 p-3 rounded-2xl">
                  <Leaf className="text-emerald-300 animate-pulse" size={24} />
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-emerald-300 mb-1">
                  Active Herb Farms
                </div>
                <div className="text-2xl font-bold text-white mb-1">2,847</div>
                <div className="text-xs text-emerald-400">
                  ✓ Geo-verified locations
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.7, duration: 1, type: "spring" }}
            className="absolute top-[35%] right-[5%] bg-gradient-to-br from-blue-900/95 via-slate-900/95 to-cyan-800/95 backdrop-blur-xl border-2 border-blue-600/50 p-5 rounded-3xl shadow-2xl shadow-blue-500/20"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-2xl blur-md opacity-50" />
                <div className="relative bg-gradient-to-br from-blue-500/30 to-cyan-600/40 p-3 rounded-2xl">
                  <Database className="text-blue-300" size={24} />
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-blue-300 mb-1">
                  Blockchain Records
                </div>
                <div className="text-2xl font-bold text-white mb-1">
                  156,429
                </div>
                <div className="text-xs text-blue-400">
                  ⛓️ Immutable entries
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.9, duration: 1, type: "spring" }}
            className="absolute bottom-[30%] left-[20%] bg-gradient-to-br from-amber-900/95 via-slate-900/95 to-orange-800/95 backdrop-blur-xl border-2 border-amber-600/50 p-5 rounded-3xl shadow-2xl shadow-amber-500/20"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl blur-md opacity-50" />
                <div className="relative bg-gradient-to-br from-amber-500/30 to-orange-600/40 p-3 rounded-2xl">
                  <Truck className="text-amber-300" size={24} />
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-amber-300 mb-1">
                  Supply Chain Nodes
                </div>
                <div className="text-2xl font-bold text-white mb-1">1,249</div>
                <div className="text-xs text-amber-400">
                  🚛 Real-time tracking
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 2.1, duration: 1, type: "spring" }}
            className="absolute bottom-[10%] right-[15%] bg-gradient-to-br from-purple-900/95 via-slate-900/95 to-violet-800/95 backdrop-blur-xl border-2 border-purple-600/50 p-5 rounded-3xl shadow-2xl shadow-purple-500/20"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-violet-500 rounded-2xl blur-md opacity-50" />
                <div className="relative bg-gradient-to-br from-purple-500/30 to-violet-600/40 p-3 rounded-2xl">
                  <FlaskConical className="text-purple-300" size={24} />
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-purple-300 mb-1">
                  Purity Verified
                </div>
                <div className="text-2xl font-bold text-white mb-1">98.7%</div>
                <div className="text-xs text-purple-400">🧪 Lab confirmed</div>
              </div>
            </div>
          </motion.div>

          {/* Enhanced User & Time Display with SIH branding */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.3, duration: 0.8 }}
            className="absolute top-[5%] right-[5%] bg-gradient-to-br from-slate-900/90 via-emerald-900/20 to-slate-900/90 backdrop-blur-sm border-2 border-emerald-500/30 p-4 rounded-2xl shadow-lg shadow-emerald-500/10"
          >
            <div className="flex flex-col gap-3 text-xs">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-400" />
                  <span className="text-slate-400">Researcher:</span>
                  <span className="text-emerald-400 font-bold">
                    {currentUser}
                  </span>
                </div>
              </div>
              <div className="w-full h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span className="text-slate-400">UTC:</span>
                <span className="text-amber-400 font-mono">{currentTime}</span>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Globe className="w-3 h-3 text-purple-400" />
                <span className="text-purple-300 text-xs font-semibold">
                  SIH 2025 • Live Demo
                </span>
              </div>
            </div>
          </motion.div>

          {/* Floating blockchain connection indicators */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0.3, 0.8, 0.3],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
                className="absolute w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blockchain-node"
                style={{
                  left: `${20 + i * 10}%`,
                  top: `${30 + Math.sin(i) * 20}%`,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: 2.5,
            duration: 1,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        >
          <a
            href="#ayurvedic-features"
            className="flex flex-col items-center text-slate-400 hover:text-emerald-300 transition-colors duration-500 group"
          >
            <span className="text-sm mb-4 font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Explore Botanical Blockchain
              <TreePine className="w-4 h-4" />
            </span>
            <div className="p-3 rounded-2xl border-2 border-emerald-600/40 group-hover:border-emerald-500/60 bg-gradient-to-br from-emerald-900/30 to-slate-900/30 backdrop-blur-sm transition-all duration-500 group-hover:shadow-lg group-hover:shadow-emerald-500/20">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="text-emerald-400"
              >
                <path
                  d="M12 5L12 19"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M19 12L12 19L5 12"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </a>
        </motion.div>
      </div>

      {/* Global Enhanced Styles */}
      <style jsx global>{`
        @keyframes botanicalFloat {
          0%,
          100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-15px) translateX(3px) rotate(2deg);
          }
          50% {
            transform: translateY(-25px) translateX(0px) rotate(0deg);
          }
          75% {
            transform: translateY(-15px) translateX(-3px) rotate(-2deg);
          }
        }

        @keyframes sacredFlow {
          0% {
            background-position: 0% 0%;
            opacity: 0.03;
          }
          50% {
            opacity: 0.05;
          }
          100% {
            background-position: 100% 100%;
            opacity: 0.03;
          }
        }

        @keyframes mandalaRotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes ayurvedicGradientShift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          25% {
            background-position: 100% 50%;
          }
          50% {
            background-position: 100% 100%;
          }
          75% {
            background-position: 0% 100%;
          }
        }

        @keyframes herbalGlow {
          0%,
          100% {
            box-shadow: 0 0 10px rgba(16, 185, 129, 0.3);
          }
          50% {
            box-shadow: 0 0 30px rgba(16, 185, 129, 0.6),
              0 0 45px rgba(16, 185, 129, 0.4), 0 0 60px rgba(245, 158, 11, 0.3);
          }
        }

        .ayurvedic-gradient-text {
          background: linear-gradient(
            135deg,
            #10b981,
            #f59e0b,
            #8b5cf6,
            #059669
          );
          background-size: 300% 300%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
        }

        .botanical-text {
          background: linear-gradient(135deg, #34d399, #10b981);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          animation: ayurvedicGradientShift 4s ease infinite;
        }

        .blockchain-text {
          background: linear-gradient(135deg, #f59e0b, #d97706, #8b5cf6);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          animation: ayurvedicGradientShift 5s ease infinite;
        }

        .floating-herb {
          animation: botanicalFloat 8s ease-in-out infinite;
        }

        .blockchain-node {
          animation: herbalGlow 4s ease-in-out infinite;
        }

        .sacred-pattern {
          background-image: radial-gradient(
              circle at 25% 25%,
              rgba(16, 185, 129, 0.1) 3px,
              transparent 3px
            ),
            radial-gradient(
              circle at 75% 75%,
              rgba(245, 158, 11, 0.08) 2px,
              transparent 2px
            ),
            radial-gradient(
              circle at 50% 50%,
              rgba(168, 85, 247, 0.06) 1px,
              transparent 1px
            );
          background-size: 50px 50px, 80px 80px, 40px 40px;
          animation: sacredFlow 30s linear infinite;
        }

        .ayurvedic-glow {
          animation: herbalGlow 5s ease-in-out infinite;
        }

        /* Enhanced backdrop blur support */
        .backdrop-blur-xl {
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }

        /* Improved scrollbar for mobile */
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(16, 185, 129, 0.05);
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(
            135deg,
            rgba(16, 185, 129, 0.6),
            rgba(245, 158, 11, 0.6)
          );
          border-radius: 3px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(
            135deg,
            rgba(16, 185, 129, 0.8),
            rgba(245, 158, 11, 0.8)
          );
        }
      `}</style>
    </section>
  );
}
9;
