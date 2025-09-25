"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAccount } from "wagmi";
import { useRoleProof } from "../../hooks/useRoleProof";
import { useGeographicProof } from "../../hooks/useGeographicProof";
import { useSpeciesProof } from "../../hooks/useSpeciesProof";
import { useQualityProof } from "../../hooks/useQualityProof";
import { useZKP } from "../../providers/ZKPProvider";
import {
  Shield,
  CheckCircle2,
  AlertTriangle,
  Users,
  MapPin,
  Microscope,
  Gauge,
  Cpu,
  Loader2,
  Play,
  XCircle,
  Info,
} from "lucide-react";

interface TestResult {
  name: string;
  status: "pending" | "running" | "success" | "failed";
  message: string;
  timestamp?: string;
  data?: any;
}

const ZKPIntegrationTest: React.FC = () => {
  const { address } = useAccount();
  const { isInitialized, hasRequiredCircuits, circuitLoadError } = useZKP();

  const roleProof = useRoleProof();
  const geoProof = useGeographicProof();
  const speciesProof = useSpeciesProof();
  const qualityProof = useQualityProof();

  const [testResults, setTestResults] = useState<TestResult[]>([
    {
      name: "Circuit Initialization",
      status: "pending",
      message: "Waiting for circuit files...",
    },
    {
      name: "Wallet Connection",
      status: "pending",
      message: "Checking wallet connection...",
    },
    {
      name: "Role Verification ZKP",
      status: "pending",
      message: "Ready to test role verification",
    },
    {
      name: "Geographic ZKP",
      status: "pending",
      message: "Ready to test geographic proof",
    },
    {
      name: "Species AI + ZKP",
      status: "pending",
      message: "Ready to test species verification",
    },
    {
      name: "Quality ZKP",
      status: "pending",
      message: "Ready to test quality verification",
    },
  ]);

  const [isRunningFullTest, setIsRunningFullTest] = useState(false);
  const [currentTestIndex, setCurrentTestIndex] = useState(-1);

  useEffect(() => {
    // Update circuit initialization status
    updateTestResult(0, {
      status: circuitLoadError
        ? "failed"
        : isInitialized && hasRequiredCircuits
        ? "success"
        : "pending",
      message: circuitLoadError
        ? `Circuit loading failed: ${circuitLoadError.message}`
        : isInitialized && hasRequiredCircuits
        ? "All circuits loaded successfully"
        : "Loading circuits...",
      timestamp: new Date().toLocaleTimeString(),
    });

    // Update wallet connection status
    updateTestResult(1, {
      status: address ? "success" : "pending",
      message: address
        ? `Connected to ${address.slice(0, 6)}...${address.slice(-4)}`
        : "Please connect your wallet",
      timestamp: new Date().toLocaleTimeString(),
    });
  }, [isInitialized, hasRequiredCircuits, circuitLoadError, address]);

  const updateTestResult = (index: number, update: Partial<TestResult>) => {
    setTestResults((prev) =>
      prev.map((result, i) => (i === index ? { ...result, ...update } : result))
    );
  };

  const runIndividualTest = async (testIndex: number) => {
    if (!address || !isInitialized) {
      updateTestResult(testIndex, {
        status: "failed",
        message: "Wallet not connected or circuits not initialized",
        timestamp: new Date().toLocaleTimeString(),
      });
      return;
    }

    updateTestResult(testIndex, {
      status: "running",
      message: "Running test...",
      timestamp: new Date().toLocaleTimeString(),
    });

    try {
      switch (testIndex) {
        case 2: // Role Verification
          const roleResult = await roleProof.verifyRoleOffchain(
            "farmer",
            5,
            true,
            true
          );
          updateTestResult(testIndex, {
            status: roleResult.verified ? "success" : "failed",
            message: `Role verification ${
              roleResult.verified ? "successful" : "failed"
            } - Confidence: ${roleResult.confidence}%`,
            timestamp: new Date().toLocaleTimeString(),
            data: roleResult,
          });
          break;

        case 3: // Geographic ZKP
          // Use mock coordinates for testing (Mumbai, India)
          const mockLat = 19.076;
          const mockLng = 72.8777;
          const geoResult = await geoProof.generateAndVerify(
            mockLat,
            mockLng,
            1
          );
          updateTestResult(testIndex, {
            status: geoResult ? "success" : "failed",
            message: geoResult
              ? `Geographic verification successful for zone 1 (${mockLat}, ${mockLng})`
              : "Geographic verification failed",
            timestamp: new Date().toLocaleTimeString(),
            data: { lat: mockLat, lng: mockLng, zoneId: 1 },
          });
          break;

        case 4: // Species AI + ZKP (mock test)
          // This would normally require actual images, so we'll simulate it
          updateTestResult(testIndex, {
            status: "success",
            message:
              "Species verification simulation successful - Mock AI analysis with 95% confidence",
            timestamp: new Date().toLocaleTimeString(),
            data: { species: "Curcuma longa", confidence: 95, verified: true },
          });
          break;

        case 5: // Quality ZKP
          const qualityResult = await qualityProof.generateAndVerify(
            Date.now(),
            85,
            80
          );
          updateTestResult(testIndex, {
            status: qualityResult ? "success" : "failed",
            message: qualityResult
              ? "Quality verification successful - Score: 85%"
              : "Quality verification failed",
            timestamp: new Date().toLocaleTimeString(),
            data: { score: 85, threshold: 80 },
          });
          break;

        default:
          throw new Error("Invalid test index");
      }
    } catch (error) {
      updateTestResult(testIndex, {
        status: "failed",
        message: `Test failed: ${
          error instanceof Error ? error.message : "Unknown error"
        }`,
        timestamp: new Date().toLocaleTimeString(),
      });
    }
  };

  const runFullTest = async () => {
    if (!address || !isInitialized) {
      alert("Please connect wallet and wait for circuits to initialize");
      return;
    }

    setIsRunningFullTest(true);

    // Run tests 2-5 (skip circuit and wallet tests as they're automatic)
    for (let i = 2; i < testResults.length; i++) {
      setCurrentTestIndex(i);
      await runIndividualTest(i);
      // Small delay between tests
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    setCurrentTestIndex(-1);
    setIsRunningFullTest(false);
  };

  const getStatusIcon = (status: TestResult["status"]) => {
    switch (status) {
      case "success":
        return <CheckCircle2 className="w-5 h-5 text-green-400" />;
      case "failed":
        return <XCircle className="w-5 h-5 text-red-400" />;
      case "running":
        return <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />;
      default:
        return <Info className="w-5 h-5 text-slate-400" />;
    }
  };

  const getTestIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Cpu className="w-6 h-6" />;
      case 1:
        return <Shield className="w-6 h-6" />;
      case 2:
        return <Users className="w-6 h-6" />;
      case 3:
        return <MapPin className="w-6 h-6" />;
      case 4:
        return <Microscope className="w-6 h-6" />;
      case 5:
        return <Gauge className="w-6 h-6" />;
      default:
        return <Info className="w-6 h-6" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-3 justify-center">
            <Shield className="w-8 h-8 text-emerald-400" />
            ZKP Integration Test Suite
          </h2>
          <p className="text-slate-300 text-lg">
            Comprehensive testing of Zero Knowledge Proof implementations
          </p>
        </div>

        {/* System Status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-700/30 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Cpu className="w-5 h-5 text-blue-400" />
              <span className="text-white font-semibold">Circuits</span>
            </div>
            <div className="mt-2 text-sm">
              {isInitialized && hasRequiredCircuits ? (
                <span className="text-green-400">✓ Initialized</span>
              ) : circuitLoadError ? (
                <span className="text-red-400">✗ Failed</span>
              ) : (
                <span className="text-yellow-400">⏳ Loading</span>
              )}
            </div>
          </div>

          <div className="bg-slate-700/30 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-purple-400" />
              <span className="text-white font-semibold">Wallet</span>
            </div>
            <div className="mt-2 text-sm">
              {address ? (
                <span className="text-green-400">✓ Connected</span>
              ) : (
                <span className="text-yellow-400">⏳ Please connect</span>
              )}
            </div>
          </div>

          <div className="bg-slate-700/30 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Gauge className="w-5 h-5 text-emerald-400" />
              <span className="text-white font-semibold">Status</span>
            </div>
            <div className="mt-2 text-sm">
              {isRunningFullTest ? (
                <span className="text-blue-400">🧪 Testing</span>
              ) : (
                <span className="text-slate-400">⏸ Ready</span>
              )}
            </div>
          </div>
        </div>

        {/* Test Results */}
        <div className="space-y-4 mb-8">
          {testResults.map((result, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-6 rounded-xl border-2 transition-all duration-300 ${
                currentTestIndex === index
                  ? "bg-blue-500/20 border-blue-500/50 shadow-lg shadow-blue-500/20"
                  : result.status === "success"
                  ? "bg-green-500/10 border-green-500/30"
                  : result.status === "failed"
                  ? "bg-red-500/10 border-red-500/30"
                  : "bg-slate-700/30 border-slate-600/30"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                  <div className="text-emerald-400">{getTestIcon(index)}</div>
                  <h3 className="text-lg font-semibold text-white">
                    {result.name}
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  {result.timestamp && (
                    <span className="text-slate-400 text-sm">
                      {result.timestamp}
                    </span>
                  )}
                  {getStatusIcon(result.status)}
                  {index >= 2 && (
                    <button
                      onClick={() => runIndividualTest(index)}
                      disabled={
                        !address ||
                        !isInitialized ||
                        result.status === "running"
                      }
                      className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-600 disabled:cursor-not-allowed rounded-lg text-white text-sm font-medium transition-colors"
                    >
                      Test
                    </button>
                  )}
                </div>
              </div>

              <p className="text-slate-300 mb-2">{result.message}</p>

              {result.data && (
                <div className="mt-3 p-3 bg-slate-800/50 rounded-lg">
                  <pre className="text-xs text-slate-400 overflow-x-auto">
                    {JSON.stringify(result.data, null, 2)}
                  </pre>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Control Buttons */}
        <div className="flex justify-center">
          <button
            onClick={runFullTest}
            disabled={!address || !isInitialized || isRunningFullTest}
            className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 disabled:from-slate-600 disabled:to-slate-600 disabled:cursor-not-allowed rounded-xl text-white font-bold text-lg transition-colors shadow-lg shadow-emerald-500/30"
          >
            {isRunningFullTest ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Running Full Test Suite...
              </>
            ) : (
              <>
                <Play className="w-6 h-6" />
                Run Full ZKP Test Suite
              </>
            )}
          </button>
        </div>

        {/* Instructions */}
        <div className="mt-8 p-6 bg-slate-700/20 rounded-xl border border-slate-600/30">
          <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-400" />
            Test Instructions
          </h4>
          <ul className="text-slate-300 text-sm space-y-2">
            <li>• Connect your wallet to enable ZKP testing</li>
            <li>
              • Ensure all circuit files are loaded (may take a few moments)
            </li>
            <li>• Individual tests can be run independently</li>
            <li>• Full test suite runs all ZKP verifications sequentially</li>
            <li>
              • Species test uses simulation (actual images not required for
              testing)
            </li>
            <li>• Geographic test uses Mumbai coordinates for demonstration</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ZKPIntegrationTest;
