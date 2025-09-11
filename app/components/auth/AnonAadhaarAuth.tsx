"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LogInWithAnonAadhaar,
  useAnonAadhaar,
  AnonAadhaarProof,
  useProver,
} from "@anon-aadhaar/react";
import Layout from "../layout/Layout";
import {
  Shield,
  CheckCircle2,
  Clock,
  AlertTriangle,
  User,
  FileText,
  Sparkles,
} from "lucide-react";
import Aurora from "../ui/Aurora";

interface AnonAadhaarAuthProps {
  onSuccess: () => void;
  onSkip?: () => void;
}

const AnonAadhaarAuth: React.FC<AnonAadhaarAuthProps> = ({
  onSuccess,
  onSkip,
}) => {
  const [anonAadhaar] = useAnonAadhaar();
  const [, latestProof] = useProver();
  const [showProof, setShowProof] = useState(false);

  useEffect(() => {
    console.log("Anon Aadhaar status: ", anonAadhaar.status);
    if (anonAadhaar?.status === "logged-in") {
      const timer = setTimeout(() => {
        onSuccess();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [anonAadhaar, onSuccess]);

  const getStatusInfo = () => {
    switch (anonAadhaar?.status) {
      case "logged-out":
        return {
          icon: <User className="w-8 h-8" />,
          title: "Identity Verification Required",
          subtitle: "Please verify your identity with Aadhaar",
          color: "blue",
        };
      case "logging-in":
        return {
          icon: <Clock className="w-8 h-8" />,
          title: "Verifying Identity",
          subtitle: "Processing your Aadhaar verification...",
          color: "amber",
        };
      case "logged-in":
        return {
          icon: <CheckCircle2 className="w-8 h-8" />,
          title: "Identity Verified Successfully!",
          subtitle: "Your Aadhaar verification is complete",
          color: "emerald",
        };
      default:
        return {
          icon: <AlertTriangle className="w-8 h-8" />,
          title: "Verification Error",
          subtitle: "Please try again",
          color: "red",
        };
    }
  };

  const statusInfo = getStatusInfo();

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0">
          <Aurora
            colorStops={["#3B82F6", "#1E40AF", "#6366F1", "#4F46E5"]}
            blend={0.6}
            amplitude={1.2}
          />
        </div>

        {/* Floating Elements - Reduced for mobile */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10 sm:opacity-20 z-[1]">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [-20, 20, -20],
                x: [-15, 15, -15],
                rotate: [0, 180, 0],
              }}
              transition={{
                duration: 20 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 15,
                ease: "linear",
              }}
              className="absolute will-change-transform"
              style={{
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
              }}
            >
              {i % 4 === 0 && (
                <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400/60" />
              )}
              {i % 4 === 1 && (
                <FileText className="w-5 h-5 sm:w-7 sm:h-7 text-indigo-400/60" />
              )}
              {i % 4 === 2 && (
                <CheckCircle2 className="w-4 h-4 sm:w-6 sm:h-6 text-purple-400/60" />
              )}
              {i % 4 === 3 && (
                <Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-pink-400/60" />
              )}
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 w-full max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12 px-4"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-4 sm:mb-6 shadow-2xl"
            >
              <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent leading-tight">
              Secure Identity Verification
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 mb-6 sm:mb-8 leading-relaxed max-w-3xl mx-auto">
              Verify your identity anonymously using Anon Aadhaar technology for
              enhanced privacy and security
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-slate-800/90 via-blue-900/30 to-slate-800/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-blue-500/20 p-6 sm:p-8 shadow-2xl mx-4 sm:mx-0"
          >
            {/* Status Display */}
            <div className="text-center mb-6 sm:mb-8">
              <motion.div
                animate={{
                  scale:
                    anonAadhaar?.status === "logging-in" ? [1, 1.05, 1] : 1,
                }}
                transition={{
                  duration: 2,
                  repeat: anonAadhaar?.status === "logging-in" ? Infinity : 0,
                  ease: "easeInOut",
                }}
                className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full mb-4 transition-all duration-300 ${
                  statusInfo.color === "blue"
                    ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                    : statusInfo.color === "amber"
                    ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                    : statusInfo.color === "emerald"
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : "bg-red-500/20 text-red-400 border border-red-500/30"
                }`}
              >
                <motion.div
                  animate={{
                    rotate: anonAadhaar?.status === "logging-in" ? 360 : 0,
                  }}
                  transition={{
                    duration: 2,
                    repeat: anonAadhaar?.status === "logging-in" ? Infinity : 0,
                    ease: "linear",
                  }}
                >
                  {statusInfo.icon}
                </motion.div>
              </motion.div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-tight">
                {statusInfo.title}
              </h3>
              <p className="text-slate-400 text-sm sm:text-base">
                {statusInfo.subtitle}
              </p>
            </div>

            {/* Anon Aadhaar Login Component */}
            <div className="flex justify-center mb-6">
              <div className="w-full max-w-sm">
                <LogInWithAnonAadhaar
                  nullifierSeed={1234}
                  fieldsToReveal={["revealAgeAbove18"]}
                />
              </div>
            </div>

            {/* Success State with Proof */}
            <AnimatePresence mode="wait">
              {anonAadhaar?.status === "logged-in" && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: "1.5rem" }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="space-y-4 sm:space-y-6 overflow-hidden"
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-center p-4 sm:p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-xl sm:rounded-2xl"
                  >
                    <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-400 mx-auto mb-3 sm:mb-4" />
                    <h4 className="text-lg sm:text-xl font-bold text-emerald-300 mb-2">
                      Verification Complete!
                    </h4>
                    <p className="text-emerald-200 text-sm sm:text-base">
                      Your identity has been successfully verified. Redirecting
                      to onboarding...
                    </p>
                  </motion.div>

                  {/* Show Proof Toggle */}
                  {latestProof && (
                    <div className="text-center">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowProof(!showProof)}
                        className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-slate-700/50 hover:bg-slate-600/50 rounded-xl text-white transition-all duration-200 text-sm sm:text-base"
                      >
                        <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                        {showProof ? "Hide" : "View"} Proof Details
                      </motion.button>
                    </div>
                  )}

                  {/* Proof Display */}
                  <AnimatePresence>
                    {showProof && latestProof && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-600/30">
                          <AnonAadhaarProof
                            code={JSON.stringify(latestProof, null, 2)}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Skip Option */}
            {onSkip && anonAadhaar?.status === "logged-out" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-center pt-4 sm:pt-6 border-t border-slate-600/30"
              >
                <button
                  onClick={onSkip}
                  className="text-slate-400 hover:text-slate-300 text-sm transition-colors duration-200 hover:underline"
                >
                  Skip verification for now
                </button>
              </motion.div>
            )}
          </motion.div>

          {/* Information Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8 px-4 sm:px-0"
          >
            {[
              {
                icon: <Shield className="w-5 h-5 sm:w-6 sm:h-6" />,
                title: "Anonymous",
                description: "Your identity remains private",
              },
              {
                icon: <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />,
                title: "Verified",
                description: "Government-issued ID verification",
              },
              {
                icon: <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />,
                title: "Secure",
                description: "Zero-knowledge proof technology",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="text-center p-4 sm:p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-slate-600/30 transition-all duration-200 hover:border-slate-500/50"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/20 rounded-xl mb-3 sm:mb-4 text-blue-400">
                  {feature.icon}
                </div>
                <h4 className="text-white font-semibold mb-2 text-sm sm:text-base">
                  {feature.title}
                </h4>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default AnonAadhaarAuth;
