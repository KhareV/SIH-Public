"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import {
  Leaf,
  TreePine,
  Flower2,
  FlaskConical,
  Shield,
  User,
  ChevronLeft,
  ChevronRight,
  Globe,
  Award,
  Clock,
  MapPin,
  Star,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  Database,
  QrCode,
} from "lucide-react";

const currentDateTime = "2025-09-08 13:30:37";
const currentUser = "vkhare2909";

const ayurvedicTestimonials = [
  {
    id: 1,
    name: "Dr. Priya Nair",
    role: "Chief Quality Officer",
    specialization: "Ayurvedic Pharmacology",
    location: "Himalaya Herbals, Bangalore",
    image: "/ayurveda-expert-1.jpg",
    quote:
      "OushadhiChain has revolutionized our herb authentication process. The blockchain verification identified counterfeit Ashwagandha batches 24 hours before they entered our supply chain, preventing potential contamination of 15,000 formulations.",
    metrics: {
      herbsVerified: "47,829",
      purityRate: "98.7%",
      timeSaved: "24h",
    },
    authenticityImprovement: "89%",
    specialty: "Traditional Medicine",
  },
  {
    id: 2,
    name: "Vaidya Raj Kumar",
    role: "Director of Traditional Medicine",
    specialization: "Classical Ayurveda & Plant Medicine",
    location: "Arya Vaidya Sala, Kottakkal",
    image: "/ayurveda-expert-2.jpg",
    quote:
      "The AI's ability to preserve traditional knowledge while ensuring modern quality standards is remarkable. We've seen a 67% improvement in herb potency verification among our premium Panchakarma formulations.",
    metrics: {
      herbsVerified: "89,247",
      purityRate: "96.8%",
      timeSaved: "18h",
    },
    authenticityImprovement: "67%",
    specialty: "Panchakarma Medicine",
  },
  {
    id: 3,
    name: "Dr. Meera Sharma",
    role: "Blockchain Innovation Lead",
    specialization: "Digital Ayurveda & Supply Chain",
    location: "Ministry of AYUSH, New Delhi",
    image: "/ayurveda-expert-3.jpg",
    quote:
      "The real-time traceability system has transformed our regulatory oversight. The platform's precision in tracking herbs from cultivation to consumer has helped us prevent 23 cases of adulteration in just 3 months.",
    metrics: {
      herbsVerified: "156,429",
      purityRate: "99.2%",
      timeSaved: "12h",
    },
    authenticityImprovement: "91%",
    specialty: "Regulatory Affairs",
  },
  {
    id: 4,
    name: "Dr. Anand Krishnan",
    role: "Head of Research & Development",
    specialization: "Phytochemistry & Quality Control",
    location: "Dabur Research Foundation, Ghaziabad",
    image: "/ayurveda-expert-4.jpg",
    quote:
      "What impressed me most is the system's integration of traditional Ayurvedic parameters with modern analytical methods. Our batch rejection rates have decreased by 45% while maintaining the highest purity standards.",
    metrics: {
      herbsVerified: "203,847",
      purityRate: "94.3%",
      timeSaved: "15h",
    },
    authenticityImprovement: "45%",
    specialty: "Research & Development",
  },
  {
    id: 5,
    name: "Dr. Lakshmi Devi",
    role: "International Trade Director",
    specialization: "Global Ayurvedic Commerce",
    location: "Kerala Ayurveda Export Council",
    image: "/ayurveda-expert-5.jpg",
    quote:
      "Implementing OushadhiChain across our export network has enabled trusted trade with 47 countries. The blockchain certificates have consistently demonstrated authenticity while maintaining complete compliance with international standards.",
    metrics: {
      herbsVerified: "89,523",
      purityRate: "97.9%",
      timeSaved: "22h",
    },
    authenticityImprovement: "78%",
    specialty: "International Trade",
  },
];

