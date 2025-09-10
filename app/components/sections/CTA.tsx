"use client";
import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import Link from "next/link";
import {
  Leaf,
  TreePine,
  Flower2,
  Shield,
  Users,
  Sparkles,
  MapPin,
  TrendingUp,
  Clock,
  User,
  Star,
  Award,
  QrCode,
  FlaskConical,
  Globe,
  CheckCircle2,
  Database,
  Truck,
} from "lucide-react";

export default function AyurvedicCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const leafRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  const currentDateTime = "2025-09-08 13:19:06";
  const currentUser = "vkhare2909";

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Organic breathing CTA button with botanical rhythm
      gsap.to(buttonRef.current, {
        scale: 1.08,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
      });

      // Botanical elements floating animation
      gsap.fromTo(
        ".botanical-symbol",
        { y: 30, opacity: 0, scale: 0, rotation: -60 },
        {
          y: 0,
          opacity: 0.8,
          scale: 1,
          rotation: 0,
          duration: 2.5,
          stagger: 0.25,
          ease: "back.out(1.5)",
        }
      );

      // Sacred leaf particles
      gsap.fromTo(
        ".leaf-particle",
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotation: 0,
        },
        {
          y: -50,
          opacity: 0,
          scale: 0.3,
          rotation: 360,
          duration: 2.5,
          stagger: 0.15,
          repeat: -1,
          ease: "power2.out",
        }
      );

      // Blockchain network animation
      gsap.to(".blockchain-wave", {
        x: "100%",
        duration: 4,
        repeat: -1,
        ease: "none",
      });

      // Sacred mandala rotation
      gsap.to(".sacred-mandala", {
        rotate: 360,
        duration: 30,
        repeat: -1,
        ease: "none",
      });

      // Herb purity indicator pulse
      gsap.to(".purity-indicator", {
        keyframes: {
          scale: [1, 1.3, 1],
          opacity: [0.6, 1, 0.6],
        },
        duration: 2.5,
        repeat: -1,
        ease: "power2.inOut",
      });

      // Blockchain nodes connection
      gsap.to(".blockchain-node", {
        keyframes: {
          scale: [1, 1.2, 1],
          opacity: [0.4, 1, 0.4],
        },
        duration: 3,
        repeat: -1,
        ease: "power2.inOut",
        stagger: 0.5,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Sacred Botanical Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute top-0 left-0 right-0 h-48"
          style={{
            background:
              "linear-gradient(to bottom, rgba(15, 23, 42, 1), rgba(15, 23, 42, 0))",
          }}
        />

        {/* Botanical aura gradients */}
        <div
          className="absolute w-[1000px] h-[1000px] top-1/2 -left-80 transform -translate-y-1/2 rounded-full blur-[180px]"
          style={{
            background:
              "radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, rgba(34, 197, 94, 0.15) 40%, transparent 70%)",
          }}
        />
        <div
          className="absolute w-[800px] h-[800px] bottom-0 right-0 rounded-full blur-[150px]"
          style={{
            background:
              "radial-gradient(circle, rgba(245, 158, 11, 0.2) 0%, rgba(217, 119, 6, 0.12) 50%, transparent 80%)",
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] top-1/4 right-1/3 rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, rgba(147, 51, 234, 0.08) 60%, transparent 90%)",
          }}
        />
      </div>

      {/* Floating Botanical Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Leaf Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={`leaf-${i}`}
            className="leaf-particle absolute"
            style={{
              left: `${8 + Math.random() * 84}%`,
              top: `${15 + Math.random() * 70}%`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          >
            {i % 4 === 0 && (
              <Leaf
                size={12 + Math.random() * 12}
                className="text-emerald-400/30 transform rotate-12"
              />
            )}
            {i % 4 === 1 && (
              <TreePine
                size={10 + Math.random() * 8}
                className="text-green-400/30"
              />
            )}
            {i % 4 === 2 && (
              <Flower2
                size={8 + Math.random() * 10}
                className="text-amber-400/30 transform -rotate-12"
              />
            )}
            {i % 4 === 3 && (
              <Sparkles
                size={6 + Math.random() * 8}
                className="text-purple-400/30"
              />
            )}
          </div>
        ))}

        {/* Botanical Symbols */}
        <div className="absolute bottom-0 left-0 right-0 h-40 flex justify-around items-end">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="botanical-symbol relative h-20 w-10 opacity-0"
            >
              {i % 5 === 0 && (
                <FlaskConical
                  size={24}
                  className="text-purple-400/50 absolute bottom-0 left-1/2 transform -translate-x-1/2"
                />
              )}
              {i % 5 === 1 && (
                <QrCode
                  size={22}
                  className="text-amber-400/50 absolute bottom-0 left-1/2 transform -translate-x-1/2"
                />
              )}
              {i % 5 === 2 && (
                <Shield
                  size={20}
                  className="text-blue-400/50 absolute bottom-0 left-1/2 transform -translate-x-1/2"
                />
              )}
              {i % 5 === 3 && (
                <Database
                  size={18}
                  className="text-cyan-400/50 absolute bottom-0 left-1/2 transform -translate-x-1/2"
                />
              )}
              {i % 5 === 4 && (
                <Globe
                  size={26}
                  className="text-green-400/50 absolute bottom-0 left-1/2 transform -translate-x-1/2"
                />
              )}
            </div>
          ))}
        </div>

        {/* Sacred Mandala */}
        <div className="absolute top-20 right-20 z-0">
          <div className="relative w-28 h-28">
            <div className="absolute inset-0 sacred-mandala opacity-15">
              <svg viewBox="0 0 120 120" width="100%" height="100%">
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="rgba(16, 185, 129, 0.4)"
                  strokeWidth="2"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="35"
                  fill="none"
                  stroke="rgba(245, 158, 11, 0.3)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="20"
                  fill="none"
                  stroke="rgba(168, 85, 247, 0.4)"
                  strokeWidth="2"
                />
                <path
                  d="M60,10 L65,30 L60,50 L55,30 Z M60,70 L65,90 L60,110 L55,90 Z M10,60 L30,65 L50,60 L30,55 Z M70,60 L90,65 L110,60 L90,55 Z"
                  fill="rgba(16, 185, 129, 0.2)"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Blockchain Network Wave */}
        <div className="absolute top-1/3 left-0 w-full h-2 overflow-hidden">
          <div className="blockchain-wave absolute w-full h-full opacity-25">
            <svg viewBox="0 0 300 30" className="w-full h-full">
              <path
                d="M0,15 L30,15 L35,8 L45,22 L55,15 L70,15 L75,12 L85,18 L95,15 L110,15 L115,10 L125,20 L135,15 L300,15"
                stroke="url(#blockchainGradient)"
                strokeWidth="3"
                fill="none"
              />
              <defs>
                <linearGradient
                  id="blockchainGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="rgba(16, 185, 129, 0.6)" />
                  <stop offset="50%" stopColor="rgba(245, 158, 11, 0.8)" />
                  <stop offset="100%" stopColor="rgba(168, 85, 247, 0.6)" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Blockchain Connection Nodes */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`node-${i}`}
            className="absolute blockchain-node"
            style={{
              left: `${15 + i * 12}%`,
              top: `${20 + Math.sin(i) * 30}%`,
            }}
          >
            <div className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-40" />
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="container mx-auto px-6"
      >
        {/* Enhanced Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center bg-gradient-to-r from-emerald-900/80 via-slate-900/80 to-amber-900/80 backdrop-blur-xl rounded-2xl px-8 py-4 text-sm border-2 border-emerald-500/30 shadow-xl shadow-emerald-500/10">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full animate-pulse" />
                <span className="text-slate-400">Platform:</span>
                <span className="font-bold text-emerald-400">
                  Live & Verified
                </span>
              </div>
              <div className="w-px h-5 bg-emerald-600/30" />
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-400">Researcher:</span>
                <span className="font-bold text-emerald-400">
                  {currentUser}
                </span>
              </div>
              <div className="w-px h-5 bg-emerald-600/30" />
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-amber-400" />
                <span className="text-amber-400 font-mono">
                  {currentDateTime}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main CTA Card */}
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-emerald-900/95 via-slate-800/60 to-amber-900/95 backdrop-blur-xl border-2 border-emerald-500/30 rounded-[2rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-emerald-500/20">
          {/* Sacred Botanical Background Pattern */}
          <div className="absolute inset-0 -z-10 opacity-15">
            <svg width="100%" height="100%" className="opacity-40">
              <pattern
                id="botanical-grid"
                x="0"
                y="0"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M30,10 L30,50 M10,30 L50,30"
                  stroke="rgba(16, 185, 129, 0.4)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="30"
                  cy="30"
                  r="8"
                  fill="none"
                  stroke="rgba(245, 158, 11, 0.5)"
                  strokeWidth="1.2"
                />
                <path
                  d="M20,20 Q30,15 40,20 Q35,30 30,40 Q25,30 20,20"
                  fill="none"
                  stroke="rgba(168, 85, 247, 0.3)"
                  strokeWidth="0.8"
                />
              </pattern>
              <rect width="100%" height="100%" fill="url(#botanical-grid)" />
            </svg>

            {/* Ambient Sacred Lighting */}
            <div
              className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-[100px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(16, 185, 129, 0.2) 0%, rgba(34, 197, 94, 0.1) 50%, transparent 80%)",
              }}
            />
            <div
              className="absolute top-0 left-0 w-80 h-80 rounded-full blur-[80px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, rgba(217, 119, 6, 0.08) 60%, transparent 90%)",
              }}
            />
            <div
              className="absolute top-1/2 right-1/4 w-60 h-60 rounded-full blur-[60px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, rgba(147, 51, 234, 0.06) 70%, transparent 100%)",
              }}
            />
          </div>

          {/* Ministry Header */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-8"
          >
            <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 uppercase tracking-wider flex items-center justify-center gap-3">
              <Leaf size={18} className="text-emerald-400 animate-pulse" />
              Transform Ayurvedic Heritage with Blockchain
              <TreePine size={18} className="text-green-400" />
            </span>
          </motion.div>

          {/* Main Headline */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mt-8 mb-10 leading-tight">
            Ready to Revolutionize{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 bg-clip-text text-transparent animate-gradient-x">
              Herbal Traceability?
            </span>
          </h2>

          <p className="text-2xl text-slate-300 mb-16 max-w-4xl mx-auto leading-relaxed">
            Join pioneering Ayurvedic institutions using our blockchain platform
            to ensure
            <span className="text-emerald-400 font-semibold mx-2">
              complete herb authenticity
            </span>
            ,
            <span className="text-amber-400 font-semibold">
              supply chain transparency
            </span>
            , and
            <span className="text-purple-400 font-semibold mx-2">
              consumer trust
            </span>
            through revolutionary botanical verification technology.
          </p>

          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 mb-16">
            <div ref={buttonRef}>
              <Link
                href="/herb-tracing-demo"
                className="bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 hover:from-emerald-700 hover:via-green-700 hover:to-emerald-800 text-white font-bold rounded-3xl shadow-2xl hover:shadow-emerald-500/40 transition-all duration-500 text-2xl px-14 py-6 inline-flex items-center gap-4 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform -translate-x-full group-hover:translate-x-full" />
                <TreePine className="w-8 h-8 group-hover:animate-bounce" />
                <span className="relative z-10">Start Herb Tracing</span>
                <Sparkles className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </Link>
            </div>

            <Link
              href="/blockchain-demo"
              className="bg-gradient-to-r from-slate-800/60 via-amber-800/40 to-slate-800/60 border-2 border-amber-500/40 hover:bg-gradient-to-r hover:from-slate-700/70 hover:via-amber-700/50 hover:to-slate-700/70 hover:border-amber-400/60 text-white font-bold rounded-3xl transition-all duration-400 px-12 py-6 flex items-center gap-4 backdrop-blur-sm group shadow-lg shadow-amber-500/20"
            >
              <QrCode className="w-7 h-7 text-amber-400 group-hover:animate-pulse" />
              <span className="text-xl">View Blockchain Demo</span>
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse delay-200" />
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse delay-400" />
              </div>
            </Link>
          </div>

          {/* Enhanced Value Propositions */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-10 text-sm text-slate-400 mb-12">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-emerald-400" />
              <span className="font-medium">Ministry of AYUSH Certified</span>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-blue-400" />
              <span className="font-medium">Global Supply Chain</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-purple-400" />
              <span className="font-medium">100% Blockchain Verified</span>
            </div>
          </div>

          {/* Enhanced Platform Performance Stats */}
          <div className="pt-10 border-t border-emerald-800/30">
            <p className="text-lg text-emerald-400 mb-6 font-bold flex items-center justify-center gap-2">
              <Database className="w-5 h-5" />
              Live Platform Performance Metrics
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <motion.div
                className="bg-gradient-to-br from-emerald-800/60 via-slate-800/50 to-emerald-700/60 rounded-2xl p-6 border-2 border-emerald-600/40 backdrop-blur-sm"
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgba(16, 185, 129, 0.6)",
                  boxShadow: "0 10px 25px rgba(16, 185, 129, 0.2)",
                }}
              >
                <div className="text-emerald-300 text-3xl font-bold">2,847</div>
                <div className="text-sm text-emerald-400 font-medium">
                  Verified Farms
                </div>
                <div className="purity-indicator w-full h-2 bg-emerald-500/30 rounded-full mt-3" />
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-amber-800/60 via-slate-800/50 to-orange-700/60 rounded-2xl p-6 border-2 border-amber-600/40 backdrop-blur-sm"
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgba(245, 158, 11, 0.6)",
                  boxShadow: "0 10px 25px rgba(245, 158, 11, 0.2)",
                }}
              >
                <div className="text-amber-300 text-3xl font-bold">156,429</div>
                <div className="text-sm text-amber-400 font-medium">
                  Blockchain Records
                </div>
                <div className="w-full h-2 bg-amber-500/30 rounded-full mt-3" />
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-blue-800/60 via-slate-800/50 to-cyan-700/60 rounded-2xl p-6 border-2 border-blue-600/40 backdrop-blur-sm"
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgba(59, 130, 246, 0.6)",
                  boxShadow: "0 10px 25px rgba(59, 130, 246, 0.2)",
                }}
              >
                <div className="text-blue-300 text-3xl font-bold">98.7%</div>
                <div className="text-sm text-blue-400 font-medium">
                  Authenticity Rate
                </div>
                <div className="w-full h-2 bg-blue-500/30 rounded-full mt-3" />
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-purple-800/60 via-slate-800/50 to-violet-700/60 rounded-2xl p-6 border-2 border-purple-600/40 backdrop-blur-sm"
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgba(147, 51, 234, 0.6)",
                  boxShadow: "0 10px 25px rgba(147, 51, 234, 0.2)",
                }}
              >
                <div className="text-purple-300 text-3xl font-bold">24/7</div>
                <div className="text-sm text-purple-400 font-medium">
                  Real-time Tracking
                </div>
                <div className="w-full h-2 bg-purple-500/30 rounded-full mt-3" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Enhanced Special Offer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="max-w-3xl mx-auto mt-12 bg-gradient-to-r from-emerald-900/30 via-amber-900/30 to-purple-900/30 backdrop-blur-xl rounded-3xl p-8 border-2 border-amber-500/40 text-center relative overflow-hidden shadow-xl shadow-amber-500/20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-amber-500/10 to-purple-500/10 animate-pulse" />
          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-4 mb-4">
              <MapPin className="text-amber-400 h-6 w-6 animate-bounce" />
              <p className="text-lg">
                <span className="text-slate-300">
                  Exclusive SIH 2025 Access for
                </span>
                <span className="text-emerald-400 font-bold mx-2">
                  {currentUser}
                </span>
              </p>
            </div>
            <p className="text-lg text-amber-300 font-bold mb-2">
              Join our pioneering blockchain traceability beta - Ministry of
              AYUSH partnership program!
            </p>
            <p className="text-sm text-slate-400">
              Beta access valid through: 2026-03-31 • Full technical support •
              Priority feature access
            </p>
          </div>
        </motion.div>

        {/* Enhanced Ayurvedic Testimonial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8, duration: 1, type: "spring", bounce: 0.3 }}
          className="absolute bottom-10 left-10 max-w-[400px] bg-gradient-to-br from-emerald-900/95 via-slate-900/90 to-emerald-800/95 backdrop-blur-xl rounded-3xl p-8 border-2 border-emerald-600/40 shadow-2xl shadow-emerald-500/20"
        >
          <div className="flex items-start gap-5">
            <div className="bg-gradient-to-br from-emerald-600 to-green-600 rounded-full h-16 w-16 flex items-center justify-center text-xl font-bold text-white shrink-0 relative">
              <FlaskConical className="w-8 h-8" />
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-white" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-amber-400 fill-current"
                  />
                ))}
              </div>
              <p className="text-sm text-slate-300 italic leading-relaxed mb-3">
                "This blockchain platform has revolutionized our herb supply
                chain. We can now trace every Ashwagandha root from our Kerala
                farms to international markets with complete transparency."
              </p>
              <div>
                <p className="text-sm text-emerald-400 font-bold">
                  Dr. Priya Nair, Ph.D
                </p>
                <p className="text-xs text-slate-500">
                  Chief Quality Officer, Himalaya Herbals
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Floating Achievement Badge */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotate: -20 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ delay: 2.2, duration: 0.8, type: "spring" }}
          className="absolute bottom-10 right-10 bg-gradient-to-br from-amber-900/95 via-slate-900/90 to-orange-800/95 backdrop-blur-xl rounded-2xl p-6 border-2 border-amber-500/40 shadow-xl shadow-amber-500/20 text-center"
        >
          <Award className="w-12 h-12 text-amber-400 mx-auto mb-3" />
          <div className="text-amber-300 font-bold text-lg">SIH 2025</div>
          <div className="text-xs text-amber-400">Winner Potential</div>
          <div className="text-xs text-slate-400 mt-1">
            Blockchain Innovation
          </div>
        </motion.div>
      </motion.div>

      <style jsx global>{`
        @keyframes gradient-x {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .animate-gradient-x {
          background-size: 300% 300%;
          animation: gradient-x 4s ease infinite;
        }

        @keyframes botanical-pulse {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4);
            transform: scale(1);
          }
          50% {
            box-shadow: 0 0 0 15px rgba(16, 185, 129, 0);
            transform: scale(1.08);
          }
        }

        .botanical-pulse {
          animation: botanical-pulse 3s infinite;
        }

        @keyframes sacred-float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(180deg);
          }
        }

        .sacred-float {
          animation: sacred-float 6s ease-in-out infinite;
        }

        /* Enhanced backdrop blur for better browser support */
        .backdrop-blur-xl {
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }
      `}</style>
    </section>
  );
}
