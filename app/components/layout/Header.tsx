"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  Leaf,
  TreePine,
  Users,
  MapPin,
  Shield,
  TrendingUp,
  Database,
  Menu,
  X,
  Flower2,
  Sparkles,
  QrCode,
  Truck,
  FlaskConical,
  Wallet,
} from "lucide-react";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { createConfig } from "wagmi";
import { sepolia } from "viem/chains";
import { createPublicClient, http } from "viem";
import { WagmiProvider, useAccount, useConnect, useDisconnect } from "wagmi";
import { injected } from "wagmi/connectors";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Wagmi configuration
const queryClient = new QueryClient();

const projectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "YOUR_PROJECT_ID_HERE";

const config = createConfig({
  chains: [sepolia],
  connectors: [injected()],
  client: createPublicClient({
    chain: sepolia,
    transport: http(),
  }),
});

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [alertCount] = useState(5);
  const [leafFloat, setLeafFloat] = useState(true);
  const [blockchainPulse, setBlockchainPulse] = useState(0);

  // Wagmi hooks
  const { connect, connectors, error, isPending } = useConnect();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  useEffect(() => {
    const leafTimer = setInterval(() => setLeafFloat((prev) => !prev), 2000);
    const blockchainTimer = setInterval(
      () => setBlockchainPulse((prev) => (prev + 1) % 3),
      1200
    );
    return () => {
      clearInterval(leafTimer);
      clearInterval(blockchainTimer);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, []);

  const navigation = [
    { name: "Garden Dashboard", href: "/dashboard" },
    { name: "Herb Batches", href: "/herb-batches" },
    {
      name: "Blockchain Trace",
      href: "#",
      children: [
        {
          title: "Seed to Shelf Journey",
          href: "/seed-journey",
          description: "Complete botanical lifecycle tracking",
          icon: <TreePine className="h-5 w-5 text-emerald-400" />,
          purity: "verified",
        },
        {
          title: "Smart Contract Analytics",
          href: "/contract-metrics",
          description: "Transparency & authenticity validation",
          icon: <Shield className="h-5 w-5 text-blue-400" />,
          purity: "certified",
        },
        {
          title: "Quality Fingerprinting",
          href: "/quality-analysis",
          description: "AI-powered herb authentication",
          icon: <FlaskConical className="h-5 w-5 text-purple-400" />,
          purity: "premium",
        },
      ],
    },
    { name: "Farmer Network", href: "/farmer-network" },
    {
      name: "Ayurvedic Tools",
      href: "#",
      children: [
        {
          title: "Geo-Location Tracker",
          href: "/geo-tracker",
          description: "Wild collection & cultivation mapping",
          icon: <MapPin className="h-5 w-5 text-green-400" />,
          status: "live",
        },
        {
          title: "Herbal Lab Integration",
          href: "/lab-integration",
          description: "Potency testing & chemical profiling",
          icon: <Database className="h-5 w-5 text-cyan-400" />,
          status: "updated",
        },
        {
          title: "Supply Chain Network",
          href: "/supply-network",
          description: "Manufacturer & distributor connectivity",
          icon: <Truck className="h-5 w-5 text-indigo-400" />,
          status: "active",
        },
      ],
    },
    { name: "Marketplace", href: "/AyushMarketplace" },
  ];

  const toggleDropdown = (name) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const getPurityColor = (purity) => {
    switch (purity) {
      case "verified":
        return "from-emerald-500/20 to-green-600/30";
      case "certified":
        return "from-blue-500/20 to-cyan-600/30";
      case "premium":
        return "from-purple-500/20 to-violet-600/30";
      default:
        return "from-amber-500/20 to-orange-600/30";
    }
  };

  const getStatusIndicator = (status) => {
    switch (status) {
      case "live":
        return (
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-sm shadow-emerald-400/50" />
        );
      case "updated":
        return (
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce shadow-sm shadow-cyan-400/50" />
        );
      case "active":
        return (
          <div className="w-2 h-2 bg-amber-400 rounded-full shadow-sm shadow-amber-400/50" />
        );
      default:
        return null;
    }
  };

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    },
    open: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const dropdownVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.08,
      },
    },
    exit: {
      opacity: 0,
      y: 15,
      scale: 0.95,
      transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const dropdownItemVariants = {
    hidden: { opacity: 0, x: -8 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.25, ease: "easeOut" },
    },
  };

  const leafVariants = {
    float: {
      y: [0, -8, 0],
      rotate: [0, 5, -5, 0],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
    },
  };

  const blockchainVariants = {
    pulse: (index) => ({
      scale: blockchainPulse === index ? 1.3 : 1,
      opacity: blockchainPulse === index ? 1 : 0.6,
      transition: { duration: 0.3, ease: "easeInOut" },
    }),
  };

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <motion.header
          initial={{ y: -120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed top-0 left-0 right-0 z-50 py-4 px-4 transition-all duration-700 ${
            scrolled
              ? "bg-gradient-to-r from-emerald-900/95 via-slate-900/95 to-amber-900/95 backdrop-blur-xl shadow-2xl border-b border-emerald-700/30"
              : "bg-gradient-to-r from-emerald-950/90 via-slate-950/90 to-amber-950/90 backdrop-blur-md"
          }`}
          style={{
            boxShadow: scrolled
              ? "0 12px 40px rgba(16, 185, 129, 0.2), 0 0 0 1px rgba(52, 211, 153, 0.1)"
              : "0 6px 25px rgba(16, 185, 129, 0.1)",
          }}
        >
          <div className="absolute inset-0 opacity-[0.03] overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  radial-gradient(circle at 2px 2px, rgba(52, 211, 153, 0.4) 1px, transparent 0),
                  radial-gradient(circle at 25px 25px, rgba(245, 158, 11, 0.3) 1px, transparent 0),
                  radial-gradient(circle at 50px 10px, rgba(168, 85, 247, 0.2) 1px, transparent 0)
                `,
                backgroundSize: "30px 30px, 50px 50px, 80px 40px",
                animation: "ayurvedicFlow 20s linear infinite",
              }}
            />
            <div className="absolute top-4 left-1/4 animate-pulse">
              <Flower2 className="h-4 w-4 text-emerald-300/20" />
            </div>
            <div className="absolute top-8 right-1/3 animate-bounce delay-1000">
              <Leaf className="h-3 w-3 text-amber-300/20" />
            </div>
          </div>

          <div className="container mx-auto flex items-center justify-between relative z-10">
            <motion.div
              className="flex items-center space-x-3 group cursor-pointer flex-shrink-0"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="relative">
                <motion.div
                  animate={leafFloat ? "float" : ""}
                  variants={leafVariants}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-green-500 to-amber-400 rounded-full blur-lg opacity-40 scale-150" />
                  <div className="relative z-10 p-2 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full">
                    <Leaf className="h-5 w-5 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 flex gap-0.5">
                    {[0, 1, 2].map((index) => (
                      <motion.div
                        key={index}
                        custom={index}
                        animate="pulse"
                        variants={blockchainVariants}
                        className="w-1.5 h-1.5 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"
                      />
                    ))}
                  </div>
                  <div className="absolute -bottom-1 -right-2 w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse border-2 border-slate-900 flex items-center justify-center">
                    <div className="w-1 h-1 bg-white rounded-full" />
                  </div>
                </motion.div>
              </div>
              <div className="flex flex-col">
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="text-lg font-bold block leading-tight"
                  style={{
                    background:
                      "linear-gradient(135deg, #10B981, #F59E0B, #8B5CF6, #059669)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    backgroundSize: "300% 300%",
                    animation: "ayurvedicGradient 4s ease infinite",
                  }}
                >
                  OushadhiChain
                </motion.span>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-xs text-emerald-400 font-medium">
                    Botanical Platform
                  </span>
                  <div className="flex items-center gap-1">
                    <div className="w-1 h-1 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-amber-400">Pure</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.nav
              className="hidden lg:block"
              variants={navVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.ul className="flex items-center space-x-2 xl:space-x-3">
                {navigation.map((item) => (
                  <motion.li key={item.name} variants={itemVariants}>
                    {item.children ? (
                      <div className="relative group">
                        <button
                          onClick={() => toggleDropdown(item.name)}
                          onMouseEnter={() => setActiveDropdown(item.name)}
                          className={`text-sm font-medium flex items-center gap-1.5 relative transition-all duration-300 px-2.5 py-1.5 rounded-lg border ${
                            activeDropdown === item.name
                              ? "text-emerald-300 bg-gradient-to-r from-emerald-500/20 to-green-500/20 border-emerald-500/30 shadow-lg shadow-emerald-500/20"
                              : "text-slate-300 hover:text-emerald-300 hover:bg-emerald-500/10 border-transparent hover:border-emerald-500/20"
                          }`}
                        >
                          {item.name === "Blockchain Trace" && (
                            <Shield className="h-3 w-3" />
                          )}
                          {item.name === "Ayurvedic Tools" && (
                            <Sparkles className="h-3 w-3" />
                          )}
                          {item.name}
                          <ChevronDown
                            className={`h-3 w-3 transition-transform duration-300 ${
                              activeDropdown === item.name ? "rotate-180" : ""
                            }`}
                          />
                          {alertCount > 0 &&
                            item.name === "Blockchain Trace" && (
                              <motion.div
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg shadow-amber-500/30 border-2 border-slate-900"
                              >
                                {alertCount}
                              </motion.div>
                            )}
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.name && (
                            <motion.div
                              variants={dropdownVariants}
                              initial="hidden"
                              animate="visible"
                              exit="exit"
                              className="absolute left-0 mt-4 w-96 rounded-2xl border border-emerald-700/30 bg-gradient-to-br from-slate-900/98 via-emerald-900/5 to-slate-900/98 backdrop-blur-xl shadow-2xl overflow-hidden"
                              onMouseLeave={() => setActiveDropdown(null)}
                              style={{
                                boxShadow:
                                  "0 25px 50px -12px rgba(16, 185, 129, 0.3), 0 0 0 1px rgba(52, 211, 153, 0.1)",
                              }}
                            >
                              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-amber-500/10 z-0" />
                              <div className="absolute top-3 right-4 opacity-10">
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{
                                    duration: 20,
                                    repeat: Infinity,
                                    ease: "linear",
                                  }}
                                >
                                  <Flower2 className="h-8 w-8 text-emerald-300" />
                                </motion.div>
                              </div>
                              <div className="relative z-10">
                                <div className="px-3 py-4">
                                  {item.children.map((child, index) => (
                                    <motion.div
                                      key={child.title}
                                      variants={dropdownItemVariants}
                                      transition={{ delay: index * 0.08 }}
                                    >
                                      <a
                                        href={child.href}
                                        onClick={() => setActiveDropdown(null)}
                                        className={`block rounded-xl m-1 p-5 transition-all duration-400 hover:scale-[1.02] group/item relative overflow-hidden border ${
                                          child.purity
                                            ? `hover:bg-gradient-to-r hover:${getPurityColor(
                                                child.purity
                                              )} border-transparent hover:border-emerald-500/20`
                                            : "hover:bg-emerald-500/10 border-transparent hover:border-emerald-500/20"
                                        }`}
                                      >
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent transform -translate-x-full group-hover/item:translate-x-full transition-transform duration-1000" />
                                        <div className="flex items-start relative z-10">
                                          <div className="mr-4 mt-1 relative">
                                            <div className="p-2 rounded-lg bg-gradient-to-br from-slate-800 to-slate-700 group-hover/item:from-emerald-500/20 group-hover/item:to-green-500/20 transition-all duration-300">
                                              {child.icon}
                                            </div>
                                            {child.status && (
                                              <div className="absolute -top-1 -right-1">
                                                {getStatusIndicator(
                                                  child.status
                                                )}
                                              </div>
                                            )}
                                          </div>
                                          <div className="flex-1">
                                            <div className="font-semibold text-white text-sm flex items-center justify-between mb-2">
                                              {child.title}
                                              <div className="flex items-center gap-2">
                                                {child.purity && (
                                                  <span
                                                    className={`text-xs px-3 py-1 rounded-full font-medium border ${
                                                      child.purity ===
                                                      "verified"
                                                        ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                                                        : child.purity ===
                                                          "certified"
                                                        ? "bg-blue-500/20 text-blue-300 border-blue-500/30"
                                                        : "bg-purple-500/20 text-purple-300 border-purple-500/30"
                                                    }`}
                                                  >
                                                    ✓ {child.purity}
                                                  </span>
                                                )}
                                                <ExternalLink className="h-3 w-3 opacity-0 group-hover/item:opacity-100 transition-opacity text-emerald-400" />
                                              </div>
                                            </div>
                                            <div className="text-xs text-slate-400 group-hover/item:text-slate-300 transition-colors leading-relaxed">
                                              {child.description}
                                            </div>
                                          </div>
                                        </div>
                                      </a>
                                    </motion.div>
                                  ))}
                                </div>
                                <div className="mt-3 px-5 py-4 bg-gradient-to-r from-emerald-800/30 via-slate-800/50 to-amber-800/30 border-t border-emerald-700/20">
                                  <a
                                    href={
                                      item.name === "Blockchain Trace"
                                        ? "/blockchain-explorer"
                                        : "/ayurvedic-dashboard"
                                    }
                                    className="text-xs flex items-center justify-between text-slate-400 hover:text-emerald-400 transition-all duration-300 group/footer"
                                  >
                                    <span className="flex items-center gap-2">
                                      <TrendingUp className="h-3 w-3" />
                                      Explore {item.name.toLowerCase()}
                                      <Sparkles className="h-3 w-3 opacity-0 group-hover/footer:opacity-100 transition-opacity" />
                                    </span>
                                    <ChevronDown className="h-3 w-3 rotate-[-90deg] group-hover/footer:translate-x-1 group-hover/footer:text-emerald-400 transition-all" />
                                  </a>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <a
                        href={item.href}
                        className="text-sm font-medium relative transition-all duration-300 px-2.5 py-1.5 rounded-lg text-slate-300 hover:text-emerald-300 hover:bg-emerald-500/10 border border-transparent hover:border-emerald-500/20 whitespace-nowrap"
                      >
                        {item.name}
                      </a>
                    )}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.nav>

            <div className="flex items-center space-x-2 flex-shrink-0">
              <div className="flex items-center gap-1.5">
                <motion.a
                  href="/qr-scanner"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-2.5 py-1.5 rounded-lg text-xs font-medium relative overflow-hidden group shadow-lg shadow-amber-500/25 border border-amber-400/20"
                >
                  <QrCode className="h-3.5 w-3.5" />
                  <span>Scan</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </motion.a>
                <motion.a
                  href="/new-trace"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 hover:from-emerald-700 hover:via-green-700 hover:to-emerald-800 text-white px-2.5 py-1.5 rounded-lg text-xs font-medium relative overflow-hidden group shadow-lg shadow-emerald-500/25 border border-emerald-500/30"
                >
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="relative inline-flex items-center gap-1.5"
                  >
                    <TreePine className="h-3.5 w-3.5" />
                    Trace
                    <Sparkles className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </motion.a>
                <motion.div
                  className="hidden sm:flex relative"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.button
                    onClick={() => connect({ connector: connectors[0] })}
                    disabled={!connectors.length || isPending}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium relative overflow-hidden group shadow-lg border ${
                      isConnected
                        ? "bg-gradient-to-r from-emerald-600 to-green-600 text-white border-emerald-500/30"
                        : "bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 text-white border-purple-500/30 hover:from-purple-700 hover:via-indigo-700 hover:to-purple-800"
                    } disabled:opacity-50`}
                  >
                    {isPending ? (
                      <Sparkles className="h-3 w-3 animate-spin" />
                    ) : isConnected ? (
                      <>
                        <Wallet className="h-3.5 w-3.5" />
                        <span className="max-w-20 truncate">
                          {address
                            ? `${address.slice(0, 6)}...${address.slice(-4)}`
                            : "Connected"}
                        </span>
                        <motion.button
                          onClick={(e) => {
                            e.stopPropagation();
                            disconnect();
                          }}
                          className="ml-1 p-0.5 rounded-full hover:bg-white/20"
                          whileHover={{ scale: 1.1 }}
                        >
                          <X className="h-3 w-3" />
                        </motion.button>
                      </>
                    ) : (
                      <>
                        <Wallet className="h-3.5 w-3.5" />
                        <span>Wallet</span>
                        <Sparkles className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </motion.button>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -bottom-2 left-0 px-2 py-1 bg-red-500/90 text-white text-xs rounded-md whitespace-nowrap"
                    >
                      {error.message || "Connection failed"}
                    </motion.div>
                  )}
                </motion.div>
              </div>
              <SignedOut>
                <SignInButton forceRedirectUrl="/anon-auth">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-1.5 bg-gradient-to-r from-slate-800 via-emerald-700 to-green-700 text-white px-2.5 py-1.5 rounded-lg text-xs font-medium shadow-lg border border-emerald-500/30 hover:bg-emerald-700 hover:text-amber-400 transition-all duration-200"
                  >
                    <Users className="h-3.5 w-3.5" />
                    Sign In
                  </motion.button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <UserButton afterSignOutUrl="/" />
              </SignedIn>
              <motion.button
                className="lg:hidden text-white p-2.5 rounded-lg hover:bg-emerald-500/20 transition-all duration-300 relative border border-transparent hover:border-emerald-500/30"
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                <motion.div
                  animate={{ rotate: isOpen ? 90 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isOpen ? <X size={18} /> : <Menu size={18} />}
                </motion.div>
              </motion.button>
            </div>
          </div>
        </motion.header>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={mobileMenuVariants}
              className="lg:hidden fixed inset-0 z-40 bg-gradient-to-br from-emerald-900/98 via-slate-900/98 to-amber-900/98 backdrop-blur-xl pt-28"
            >
              <div className="absolute inset-0 opacity-5">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 60,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute top-1/4 left-1/4 w-32 h-32 border border-emerald-400 rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 45,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-amber-400 rounded-full"
                />
              </div>
              <nav className="container mx-auto px-6 py-8 relative z-10">
                <ul className="space-y-6">
                  {navigation.map((item, index) => (
                    <motion.li
                      key={item.name}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      {item.children ? (
                        <div className="space-y-4">
                          <button
                            className={`flex items-center justify-between w-full text-lg font-medium transition-all duration-300 p-4 rounded-xl border ${
                              activeDropdown === item.name
                                ? "text-emerald-300 bg-gradient-to-r from-emerald-500/20 to-green-500/10 border-emerald-500/30"
                                : "text-slate-300 hover:text-white hover:bg-emerald-500/10 border-transparent hover:border-emerald-500/20"
                            }`}
                            onClick={() => toggleDropdown(item.name)}
                          >
                            <span className="flex items-center gap-3">
                              {item.name === "Blockchain Trace" && (
                                <Shield className="h-5 w-5" />
                              )}
                              {item.name === "Ayurvedic Tools" && (
                                <Sparkles className="h-5 w-5" />
                              )}
                              {item.name}
                            </span>
                            <ChevronDown
                              className={`h-5 w-5 transition-transform duration-300 ${
                                activeDropdown === item.name ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          <AnimatePresence>
                            {activeDropdown === item.name && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                className="overflow-hidden"
                              >
                                <div className="pl-6 flex flex-col gap-4 border-l-2 border-emerald-600/30 mt-4">
                                  {item.children.map((child) => (
                                    <a
                                      key={child.title}
                                      href={child.href}
                                      onClick={() => setIsOpen(false)}
                                      className="block p-4 rounded-xl bg-gradient-to-r from-slate-800/50 to-emerald-900/20 hover:from-slate-800/70 hover:to-emerald-900/40 transition-all duration-300 border border-slate-700/30 hover:border-emerald-600/30"
                                    >
                                      <div className="flex items-start">
                                        <div className="mr-4 mt-0.5">
                                          <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-green-500/20">
                                            {child.icon}
                                          </div>
                                        </div>
                                        <div className="flex-1">
                                          <div className="text-sm font-medium text-white flex items-center gap-2 mb-2">
                                            {child.title}
                                            {child.purity && (
                                              <span
                                                className={`text-xs px-2 py-1 rounded-full font-medium ${
                                                  child.purity === "verified"
                                                    ? "bg-emerald-500/20 text-emerald-300"
                                                    : child.purity ===
                                                      "certified"
                                                    ? "bg-blue-500/20 text-blue-300"
                                                    : "bg-purple-500/20 text-purple-300"
                                                }`}
                                              >
                                                ✓ {child.purity}
                                              </span>
                                            )}
                                          </div>
                                          <div className="text-xs text-slate-400 leading-relaxed">
                                            {child.description}
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <a
                          href={item.href}
                          className="text-lg font-medium block py-4 px-4 rounded-xl transition-all duration-300 text-slate-300 hover:text-white hover:bg-emerald-500/10 border border-transparent hover:border-emerald-500/20"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name}
                        </a>
                      )}
                    </motion.li>
                  ))}
                  <div className="pt-8 space-y-4 border-t border-emerald-800 mt-8">
                    <motion.a
                      href="/qr-scanner"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-4 rounded-xl font-medium shadow-lg shadow-amber-500/20"
                      onClick={() => setIsOpen(false)}
                    >
                      <QrCode className="h-5 w-5" />
                      Scan Herb QR Code
                    </motion.a>
                    <motion.a
                      href="/new-trace"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white px-6 py-4 rounded-xl font-medium shadow-lg shadow-emerald-500/20"
                      onClick={() => setIsOpen(false)}
                    >
                      <TreePine className="h-5 w-5" />
                      Start New Trace
                      <Sparkles className="h-4 w-4" />
                    </motion.a>
                    <motion.button
                      onClick={() => connect({ connector: connectors[0] })}
                      disabled={!connectors.length || isPending}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full flex items-center justify-center gap-3 text-white px-6 py-4 rounded-xl font-medium shadow-lg shadow-purple-500/20 ${
                        isConnected
                          ? "bg-gradient-to-r from-emerald-600 to-green-600"
                          : "bg-gradient-to-r from-purple-600 to-indigo-600"
                      } disabled:opacity-50`}
                      onClickCapture={() => setIsOpen(false)}
                    >
                      {isPending ? (
                        <Sparkles className="h-4 w-4 animate-spin" />
                      ) : isConnected ? (
                        <>
                          <Wallet className="h-5 w-5" />
                          {address
                            ? `${address.slice(0, 6)}...${address.slice(-4)}`
                            : "Connected"}
                        </>
                      ) : (
                        <>
                          <Wallet className="h-5 w-5" />
                          Connect Wallet
                        </>
                      )}
                    </motion.button>
                    {error && (
                      <div className="text-center text-xs text-red-400">
                        {error.message || "Connection failed"}
                      </div>
                    )}
                  </div>
                  <div className="mt-4">
                    <SignedOut>
                      <SignInButton forceRedirectUrl="/anon-auth">
                        <motion.button
                          whileHover={{ scale: 1.03, y: -2 }}
                          whileTap={{ scale: 0.97 }}
                          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-slate-800 via-emerald-700 to-green-700 text-white px-6 py-4 rounded-xl text-sm font-medium shadow-lg border border-emerald-500/30 hover:bg-emerald-700 hover:text-amber-400 transition-all duration-200"
                        >
                          <Users className="h-5 w-5" />
                          Sign In
                        </motion.button>
                      </SignInButton>
                    </SignedOut>
                    <SignedIn>
                      <UserButton afterSignOutUrl="/" />
                    </SignedIn>
                  </div>
                </ul>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        <style jsx global>{`
          @keyframes ayurvedicGradient {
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
          @keyframes ayurvedicFlow {
            0% {
              background-position: 0% 0%;
            }
            100% {
              background-position: 100% 100%;
            }
          }
          @keyframes leafGlow {
            0%,
            100% {
              box-shadow: 0 0 8px rgba(16, 185, 129, 0.4);
            }
            50% {
              box-shadow: 0 0 25px rgba(16, 185, 129, 0.7),
                0 0 35px rgba(16, 185, 129, 0.4);
            }
          }
          @keyframes blockchainPulse {
            0%,
            100% {
              opacity: 0.6;
              transform: scale(1);
            }
            50% {
              opacity: 1;
              transform: scale(1.2);
            }
          }
          .ayurvedic-pattern {
            background-image: radial-gradient(
                circle at 25% 25%,
                rgba(16, 185, 129, 0.1) 2px,
                transparent 2px
              ),
              radial-gradient(
                circle at 75% 75%,
                rgba(245, 158, 11, 0.1) 2px,
                transparent 2px
              ),
              radial-gradient(
                circle at 50% 50%,
                rgba(168, 85, 247, 0.05) 1px,
                transparent 1px
              );
            background-size: 40px 40px, 60px 60px, 30px 30px;
            animation: ayurvedicFlow 25s linear infinite;
          }
          .botanical-gradient {
            background: linear-gradient(
              135deg,
              rgba(16, 185, 129, 0.15) 0%,
              rgba(245, 158, 11, 0.1) 35%,
              rgba(168, 85, 247, 0.1) 70%,
              rgba(34, 197, 94, 0.15) 100%
            );
          }
          .herb-glow {
            animation: leafGlow 3s ease-in-out infinite;
          }
          .blockchain-nodes {
            animation: blockchainPulse 2s ease-in-out infinite;
          }
          .mobile-nav-scroll::-webkit-scrollbar {
            width: 4px;
          }
          .mobile-nav-scroll::-webkit-scrollbar-track {
            background: rgba(16, 185, 129, 0.1);
          }
          .mobile-nav-scroll::-webkit-scrollbar-thumb {
            background: rgba(16, 185, 129, 0.5);
            border-radius: 2px;
          }
          .mobile-nav-scroll::-webkit-scrollbar-thumb:hover {
            background: rgba(16, 185, 129, 0.7);
          }
        `}</style>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
