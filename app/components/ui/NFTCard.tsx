"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaCheck, FaEthereum, FaUser, FaClock } from "react-icons/fa";
import { MapPin, Leaf, Shield } from "lucide-react";

const currentDateTime = "2025-09-08 13:07:13";
const currentUser = "vkhare2909";

type NFTCardProps = {
  name: string;
  issuer: string;
  image: string;
  date: string;
  tokenId: string;
  purityLevel: string;
  herbType: string;
  location: string;
};

export default function NFTCard({
  name,
  issuer,
  image,
  date,
  tokenId,
  purityLevel,
  herbType,
  location,
}: NFTCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div
      className="w-full h-[320px]"
      onClick={() => setIsFlipped(!isFlipped)}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front side */}
        <motion.div
          className="absolute inset-0 rounded-xl overflow-hidden bg-gradient-to-br from-slate-900/90 via-emerald-900/30 to-slate-900/90 backdrop-blur-md border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-emerald-500/20"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="p-4 h-full flex flex-col">
            {/* Image section with enhanced overlay */}
            <div className="relative h-40 mb-4 overflow-hidden rounded-lg group">
              <Image
                src={image}
                alt={name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />

              {/* Enhanced overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {/* NFT Badge */}
              <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-lg text-xs text-white flex items-center border border-purple-500/30">
                <FaEthereum className="mr-2 text-purple-400" />
                <span className="text-purple-300">NFT</span>
              </div>

              {/* User badge */}
              <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-lg text-xs text-gray-300 flex items-center border border-emerald-500/30">
                <FaUser className="mr-2 text-emerald-400" size={10} />
                <span className="text-emerald-300">{currentUser}</span>
              </div>

              {/* Herb type overlay */}
              <div className="absolute bottom-2 right-2 bg-amber-500/20 backdrop-blur-sm px-2 py-1 rounded-md text-xs text-amber-300 border border-amber-500/30">
                <Leaf className="w-3 h-3 inline mr-1" />
                {herbType}
              </div>
            </div>

            {/* Card content */}
            <div className="flex-1 flex flex-col">
              <h3 className="font-bold text-lg mb-2 text-white line-clamp-2 group-hover:text-emerald-300 transition-colors">
                {name}
              </h3>

              <div className="text-sm text-slate-400 mb-3 flex items-center">
                <Shield className="w-4 h-4 mr-2 text-emerald-400" />
                <span>Issued by </span>
                <span className="text-emerald-400 font-semibold ml-1">
                  {issuer}
                </span>
              </div>

              {/* Purity level indicator */}
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                  <span className="text-sm text-green-400 font-semibold">
                    {purityLevel}
                  </span>
                </div>
                <div className="flex items-center text-slate-400 text-xs">
                  <MapPin className="w-3 h-3 mr-1" />
                  {location}
                </div>
              </div>

              {/* Bottom section */}
              <div className="mt-auto flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  {formatDate(date)}
                </span>
                <div className="flex items-center text-green-400">
                  <FaCheck className="mr-1" size={12} />
                  <span className="text-xs font-semibold">Verified</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Back side */}
        <motion.div
          className="absolute inset-0 rounded-xl overflow-hidden bg-gradient-to-br from-slate-900/95 via-emerald-900/40 to-slate-900/95 backdrop-blur-md border border-emerald-500/30 hover:border-emerald-400/50 transition-all duration-300 cursor-pointer shadow-lg"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="p-6 h-full flex flex-col">
            {/* Header */}
            <div className="text-center mb-6">
              <h3 className="font-bold text-lg text-white mb-2">{name}</h3>
              <div className="w-12 h-0.5 bg-gradient-to-r from-emerald-400 to-amber-400 mx-auto rounded-full" />
            </div>

            {/* Details grid */}
            <div className="space-y-4 mb-6 flex-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                      Issuer
                    </div>
                    <div className="text-sm text-emerald-300 font-semibold">
                      {issuer}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                      Issue Date
                    </div>
                    <div className="text-sm text-white">{formatDate(date)}</div>
                  </div>

                  <div>
                    <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                      Purity
                    </div>
                    <div className="text-sm text-green-400 font-semibold">
                      {purityLevel}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                      Herb Type
                    </div>
                    <div className="text-sm text-amber-300 font-semibold flex items-center">
                      <Leaf className="w-3 h-3 mr-1" />
                      {herbType}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                      Location
                    </div>
                    <div className="text-sm text-purple-300 flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {location}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                      Status
                    </div>
                    <div className="text-sm text-green-400 flex items-center">
                      <FaCheck className="mr-1" size={10} />
                      Verified
                    </div>
                  </div>
                </div>
              </div>

              {/* Token ID */}
              <div className="pt-3 border-t border-slate-700/50">
                <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                  Token ID
                </div>
                <div className="text-sm font-mono text-blue-300 bg-slate-800/50 px-3 py-2 rounded-lg border border-slate-600/30">
                  {tokenId}
                </div>
              </div>

              {/* Last Verification */}
              <div>
                <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                  Last Verification
                </div>
                <div className="text-xs text-slate-300">
                  2025-09-08 09:24:15 UTC
                </div>
              </div>

              {/* Currently Viewing */}
              <div className="pt-2 border-t border-slate-700/30">
                <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">
                  Currently Viewing
                </div>
                <div className="text-xs flex items-center justify-between">
                  <span className="flex items-center text-emerald-400 font-medium">
                    <FaUser className="mr-1" size={8} />
                    {currentUser}
                  </span>
                  <span className="flex items-center text-slate-500">
                    <FaClock className="mr-1" size={8} />
                    {currentDateTime}
                  </span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-between gap-3 pt-4 border-t border-emerald-600/20">
              <button
                className="flex-1 text-xs text-emerald-400 hover:text-emerald-300 transition-colors py-2 px-3 rounded-lg border border-emerald-500/30 hover:border-emerald-400/50 hover:bg-emerald-500/10"
                onClick={(e) => {
                  e.stopPropagation();
                  // Add blockchain verification logic
                }}
              >
                <FaEthereum className="inline mr-1" size={10} />
                Verify on Chain
              </button>

              <button
                className="flex-1 text-xs text-amber-400 hover:text-amber-300 transition-colors py-2 px-3 rounded-lg border border-amber-500/30 hover:border-amber-400/50 hover:bg-amber-500/10"
                onClick={(e) => {
                  e.stopPropagation();
                  // Add share logic
                }}
              >
                <Shield className="inline mr-1 w-3 h-3" />
                Share Credential
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
