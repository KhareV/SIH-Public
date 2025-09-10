"use client";
import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

import NFTCard from "../ui/NFTCard";
import {
  Leaf,
  TreePine,
  Flower2,
  Shield,
  Award,
  FlaskConical,
  MapPin,
  Sparkles,
  CheckCircle2,
  QrCode,
  Globe,
  Clock,
  User,
  Plus,
  Truck,
  Database,
} from "lucide-react";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function AyurvedicCredentials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const currentDateTime = "2025-09-08 13:07:13";
  const currentUser = "vkhare2909";

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Enhanced botanical animation with sacred geometry
      gsap.from(".credential-item", {
        scrollTrigger: {
          trigger: ".credential-grid",
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play none none reverse",
        },
        y: 80,
        opacity: 0,
        scale: 0.9,
        rotation: 5,
        stagger: 0.15,
        duration: 1.2,
        ease: "power4.out",
      });

      // Floating herbal elements
      gsap.to(".floating-herb-element", {
        y: -15,
        x: 8,
        rotation: 360,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5,
      });

      // Blockchain pulse animation
      gsap.to(".blockchain-pulse", {
        scale: 1.1,
        opacity: 0.7,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        stagger: 0.3,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const ayurvedicCredentials = [
    {
      id: "ayur-cert-001",
      name: "Ayurvedic Quality Certification",
      issuer: "Ministry of AYUSH",
      image:
        "https://images.unsplash.com/photo-1576670159805-381cc8f662cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      date: "2025-08-15",
      tokenId: "0xAYUR...7829",
      purityLevel: "100% Verified",
      herbType: "Ashwagandha Premium",
      location: "Kerala, India",
    },
    {
      id: "ayur-cert-002",
      name: "Organic Botanical Certification",
      issuer: "National Medicinal Plants Board",
      image:
        "https://images.unsplash.com/photo-1515002246390-b7db6b244ccd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      date: "2025-07-22",
      tokenId: "0xHERB...9a34",
      purityLevel: "98.7% Pure",
      herbType: "Tulsi Sacred",
      location: "Uttarakhand, India",
    },
    {
      id: "ayur-cert-003",
      name: "Sustainable Wild Collection",
      issuer: "Forest Conservation Authority",
      image:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      date: "2025-09-05",
      tokenId: "0xWILD...5b12",
      purityLevel: "Premium Grade",
      herbType: "Brahmi Wild",
      location: "Himachal Pradesh, India",
    },
    {
      id: "ayur-cert-004",
      name: "Traditional Processing Verified",
      issuer: "Ayurvedic Pharmacopoeia Commission",
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      date: "2025-08-30",
      tokenId: "0xTRAD...8c45",
      purityLevel: "Authentic Method",
      herbType: "Triphala Classic",
      location: "Tamil Nadu, India",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="ayurvedic-credentials"
      className="py-32 relative overflow-hidden"
    >
      {/* Sacred botanical background */}
      <div
        className="absolute -z-10 w-[800px] h-[800px] top-1/3 -right-80 transform -translate-y-1/2 rounded-full blur-[120px] opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, rgba(34, 197, 94, 0.2) 40%, rgba(21, 128, 61, 0.1) 70%, transparent 100%)",
        }}
      />

      <div
        className="absolute -z-10 w-[700px] h-[700px] -bottom-80 left-1/4 transform -translate-x-1/2 rounded-full blur-[100px] opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 158, 11, 0.25) 0%, rgba(217, 119, 6, 0.15) 50%, rgba(180, 83, 9, 0.08) 80%, transparent 100%)",
        }}
      />

      <div
        className="absolute -z-10 w-[600px] h-[600px] top-1/4 left-1/3 transform -translate-x-1/2 rounded-full blur-[80px] opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, rgba(147, 51, 234, 0.12) 60%, transparent 100%)",
        }}
      />

      {/* Floating botanical elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute floating-herb-element opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          >
            {i % 4 === 0 && <Leaf className="w-8 h-8 text-emerald-400" />}
            {i % 4 === 1 && <TreePine className="w-6 h-6 text-green-500" />}
            {i % 4 === 2 && <Flower2 className="w-5 h-5 text-amber-400" />}
            {i % 4 === 3 && <Sparkles className="w-4 h-4 text-purple-400" />}
          </div>
        ))}
      </div>

      {/* Sacred geometry pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              radial-gradient(circle at 30% 20%, rgba(16, 185, 129, 0.4) 2px, transparent 2px),
              radial-gradient(circle at 70% 80%, rgba(245, 158, 11, 0.3) 2px, transparent 2px),
              radial-gradient(circle at 20% 70%, rgba(168, 85, 247, 0.2) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px, 120px 120px, 60px 60px",
            animation: "sacredGeometry 20s linear infinite",
          }}
        />
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Ministry Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-emerald-900/80 via-slate-900/80 to-amber-900/80 backdrop-blur-xl rounded-2xl border-2 border-emerald-500/30 shadow-lg shadow-emerald-500/20">
                <div className="relative">
                  <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full animate-pulse" />
                  <div className="absolute inset-0 w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full animate-ping opacity-40" />
                </div>
                <span className="text-emerald-300 font-semibold text-sm uppercase tracking-wider">
                  Ministry of AYUSH Verified Standards
                </span>
                <Shield className="w-4 h-4 text-amber-400" />
              </div>
            </motion.div>

            {/* Enhanced Headline */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="block mb-2">Trust & Purity with</span>
                <span
                  className="block"
                  style={{
                    background:
                      "linear-gradient(135deg, #10B981, #F59E0B, #8B5CF6, #059669)",
                    backgroundSize: "300% 300%",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    animation: "botanicalGradient 6s ease infinite",
                  }}
                >
                  Blockchain Certifications
                </span>
              </h2>

              <p className="text-xl text-slate-300 leading-relaxed max-w-2xl">
                Our revolutionary blockchain platform ensures every Ayurvedic
                herb is
                <span className="text-emerald-400 font-semibold">
                  {" "}
                  completely traceable
                </span>
                , authenticated through{" "}
                <span className="text-amber-400 font-semibold">
                  traditional wisdom
                </span>
                and{" "}
                <span className="text-purple-400 font-semibold">
                  modern technology
                </span>
                , from sacred cultivation to healing formulation.
              </p>
            </div>

            {/* Enhanced Feature List */}
            <div className="space-y-6">
              {[
                {
                  icon: <QrCode className="w-6 h-6 text-emerald-400" />,
                  title: "NFT-Based Herb Certificates",
                  description:
                    "Each herb batch receives a unique blockchain certificate as an NFT, ensuring authentic purity verification that cannot be forged or tampered with.",
                  bgColor: "rgba(16, 185, 129, 0.15)",
                },
                {
                  icon: <Database className="w-6 h-6 text-blue-400" />,
                  title: "Smart Contract Traceability",
                  description:
                    "Advanced smart contracts provide complete seed-to-shelf traceability, building consumer trust and enabling premium pricing for verified authentic herbs.",
                  bgColor: "rgba(59, 130, 246, 0.15)",
                },
                {
                  icon: <Globe className="w-6 h-6 text-purple-400" />,
                  title: "Global Ayurvedic Recognition",
                  description:
                    "Your certifications are internationally recognized across all major Ayurvedic markets without additional verification, opening global export opportunities.",
                  bgColor: "rgba(168, 85, 247, 0.15)",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-start group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <motion.div
                    className="mt-1 p-3 rounded-2xl relative"
                    style={{ background: feature.bgColor }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                  >
                    {feature.icon}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                  <div className="ml-5">
                    <h4 className="text-white font-bold text-lg mb-2 group-hover:text-emerald-300 transition-colors">
                      {feature.title}
                    </h4>
                    <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Enhanced CTA Button */}
            <motion.div className="flex flex-col sm:flex-row gap-4 pt-6">
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 hover:from-emerald-700 hover:via-green-700 hover:to-emerald-800 text-white font-bold rounded-2xl shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-400 relative overflow-hidden group"
              >
                <div className="flex items-center gap-3 relative z-10">
                  <Award className="w-6 h-6" />
                  Verify Herb Credentials
                  <Sparkles className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-4 border-2 border-amber-500/40 text-amber-300 font-semibold rounded-2xl hover:bg-amber-500/10 hover:border-amber-400/60 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <FlaskConical className="w-5 h-5" />
                Lab Analysis Reports
              </motion.button>
            </motion.div>

            {/* User & Time Display */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-8 p-4 bg-gradient-to-r from-slate-900/60 via-emerald-900/20 to-slate-900/60 backdrop-blur-sm rounded-2xl border border-emerald-500/20"
            >
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-emerald-400" />
                  <span className="text-slate-400">Current Researcher:</span>
                  <span className="text-emerald-400 font-bold">
                    {currentUser}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span className="text-slate-400">UTC:</span>
                  <span className="text-amber-400 font-mono">
                    {currentDateTime}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Enhanced Credentials Grid */}
          <div className="credential-grid grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ayurvedicCredentials.map((credential, index) => (
              <div
                key={credential.id}
                className={`credential-item ${
                  index >= 2 ? "sm:col-span-1" : ""
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", bounce: 0.3 }}
                  className="group"
                >
                  <NFTCard
                    name={credential.name}
                    issuer={credential.issuer}
                    image={credential.image}
                    date={credential.date}
                    tokenId={credential.tokenId}
                    purityLevel={credential.purityLevel}
                    herbType={credential.herbType}
                    location={credential.location}
                  />
                </motion.div>
              </div>
            ))}

            {/* Enhanced Add New Certificate Card */}
            <div className="credential-item sm:col-span-2">
              <motion.div
                whileHover={{ scale: 1.02, y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-br from-slate-900/60 via-emerald-900/20 to-slate-900/60 backdrop-blur-xl rounded-3xl p-8 text-center border-2 border-dashed border-emerald-600/40 cursor-pointer hover:border-emerald-500/60 hover:bg-gradient-to-br hover:from-slate-900/70 hover:via-emerald-900/30 hover:to-slate-900/70 transition-all duration-500 group relative overflow-hidden"
              >
                {/* Animated background effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/5 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                <div className="relative z-10">
                  <motion.div
                    className="mb-6 mx-auto w-16 h-16 rounded-full flex items-center justify-center relative"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(245, 158, 11, 0.2))",
                    }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Plus className="w-8 h-8 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400/20 to-amber-400/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-emerald-100 group-hover:text-white transition-colors">
                      Add New Ayurvedic Certification
                    </h3>
                    <p className="text-slate-400 group-hover:text-slate-300 transition-colors leading-relaxed">
                      Upload herb certificates or connect to Ministry of AYUSH
                      database
                    </p>

                    {/* Enhanced feature tags */}
                    <div className="flex flex-wrap justify-center gap-2 mt-4">
                      <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs rounded-full border border-emerald-500/30">
                        <Leaf className="w-3 h-3 inline mr-1" />
                        Herb Quality
                      </span>
                      <span className="px-3 py-1 bg-amber-500/20 text-amber-300 text-xs rounded-full border border-amber-500/30">
                        <MapPin className="w-3 h-3 inline mr-1" />
                        Geo-Location
                      </span>
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-500/30">
                        <Shield className="w-3 h-3 inline mr-1" />
                        Blockchain Verified
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-emerald-600/20 text-xs text-slate-500 group-hover:text-slate-400 transition-colors">
                    Last modified by{" "}
                    <span className="text-emerald-400 font-semibold">
                      {currentUser}
                    </span>
                    {" • "}
                    <span className="text-amber-400">{currentDateTime}</span>
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 blockchain-pulse">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </div>
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-700 blockchain-pulse">
                  <Flower2 className="w-3 h-3 text-amber-400" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Global Styles */}
      <style jsx global>{`
        @keyframes botanicalGradient {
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

        @keyframes sacredGeometry {
          0% {
            background-position: 0% 0%;
          }
          100% {
            background-position: 100% 100%;
          }
        }

        @keyframes herbalFloat {
          0%,
          100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-10px) translateX(5px) rotate(5deg);
          }
          66% {
            transform: translateY(-5px) translateX(-5px) rotate(-3deg);
          }
        }

        .floating-herb-element {
          animation: herbalFloat 6s ease-in-out infinite;
        }

        .blockchain-pulse {
          animation: herbalGlow 3s ease-in-out infinite;
        }

        @keyframes herbalGlow {
          0%,
          100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.1);
          }
        }

        /* Enhanced backdrop blur for better support */
        .backdrop-blur-xl {
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }

        /* Custom gradient backgrounds */
        .credential-grid .group:hover {
          filter: drop-shadow(0 10px 20px rgba(16, 185, 129, 0.2));
        }
      `}</style>
    </section>
  );
}
