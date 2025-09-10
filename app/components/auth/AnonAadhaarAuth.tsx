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
      setTimeout(() => {
        onSuccess();
      }, 2000); // Show success for 2 seconds before proceeding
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
          icon: <Clock className="w-8 h-8 animate-spin" />,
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
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <Aurora
            colorStops={["#3B82F6", "#1E40AF", "#6366F1", "#4F46E5"]}
            blend={0.6}
            amplitude={1.2}
          />
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [-30, 30, -30],
                x: [-20, 20, -20],
                rotate: [0, 180, 0],
              }}
              transition={{
                duration: 15 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 20,
              }}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            >
              {i % 5 === 0 && <Shield className="w-8 h-8 text-blue-400" />}
              {i % 5 === 1 && <FileText className="w-7 h-7 text-indigo-400" />}
              {i % 5 === 2 && (
                <CheckCircle2 className="w-6 h-6 text-purple-400" />
              )}
              {i % 5 === 3 && <User className="w-9 h-9 text-cyan-400" />}
              {i % 5 === 4 && <Sparkles className="w-5 h-5 text-pink-400" />}
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 w-full max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-6 shadow-2xl"
            >
              <Shield className="w-10 h-10 text-white" />
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Secure Identity Verification
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Verify your identity anonymously using Anon Aadhaar technology for
              enhanced privacy and security
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl"
          >
            {/* Status Display */}
            <div className="text-center mb-8">
              <motion.div
                animate={{
                  scale: anonAadhaar?.status === "logging-in" ? [1, 1.1, 1] : 1,
                  rotate: anonAadhaar?.status === "logging-in" ? [0, 360] : 0,
                }}
                transition={{
                  duration: 2,
                  repeat: anonAadhaar?.status === "logging-in" ? Infinity : 0,
                }}
                className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                  statusInfo.color === "blue"
                    ? "bg-blue-500/20 text-blue-400"
                    : statusInfo.color === "amber"
                    ? "bg-amber-500/20 text-amber-400"
                    : statusInfo.color === "emerald"
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {statusInfo.icon}
              </motion.div>

              <h3 className="text-2xl font-bold text-white mb-2">
                {statusInfo.title}
              </h3>
              <p className="text-slate-400">{statusInfo.subtitle}</p>
            </div>

            {/* Anon Aadhaar Login Component */}
            <div className="flex justify-center mb-6">
              <LogInWithAnonAadhaar
                nullifierSeed={1234}
                fieldsToReveal={["revealAgeAbove18"]}
              />
            </div>

            {/* Success State with Proof */}
            <AnimatePresence>
              {anonAadhaar?.status === "logged-in" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-6"
                >
                  <div className="text-center p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl">
                    <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-emerald-300 mb-2">
                      Verification Complete!
                    </h4>
                    <p className="text-emerald-200">
                      Your identity has been successfully verified. Redirecting
                      to onboarding...
                    </p>
                  </div>

                  {/* Show Proof Toggle */}
                  {latestProof && (
                    <div className="text-center">
                      <button
                        onClick={() => setShowProof(!showProof)}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-slate-700/50 hover:bg-slate-600/50 rounded-xl text-white transition-colors"
                      >
                        <FileText className="w-5 h-5" />
                        {showProof ? "Hide" : "View"} Proof Details
                      </button>
                    </div>
                  )}

                  {/* Proof Display */}
                  <AnimatePresence>
                    {showProof && latestProof && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <AnonAadhaarProof
                          code={JSON.stringify(latestProof, null, 2)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Skip Option */}
            {onSkip && anonAadhaar?.status === "logged-out" && (
              <div className="text-center pt-6 border-t border-slate-600/30">
                <button
                  onClick={onSkip}
                  className="text-slate-400 hover:text-slate-300 text-sm transition-colors"
                >
                  Skip verification for now
                </button>
              </div>
            )}
          </motion.div>

          {/* Information Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8"
          >
            {[
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Anonymous",
                description: "Your identity remains private",
              },
              {
                icon: <CheckCircle2 className="w-6 h-6" />,
                title: "Verified",
                description: "Government-issued ID verification",
              },
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: "Secure",
                description: "Zero-knowledge proof technology",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                className="text-center p-6 bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-600/30"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/20 rounded-xl mb-4 text-blue-400">
                  {feature.icon}
                </div>
                <h4 className="text-white font-semibold mb-2">
                  {feature.title}
                </h4>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default AnonAadhaarAuth;
