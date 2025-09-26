import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Zap,
  Database,
  Link,
  Server,
  Cpu,
  Lock,
  Activity,
  Settings,
  ExternalLink,
} from "lucide-react";
import { useGeographicVerifier } from "../../hooks/useGeographicVerifier";
import {
  useTraceSmartContract,
  TraceSmartContractData,
} from "../../hooks/useTraceSmartContract";
import { useAccount } from "wagmi";

interface SmartContractPanelProps {
  traceData: Partial<TraceSmartContractData>;
  onVerificationComplete: (type: string, result: any) => void;
}

export const SmartContractPanel: React.FC<SmartContractPanelProps> = ({
  traceData,
  onVerificationComplete,
}) => {
  const { address, isConnected, chain } = useAccount();
  const [activeTab, setActiveTab] = useState<
    "overview" | "geographic" | "quality" | "species" | "trace"
  >("overview");

  const {
    zoneCount,
    isLocationVerified,
    addZone,
    verifyLocationZKP,
    getZone,
    findZoneForLocation,
    isLoading: isGeoLoading,
    error: geoError,
    transactionHash: geoTxHash,
  } = useGeographicVerifier();

  const {
    isExecuting,
    currentOperation,
    executionResults,
    userLocationVerified,
    contractAddresses,
    executeGeographicVerification,
    executeQualityVerification,
    executeSpeciesVerification,
    executeTraceRegistration,
    clearResults,
    chainId,
  } = useTraceSmartContract();

  // Handle comprehensive trace execution
  const handleExecuteTrace = useCallback(async () => {
    if (!traceData.traceId || !traceData.productName) {
      alert("Please complete the basic trace information first");
      return;
    }

    try {
      const result = await executeTraceRegistration(
        traceData as TraceSmartContractData
      );

      if (result.success) {
        onVerificationComplete("comprehensive", result);
      }
    } catch (error) {
      console.error("Trace execution failed:", error);
    }
  }, [traceData, executeTraceRegistration, onVerificationComplete]);

  // Handle individual geographic verification
  const handleGeographicVerification = useCallback(async () => {
    if (!traceData.location?.latitude || !traceData.location?.longitude) {
      alert("Location coordinates are required for geographic verification");
      return;
    }

    try {
      const result = await executeGeographicVerification(
        traceData.location.latitude,
        traceData.location.longitude,
        traceData.productName || "Unknown Product"
      );

      if (result.success) {
        onVerificationComplete("geographic", result);
      }
    } catch (error) {
      console.error("Geographic verification failed:", error);
    }
  }, [traceData, executeGeographicVerification, onVerificationComplete]);

  // Handle quality verification
  const handleQualityVerification = useCallback(async () => {
    if (!traceData.quality?.score || !traceData.quality?.parameters) {
      alert("Quality score and parameters are required");
      return;
    }

    try {
      const result = await executeQualityVerification(
        traceData.quality.score,
        traceData.quality.parameters,
        traceData.productName || "Unknown Product"
      );

      if (result.success) {
        onVerificationComplete("quality", result);
      }
    } catch (error) {
      console.error("Quality verification failed:", error);
    }
  }, [traceData, executeQualityVerification, onVerificationComplete]);

  // Handle species verification
  const handleSpeciesVerification = useCallback(async () => {
    if (!traceData.species?.name) {
      alert("Species information is required");
      return;
    }

    try {
      const result = await executeSpeciesVerification(
        traceData.species.name,
        traceData.species.confidence || 90,
        [] // Image hashes would be provided here
      );

      if (result.success) {
        onVerificationComplete("species", result);
      }
    } catch (error) {
      console.error("Species verification failed:", error);
    }
  }, [traceData, executeSpeciesVerification, onVerificationComplete]);

  if (!isConnected) {
    return (
      <div className="p-6 bg-gradient-to-br from-red-900/40 to-orange-900/40 backdrop-blur-xl rounded-2xl border-2 border-red-500/30">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-6 h-6 text-red-400" />
          <h3 className="text-xl font-bold text-white">Wallet Not Connected</h3>
        </div>
        <p className="text-slate-300 mb-4">
          Please connect your wallet to use smart contract functions.
        </p>
        <div className="text-sm text-slate-400">
          Smart contracts require a connected Web3 wallet for transaction
          signing.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Smart Contract Header */}
      <div className="p-6 bg-gradient-to-br from-emerald-900/40 via-slate-900/40 to-green-900/40 backdrop-blur-xl rounded-2xl border-2 border-emerald-500/30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">
                Smart Contract Execution
              </h3>
              <p className="text-slate-300">
                Blockchain-powered trace verification
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm text-slate-400">Chain ID</div>
              <div className="text-emerald-400 font-bold">
                {chainId || "Unknown"}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-400">Zones Available</div>
              <div className="text-emerald-400 font-bold">{zoneCount}</div>
            </div>
          </div>
        </div>

        {/* Connection Status */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2 p-3 bg-slate-700/30 rounded-xl">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 text-sm font-semibold">
              Connected
            </span>
          </div>

          <div className="flex items-center gap-2 p-3 bg-slate-700/30 rounded-xl">
            <Database className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-sm font-semibold">
              Contracts Ready
            </span>
          </div>

          <div className="flex items-center gap-2 p-3 bg-slate-700/30 rounded-xl">
            <Lock className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400 text-sm font-semibold">
              ZKP Enabled
            </span>
          </div>

          <div className="flex items-center gap-2 p-3 bg-slate-700/30 rounded-xl">
            <Cpu className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-semibold">
              {isExecuting ? "Executing..." : "Ready"}
            </span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 p-2 bg-slate-800/60 rounded-2xl">
        {[
          {
            id: "overview",
            label: "Overview",
            icon: <Activity className="w-4 h-4" />,
          },
          {
            id: "geographic",
            label: "Geographic",
            icon: <Shield className="w-4 h-4" />,
          },
          {
            id: "quality",
            label: "Quality",
            icon: <CheckCircle2 className="w-4 h-4" />,
          },
          {
            id: "species",
            label: "Species",
            icon: <Database className="w-4 h-4" />,
          },
          {
            id: "trace",
            label: "Execute All",
            icon: <Zap className="w-4 h-4" />,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
              activeTab === tab.id
                ? "bg-emerald-600 text-white"
                : "bg-slate-700/50 text-slate-400 hover:bg-slate-600/50 hover:text-slate-200"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "overview" && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Contract Information */}
            <div className="p-6 bg-slate-800/60 rounded-2xl">
              <h4 className="text-xl font-bold text-white mb-4">
                Contract Information
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-slate-400">
                      Geographic Verifier
                    </div>
                    <div className="text-emerald-400 font-mono text-sm">
                      {contractAddresses.GEOGRAPHIC_VERIFIER}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">Herb Registry</div>
                    <div className="text-blue-400 font-mono text-sm">
                      {contractAddresses.HERB_REGISTRY}
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-slate-400">ML Oracle</div>
                    <div className="text-purple-400 font-mono text-sm">
                      {contractAddresses.ML_ORACLE}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">User Verified</div>
                    <div className="flex items-center gap-2">
                      {userLocationVerified ? (
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-orange-400" />
                      )}
                      <span
                        className={
                          userLocationVerified
                            ? "text-green-400"
                            : "text-orange-400"
                        }
                      >
                        {userLocationVerified ? "Verified" : "Pending"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Execution Results */}
            {executionResults.length > 0 && (
              <div className="p-6 bg-slate-800/60 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-bold text-white">
                    Execution Results
                  </h4>
                  <button
                    onClick={clearResults}
                    className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-300 text-sm transition-colors"
                  >
                    Clear
                  </button>
                </div>
                <div className="space-y-3">
                  {executionResults.map((result, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-xl border ${
                        result.success
                          ? "bg-green-900/20 border-green-500/30"
                          : "bg-red-900/20 border-red-500/30"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {result.success ? (
                            <CheckCircle2 className="w-4 h-4 text-green-400" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-red-400" />
                          )}
                          <span
                            className={
                              result.success ? "text-green-400" : "text-red-400"
                            }
                          >
                            {result.success ? "Success" : "Failed"}
                          </span>
                        </div>
                        {result.transactionHash && (
                          <a
                            href={`https://etherscan.io/tx/${result.transactionHash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm"
                          >
                            View Tx <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      {result.error && (
                        <div className="text-red-400 text-sm mt-2">
                          {result.error}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === "geographic" && (
          <motion.div
            key="geographic"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="p-6 bg-slate-800/60 rounded-2xl"
          >
            <h4 className="text-xl font-bold text-white mb-4">
              Geographic Verification
            </h4>
            <p className="text-slate-300 mb-6">
              Verify product location using zero-knowledge proofs without
              revealing exact coordinates.
            </p>

            <div className="space-y-4">
              {traceData.location && (
                <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/30">
                  <div className="text-sm text-emerald-400 mb-1">
                    Current Location
                  </div>
                  <div className="text-white">
                    {traceData.location.latitude?.toFixed(6)},{" "}
                    {traceData.location.longitude?.toFixed(6)}
                  </div>
                  <div className="text-xs text-slate-400">
                    Zone ID: {traceData.location.zoneId || "Determining..."}
                  </div>
                </div>
              )}

              <button
                onClick={handleGeographicVerification}
                disabled={isExecuting || !traceData.location?.latitude}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-600 disabled:cursor-not-allowed rounded-xl text-white font-semibold transition-colors"
              >
                {isExecuting &&
                currentOperation === "Geographic Verification" ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Executing Geographic Verification...
                  </>
                ) : (
                  <>
                    <Shield className="w-5 h-5" />
                    Execute Geographic Verification
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}

        {activeTab === "trace" && (
          <motion.div
            key="trace"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="p-6 bg-slate-800/60 rounded-2xl"
          >
            <h4 className="text-xl font-bold text-white mb-4">
              Execute Comprehensive Trace
            </h4>
            <p className="text-slate-300 mb-6">
              Execute all verification steps and register the complete trace on
              the blockchain.
            </p>

            <div className="space-y-6">
              {/* Trace Summary */}
              <div className="p-4 bg-slate-700/30 rounded-xl">
                <div className="text-lg font-semibold text-white mb-3">
                  Trace Summary
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-slate-400">Product</div>
                    <div className="text-white">
                      {traceData.productName || "Not specified"}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Trace ID</div>
                    <div className="text-white">
                      {traceData.traceId || "Auto-generated"}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Location Verified</div>
                    <div
                      className={
                        traceData.location?.verified
                          ? "text-green-400"
                          : "text-orange-400"
                      }
                    >
                      {traceData.location?.verified ? "Yes" : "Pending"}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Quality Score</div>
                    <div className="text-white">
                      {traceData.quality?.score || "N/A"}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Execute Button */}
              <button
                onClick={handleExecuteTrace}
                disabled={isExecuting || !traceData.productName}
                className="w-full flex items-center justify-center gap-3 px-6 py-6 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 disabled:from-slate-600 disabled:to-slate-700 disabled:cursor-not-allowed rounded-xl text-white font-bold text-lg transition-all shadow-lg"
              >
                {isExecuting ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    {currentOperation || "Executing Trace Registration..."}
                  </>
                ) : (
                  <>
                    <Zap className="w-6 h-6" />
                    Execute Complete Trace Registration
                  </>
                )}
              </button>

              {/* Progress Indicator */}
              {isExecuting && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>Progress</span>
                    <span>{currentOperation}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full animate-pulse w-1/3"></div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
