"use client";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hyperspeed, { hyperspeedPresets } from "./Hyperspeed";
import { Leaf, TreePine, Sparkles } from "lucide-react";

const AyurvedicLoadingScreen = () => {
  const [loading, setLoading] = useState(true);
  const [hyperspeedActive, setHyperspeedActive] = useState(false);
  const logoRef = useRef<HTMLDivElement>(null);

  const currentDateTime = "2025-09-08 18:31:15";
  const currentUser = "vkhare2909";

  useEffect(() => {
    const hyperspeedTimer = setTimeout(() => {
      setHyperspeedActive(true);
    }, 300);

    const loadingTimer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => {
      clearTimeout(hyperspeedTimer);
      clearTimeout(loadingTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center z-50 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: "easeInOut" },
          }}
        >
          <div className="absolute inset-0 w-full h-full">
            {hyperspeedActive && (
              <Hyperspeed
                effectOptions={{
                  onSpeedUp: () => {},
                  onSlowDown: () => {},
                  distortion: "turbulentDistortion",
                  length: 400,
                  roadWidth: 10,
                  islandWidth: 2,
                  lanesPerRoad: 4,
                  fov: 90,
                  fovSpeedUp: 150,
                  speedUp: 2,
                  carLightsFade: 0.4,
                  totalSideLightSticks: 20,
                  lightPairsPerRoadWay: 40,
                  shoulderLinesWidthPercentage: 0.05,
                  brokenLinesWidthPercentage: 0.1,
                  brokenLinesLengthPercentage: 0.5,
                  lightStickWidth: [0.12, 0.5],
                  lightStickHeight: [1.3, 1.7],
                  movingAwaySpeed: [60, 80],
                  movingCloserSpeed: [-120, -160],
                  carLightsLength: [400 * 0.03, 400 * 0.2],
                  carLightsRadius: [0.05, 0.14],
                  carWidthPercentage: [0.3, 0.5],
                  carShiftX: [-0.8, 0.8],
                  carFloorSeparation: [0, 5],
                  colors: {
                    roadColor: 0x0a5d0a,
                    islandColor: 0x0f6b0f,
                    background: 0x000000,
                    shoulderLines: 0x10b981,
                    brokenLines: 0xf59e0b,
                    leftCars: [0x10b981, 0x059669, 0x047857],
                    rightCars: [0xf59e0b, 0xd97706, 0xb45309],
                    sticks: 0x8b5cf6,
                  },
                }}
              />
            )}
          </div>

          <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/80 to-black">
            <div className="absolute inset-0 opacity-5">
              <svg width="100%" height="100%" className="absolute inset-0">
                <pattern
                  id="botanical-pattern"
                  patternUnits="userSpaceOnUse"
                  width="80"
                  height="80"
                  patternTransform="rotate(45)"
                >
                  <path
                    d="M40,0 Q25,40 40,80 M40,0 Q55,40 40,80"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="0.6"
                  />
                  <path
                    d="M40,25 Q50,40 40,55"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="0.4"
                  />
                  <path
                    d="M40,25 Q30,40 40,55"
                    fill="none"
                    stroke="#8B5CF6"
                    strokeWidth="0.4"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="8"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="0.3"
                    opacity="0.6"
                  />
                </pattern>
                <rect
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  fill="url(#botanical-pattern)"
                />
              </svg>
            </div>
          </div>

          <motion.div
            className="relative z-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: {
                delay: 0.2,
                duration: 0.6,
                ease: [0.25, 0.1, 0.25, 1],
              },
            }}
          >
            <div className="p-10 rounded-3xl backdrop-blur-md bg-gradient-to-br from-emerald-900/40 via-slate-900/60 to-amber-900/40 border-2 border-emerald-500/30 shadow-2xl shadow-emerald-500/20">
              <motion.div
                ref={logoRef}
                className="relative flex flex-col items-center"
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="flex items-center gap-4">
                  <motion.div
                    animate={{
                      rotate: [0, 15, 0, -15, 0],
                      scale: [1, 1.1, 1, 1.1, 1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Leaf className="h-10 w-10 text-emerald-400 fill-current transform rotate-12" />
                  </motion.div>

                  <motion.h1
                    className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400"
                    animate={{
                      backgroundPosition: ["0% center", "100% center"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatType: "reverse",
                    }}
                    style={{
                      backgroundSize: "300% auto",
                    }}
                  >
                    OushadhiChain
                  </motion.h1>

                  <motion.div
                    animate={{
                      rotate: [0, -15, 0, 15, 0],
                      scale: [1, 1.1, 1, 1.1, 1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5,
                    }}
                  >
                    <TreePine className="h-10 w-10 text-green-500" />
                  </motion.div>
                </div>

                <motion.div
                  className="mt-2 text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-emerald-300 to-purple-300"
                  animate={{
                    backgroundPosition: ["0% center", "100% center"],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  style={{
                    backgroundSize: "200% auto",
                  }}
                >
                  Botanical Blockchain Platform
                </motion.div>

                <motion.div
                  className="absolute inset-0 blur-xl opacity-50 bg-gradient-to-r from-emerald-400 via-amber-400 to-purple-400 rounded-full"
                  animate={{
                    backgroundPosition: ["0% center", "100% center"],
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  style={{
                    backgroundSize: "300% auto",
                    zIndex: -1,
                  }}
                />
              </motion.div>

              <div className="mt-8 relative">
                <div className="h-3 w-full rounded-full bg-slate-800/60 overflow-hidden border border-emerald-500/20">
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-purple-500 rounded-full relative"
                    initial={{ width: "5%" }}
                    animate={{ width: "100%" }}
                    transition={{
                      duration: 2.5,
                      ease: "easeInOut",
                    }}
                  >
                    <motion.div
                      className="absolute -top-1 left-1/4"
                      animate={{
                        opacity: [0, 1],
                        scale: [0, 1],
                        rotate: [-10, 0],
                      }}
                      transition={{ delay: 0.6, duration: 0.4 }}
                    >
                      <Leaf className="h-4 w-4 text-emerald-200 fill-current transform rotate-12" />
                    </motion.div>
                    <motion.div
                      className="absolute -top-1 left-1/2"
                      animate={{
                        opacity: [0, 1],
                        scale: [0, 1],
                        rotate: [10, 0],
                      }}
                      transition={{ delay: 1.2, duration: 0.4 }}
                    >
                      <TreePine className="h-4 w-4 text-amber-200" />
                    </motion.div>
                    <motion.div
                      className="absolute -top-1 left-3/4"
                      animate={{
                        opacity: [0, 1],
                        scale: [0, 1],
                        rotate: [-5, 0],
                      }}
                      transition={{ delay: 1.8, duration: 0.4 }}
                    >
                      <Sparkles className="h-4 w-4 text-purple-200" />
                    </motion.div>
                  </motion.div>
                </div>

                <motion.div
                  className="absolute top-0 left-0 h-3 w-16 bg-white blur-md rounded-full"
                  animate={{
                    x: ["-10%", "100%"],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    ease: "easeInOut",
                    times: [0, 0.8, 1],
                  }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AyurvedicLoadingScreen;
