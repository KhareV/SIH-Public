import React from "react";
import {
  Leaf,
  TreePine,
  Flower2,
  Shield,
  Database,
  Users,
  Clock,
  User,
  Award,
  Globe,
  FileText,
  Heart,
  Activity,
  Brain,
  Target,
  Zap,
  CheckCircle2,
  BarChart3,
  Sun,
  Droplets,
  Wind,
  Gauge,
  Sparkles,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Facebook,
} from "lucide-react";

export default function OushadhiChainFooter() {
  const currentYear = new Date().getFullYear();
  const currentDateTime = "2025-09-13 18:45:22";
  const currentUser = "vkhare2909";

  return (
    <footer className="relative z-10 mt-20">
      {/* Natural Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-emerald-900/60 to-transparent -z-10" />

      {/* Ayurvedic Plant Patterns */}
      <div className="absolute left-0 bottom-0 h-48 w-48 opacity-10 -z-5">
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <path
            d="M50,90 Q30,70 20,50 Q30,30 50,10 Q70,30 80,50 Q70,70 50,90 Z"
            fill="#10B981"
            opacity="0.1"
          />
          <path
            d="M50,10 Q45,25 40,40 Q50,45 60,40 Q55,25 50,10"
            stroke="#059669"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="50" cy="50" r="3" fill="#16A085" />
          <path
            d="M35,60 Q45,55 55,60 Q65,65 75,70"
            stroke="#27AE60"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>

      <div className="absolute right-0 bottom-0 h-48 w-48 opacity-10 -z-5">
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <path
            d="M50,20 L50,80 M30,40 Q50,35 70,40 M25,60 Q50,55 75,60"
            stroke="#059669"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="50" cy="25" r="5" fill="#10B981" opacity="0.3" />
          <circle cx="35" cy="45" r="3" fill="#16A085" opacity="0.4" />
          <circle cx="65" cy="45" r="3" fill="#16A085" opacity="0.4" />
          <circle cx="30" cy="65" r="2" fill="#27AE60" opacity="0.5" />
          <circle cx="70" cy="65" r="2" fill="#27AE60" opacity="0.5" />
        </svg>
      </div>

      {/* Floating Ayurvedic Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-5">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse opacity-5"
            style={{
              left: `${5 + Math.random() * 90}%`,
              top: `${5 + Math.random() * 90}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${5 + Math.random() * 3}s`,
            }}
          >
            {i % 6 === 0 && <Leaf className="w-8 h-8 text-emerald-400" />}
            {i % 6 === 1 && <TreePine className="w-7 h-7 text-green-400" />}
            {i % 6 === 2 && <Flower2 className="w-9 h-9 text-teal-400" />}
            {i % 6 === 3 && <Sun className="w-6 h-6 text-emerald-500" />}
            {i % 6 === 4 && <Droplets className="w-8 h-8 text-green-500" />}
            {i % 6 === 5 && <Wind className="w-7 h-7 text-teal-500" />}
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="relative">
                <Leaf className="text-emerald-500 h-10 w-10 group-hover:animate-pulse transition-all duration-300" />
                <div className="absolute -inset-1 bg-emerald-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-green-400 animate-pulse" />
              </div>
              <span
                className="text-2xl font-bold bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-transparent"
                style={{
                  backgroundSize: "200% 200%",
                }}
              >
                OushadhiChain
              </span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed">
              Revolutionary blockchain-powered platform connecting Ayurvedic
              farmers, preserving traditional knowledge, and ensuring authentic
              medicinal herbs through transparent supply chain verification and
              sustainable farming practices.
            </p>

            <div className="flex items-center space-x-4">
              <div className="text-slate-400 hover:text-blue-400 transition-all duration-300 p-2 rounded-lg hover:bg-slate-800/50 cursor-pointer">
                <Twitter size={20} />
              </div>
              <div className="text-slate-400 hover:text-blue-600 transition-all duration-300 p-2 rounded-lg hover:bg-slate-800/50 cursor-pointer">
                <Linkedin size={20} />
              </div>
              <div className="text-slate-400 hover:text-white transition-all duration-300 p-2 rounded-lg hover:bg-slate-800/50 cursor-pointer">
                <Github size={20} />
              </div>
              <div className="text-slate-400 hover:text-pink-400 transition-all duration-300 p-2 rounded-lg hover:bg-slate-800/50 cursor-pointer">
                <Instagram size={20} />
              </div>
              <div className="text-slate-400 hover:text-emerald-400 transition-all duration-300 p-2 rounded-lg hover:bg-slate-800/50 cursor-pointer">
                <Mail size={20} />
              </div>
            </div>

            {/* Certifications & Standards */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-emerald-600/20 rounded-full border border-emerald-600/30">
                <Shield className="w-3 h-3 text-emerald-400" />
                <span className="text-xs text-emerald-400 font-semibold">
                  AYUSH Certified
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-green-600/20 rounded-full border border-green-600/30">
                <Leaf className="w-3 h-3 text-green-400" />
                <span className="text-xs text-green-400 font-semibold">
                  Organic
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-teal-600/20 rounded-full border border-teal-600/30">
                <Database className="w-3 h-3 text-teal-400" />
                <span className="text-xs text-teal-400 font-semibold">
                  Blockchain Verified
                </span>
              </div>
            </div>
          </div>

          {/* Ayurvedic Solutions */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
              <TreePine className="w-5 h-5 text-emerald-400" />
              Ayurvedic Solutions
            </h3>
            <ul className="space-y-3">
              <li>
                <div className="text-slate-400 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <Flower2 className="w-4 h-4" />
                  Herb Marketplace
                </div>
              </li>
              <li>
                <div className="text-slate-400 hover:text-green-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <Users className="w-4 h-4" />
                  Farmer Network
                </div>
              </li>
              <li>
                <div className="text-slate-400 hover:text-teal-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  Quality Verification
                </div>
              </li>
              <li>
                <div className="text-slate-400 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <BarChart3 className="w-4 h-4" />
                  Supply Chain Tracking
                </div>
              </li>
              <li>
                <div className="text-slate-400 hover:text-green-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <Brain className="w-4 h-4" />
                  Traditional Knowledge
                </div>
              </li>
            </ul>
          </div>

          {/* Blockchain & Technology */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-teal-400" />
              Blockchain Platform
            </h3>
            <ul className="space-y-3">
              <li>
                <div className="text-slate-400 hover:text-teal-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <Globe className="w-4 h-4" />
                  Blockchain Explorer
                </div>
              </li>
              <li>
                <div className="text-slate-400 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <Zap className="w-4 h-4" />
                  Smart Contracts
                </div>
              </li>
              <li>
                <div className="text-slate-400 hover:text-green-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <Activity className="w-4 h-4" />
                  Analytics Dashboard
                </div>
              </li>
              <li>
                <div className="text-slate-400 hover:text-teal-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <FileText className="w-4 h-4" />
                  API Documentation
                </div>
              </li>
              <li>
                <div className="text-slate-400 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <Target className="w-4 h-4" />
                  Developer Tools
                </div>
              </li>
            </ul>
          </div>

          {/* Sustainability & Support */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
              <Sun className="w-5 h-5 text-green-400" />
              Sustainability & Support
            </h3>
            <ul className="space-y-3">
              <li>
                <div className="text-slate-400 hover:text-green-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <Leaf className="w-4 h-4" />
                  Sustainable Farming
                </div>
              </li>
              <li>
                <div className="text-slate-400 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <Wind className="w-4 h-4" />
                  Carbon Credits
                </div>
              </li>
              <li>
                <div className="text-slate-400 hover:text-teal-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <Heart className="w-4 h-4" />
                  Farmer Support
                </div>
              </li>
              <li>
                <div className="text-slate-400 hover:text-green-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <Users className="w-4 h-4" />
                  Community Guidelines
                </div>
              </li>
              <li>
                <div className="text-slate-400 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30 cursor-pointer">
                  <Shield className="w-4 h-4" />
                  Help Center
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Partner Organizations Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="flex items-center justify-center py-3 px-4 bg-slate-800/50 backdrop-blur-sm rounded-xl text-sm text-slate-300 hover:bg-emerald-900/20 hover:text-white hover:border-emerald-600/30 transition-all duration-300 border border-transparent group cursor-pointer">
            <Shield className="w-4 h-4 mr-2 text-emerald-400 group-hover:animate-pulse" />
            AYUSH Ministry
          </div>
          <div className="flex items-center justify-center py-3 px-4 bg-slate-800/50 backdrop-blur-sm rounded-xl text-sm text-slate-300 hover:bg-green-900/20 hover:text-white hover:border-green-600/30 transition-all duration-300 border border-transparent group cursor-pointer">
            <Leaf className="w-4 h-4 mr-2 text-green-400" />
            Organic Boards
          </div>
          <div className="flex items-center justify-center py-3 px-4 bg-slate-800/50 backdrop-blur-sm rounded-xl text-sm text-slate-300 hover:bg-teal-900/20 hover:text-white hover:border-teal-600/30 transition-all duration-300 border border-transparent group cursor-pointer">
            <Brain className="w-4 h-4 mr-2 text-teal-400" />
            Research Institutes
          </div>
          <div className="flex items-center justify-center py-3 px-4 bg-slate-800/50 backdrop-blur-sm rounded-xl text-sm text-slate-300 hover:bg-emerald-900/20 hover:text-white hover:border-emerald-600/30 transition-all duration-300 border border-transparent group cursor-pointer">
            <Users className="w-4 h-4 mr-2 text-emerald-400" />
            Farmer Cooperatives
          </div>
        </div>

        {/* Enhanced Footer Bottom */}
        <div className="border-t border-slate-800/50 pt-8">
          <div className="flex flex-col lg:flex-row items-center justify-between text-slate-500 text-sm gap-6">
            <div className="flex items-center gap-4">
              <p>&copy; {currentYear} OushadhiChain. All rights reserved.</p>
              <div className="hidden md:flex items-center gap-2 text-xs">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-emerald-400">Network Live</span>
              </div>
            </div>

            {/* Enhanced System Status */}
            <div className="flex flex-wrap justify-center lg:justify-end gap-3">
              <div className="flex items-center gap-2 px-3 py-2 bg-slate-800/70 backdrop-blur-sm rounded-lg border border-slate-700/50">
                <User className="w-3 h-3 text-emerald-400" />
                <span className="font-medium text-emerald-400">User:</span>
                <span className="text-white hover:text-emerald-400 transition-colors font-semibold cursor-pointer">
                  {currentUser}
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-slate-800/70 backdrop-blur-sm rounded-lg border border-slate-700/50">
                <Clock className="w-3 h-3 text-teal-400" />
                <span className="font-medium text-teal-400">IST:</span>
                <span className="text-white font-mono">{currentDateTime}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-slate-800/70 backdrop-blur-sm rounded-lg border border-slate-700/50">
                <Database className="w-3 h-3 text-green-400" />
                <span className="font-medium text-green-400">Blockchain:</span>
                <span className="text-green-400 font-semibold">Active</span>
              </div>
            </div>
          </div>

          {/* Ayurvedic Heritage Badge */}
          <div className="flex justify-center mt-8">
            <div className="flex items-center px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-900/30 via-green-900/30 to-teal-900/30 backdrop-blur-sm border border-emerald-500/30 shadow-lg">
              <TreePine className="h-5 w-5 text-emerald-400 mr-3 animate-pulse" />
              <span className="text-sm text-slate-300 font-medium">
                Preserving 5000 Years of Ayurvedic Wisdom
              </span>
              <Leaf className="h-5 w-5 text-green-400 ml-3" />
            </div>
          </div>

          {/* Network Stats & Repository Info */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-6">
            <div className="flex items-center px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <Gauge className="h-4 w-4 text-emerald-400 mr-3" />
              <span className="text-sm text-slate-400">
                <span className="text-emerald-400 font-semibold">2,847</span>{" "}
                Active Farmers
              </span>
            </div>
            <div className="flex items-center px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <BarChart3 className="h-4 w-4 text-green-400 mr-3" />
              <span className="text-sm text-slate-400">
                <span className="text-green-400 font-semibold">15,392</span>{" "}
                Verified Herbs
              </span>
            </div>
            <div className="flex items-center px-4 py-2 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/50 hover:border-emerald-600/50 transition-all duration-300 group cursor-pointer">
              <Github className="h-4 w-4 text-slate-400 group-hover:text-white mr-3" />
              <span className="text-sm text-slate-400 group-hover:text-white">
                Open Source Project
              </span>
              <div className="ml-2 w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient-shift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .ayurvedic-gradient {
          background: linear-gradient(
            135deg,
            #10b981,
            #059669,
            #16a085,
            #27ae60
          );
          background-size: 200% 200%;
          animation: gradient-shift 4s ease infinite;
        }
      `}</style>
    </footer>
  );
}