export default function AyurvedicTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [showMetrics, setShowMetrics] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
      });

      // Botanical growth line animation
      gsap.to(".botanical-growth-line", {
        height: "100%",
        duration: 5,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: ".botanical-growth-container",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Floating botanical elements
      gsap.to(".floating-botanical-symbol", {
        y: -25,
        rotation: 10,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.6,
      });

      // Sacred mandala rotation
      gsap.to(".sacred-mandala", {
        rotation: 360,
        duration: 25,
        repeat: -1,
        ease: "none",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    setShowMetrics(false);
  }, [currentIndex]);

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;

      if (nextIndex < 0) {
        nextIndex = ayurvedicTestimonials.length - 1;
      } else if (nextIndex >= ayurvedicTestimonials.length) {
        nextIndex = 0;
      }

      return nextIndex;
    });
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.85,
      rotateY: direction > 0 ? 20 : -20,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        type: "spring",
        bounce: 0.25,
      },
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.85,
      rotateY: direction < 0 ? 20 : -20,
      transition: {
        duration: 0.6,
        ease: "easeIn",
      },
    }),
  };

  const toggleMetrics = () => {
    setShowMetrics(!showMetrics);
  };

  const currentTestimonial = ayurvedicTestimonials[currentIndex];

  return (
    <section
      ref={sectionRef}
      id="ayurvedic-testimonials"
      className="py-32 relative overflow-hidden"
    >
      {/* Sacred Botanical Background Pattern */}
      <div className="absolute inset-0 -z-10 opacity-[0.06]">
        <svg width="100%" height="100%">
          <filter id="botanicalGrain">
            <feTurbulence
              baseFrequency="1.2"
              type="fractalNoise"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.4 0"
            />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#botanicalGrain)"
            fill="url(#botanicalGradient)"
          />
          <defs>
            <linearGradient
              id="botanicalGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="33%" stopColor="#F59E0B" />
              <stop offset="66%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Enhanced Botanical Gradient Overlay */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `
            linear-gradient(135deg, 
              rgba(15, 23, 42, 0.98) 0%, 
              rgba(6, 78, 59, 0.1) 25%,
              rgba(30, 41, 59, 0.95) 50%, 
              rgba(120, 53, 15, 0.08) 75%,
              rgba(15, 23, 42, 0.98) 100%
            )
          `,
        }}
      />

      {/* Botanical Growth Line */}
      <div className="absolute top-0 bottom-0 left-10 w-32 overflow-hidden hidden xl:block botanical-growth-container">
        <div className="absolute bottom-0 left-0 w-full botanical-growth-line h-0">
          <svg
            viewBox="0 0 128 1200"
            width="128"
            height="100%"
            preserveAspectRatio="none"
            className="opacity-25"
          >
            {/* Main botanical growth line */}
            <path
              d="M64,0 Q80,150 50,250 Q40,350 70,450 Q85,550 55,650 Q45,750 75,850 Q90,950 60,1050 Q50,1150 64,1200"
              stroke="#10B981"
              strokeWidth="4"
              fill="none"
              strokeDasharray="40 15"
            />
            {/* Botanical nodes */}
            <circle cx="64" cy="250" r="8" fill="#F59E0B" opacity="0.9" />
            <circle cx="64" cy="450" r="10" fill="#10B981" opacity="0.9" />
            <circle cx="64" cy="650" r="8" fill="#8B5CF6" opacity="0.9" />
            <circle cx="64" cy="850" r="9" fill="#10B981" opacity="0.9" />

            {/* Leaf patterns */}
            <path
              d="M60,245 Q64,235 68,245 Q64,260 60,245"
              fill="#10B981"
              opacity="0.7"
            />
            <path
              d="M59,445 Q64,430 69,445 Q64,465 59,445"
              fill="#F59E0B"
              opacity="0.7"
            />
            <path
              d="M58,645 Q64,630 70,645 Q64,665 58,645"
              fill="#8B5CF6"
              opacity="0.7"
            />

            {/* Sacred geometry symbols */}
            <g transform="translate(32, 180)">
              <circle
                cx="32"
                cy="15"
                r="12"
                fill="none"
                stroke="#10B981"
                strokeWidth="1.5"
              />
              <path
                d="M26,15 L38,15 M32,9 L32,21"
                stroke="#10B981"
                strokeWidth="2"
                fill="none"
              />
            </g>
            <g transform="translate(32, 480)">
              <circle
                cx="32"
                cy="15"
                r="12"
                fill="none"
                stroke="#8B5CF6"
                strokeWidth="1.5"
              />
              <path
                d="M26,15 L38,15 M32,9 L32,21"
                stroke="#8B5CF6"
                strokeWidth="2"
                fill="none"
              />
            </g>
            <g transform="translate(32, 780)">
              <circle
                cx="32"
                cy="15"
                r="12"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="1.5"
              />
              <path
                d="M26,15 L38,15 M32,9 L32,21"
                stroke="#F59E0B"
                strokeWidth="2"
                fill="none"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Floating Botanical Symbols */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute floating-botanical-symbol opacity-12"
            style={{
              left: `${8 + Math.random() * 84}%`,
              top: `${8 + Math.random() * 84}%`,
              animationDelay: `${i * 0.6}s`,
            }}
          >
            {i % 5 === 0 && (
              <Leaf className="w-10 h-10 text-emerald-400 transform rotate-12" />
            )}
            {i % 5 === 1 && <TreePine className="w-8 h-8 text-green-500" />}
            {i % 5 === 2 && <Flower2 className="w-9 h-9 text-amber-400" />}
            {i % 5 === 3 && (
              <FlaskConical className="w-8 h-8 text-purple-400" />
            )}
            {i % 5 === 4 && <QrCode className="w-7 h-7 text-cyan-400" />}
          </div>
        ))}
      </div>

      {/* Sacred Mandala */}
      <div className="absolute top-24 right-24 w-48 h-48 opacity-[0.08] hidden xl:block">
        <div className="sacred-mandala w-full h-full">
          <svg viewBox="0 0 192 192" className="w-full h-full">
            <circle
              cx="96"
              cy="96"
              r="90"
              fill="none"
              stroke="rgba(16, 185, 129, 0.4)"
              strokeWidth="3"
            />
            <circle
              cx="96"
              cy="96"
              r="60"
              fill="none"
              stroke="rgba(245, 158, 11, 0.3)"
              strokeWidth="2"
            />
            <circle
              cx="96"
              cy="96"
              r="30"
              fill="none"
              stroke="rgba(168, 85, 247, 0.4)"
              strokeWidth="3"
            />
            <path
              d="M96,6 L105,42 L96,78 L87,42 Z M96,114 L105,150 L96,186 L87,150 Z M6,96 L42,105 L78,96 L42,87 Z M114,96 L150,105 L186,96 L150,87 Z"
              fill="rgba(16, 185, 129, 0.2)"
            />
            <path
              d="M96,36 Q114,60 96,84 Q78,60 96,36 Z M96,108 Q114,132 96,156 Q78,132 96,108 Z M36,96 Q60,78 84,96 Q60,114 36,96 Z M108,96 Q132,78 156,96 Q132,114 108,96 Z"
              fill="rgba(245, 158, 11, 0.15)"
            />
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-6">
        {/* Enhanced Section Header */}
        <div className="text-center mb-28">
          <div className="inline-flex items-center text-lg text-slate-400 bg-gradient-to-r from-emerald-900/80 via-slate-900/80 to-amber-900/80 backdrop-blur-xl border-2 border-emerald-500/30 px-10 py-4 rounded-2xl mb-8 shadow-2xl shadow-emerald-500/20">
            <div className="flex items-center gap-6">
              <span className="font-medium">Platform Verification:</span>
              <span className="text-emerald-400 font-bold font-mono">
                {currentDateTime}
              </span>
              <span className="mx-2 text-emerald-600">•</span>
              <User className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 font-bold">{currentUser}</span>
              <span className="mx-2 text-emerald-600">•</span>
              <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-emerald-400 font-medium">Live Network</span>
            </div>
          </div>

          <motion.span
            className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 uppercase tracking-wider flex items-center justify-center gap-4"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              backgroundSize: "300% 300%",
            }}
          >
            <Leaf className="w-6 h-6 text-emerald-400 animate-pulse" />
            Ayurvedic Excellence Testimonials
            <TreePine className="w-6 h-6 text-green-400" />
          </motion.span>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mt-8 mb-12 leading-tight">
            <span className="bg-gradient-to-r from-slate-200 via-white to-slate-200 bg-clip-text text-transparent block mb-4">
              Ayurvedic Leaders Share
            </span>
            <span className="bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 bg-clip-text text-transparent">
              Revolutionary Results
            </span>
          </h2>

          <p className="text-slate-400 max-w-5xl mx-auto text-xl leading-relaxed">
            Pioneering Ayurvedic practitioners and institutions across the globe
            share their transformative experiences with OushadhiChain,
            demonstrating how our blockchain platform is preserving
            <span className="text-emerald-400 font-semibold mx-2">
              ancient wisdom
            </span>
            while ensuring
            <span className="text-amber-400 font-semibold">
              modern authenticity
            </span>
            through revolutionary herbal traceability.
          </p>
        </div>

        {/* Enhanced Testimonial Card */}
        <div className="max-w-7xl mx-auto relative">
          <div
            className="bg-gradient-to-br from-emerald-900/80 via-slate-800/60 to-amber-900/80 backdrop-blur-xl border-2 border-emerald-500/30 rounded-[2rem] p-12 md:p-16 relative overflow-hidden shadow-2xl shadow-emerald-500/20"
            ref={slideRef}
          >
            {/* Botanical Status Bar */}
            <div
              className="absolute top-0 left-0 right-0 h-3 rounded-t-[2rem]"
              style={{
                background:
                  "linear-gradient(90deg, #10B981 0%, #F59E0B 33%, #8B5CF6 66%, #059669 100%)",
              }}
            />

            {/* Sacred Botanical Grid Background */}
            <div className="absolute inset-0 opacity-[0.04]">
              <svg width="100%" height="100%">
                <pattern
                  id="ayurvedic-pattern"
                  x="0"
                  y="0"
                  width="80"
                  height="80"
                  patternUnits="userSpaceOnUse"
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
                    r="15"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M30,30 Q40,25 50,30 Q45,40 40,50 Q35,40 30,30"
                    fill="none"
                    stroke="#8B5CF6"
                    strokeWidth="1"
                  />
                </pattern>
                <rect
                  width="100%"
                  height="100%"
                  fill="url(#ayurvedic-pattern)"
                />
              </svg>
            </div>

            {/* Floating Botanical Icon */}
            <Leaf className="absolute top-16 left-16 text-6xl text-emerald-600 opacity-15 animate-pulse" />

            {/* Specialty Badge */}
            <div className="absolute top-12 right-12 flex items-center text-sm text-slate-400 px-6 py-3 bg-gradient-to-r from-emerald-800/90 via-slate-800/90 to-amber-800/90 backdrop-blur-sm rounded-2xl border-2 border-emerald-500/30 shadow-lg">
              <Award className="mr-3 w-5 h-5 text-emerald-400" />
              <span className="text-emerald-400 font-bold">
                {currentTestimonial.specialty}
              </span>
            </div>

            {/* Main Content Animation */}
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="py-12 px-6 md:px-12"
                style={{ perspective: "1200px" }}
              >
                <div className="flex flex-col xl:flex-row items-start gap-16">
                  {/* Ayurvedic Expert Profile */}
                  <div className="flex-shrink-0">
                    <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-3xl overflow-hidden border-4 border-gradient-to-br from-emerald-500/60 to-amber-500/60 shadow-2xl shadow-emerald-500/20">
                      {/* Ayurvedic Avatar Background */}
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-amber-600 to-purple-600 flex items-center justify-center text-white text-5xl font-bold">
                        {currentTestimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>

                      {/* Botanical Credentials Badge */}
                      <div className="absolute bottom-3 right-3 bg-gradient-to-r from-emerald-900/95 via-slate-900/90 to-emerald-900/95 backdrop-blur-sm rounded-2xl px-3 py-2 border border-emerald-500/30">
                        <FlaskConical className="w-5 h-5 text-emerald-400" />
                      </div>

                      {/* Ministry Verification */}
                      <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-600/95 to-orange-600/95 backdrop-blur-sm rounded-xl px-3 py-1 text-xs text-white font-bold border border-amber-500/40">
                        AYUSH
                      </div>

                      {/* Blockchain verification corner */}
                      <div className="absolute top-3 right-3 w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 text-white" />
                      </div>
                    </div>

                    {/* Enhanced Star Rating */}
                    <div className="flex items-center justify-center gap-1 mt-6">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 text-amber-400 fill-current"
                        />
                      ))}
                      <span className="ml-2 text-amber-400 font-bold">5.0</span>
                    </div>

                    {/* Institution Badge */}
                    <div className="mt-4 text-center">
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-green-500/20 rounded-xl border border-emerald-500/30">
                        <Shield className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-300 font-medium text-sm">
                          Verified Expert
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced Testimonial Content */}
                  <div className="flex-1">
                    <div className="mb-8">
                      <h4 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">
                        {currentTestimonial.name}
                      </h4>
                      <p className="text-emerald-400 font-bold text-xl mb-2">
                        {currentTestimonial.role}
                      </p>
                      <p className="text-slate-400 text-lg flex items-center gap-3">
                        <MapPin className="w-5 h-5" />
                        {currentTestimonial.location}
                      </p>
                      <p className="text-amber-400 text-sm font-medium mt-2 flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        {currentTestimonial.specialization}
                      </p>
                    </div>

                    <blockquote
                      className={`text-2xl md:text-3xl ${
                        showMetrics ? "text-slate-400" : "text-slate-200"
                      } mb-10 leading-relaxed font-medium italic relative`}
                    >
                      <span className="text-8xl text-emerald-500/25 absolute -top-6 -left-3">
                        "
                      </span>
                      {currentTestimonial.quote}
                      <span className="text-8xl text-emerald-500/25 absolute -bottom-10 -right-3">
                        "
                      </span>
                    </blockquote>

                    {/* Enhanced Ayurvedic Metrics */}
                    <AnimatePresence>
                      {showMetrics && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, y: -30 }}
                          animate={{ opacity: 1, height: "auto", y: 0 }}
                          exit={{ opacity: 0, height: 0, y: -30 }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                          className="mb-10 overflow-hidden"
                        >
                          <div className="bg-gradient-to-r from-emerald-800/60 via-slate-800/50 to-amber-800/60 backdrop-blur-sm rounded-3xl p-8 border-2 border-emerald-500/20">
                            <p className="text-emerald-400 text-lg font-bold mb-6 flex items-center gap-3">
                              <TrendingUp className="w-5 h-5" />
                              Blockchain Verification Metrics
                              <Database className="w-5 h-5 text-blue-400" />
                            </p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                              <div className="text-center">
                                <div className="text-4xl font-bold text-emerald-400 mb-2">
                                  {currentTestimonial.metrics.herbsVerified}
                                </div>
                                <div className="text-sm text-emerald-300 font-medium">
                                  Herbs Verified
                                </div>
                              </div>
                              <div className="text-center">
                                <div className="text-4xl font-bold text-amber-400 mb-2">
                                  {currentTestimonial.metrics.purityRate}
                                </div>
                                <div className="text-sm text-amber-300 font-medium">
                                  Purity Rate
                                </div>
                              </div>
                              <div className="text-center">
                                <div className="text-4xl font-bold text-blue-400 mb-2">
                                  {currentTestimonial.metrics.timeSaved}
                                </div>
                                <div className="text-sm text-blue-300 font-medium">
                                  Time Saved
                                </div>
                              </div>
                              <div className="text-center">
                                <div className="text-4xl font-bold text-purple-400 mb-2">
                                  +{currentTestimonial.authenticityImprovement}%
                                </div>
                                <div className="text-sm text-purple-300 font-medium">
                                  Authenticity Boost
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Enhanced Actions */}
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                      <div className="flex items-center gap-4 text-lg text-slate-500">
                        <Clock className="w-5 h-5 text-amber-400" />
                        <span>Verified Ayurvedic outcome</span>
                        <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                        <span className="text-emerald-400 font-medium">
                          Ministry Approved
                        </span>
                      </div>

                      <button
                        onClick={toggleMetrics}
                        className={`px-8 py-4 rounded-2xl flex items-center gap-4 transition-all duration-400 font-bold text-lg ${
                          showMetrics
                            ? "bg-emerald-600/25 text-emerald-300 border-2 border-emerald-600/50 hover:bg-emerald-600/35 shadow-lg shadow-emerald-500/20"
                            : "bg-gradient-to-r from-slate-800/60 via-emerald-800/30 to-slate-800/60 text-slate-300 border-2 border-emerald-500/30 hover:bg-gradient-to-r hover:from-slate-700/70 hover:via-emerald-700/40 hover:to-slate-700/70 hover:border-emerald-500/50"
                        }`}
                      >
                        <TrendingUp className="w-5 h-5" />
                        {showMetrics
                          ? "Hide Blockchain Data"
                          : "View Verification Metrics"}
                        <Database className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Enhanced Navigation Controls */}
            <div className="absolute bottom-12 right-12 flex items-center space-x-6">
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => paginate(-1)}
                className="w-16 h-16 rounded-2xl bg-gradient-to-r from-emerald-800/80 via-slate-800/80 to-emerald-700/80 border-2 border-emerald-500/40 flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-emerald-700/90 hover:via-slate-700/90 hover:to-emerald-600/90 hover:border-emerald-400/60 transition-all duration-400 shadow-xl shadow-emerald-500/20 backdrop-blur-sm"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={28} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => paginate(1)}
                className="w-16 h-16 rounded-2xl bg-gradient-to-r from-emerald-800/80 via-slate-800/80 to-emerald-700/80 border-2 border-emerald-500/40 flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-emerald-700/90 hover:via-slate-700/90 hover:to-emerald-600/90 hover:border-emerald-400/60 transition-all duration-400 shadow-xl shadow-emerald-500/20 backdrop-blur-sm"
                aria-label="Next testimonial"
              >
                <ChevronRight size={28} />
              </motion.button>
            </div>
          </div>

          {/* Enhanced Progress Indicators */}
          <div className="flex justify-center mt-12 space-x-4">
            {ayurvedicTestimonials.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`h-4 rounded-full transition-all duration-500 ${
                  currentIndex === index
                    ? "w-16 bg-gradient-to-r from-emerald-500 via-amber-500 to-purple-500 shadow-xl shadow-emerald-500/30"
                    : "w-4 bg-slate-700 hover:bg-emerald-600/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Enhanced Ayurvedic Institutions Grid */}
        <div className="mt-32 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white leading-tight">
              Trusted by Leading Ayurvedic Institutions
            </h3>
            <p className="text-slate-400 text-xl leading-relaxed">
              Traditional medicine organizations worldwide rely on OushadhiChain
              for authentic herb verification
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              "Himalaya Herbals",
              "Dabur Ayurveda",
              "Arya Vaidya Sala",
              "Baidyanath Group",
              "Kerala Ayurveda",
              "Patanjali Research",
              "Multani Pharmaceuticals",
              "Charak Pharma",
              "Maharishi Ayurveda",
              "Zandu Pharmaceuticals",
            ].map((institution, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, y: -8 }}
                className="bg-gradient-to-br from-emerald-900/70 via-slate-800/60 to-amber-900/70 backdrop-blur-sm border-2 border-emerald-500/30 rounded-3xl p-6 text-center hover:bg-gradient-to-br hover:from-emerald-800/80 hover:via-slate-700/70 hover:to-amber-800/80 hover:border-emerald-400/50 transition-all duration-400 shadow-xl shadow-emerald-500/10"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 via-amber-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <p className="text-lg font-bold text-white mb-2 leading-tight">
                  {institution}
                </p>
                <div className="flex justify-center mb-2">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 text-amber-400 fill-current"
                    />
                  ))}
                </div>
                <div className="text-xs text-emerald-400 font-medium">
                  ✓ Ministry Verified
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Enhanced Ayurvedic Impact Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-24 max-w-6xl mx-auto bg-gradient-to-r from-emerald-900/40 via-amber-900/30 to-purple-900/40 backdrop-blur-xl rounded-[2rem] p-12 border-2 border-emerald-500/40 text-center shadow-2xl shadow-emerald-500/20 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/8 via-amber-500/8 to-purple-500/8 animate-pulse" />
          <div className="relative z-10">
            <p className="text-emerald-300 text-2xl font-bold mb-4 flex items-center justify-center gap-3">
              <Leaf className="w-8 h-8 text-emerald-400 animate-pulse" />
              CURRENTLY PRESERVING AYURVEDIC HERITAGE AT
              <TreePine className="w-8 h-8 text-green-400" />
            </p>
            <div className="text-5xl md:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 bg-clip-text text-transparent">
                2,847+ Ayurvedic Centers
              </span>
            </div>
            <p className="text-slate-400 text-xl leading-relaxed">
              From traditional Gurukulas to modern research institutions
              worldwide
            </p>
            <div className="flex flex-col lg:flex-row justify-center gap-8 mt-8 text-lg text-slate-400">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                <span className="font-medium">156,429 Herbs Authenticated</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse" />
                <span className="font-medium">98.7% Purity Verification</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
                <span className="font-medium">24h Early Detection</span>
              </div>
            </div>
          </div>

          {/* Sacred geometry decoration */}
          <div className="absolute -bottom-24 -right-24 w-96 h-96 opacity-[0.03]">
            <svg viewBox="0 0 192 192" className="w-full h-full">
              <circle
                cx="96"
                cy="96"
                r="85"
                fill="none"
                stroke="#10B981"
                strokeWidth="4"
              />
              <circle
                cx="96"
                cy="96"
                r="60"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3"
              />
              <circle
                cx="96"
                cy="96"
                r="35"
                fill="none"
                stroke="#8B5CF6"
                strokeWidth="4"
              />
              <path
                d="M96,11 L115,51 L96,91 L77,51 Z M96,101 L115,141 L96,181 L77,141 Z M11,96 L51,115 L91,96 L51,77 Z M101,96 L141,115 L181,96 L141,77 Z"
                fill="#10B981"
                opacity="0.5"
              />
            </svg>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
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

        @keyframes herbalGlow {
          0%,
          100% {
            box-shadow: 0 0 8px rgba(16, 185, 129, 0.3);
          }
          50% {
            box-shadow: 0 0 30px rgba(16, 185, 129, 0.6),
              0 0 40px rgba(16, 185, 129, 0.4), 0 0 50px rgba(245, 158, 11, 0.3);
          }
        }

        @keyframes sacredFloat {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }

        .botanical-glow {
          animation: herbalGlow 4s ease-in-out infinite;
        }

        .floating-botanical-symbol {
          animation: botanicalPulse 5s ease-in-out infinite;
        }

        .sacred-mandala {
          animation: sacredFloat 8s ease-in-out infinite;
        }

        /* Enhanced backdrop blur support */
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
          animation: gradientShift 10s ease infinite;
        }
      `}</style>
    </section>
  );
}
