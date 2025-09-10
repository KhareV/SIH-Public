import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaTwitter,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaEnvelope,
  FaGithub,
} from "react-icons/fa";
import {
  Heart,
  Activity,
  Brain,
  Shield,
  Stethoscope,
  Users,
  Clock,
  User,
  Database,
  Bell,
  Award,
  Globe,
  FileText,
} from "lucide-react";

export default function MedicalFooter() {
  const currentYear = new Date().getFullYear();
  const currentDateTime = "2025-09-06 18:53:14";
  const currentUser = "vkhare2909";

  return (
    <footer className="relative z-10 mt-20">
      {/* Medical Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-800/80 to-transparent -z-10" />

      {/* Medical Cross Patterns */}
      <div className="absolute left-0 bottom-0 h-40 w-40 opacity-5 -z-5">
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <path
            d="M40,10 L60,10 L60,40 L90,40 L90,60 L60,60 L60,90 L40,90 L40,60 L10,60 L10,40 L40,40 Z"
            fill="#EF4444"
          />
          <path
            d="M30,25 Q40,20 50,25"
            stroke="#3B82F6"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M35,15 Q45,20 55,15"
            stroke="#3B82F6"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>

      <div className="absolute right-0 bottom-0 h-40 w-40 opacity-5 -z-5">
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <circle
            cx="50"
            cy="50"
            r="30"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="3"
          />
          <path
            d="M35,50 Q45,40 55,50 T75,50"
            stroke="#10B981"
            strokeWidth="2"
            fill="none"
          />
          <path d="M50,35 L50,65" stroke="#F59E0B" strokeWidth="2" />
        </svg>
      </div>

      {/* Floating Medical Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-5">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse opacity-[0.03]"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${4 + Math.random() * 2}s`,
            }}
          >
            {i % 4 === 0 && <Heart className="w-8 h-8 text-red-400" />}
            {i % 4 === 1 && <Activity className="w-6 h-6 text-blue-400" />}
            {i % 4 === 2 && <Brain className="w-7 h-7 text-purple-400" />}
            {i % 4 === 3 && <Stethoscope className="w-6 h-6 text-cyan-400" />}
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="container mx-auto px-6 pt-20 pb-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <Heart className="text-red-500 h-8 w-8 group-hover:animate-pulse transition-all duration-300" />
                <div className="absolute -inset-1 bg-red-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <span
                className="text-2xl font-bold bg-gradient-to-r from-red-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
                style={{
                  backgroundSize: "200% 200%",
                  animation: "gradient-shift 3s ease infinite",
                }}
              >
                MedAI Predict
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed">
              Revolutionary AI-powered clinical intelligence platform that
              predicts patient deterioration 90 days in advance, enabling
              proactive healthcare interventions and saving lives through
              predictive analytics.
            </p>

            <div className="flex items-center space-x-4">
              <motion.a
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                href="https://twitter.com/medaipredict"
                className="text-slate-400 hover:text-[#1DA1F2] transition-all duration-300 p-2 rounded-lg hover:bg-slate-800/50"
                aria-label="Twitter"
              >
                <FaTwitter size={20} />
              </motion.a>
              <motion.a
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                href="https://linkedin.com/company/medaipredict"
                className="text-slate-400 hover:text-[#0A66C2] transition-all duration-300 p-2 rounded-lg hover:bg-slate-800/50"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn size={20} />
              </motion.a>
              <motion.a
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                href="https://github.com/vkhare2909/MedWE"
                className="text-slate-400 hover:text-white transition-all duration-300 p-2 rounded-lg hover:bg-slate-800/50"
                aria-label="GitHub Repository"
              >
                <FaGithub size={20} />
              </motion.a>
              <motion.a
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                href="#"
                className="text-slate-400 hover:text-[#E1306C] transition-all duration-300 p-2 rounded-lg hover:bg-slate-800/50"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </motion.a>
              <motion.a
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                href="mailto:contact@medaipredict.com"
                className="text-slate-400 hover:text-red-400 transition-all duration-300 p-2 rounded-lg hover:bg-slate-800/50"
                aria-label="Email"
              >
                <FaEnvelope size={20} />
              </motion.a>
            </div>

            {/* Clinical Certifications */}
            <div className="flex items-center gap-3 pt-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-green-600/20 rounded-full border border-green-600/30">
                <Shield className="w-3 h-3 text-green-400" />
                <span className="text-xs text-green-400 font-semibold">
                  HIPAA
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-blue-600/20 rounded-full border border-blue-600/30">
                <Award className="w-3 h-3 text-blue-400" />
                <span className="text-xs text-blue-400 font-semibold">FDA</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-purple-600/20 rounded-full border border-purple-600/30">
                <Database className="w-3 h-3 text-purple-400" />
                <span className="text-xs text-purple-400 font-semibold">
                  SOC2
                </span>
              </div>
            </div>
          </div>

          {/* Clinical Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-400" />
              Clinical AI Services
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/risk-prediction"
                  className="text-slate-400 hover:text-red-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <Heart className="w-4 h-4" />
                  90-Day Risk Prediction
                </Link>
              </li>
              <li>
                <Link
                  href="/vital-monitoring"
                  className="text-slate-400 hover:text-blue-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <Activity className="w-4 h-4" />
                  Real-Time Monitoring
                </Link>
              </li>
              <li>
                <Link
                  href="/clinical-decision-support"
                  className="text-slate-400 hover:text-purple-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <Stethoscope className="w-4 h-4" />
                  Decision Support
                </Link>
              </li>
              <li>
                <Link
                  href="/predictive-analytics"
                  className="text-slate-400 hover:text-green-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <Brain className="w-4 h-4" />
                  Predictive Analytics
                </Link>
              </li>
              <li>
                <Link
                  href="/care-coordination"
                  className="text-slate-400 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <Users className="w-4 h-4" />
                  Care Coordination
                </Link>
              </li>
            </ul>
          </div>

          {/* Healthcare Organization */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-400" />
              Healthcare Solutions
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-slate-400 hover:text-blue-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <Globe className="w-4 h-4" />
                  About MedAI
                </Link>
              </li>
              <li>
                <Link
                  href="/clinical-outcomes"
                  className="text-slate-400 hover:text-green-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <Award className="w-4 h-4" />
                  Clinical Outcomes
                </Link>
              </li>
              <li>
                <Link
                  href="/research"
                  className="text-slate-400 hover:text-purple-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <FileText className="w-4 h-4" />
                  Research & Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/healthcare-blog"
                  className="text-slate-400 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <Bell className="w-4 h-4" />
                  Healthcare Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/partnerships"
                  className="text-slate-400 hover:text-yellow-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <Users className="w-4 h-4" />
                  Hospital Partnerships
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Compliance */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-cyan-400" />
              Clinical Support
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/clinical-support"
                  className="text-slate-400 hover:text-red-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <Heart className="w-4 h-4" />
                  24/7 Clinical Support
                </Link>
              </li>
              <li>
                <Link
                  href="/training"
                  className="text-slate-400 hover:text-blue-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <Users className="w-4 h-4" />
                  Healthcare Training
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-healthcare"
                  className="text-slate-400 hover:text-green-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <Shield className="w-4 h-4" />
                  HIPAA Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-clinical"
                  className="text-slate-400 hover:text-purple-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <FileText className="w-4 h-4" />
                  Clinical Terms
                </Link>
              </li>
              <li>
                <Link
                  href="/clinical-faq"
                  className="text-slate-400 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 p-2 rounded-lg hover:bg-slate-800/30"
                >
                  <Bell className="w-4 h-4" />
                  Clinical FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Medical Institutions Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Link
            href="/institutions/hospitals"
            className="flex items-center justify-center py-3 px-4 bg-slate-800/50 backdrop-blur-sm rounded-xl text-sm text-slate-300 hover:bg-red-900/20 hover:text-white hover:border-red-600/30 transition-all duration-300 border border-transparent group"
          >
            <Heart className="w-4 h-4 mr-2 text-red-400 group-hover:animate-pulse" />
            Major Hospitals
          </Link>
          <Link
            href="/institutions/clinics"
            className="flex items-center justify-center py-3 px-4 bg-slate-800/50 backdrop-blur-sm rounded-xl text-sm text-slate-300 hover:bg-blue-900/20 hover:text-white hover:border-blue-600/30 transition-all duration-300 border border-transparent group"
          >
            <Stethoscope className="w-4 h-4 mr-2 text-blue-400" />
            Specialty Clinics
          </Link>
          <Link
            href="/institutions/health-systems"
            className="flex items-center justify-center py-3 px-4 bg-slate-800/50 backdrop-blur-sm rounded-xl text-sm text-slate-300 hover:bg-purple-900/20 hover:text-white hover:border-purple-600/30 transition-all duration-300 border border-transparent group"
          >
            <Brain className="w-4 h-4 mr-2 text-purple-400" />
            Health Systems
          </Link>
          <Link
            href="/institutions/research-centers"
            className="flex items-center justify-center py-3 px-4 bg-slate-800/50 backdrop-blur-sm rounded-xl text-sm text-slate-300 hover:bg-green-900/20 hover:text-white hover:border-green-600/30 transition-all duration-300 border border-transparent group"
          >
            <Shield className="w-4 h-4 mr-2 text-green-400" />
            Research Centers
          </Link>
        </div>

        {/* Enhanced Footer Bottom */}
        <div className="border-t border-slate-800/50 pt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row items-center justify-between text-slate-500 text-sm gap-6"
          >
            <div className="flex items-center gap-4">
              <p>&copy; {currentYear} MedAI Predict. All rights reserved.</p>
              <div className="hidden md:flex items-center gap-2 text-xs">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400">System Operational</span>
              </div>
            </div>

            {/* Enhanced System Status */}
            <div className="flex flex-wrap justify-center lg:justify-end gap-3">
              <div className="flex items-center gap-2 px-3 py-2 bg-slate-800/70 backdrop-blur-sm rounded-lg border border-slate-700/50">
                <User className="w-3 h-3 text-blue-400" />
                <span className="font-medium text-blue-400">User:</span>
                <Link
                  href="https://github.com/vkhare2909/MedWE"
                  className="text-white hover:text-blue-400 transition-colors font-semibold"
                >
                  {currentUser}
                </Link>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-slate-800/70 backdrop-blur-sm rounded-lg border border-slate-700/50">
                <Clock className="w-3 h-3 text-purple-400" />
                <span className="font-medium text-purple-400">UTC:</span>
                <span className="text-white font-mono">{currentDateTime}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-slate-800/70 backdrop-blur-sm rounded-lg border border-slate-700/50">
                <Database className="w-3 h-3 text-green-400" />
                <span className="font-medium text-green-400">Status:</span>
                <span className="text-green-400 font-semibold">Live</span>
              </div>
            </div>
          </motion.div>

          {/* Clinical Excellence Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex justify-center mt-8"
          >
            <div className="flex items-center px-6 py-3 rounded-2xl bg-gradient-to-r from-red-900/20 via-blue-900/20 to-purple-900/20 backdrop-blur-sm border border-blue-500/30 shadow-lg">
              <Heart className="h-5 w-5 text-red-400 mr-3 animate-pulse" />
              <span className="text-sm text-slate-300 font-medium">
                Committed to Saving Lives Through AI
              </span>
              <Brain className="h-5 w-5 text-purple-400 ml-3" />
            </div>
          </motion.div>

          {/* Repository & Development Info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex justify-center mt-6"
          >
            <Link
              href="https://github.com/vkhare2909/MedWE"
              className="flex items-center px-4 py-2 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/50 hover:border-blue-600/50 transition-all duration-300 group"
            >
              <FaGithub className="h-4 w-4 text-slate-400 group-hover:text-white mr-3" />
              <span className="text-sm text-slate-400 group-hover:text-white">
                MedWE Repository - Healthcare Innovation
              </span>
              <div className="ml-2 w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <style jsx global>{`
        @keyframes gradient-shift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes medical-pulse {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }

        .medical-gradient {
          background: linear-gradient(135deg, #ef4444, #3b82f6, #8b5cf6);
          background-size: 200% 200%;
          animation: gradient-shift 4s ease infinite;
        }
      `}</style>
    </footer>
  );
}
