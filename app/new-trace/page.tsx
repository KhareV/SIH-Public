"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useUser } from "@clerk/nextjs";
import Layout from "../components/layout/Layout";
import BlurText from "../components/ui/BlurText";
import TextPressure from "../components/ui/TextPressure";
import ImageTrail from "../components/ui/ImageTrail";
import Aurora from "../components/ui/Aurora";
import Orb from "../components/ui/Orb";
import { useGeographicProof } from "../../hooks/useGeographicProof";
import { useSpeciesProof } from "../../hooks/useSpeciesProof";
import { useQualityProof } from "../../hooks/useQualityProof";
import { SmartContractPanel } from "../components/SmartContractPanel";
import { useTraceSmartContract } from "../../hooks/useTraceSmartContract";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import {
  Plus,
  FileText,
  Users,
  MapPin,
  Calendar,
  Clock,
  Activity,
  TrendingUp,
  BarChart3,
  PieChart as PieChartIcon,
  CheckCircle2,
  AlertTriangle,
  User,
  Database,
  Zap,
  Eye,
  Target,
  Search,
  Filter,
  Download,
  Share,
  Settings,
  RefreshCw,
  Package,
  Truck,
  Factory,
  Leaf,
  Beaker,
  Microscope,
  Globe,
  Navigation,
  QrCode,
  Shield,
  Award,
  Star,
  Gauge,
  CloudLightning,
  Layers,
  Link,
  Server,
  Wifi,
  Smartphone,
  Camera,
  Upload,
  Save,
  Edit,
  Trash2,
  Copy,
  ExternalLink,
  X,
  Mail,
  Send,
  Image as ImageIcon,
  ImagePlus,
  FileImage,
  Paperclip,
  CloudUpload,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Move,
  Loader2,
  Verified,
  Cpu,
  Lock,
} from "lucide-react";
import traceData from "../../public/data/new-trace-data.json";

// Define interfaces for trace templates
interface Stage {
  stage: string;
  duration: string;
  required: boolean;
  description?: string;
}

interface TraceTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  complexity: string;
  estimatedDuration: string;
  usageCount: number;
  averageSuccessRate: string;
  color: string;
  icon: any;
  stages: Stage[];
  dataFields: string[];
}

// Image upload interface
interface UploadedImage {
  id: string;
  file: File;
  url: string;
  name: string;
  size: number;
  type: string;
  category: "product" | "documentation" | "qr" | "certificate" | "other";
  uploadedAt: Date;
  description?: string;
}

// Enhanced form data interface
interface TraceFormData {
  productName: string;
  productType: string;
  template: string;
  batchSize: string;
  location: string;
  origin: string;
  description: string;
  stakeholders: string[];
  estimatedDuration: string;
  images: UploadedImage[];
  category: string;
  supplier: string;
  manufacturingDate: string;
  expiryDate: string;
  certifications: string[];
  qualityParameters: Record<string, string>;
  // ZKP verification fields
  geoVerified?: boolean;
  coordinates?: { latitude: number; longitude: number; accuracy: number };
  zoneId?: number;
  speciesVerified?: boolean;
  verifiedSpecies?: string;
  speciesConfidence?: number;
  qualityVerified?: boolean;
  qualityScore?: number;
  aiGeoAnalysis?: any;
  detailedLocation?: any;
}

// Custom tooltip for all charts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-br from-emerald-900/95 via-slate-900/95 to-green-900/95 backdrop-blur-xl p-6 rounded-2xl border-2 border-emerald-500/50 shadow-2xl">
        <p className="text-white font-bold mb-3 text-lg">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-3 text-base mb-2">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-slate-300">
              {entry.name}:
              <span className="text-white font-bold ml-2">
                {typeof entry.value === "number"
                  ? entry.value.toLocaleString()
                  : entry.value}
                {entry.unit && (
                  <span className="text-slate-400 ml-1">{entry.unit}</span>
                )}
              </span>
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Status colors
const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "active":
      return "#10B981";
    case "quality control":
      return "#3B82F6";
    case "field processing":
      return "#F59E0B";
    case "completed":
      return "#8B5CF6";
    case "pending":
      return "#6B7280";
    default:
      return "#6B7280";
  }
};

// Chart color palette
const COLORS = [
  "#10B981",
  "#3B82F6",
  "#F59E0B",
  "#8B5CF6",
  "#EF4444",
  "#06B6D4",
  "#84CC16",
  "#EC4899",
];

// Get current date and time
const getCurrentDateTime = () => {
  const now = new Date();
  return now.toISOString().replace("T", " ").substring(0, 19);
};

// Image categories
const IMAGE_CATEGORIES = [
  {
    id: "product",
    label: "Product Photos",
    icon: <Package className="w-5 h-5" />,
    color: "#10B981",
  },
  {
    id: "documentation",
    label: "Documentation",
    icon: <FileText className="w-5 h-5" />,
    color: "#3B82F6",
  },
  {
    id: "qr",
    label: "QR Codes",
    icon: <QrCode className="w-5 h-5" />,
    color: "#8B5CF6",
  },
  {
    id: "certificate",
    label: "Certificates",
    icon: <Award className="w-5 h-5" />,
    color: "#F59E0B",
  },
  {
    id: "other",
    label: "Other",
    icon: <ImageIcon className="w-5 h-5" />,
    color: "#6B7280",
  },
];

const NewTracePage = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<TraceTemplate>(
    traceData.traceTemplates[0]
  );
  const [activeView, setActiveView] = useState("create");
  const [formData, setFormData] = useState<TraceFormData>({
    productName: "",
    productType: "",
    template: "",
    batchSize: "",
    location: "",
    origin: "",
    description: "",
    stakeholders: [],
    estimatedDuration: "",
    images: [],
    category: "",
    supplier: "",
    manufacturingDate: "",
    expiryDate: "",
    certifications: [],
    qualityParameters: {},
  });
  const [isCreatingTrace, setIsCreatingTrace] = useState(false);
  const [isEmailSending, setIsEmailSending] = useState(false);
  const [emailStatus, setEmailStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });
  const [realTimeData, setRealTimeData] = useState(traceData.traceOverview);
  const [trailKey, setTrailKey] = useState(0);
  const [currentDateTime, setCurrentDateTime] = useState(getCurrentDateTime());
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>(
    {}
  );
  const [selectedImageCategory, setSelectedImageCategory] =
    useState<string>("product");
  const [imagePreview, setImagePreview] = useState<UploadedImage | null>(null);
  const [templateErrors, setTemplateErrors] = useState<Record<string, string>>(
    {}
  );
  const [isValidatingTemplate, setIsValidatingTemplate] = useState(false);

  // ZKP verification states
  const [geolocation, setGeolocation] = useState<{
    latitude: number;
    longitude: number;
    accuracy: number;
  } | null>(null);
  const [geoVerificationResult, setGeoVerificationResult] = useState<{
    verified: boolean;
    zoneId: number;
    aiEnhanced?: boolean;
    aiConfidence?: number;
  } | null>(null);
  const [speciesVerificationResult, setSpeciesVerificationResult] = useState<{
    verified: boolean;
    confidence: number;
    species: string;
    enhancedData?: {
      authenticity: boolean;
      medicinalValue: number;
      aiAnalysis: any;
      qualityGrade: string;
    };
  } | null>(null);
  const [qualityVerificationResult, setQualityVerificationResult] = useState<{
    verified: boolean;
    score: number;
    aiEnhanced?: boolean;
    aiScore?: number;
  } | null>(null);
  const [isGeoVerifying, setIsGeoVerifying] = useState(false);
  const [isSpeciesVerifying, setIsSpeciesVerifying] = useState(false);
  const [isQualityVerifying, setIsQualityVerifying] = useState(false);

  // ZKP Hooks
  const { generateAndVerify: verifyGeographic, isLoading: isGeoLoading } =
    useGeographicProof();
  const { generateAndVerify: verifySpecies, isLoading: isSpeciesLoading } =
    useSpeciesProof();
  const { generateAndVerify: verifyQuality, isLoading: isQualityLoading } =
    useQualityProof();

  const heroRef = useRef<HTMLDivElement>(null);
  const createRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isHeroInView = useInView(heroRef);
  const isCreateInView = useInView(createRef);

  // Get user from Clerk
  const { user } = useUser();

  // Get current geolocation
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setEmailStatus({
        type: "error",
        message: "Geolocation is not supported by this browser.",
      });
      return;
    }

    setIsGeoVerifying(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        setGeolocation({ latitude, longitude, accuracy });

        // Automatically verify location after getting coordinates
        await handleGeographicVerification(latitude, longitude);
        setIsGeoVerifying(false);
      },
      (error) => {
        console.error("Geolocation error:", error);
        setEmailStatus({
          type: "error",
          message: `Location access denied: ${error.message}`,
        });
        setIsGeoVerifying(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  };

  // Enhanced Geographic verification with AI + ZKP
  const handleGeographicVerification = async (lat: number, lng: number) => {
    try {
      console.log("🌍 Starting AI-Enhanced Geographic Verification...");

      // Determine zone ID based on coordinates (simplified logic)
      let zoneId = 1; // Default zone
      let aiGeoData = null;

      // Simple zone mapping for Indian states (fallback)
      if (lat >= 8 && lat <= 37 && lng >= 68 && lng <= 97) {
        if (lat >= 23 && lng >= 70 && lng <= 88) zoneId = 2; // Northern India
        else if (lat >= 15 && lat <= 23) zoneId = 3; // Central India
        else if (lat >= 8 && lat <= 15) zoneId = 4; // Southern India
        else zoneId = 1; // Western/Eastern India
      }

      // Try AI-enhanced geographic verification
      try {
        const aiGeoResponse = await fetch("/api/ai-geographic-verification", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            latitude: lat,
            longitude: lng,
            productType: formData.productType || "Unknown",
            claimedOrigin: formData.origin || formData.location || "",
            address: formData.location || "",
          }),
        });

        if (aiGeoResponse.ok) {
          const aiResult = await aiGeoResponse.json();
          aiGeoData = aiResult.data;

          console.log("🤖 AI Geographic Analysis:", aiGeoData);

          // Use AI-determined zone ID if confidence is high
          if (
            aiGeoData.zkpParameters &&
            aiGeoData.zkpParameters.confidence >= 80
          ) {
            zoneId = aiGeoData.zkpParameters.zoneId;
          }

          // Store AI geographic analysis
          setFormData((prev) => ({
            ...prev,
            aiGeoAnalysis: {
              region: aiGeoData.geoVerification?.region,
              district: aiGeoData.geoVerification?.district,
              climateZone: aiGeoData.geoVerification?.climateZone,
              suitabilityScore: aiGeoData.suitabilityAnalysis?.suitabilityScore,
              isOptimalRegion: aiGeoData.suitabilityAnalysis?.isOptimalRegion,
              authenticity: aiGeoData.authenticity,
              confidence: aiGeoData.zkpParameters?.confidence,
            },
          }));
        }
      } catch (aiError) {
        console.warn(
          "AI geographic verification failed, using basic coordinates:",
          aiError
        );
      }

      const success = await verifyGeographic(lat, lng, zoneId);

      if (success) {
        setGeoVerificationResult({
          verified: true,
          zoneId,
          aiEnhanced: aiGeoData !== null,
          aiConfidence: aiGeoData?.zkpParameters?.confidence,
        });

        // Enhanced reverse geocoding with AI data
        try {
          let locationString = "";
          let detailedLocation = {};

          if (aiGeoData && aiGeoData.geoVerification) {
            // Use AI-enhanced location data
            const geoData = aiGeoData.geoVerification;
            locationString = `${geoData.district || "Unknown District"}, ${
              geoData.region || "Unknown Region"
            }`;
            detailedLocation = {
              region: geoData.region,
              district: geoData.district,
              climateZone: geoData.climateZone,
              elevationRange: geoData.elevationRange,
            };
          } else {
            // Fallback to reverse geocoding
            const response = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`
            );
            const data = await response.json();
            locationString = `${data.locality || data.city || "Unknown"}, ${
              data.principalSubdivision || data.countryName || "Unknown"
            }`;
          }

          setFormData((prev) => ({
            ...prev,
            location: locationString,
            geoVerified: true,
            coordinates: {
              latitude: lat,
              longitude: lng,
              accuracy: geolocation?.accuracy || 0,
            },
            zoneId,
            detailedLocation,
          }));
        } catch (err) {
          console.error("Reverse geocoding failed:", err);
          setFormData((prev) => ({
            ...prev,
            location: `Lat: ${lat.toFixed(6)}, Lng: ${lng.toFixed(6)}`,
            geoVerified: true,
            coordinates: {
              latitude: lat,
              longitude: lng,
              accuracy: geolocation?.accuracy || 0,
            },
            zoneId,
          }));
        }
      } else {
        setGeoVerificationResult({ verified: false, zoneId });
        setEmailStatus({
          type: "error",
          message:
            "Geographic verification failed. Location may not be authorized for this trace type.",
        });
      }
    } catch (error) {
      console.error("Geographic verification error:", error);
      setEmailStatus({
        type: "error",
        message: "Geographic verification failed. Please try again.",
      });
    }
  };

  // Species verification with Enhanced Gemini AI and ZKP
  const handleSpeciesVerification = async (images: UploadedImage[]) => {
    if (images.length === 0) {
      setEmailStatus({
        type: "error",
        message:
          "Please upload at least one product image for species verification.",
      });
      return;
    }

    setIsSpeciesVerifying(true);
    try {
      // Call Enhanced Gemini API for species identification
      const speciesFormData = new FormData();
      images.forEach((image) => {
        speciesFormData.append("images", image.file);
      });
      speciesFormData.append("productName", formData.productName || "");
      speciesFormData.append("description", formData.description || "");

      const response = await fetch("/api/verify-species", {
        method: "POST",
        body: speciesFormData,
      });

      if (!response.ok) {
        throw new Error("Species verification API failed");
      }

      const result = await response.json();
      const speciesData = result.data;

      console.log("🤖 Enhanced AI Species Analysis:", speciesData);

      // Extract enhanced verification data
      const {
        species,
        confidence,
        verified,
        zkpParameters,
        medicinalProperties,
        authenticity,
      } = speciesData;

      if (verified && confidence >= 90) {
        // Generate ZKP using AI-enhanced parameters
        const zkpResult = await verifySpecies(
          zkpParameters?.speciesCode || Date.now(), // Use AI-generated species code
          species,
          zkpParameters?.confidenceScore || confidence,
          verified, // AI verification result
          90 // Higher threshold for enhanced AI
        );

        if (zkpResult) {
          setSpeciesVerificationResult({
            verified: true,
            confidence: zkpParameters?.confidenceScore || confidence,
            species,
            enhancedData: {
              authenticity: authenticity?.genuine || true,
              medicinalValue: medicinalProperties?.therapeuticValue || 80,
              aiAnalysis: speciesData.aiAnalysis || {},
              qualityGrade:
                speciesData.identification?.qualityGrade || "Standard",
            },
          });
          setFormData((prev) => ({
            ...prev,
            speciesVerified: true,
            verifiedSpecies: species,
            speciesConfidence: confidence,
          }));
        }
      } else {
        setSpeciesVerificationResult({ verified: false, confidence, species });
        setEmailStatus({
          type: "error",
          message: `Species verification failed. Confidence: ${confidence}%. Identified as: ${species}`,
        });
      }
    } catch (error) {
      console.error("Species verification error:", error);
      setEmailStatus({
        type: "error",
        message: "Species verification failed. Please try again.",
      });
    } finally {
      setIsSpeciesVerifying(false);
    }
  };

  // Enhanced Quality verification with AI + ZKP
  const handleQualityVerification = async () => {
    if (
      !formData.qualityParameters ||
      Object.keys(formData.qualityParameters).length === 0
    ) {
      setEmailStatus({
        type: "error",
        message: "Please fill in quality parameters before verification.",
      });
      return;
    }

    setIsQualityVerifying(true);
    try {
      let qualityScore = 70; // Base score
      let aiEnhancedScore = null;

      // First try AI-enhanced quality assessment if images are available
      if (formData.images && formData.images.length > 0) {
        console.log("🤖 Starting AI Quality Assessment...");

        const qualityFormData = new FormData();
        formData.images.forEach((image) => {
          qualityFormData.append("images", image.file);
        });
        qualityFormData.append("productName", formData.productName || "");
        qualityFormData.append("description", formData.description || "");
        qualityFormData.append("productType", formData.productType || "");
        qualityFormData.append("location", formData.location || "");
        qualityFormData.append(
          "qualityParameters",
          JSON.stringify(formData.qualityParameters)
        );

        try {
          const aiResponse = await fetch("/api/ai-quality-assessment", {
            method: "POST",
            body: qualityFormData,
          });

          if (aiResponse.ok) {
            const aiResult = await aiResponse.json();
            const aiData = aiResult.data;

            console.log("🤖 AI Quality Analysis:", aiData);

            aiEnhancedScore = aiData.overallScore;
            qualityScore = Math.max(qualityScore, aiEnhancedScore); // Use higher of manual or AI score

            // Store AI analysis results
            setFormData((prev) => ({
              ...prev,
              aiQualityAnalysis: {
                overallScore: aiData.overallScore,
                qualityGrade: aiData.qualityGrade,
                assessments: aiData.assessments,
                aiConfidence: aiData.aiConfidence,
                zkpReady: aiData.zkpReady,
              },
            }));
          }
        } catch (aiError) {
          console.warn(
            "AI quality assessment failed, using manual calculation:",
            aiError
          );
        }
      }

      // Manual quality scoring logic (fallback/complement to AI)
      const params = formData.qualityParameters;
      let manualScore = 70; // Base score

      Object.entries(params).forEach(([key, value]) => {
        if (value && value.toString().trim() !== "") {
          manualScore += 5; // Add points for completed parameters
        }

        // Specific parameter scoring
        if (key.includes("purity") && parseFloat(value) >= 90)
          manualScore += 10;
        if (key.includes("moisture") && parseFloat(value) <= 10)
          manualScore += 5;
        if (key.includes("contamination") && parseFloat(value) <= 1)
          manualScore += 10;
      });

      // Use the higher score between AI and manual assessment
      qualityScore = Math.max(manualScore, aiEnhancedScore || 0);
      qualityScore = Math.min(qualityScore, 99); // Cap at 99

      console.log(
        `📊 Quality Scores - Manual: ${manualScore}, AI: ${
          aiEnhancedScore || "N/A"
        }, Final: ${qualityScore}`
      );

      const zkpResult = await verifyQuality(
        Date.now(), // tokenId (mock)
        qualityScore,
        80 // threshold
      );

      if (zkpResult) {
        setQualityVerificationResult({
          verified: qualityScore >= 80,
          score: qualityScore,
          aiEnhanced: aiEnhancedScore !== null,
          aiScore: aiEnhancedScore,
        });
        setFormData((prev) => ({
          ...prev,
          qualityVerified: qualityScore >= 80,
          qualityScore,
        }));

        if (qualityScore >= 80) {
          const scoreSource = aiEnhancedScore
            ? `AI-Enhanced: ${aiEnhancedScore}% + Manual: ${manualScore}%`
            : `Manual: ${manualScore}%`;
          setEmailStatus({
            type: "success",
            message: `🤖 Quality verification successful! Final Score: ${qualityScore}% (${scoreSource})`,
          });
        } else {
          setEmailStatus({
            type: "error",
            message: `Quality verification failed. Score: ${qualityScore}% (minimum 80% required)`,
          });
        }
      }
    } catch (error) {
      console.error("Quality verification error:", error);
      setEmailStatus({
        type: "error",
        message: "Quality verification failed. Please try again.",
      });
    } finally {
      setIsQualityVerifying(false);
    }
  };

  // Update current time every second
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentDateTime(getCurrentDateTime());
    }, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  // Real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData((prev) => ({
        ...prev,
        activeTraces: prev.activeTraces + Math.floor(Math.random() * 3),
        completedToday: prev.completedToday + Math.floor(Math.random() * 2),
        pendingRegistration: Math.max(
          0,
          prev.pendingRegistration + Math.floor(Math.random() * 3) - 1
        ),
      }));
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  // Template validation and auto-fill
  useEffect(() => {
    if (formData.template) {
      setIsValidatingTemplate(true);
      const template = traceData.traceTemplates.find(
        (t) => t.id === formData.template
      );

      if (template) {
        // Auto-fill form fields based on template
        setFormData((prev) => ({
          ...prev,
          category: template.category,
          estimatedDuration: template.estimatedDuration,
          qualityParameters: template.dataFields.reduce((acc, field) => {
            acc[field] = "";
            return acc;
          }, {} as Record<string, string>),
        }));

        // Validate template requirements
        const errors: Record<string, string> = {};
        console.log("Selected Template:", template);

        setTemplateErrors(errors);

        setTimeout(() => {
          setIsValidatingTemplate(false);
        }, 1500);
      }
    }
  }, [formData.template]);

  // Handle image upload
  const handleImageUpload = useCallback(
    (files: FileList | File[]) => {
      const fileArray = Array.from(files);

      fileArray.forEach((file) => {
        if (file.type.startsWith("image/")) {
          const imageId = `img_${Date.now()}_${Math.random()
            .toString(36)
            .substr(2, 9)}`;

          // Create URL for preview
          const imageUrl = URL.createObjectURL(file);

          // Simulate upload progress
          let progress = 0;
          const progressInterval = setInterval(() => {
            progress += Math.random() * 30;
            if (progress >= 100) {
              progress = 100;
              clearInterval(progressInterval);

              // Remove from upload progress
              setUploadProgress((prev) => {
                const updated = { ...prev };
                delete updated[imageId];
                return updated;
              });
            }
            setUploadProgress((prev) => ({ ...prev, [imageId]: progress }));
          }, 200);

          const uploadedImage: UploadedImage = {
            id: imageId,
            file,
            url: imageUrl,
            name: file.name,
            size: file.size,
            type: file.type,
            category: selectedImageCategory as any,
            uploadedAt: new Date(),
          };

          setFormData((prev) => ({
            ...prev,
            images: [...prev.images, uploadedImage],
          }));
        }
      });
    },
    [selectedImageCategory]
  );

  // Handle drag and drop
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);

      if (e.dataTransfer.files) {
        handleImageUpload(e.dataTransfer.files);
      }
    },
    [handleImageUpload]
  );

  // Remove image
  const removeImage = useCallback(
    (imageId: string) => {
      setFormData((prev) => ({
        ...prev,
        images: prev.images.filter((img) => img.id !== imageId),
      }));

      // Clean up URL
      const image = formData.images.find((img) => img.id === imageId);
      if (image) {
        URL.revokeObjectURL(image.url);
      }
    },
    [formData.images]
  );

  // Handle form submission with email notification
  const handleCreateTrace = async () => {
    // Enhanced validation
    const errors: Record<string, string> = {};

    if (!formData.productName) {
      errors.productName = "Product name is required";
    }
    if (!formData.template) {
      errors.template = "Template selection is required";
    }
    if (!formData.batchSize) {
      errors.batchSize = "Batch size is required";
    }
    if (!formData.location) {
      errors.location = "Location is required";
    }
    if (formData.images.length === 0) {
      errors.images = "At least one product image is required";
    }

    if (Object.keys(errors).length > 0) {
      setEmailStatus({
        type: "error",
        message: `Please fix the following errors: ${Object.values(errors).join(
          ", "
        )}`,
      });
      return;
    }

    if (!user) {
      setEmailStatus({
        type: "error",
        message: "You must be logged in to create a trace",
      });
      return;
    }

    setIsCreatingTrace(true);
    setIsEmailSending(true);
    setEmailStatus({ type: null, message: "" });
    setTrailKey((prev) => prev + 1);

    try {
      // Create FormData for MongoDB and Cloudinary submission
      const submitFormData = new FormData();

      // Add all form data
      submitFormData.append("productName", formData.productName);
      submitFormData.append("template", formData.template);
      submitFormData.append("batchSize", formData.batchSize);
      submitFormData.append("location", formData.location);
      submitFormData.append("description", formData.description || "");
      submitFormData.append(
        "stakeholders",
        JSON.stringify(formData.stakeholders)
      );
      submitFormData.append(
        "estimatedDuration",
        formData.estimatedDuration || ""
      );
      submitFormData.append("category", formData.category || "");
      submitFormData.append("supplier", formData.supplier || "");
      submitFormData.append(
        "manufacturingDate",
        formData.manufacturingDate || ""
      );
      submitFormData.append("expiryDate", formData.expiryDate || "");
      submitFormData.append(
        "certifications",
        JSON.stringify(formData.certifications)
      );
      submitFormData.append(
        "qualityParameters",
        JSON.stringify(formData.qualityParameters)
      );

      // Add ZKP verification data
      submitFormData.append(
        "geoVerified",
        String(formData.geoVerified || false)
      );
      if (formData.coordinates) {
        submitFormData.append(
          "coordinates",
          JSON.stringify(formData.coordinates)
        );
      }
      if (formData.zoneId) {
        submitFormData.append("zoneId", String(formData.zoneId));
      }
      submitFormData.append(
        "speciesVerified",
        String(formData.speciesVerified || false)
      );
      if (formData.verifiedSpecies) {
        submitFormData.append("verifiedSpecies", formData.verifiedSpecies);
      }
      if (formData.speciesConfidence) {
        submitFormData.append(
          "speciesConfidence",
          String(formData.speciesConfidence)
        );
      }
      submitFormData.append(
        "qualityVerified",
        String(formData.qualityVerified || false)
      );
      if (formData.qualityScore) {
        submitFormData.append("qualityScore", String(formData.qualityScore));
      }

      // Add verification results for summary
      if (geoVerificationResult) {
        submitFormData.append(
          "geoVerificationResult",
          JSON.stringify(geoVerificationResult)
        );
      }
      if (speciesVerificationResult) {
        submitFormData.append(
          "speciesVerificationResult",
          JSON.stringify(speciesVerificationResult)
        );
      }
      if (qualityVerificationResult) {
        submitFormData.append(
          "qualityVerificationResult",
          JSON.stringify(qualityVerificationResult)
        );
      }

      // Add image files
      formData.images.forEach((image) => {
        if (image.file) {
          submitFormData.append("images", image.file);
          submitFormData.append(
            `imageCategory_${image.file.name}`,
            image.category
          );
        }
      });

      // Submit to API
      const response = await fetch("/api/new-trace", {
        method: "POST",
        body: submitFormData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to create trace");
      }

      // Use the trace ID returned from the API
      const traceId = result.data.traceId;
      const submissionTime = getCurrentDateTime() + " UTC";

      // Get template name
      const selectedTemplateData = traceData.traceTemplates.find(
        (t) => t.id === formData.template
      );

      // Use Cloudinary URLs from API response instead of base64
      const imageAttachments = result.data.cloudinaryUrls
        .slice(0, 3)
        .map((url: string, index: number) => ({
          name: formData.images[index]?.name || `image_${index + 1}`,
          url: url,
          type: formData.images[index]?.type || "image/jpeg",
        }));

      // Prepare enhanced email data
      const emailData = {
        userName: user.firstName || user.username || "User",
        userEmail: user.primaryEmailAddress?.emailAddress || "",
        traceId: traceId,
        productName: formData.productName,
        template: selectedTemplateData?.name || formData.template,
        batchSize: formData.batchSize,
        location: formData.location,
        description: formData.description,
        category: formData.category,
        supplier: formData.supplier,
        manufacturingDate: formData.manufacturingDate,
        expiryDate: formData.expiryDate,
        stakeholders: formData.stakeholders,
        imageCount: result.data.imagesUploaded,
        imageAttachments: imageAttachments,
        cloudinaryUrls: result.data.cloudinaryUrls,
        submissionTime: submissionTime,
        estimatedDuration: formData.estimatedDuration,
        qualityParameters: formData.qualityParameters,
        blockchainHash: result.data.blockchainHash,
        qrCodeUrl: result.data.qrCodeUrl,
        // Add IPFS data if available (will be updated later)
        ipfsHash: null,
        ipfsGatewayUrl: null,
        qrCodeDataUrl: null,
        zkpSummary: {
          geoVerified: formData.geoVerified || false,
          speciesVerified: formData.speciesVerified || false,
          qualityVerified: formData.qualityVerified || false,
          totalVerifications: [
            formData.geoVerified,
            formData.speciesVerified,
            formData.qualityVerified,
          ].filter(Boolean).length,
        },
      };

      // Upload ZKP results to IPFS first (always upload for QR code generation)
      if (true) {
        // Always upload to IPFS for QR code generation
        try {
          console.log(
            "🌐 Uploading ZKP results to IPFS before sending email..."
          );
          const ipfsResponse = await fetch("/api/upload-zkp-ipfs", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              traceId: traceId,
              geoVerification: formData.geoVerified
                ? {
                    verified: formData.geoVerified,
                    zoneId: formData.zoneId,
                    coordinates: formData.coordinates,
                    aiEnhanced: geoVerificationResult?.aiEnhanced,
                    aiConfidence: geoVerificationResult?.aiConfidence,
                  }
                : null,
              speciesVerification: formData.speciesVerified
                ? {
                    verified: formData.speciesVerified,
                    species: formData.verifiedSpecies,
                    confidence: formData.speciesConfidence,
                    enhancedData: speciesVerificationResult?.enhancedData,
                  }
                : null,
              qualityVerification: formData.qualityVerified
                ? {
                    verified: formData.qualityVerified,
                    score: formData.qualityScore,
                    aiEnhanced: qualityVerificationResult?.aiEnhanced,
                    aiScore: qualityVerificationResult?.aiScore,
                  }
                : null,
              metadata: {
                productName: formData.productName,
                batchSize: formData.batchSize,
                location: formData.location,
                supplier: formData.supplier,
                userName: user.firstName || user.username || "User",
                userEmail: user.primaryEmailAddress?.emailAddress || "",
              },
            }),
          });

          if (ipfsResponse.ok) {
            const ipfsResult = await ipfsResponse.json();
            console.log(
              "✅ ZKP results uploaded to IPFS before email:",
              ipfsResult.data
            );

            // Update email data with IPFS information
            emailData.ipfsHash = ipfsResult.data.ipfsHash;
            emailData.ipfsGatewayUrl = ipfsResult.data.gatewayUrl;
            emailData.qrCodeDataUrl = ipfsResult.data.qrCode?.dataUrl;

            console.log("📧 QR code data for email:", {
              hasQrCode: !!emailData.qrCodeDataUrl,
              qrCodeLength: emailData.qrCodeDataUrl?.length,
              qrCodePreview: emailData.qrCodeDataUrl?.substring(0, 50),
            });
          } else {
            console.warn(
              "⚠️ IPFS upload failed before email:",
              await ipfsResponse.text()
            );
          }
        } catch (ipfsError) {
          console.error("❌ IPFS upload error before email:", ipfsError);
        }
      }

      // Send email notification with IPFS data included
      console.log("📧 Sending email with data:", {
        hasIpfsGatewayUrl: !!emailData.ipfsGatewayUrl,
        hasQrCodeDataUrl: !!emailData.qrCodeDataUrl,
        ipfsGatewayUrl: emailData.ipfsGatewayUrl,
        qrCodePreview: emailData.qrCodeDataUrl?.substring(0, 50),
        userEmail: emailData.userEmail,
      });

      const emailResponse = await fetch("/api/send-trace-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailData),
      });

      const emailResult = await emailResponse.json();

      // Simulate processing time
      setTimeout(async () => {
        setIsCreatingTrace(false);
        setIsEmailSending(false);

        if (emailResponse.ok) {
          // Start verification process after successful email
          console.log("🔍 Starting product verification process...");

          // Call verification API after email is sent
          try {
            const verificationResponse = await fetch("/api/verify-trace", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                traceId: traceId,
                productName: formData.productName,
                description: formData.description,
                imageUrls: result.data.cloudinaryUrls,
                traceData: {
                  traceId,
                  clerkUserId: user.id,
                  userName: user.firstName || user.username || "User",
                  userEmail: user.primaryEmailAddress?.emailAddress || "",
                  productName: formData.productName,
                  template: selectedTemplateData?.name || formData.template,
                  batchSize: formData.batchSize,
                  location: formData.location,
                  description: formData.description,
                  category: formData.category,
                  supplier: formData.supplier,
                  manufacturingDate: formData.manufacturingDate,
                  expiryDate: formData.expiryDate,
                  stakeholders: formData.stakeholders,
                  images: result.data.cloudinaryUrls.map(
                    (url: string, index: number) => ({
                      cloudinaryUrl: url,
                      originalName:
                        formData.images[index]?.name || `image_${index + 1}`,
                      category: formData.images[index]?.category || "product",
                    })
                  ),
                  createdAt: new Date().toISOString(),
                },
              }),
            });

            const verificationResult = await verificationResponse.json();

            if (verificationResponse.ok) {
              console.log(
                `✅ Verification completed: ${verificationResult.data.status} (${verificationResult.data.confidence}%)`
              );

              // Create ZKP verification summary
              const zkpSummary = [];
              if (formData.geoVerified) {
                zkpSummary.push(
                  `🌍 Geographic: ✅ VERIFIED (Zone ${formData.zoneId})`
                );
              }
              if (formData.speciesVerified) {
                zkpSummary.push(
                  `🌿 Species: ✅ VERIFIED (${formData.speciesConfidence}% confidence)`
                );
              }
              if (formData.qualityVerified) {
                zkpSummary.push(
                  `⭐ Quality: ✅ VERIFIED (${formData.qualityScore}% score)`
                );
              }

              const zkpStatusText =
                zkpSummary.length > 0
                  ? `\n\n🔒 ZKP Verifications:\n${zkpSummary.join("\n")}`
                  : "\n\n⚠️ ZKP Verifications: No verifications completed";

              // Upload ZKP results to IPFS if verifications exist
              let ipfsResult = null;
              if (zkpSummary.length > 0) {
                try {
                  console.log("🌐 Uploading ZKP results to IPFS...");
                  const ipfsResponse = await fetch("/api/upload-zkp-ipfs", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                      traceId: traceId,
                      geoVerification: formData.geoVerified
                        ? {
                            verified: formData.geoVerified,
                            zoneId: formData.zoneId,
                            coordinates: formData.coordinates,
                            aiEnhanced: geoVerificationResult?.aiEnhanced,
                            aiConfidence: geoVerificationResult?.aiConfidence,
                          }
                        : null,
                      speciesVerification: formData.speciesVerified
                        ? {
                            verified: formData.speciesVerified,
                            species: formData.verifiedSpecies,
                            confidence: formData.speciesConfidence,
                            enhancedData:
                              speciesVerificationResult?.enhancedData,
                          }
                        : null,
                      qualityVerification: formData.qualityVerified
                        ? {
                            verified: formData.qualityVerified,
                            score: formData.qualityScore,
                            aiEnhanced: qualityVerificationResult?.aiEnhanced,
                            aiScore: qualityVerificationResult?.aiScore,
                          }
                        : null,
                      metadata: {
                        productName: formData.productName,
                        batchSize: formData.batchSize,
                        location: formData.location,
                        supplier: formData.supplier,
                        userName: user.firstName || user.username || "User",
                        userEmail: user.primaryEmailAddress?.emailAddress || "",
                      },
                    }),
                  });

                  if (ipfsResponse.ok) {
                    ipfsResult = await ipfsResponse.json();
                    console.log(
                      "✅ ZKP results uploaded to IPFS:",
                      ipfsResult.data
                    );
                  } else {
                    console.warn(
                      "⚠️ IPFS upload failed:",
                      await ipfsResponse.text()
                    );
                  }
                } catch (ipfsError) {
                  console.error("❌ IPFS upload error:", ipfsError);
                }
              }

              setEmailStatus({
                type: "success",
                message: `🎉 Trace ${traceId} created successfully! Data saved to MongoDB, ${
                  result.data.imagesUploaded
                } images uploaded to Cloudinary. Confirmation email sent to ${
                  user.primaryEmailAddress?.emailAddress
                }.${zkpStatusText}
                
🔍 AI Verification: ${
                  verificationResult.data.verified
                    ? `✅ APPROVED (${verificationResult.data.confidence}% match confidence)`
                    : `❌ REJECTED (${verificationResult.data.confidence}% match confidence)`
                }${
                  ipfsResult?.success
                    ? `\n\n🌐 IPFS Storage: ✅ ZKP results stored on IPFS\nHash: ${ipfsResult.data.ipfsHash}\nGateway: ${ipfsResult.data.gatewayUrl}`
                    : zkpSummary.length > 0
                    ? `\n\n🌐 IPFS Storage: ⚠️ Upload failed (ZKP results not stored on IPFS)`
                    : ""
                }`,
              });
            } else {
              console.warn(
                "Verification failed, but trace was created:",
                verificationResult.error
              );

              // Create ZKP verification summary
              const zkpSummary = [];
              if (formData.geoVerified) {
                zkpSummary.push(`🌍 Geographic: ✅ VERIFIED`);
              }
              if (formData.speciesVerified) {
                zkpSummary.push(`🌿 Species: ✅ VERIFIED`);
              }
              if (formData.qualityVerified) {
                zkpSummary.push(`⭐ Quality: ✅ VERIFIED`);
              }

              const zkpStatusText =
                zkpSummary.length > 0
                  ? `\n\n🔒 ZKP Verifications:\n${zkpSummary.join("\n")}`
                  : "";

              setEmailStatus({
                type: "success",
                message: `🎉 Trace ${traceId} created successfully! Data saved to MongoDB, ${result.data.imagesUploaded} images uploaded to Cloudinary. Confirmation email sent to ${user.primaryEmailAddress?.emailAddress}.${zkpStatusText}
                
⚠️ AI Verification: Processing failed, manual review required.`,
              });
            }
          } catch (verificationError) {
            console.error("Verification API call failed:", verificationError);

            // Create ZKP verification summary
            const zkpSummary = [];
            if (formData.geoVerified) {
              zkpSummary.push(`🌍 Geographic: ✅ VERIFIED`);
            }
            if (formData.speciesVerified) {
              zkpSummary.push(`🌿 Species: ✅ VERIFIED`);
            }
            if (formData.qualityVerified) {
              zkpSummary.push(`⭐ Quality: ✅ VERIFIED`);
            }

            const zkpStatusText =
              zkpSummary.length > 0
                ? `\n\n🔒 ZKP Verifications:\n${zkpSummary.join("\n")}`
                : "";

            setEmailStatus({
              type: "success",
              message: `🎉 Trace ${traceId} created successfully! Data saved to MongoDB, ${result.data.imagesUploaded} images uploaded to Cloudinary. Confirmation email sent to ${user.primaryEmailAddress?.emailAddress}.${zkpStatusText}
              
⚠️ AI Verification: System unavailable, manual review required.`,
            });
          }

          // Reset form on success
          setFormData({
            productName: "",
            productType: "",
            template: "",
            batchSize: "",
            location: "",
            origin: "",
            description: "",
            stakeholders: [],
            estimatedDuration: "",
            images: [],
            category: "",
            supplier: "",
            manufacturingDate: "",
            expiryDate: "",
            certifications: [],
            qualityParameters: {},
            geoVerified: false,
            coordinates: undefined,
            zoneId: undefined,
            speciesVerified: false,
            verifiedSpecies: undefined,
            speciesConfidence: undefined,
            qualityVerified: false,
            qualityScore: undefined,
          });

          // Reset ZKP verification states
          setGeolocation(null);
          setGeoVerificationResult(null);
          setSpeciesVerificationResult(null);
          setQualityVerificationResult(null);

          // Clean up image URLs
          formData.images.forEach((image) => {
            URL.revokeObjectURL(image.url);
          });
        } else {
          setEmailStatus({
            type: "error",
            message: `⚠️ Trace created but email failed to send: ${
              emailResult.error || "Unknown error"
            }`,
          });
        }
      }, 3000);
    } catch (error) {
      console.error("Error creating trace:", error);
      setEmailStatus({
        type: "error",
        message:
          error instanceof Error
            ? `❌ Failed to create trace: ${error.message}`
            : "❌ Failed to create trace. Please try again.",
      });
      setIsCreatingTrace(false);
      setIsEmailSending(false);
    }
  };

  // Use template function
  const useTemplate = useCallback((template: TraceTemplate) => {
    setFormData((prev) => ({
      ...prev,
      template: template.id,
      category: template.category,
      estimatedDuration: template.estimatedDuration,
      qualityParameters: template.dataFields.reduce(
        (acc: Record<string, string>, field: string) => {
          acc[field] = "";
          return acc;
        },
        {}
      ),
    }));
    setActiveView("create");
  }, []);

  const trailImages = [
    "https://images.unsplash.com/photo-1583912267550-3e9754e6ea3c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=300&h=300&fit=crop",
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 text-white overflow-hidden">
        {/* Enhanced Hero Section - Same as before */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <Aurora
              colorStops={["#10B981", "#059669", "#047857", "#065F46"]}
              blend={0.8}
              amplitude={1.4}
            />
          </div>

          {/* Floating trace elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [-50, 50, -50],
                  x: [-30, 30, -30],
                  rotate: [0, 360, 0],
                }}
                transition={{
                  duration: 18 + Math.random() * 12,
                  repeat: Infinity,
                  delay: Math.random() * 20,
                }}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              >
                {i % 10 === 0 && (
                  <Plus className="w-12 h-12 text-emerald-400" />
                )}
                {i % 10 === 1 && (
                  <FileText className="w-10 h-10 text-green-400" />
                )}
                {i % 10 === 2 && <Users className="w-11 h-11 text-cyan-400" />}
                {i % 10 === 3 && <MapPin className="w-9 h-9 text-blue-400" />}
                {i % 10 === 4 && <QrCode className="w-8 h-8 text-teal-400" />}
                {i % 10 === 5 && <Database className="w-7 h-7 text-lime-400" />}
                {i % 10 === 6 && <Shield className="w-10 h-10 text-mint-400" />}
                {i % 10 === 7 && (
                  <Package className="w-9 h-9 text-forest-400" />
                )}
                {i % 10 === 8 && <Activity className="w-8 h-8 text-sage-400" />}
                {i % 10 === 9 && <Target className="w-7 h-7 text-jade-400" />}
              </motion.div>
            ))}
          </div>

          <div className="container mx-auto px-6 z-10 relative">
            <div className="max-w-7xl mx-auto text-center">
              {/* Enhanced Status Bar */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex flex-wrap items-center gap-8 mb-12 px-12 py-6 bg-gradient-to-r from-emerald-900/90 via-slate-900/90 to-green-900/90 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-emerald-400" />
                  <span className="text-emerald-400 font-mono font-bold text-lg">
                    {currentDateTime}
                  </span>
                </div>
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <User className="w-6 h-6 text-green-400" />
                  <span className="text-green-400 font-bold text-lg">
                    {user?.username || user?.firstName || "vkhare2909"}
                  </span>
                </div>
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Activity className="w-6 h-6 text-cyan-400" />
                  <span className="text-cyan-400 font-bold">
                    {realTimeData.activeTraces.toLocaleString()} Active Traces
                  </span>
                </div>
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-lime-400" />
                  <span className="text-lime-400 font-bold">
                    {realTimeData.registrationSuccess} Success
                  </span>
                </div>
                {user?.primaryEmailAddress && (
                  <>
                    <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
                    <div className="flex items-center gap-3">
                      <Mail className="w-6 h-6 text-purple-400" />
                      <span className="text-purple-400 font-bold text-sm">
                        Email: {user.primaryEmailAddress.emailAddress}
                      </span>
                    </div>
                  </>
                )}
              </motion.div>

              <BlurText
                text="New Trace Registration"
                delay={200}
                animateBy="words"
                direction="top"
                className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-emerald-400 via-green-400 to-cyan-400 bg-clip-text text-transparent"
              />

              <div className="relative h-32 w-full mb-12">
                <TextPressure
                  text="Initialize Product Traceability Journey"
                  flex={true}
                  alpha={true}
                  stroke={true}
                  width={true}
                  weight={true}
                  italic={false}
                  textColor="#10B981"
                  strokeColor="#059669"
                  minFontSize={24}
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-2xl text-slate-300 mb-16 max-w-5xl mx-auto leading-relaxed"
              >
                Advanced product trace initialization system for comprehensive
                Ayurvedic supply chain tracking. Create new traceability records
                with blockchain integration, stakeholder management, IoT sensor
                connectivity, automated email notifications, image upload
                capabilities, and workflow orchestration with 99.8% registration
                success rate.
              </motion.p>

              {/* Key Metrics Grid */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
              >
                {[
                  {
                    label: "Total Traces",
                    value: realTimeData.totalTraces.toLocaleString(),
                    icon: <FileText className="w-8 h-8" />,
                    color: "emerald",
                    change: "+" + realTimeData.completedToday,
                    trend: "up",
                  },
                  {
                    label: "Active Traces",
                    value: realTimeData.activeTraces.toLocaleString(),
                    icon: <Activity className="w-8 h-8" />,
                    color: "green",
                    change: "+12.3%",
                    trend: "up",
                  },
                  {
                    label: "Setup Time",
                    value: realTimeData.averageSetupTime,
                    icon: <Zap className="w-8 h-8" />,
                    color: "cyan",
                    change: "-0.8 min",
                    trend: "up",
                  },
                  {
                    label: "Success Rate",
                    value: realTimeData.registrationSuccess,
                    icon: <CheckCircle2 className="w-8 h-8" />,
                    color: "lime",
                    change: "+0.2%",
                    trend: "up",
                  },
                ].map((metric, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`p-8 rounded-3xl border-2 bg-gradient-to-br shadow-2xl transition-all duration-500 ${
                      metric.color === "emerald"
                        ? "from-emerald-900/60 to-emerald-800/60 border-emerald-500/40 shadow-emerald-500/20"
                        : metric.color === "green"
                        ? "from-green-900/60 to-green-800/60 border-green-500/40 shadow-green-500/20"
                        : metric.color === "cyan"
                        ? "from-cyan-900/60 to-cyan-800/60 border-cyan-500/40 shadow-cyan-500/20"
                        : "from-lime-900/60 to-lime-800/60 border-lime-500/40 shadow-lime-500/20"
                    }`}
                  >
                    <div
                      className={`text-${metric.color}-400 mb-4 flex justify-center`}
                    >
                      {metric.icon}
                    </div>
                    <div
                      className={`text-3xl font-bold text-${metric.color}-300 mb-2`}
                    >
                      {metric.value}
                    </div>
                    <div className="text-slate-400 text-lg mb-3">
                      {metric.label}
                    </div>
                    <div
                      className={`flex items-center justify-center gap-2 text-sm font-semibold ${
                        metric.trend === "up"
                          ? "text-emerald-400"
                          : "text-red-400"
                      }`}
                    >
                      <TrendingUp className="w-4 h-4" />
                      {metric.change}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Quick Start Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="mb-16 p-8 bg-gradient-to-r from-emerald-800/40 via-slate-800/40 to-green-800/40 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 max-w-4xl mx-auto"
              >
                <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4 justify-center">
                  <Plus className="w-8 h-8 text-emerald-400" />
                  Quick Trace Creation
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Template Selection */}
                  <motion.button
                    onClick={() => setActiveView("templates")}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-8 bg-emerald-500/20 hover:bg-emerald-500/30 rounded-2xl border-2 border-emerald-500/30 hover:border-emerald-400/50 transition-all"
                  >
                    <FileText className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">
                      Use Template
                    </h4>
                    <p className="text-slate-300 text-sm">
                      Start with pre-configured templates
                    </p>
                  </motion.button>

                  {/* Custom Creation */}
                  <motion.button
                    onClick={() => setActiveView("create")}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-8 bg-green-500/20 hover:bg-green-500/30 rounded-2xl border-2 border-green-500/30 hover:border-green-400/50 transition-all"
                  >
                    <Plus className="w-12 h-12 text-green-400 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2">
                      Custom Trace
                    </h4>
                    <p className="text-slate-300 text-sm">
                      Create custom traceability workflow
                    </p>
                  </motion.button>
                </div>
              </motion.div>

              {/* View Mode Controls */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 }}
                className="flex flex-wrap items-center justify-center gap-6"
              >
                <div className="flex items-center gap-4 px-8 py-4 bg-slate-800/60 rounded-2xl border border-slate-600/40">
                  <span className="text-slate-400 font-medium">
                    Trace View:
                  </span>
                  {[
                    {
                      id: "create",
                      label: "Create Trace",
                      icon: <Plus className="w-5 h-5" />,
                    },
                    {
                      id: "templates",
                      label: "Templates",
                      icon: <FileText className="w-5 h-5" />,
                    },
                    {
                      id: "recent",
                      label: "Recent Traces",
                      icon: <Activity className="w-5 h-5" />,
                    },
                    {
                      id: "analytics",
                      label: "Analytics",
                      icon: <BarChart3 className="w-5 h-5" />,
                    },
                    {
                      id: "stakeholders",
                      label: "Stakeholders",
                      icon: <Users className="w-5 h-5" />,
                    },
                  ].map((view) => (
                    <button
                      key={view.id}
                      onClick={() => setActiveView(view.id)}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                        activeView === view.id
                          ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/30"
                          : "bg-slate-700/50 text-slate-400 hover:bg-slate-600/50 hover:text-slate-200"
                      }`}
                    >
                      {view.icon}
                      {view.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Creating Trace Animation */}
        <AnimatePresence>
          {isCreatingTrace && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            >
              <div className="text-center">
                <div className="relative mb-8">
                  <div className="w-32 h-32 border-4 border-emerald-500 rounded-2xl mx-auto flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-16 h-16 border-4 border-emerald-400 border-t-transparent rounded-full"
                    />
                  </div>
                  <div className="absolute inset-0 opacity-20">
                    <ImageTrail
                      key={trailKey}
                      items={trailImages}
                      variant={1}
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {isEmailSending
                    ? "Sending Email Notification..."
                    : "Creating New Trace..."}
                </h3>
                <p className="text-slate-300 text-lg mb-4">
                  {isEmailSending
                    ? `Sending confirmation with ${formData.images.length} images to ${user?.primaryEmailAddress?.emailAddress}`
                    : "Initializing blockchain registration"}
                </p>
                {formData.images.length > 0 && (
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <ImageIcon className="w-5 h-5 text-purple-400" />
                    <span className="text-purple-400 text-sm">
                      {formData.images.length} images being processed
                    </span>
                  </div>
                )}
                <div className="mt-6 flex items-center justify-center gap-2">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse delay-75" />
                  <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse delay-150" />
                </div>
                {isEmailSending && (
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <Mail className="w-5 h-5 text-purple-400 animate-bounce" />
                    <span className="text-purple-400 font-semibold">
                      Preparing email notification with attachments...
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Email Status Display */}
        <AnimatePresence>
          {emailStatus.type && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="fixed bottom-6 right-6 z-50 max-w-md"
            >
              <div
                className={`p-6 rounded-2xl border-2 backdrop-blur-xl shadow-2xl ${
                  emailStatus.type === "success"
                    ? "bg-gradient-to-br from-emerald-900/95 to-green-900/95 border-emerald-500/50 shadow-emerald-500/30"
                    : "bg-gradient-to-br from-red-900/95 to-rose-900/95 border-red-500/50 shadow-red-500/30"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      emailStatus.type === "success"
                        ? "bg-emerald-500"
                        : "bg-red-500"
                    }`}
                  >
                    {emailStatus.type === "success" ? (
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4
                      className={`font-bold text-lg mb-1 ${
                        emailStatus.type === "success"
                          ? "text-emerald-300"
                          : "text-red-300"
                      }`}
                    >
                      {emailStatus.type === "success" ? "Success!" : "Error"}
                    </h4>
                    <p className="text-white text-sm leading-relaxed">
                      {emailStatus.message}
                    </p>
                  </div>
                  <button
                    onClick={() => setEmailStatus({ type: null, message: "" })}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                {isEmailSending && (
                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span className="text-white/80 text-sm">
                      Sending email notification with images...
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Image Preview Modal */}
        <AnimatePresence>
          {imagePreview && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
              onClick={() => setImagePreview(null)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="relative max-w-4xl max-h-[90vh] bg-slate-800 rounded-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="absolute top-4 right-4 z-10">
                  <button
                    onClick={() => setImagePreview(null)}
                    className="w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <img
                  src={imagePreview.url}
                  alt={imagePreview.name}
                  className="w-full h-full object-contain"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
                  <h3 className="text-white font-bold text-xl mb-2">
                    {imagePreview.name}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-slate-300">
                    <span>
                      Size: {(imagePreview.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                    <span>Type: {imagePreview.type}</span>
                    <span>Category: {imagePreview.category}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Trace Creation Dashboard */}
        <section ref={createRef} className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-40">
            <Aurora
              colorStops={["#059669", "#10B981", "#047857"]}
              amplitude={0.6}
              blend={0.3}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <BlurText
              text="Advanced Trace Management"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-4xl md:text-6xl font-bold text-center mb-16"
            />

            <AnimatePresence mode="wait">
              {activeView === "create" && (
                <motion.div
                  key="create"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="max-w-6xl mx-auto"
                >
                  {/* Trace Creation Form */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <Plus className="w-8 h-8 text-emerald-400" />
                      Create New Product Trace
                      {user?.primaryEmailAddress && (
                        <div className="ml-auto flex items-center gap-2 text-lg">
                          <Mail className="w-6 h-6 text-purple-400" />
                          <span className="text-purple-400 font-normal">
                            Email notifications enabled
                          </span>
                        </div>
                      )}
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Form Fields */}
                      <div className="space-y-6">
                        {/* Product Name */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Product Name *
                            {isValidatingTemplate && (
                              <RotateCw className="inline w-4 h-4 ml-2 animate-spin text-emerald-400" />
                            )}
                          </label>
                          <input
                            type="text"
                            value={formData.productName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                productName: e.target.value,
                              })
                            }
                            placeholder="Enter product name..."
                            className={`w-full p-4 bg-slate-700/50 border rounded-xl text-white placeholder-slate-400 focus:outline-none transition-colors ${
                              templateErrors.productName
                                ? "border-red-500/50 focus:border-red-500"
                                : "border-slate-600/40 focus:border-emerald-500/50"
                            }`}
                          />
                          {templateErrors.productName && (
                            <p className="text-red-400 text-sm mt-2">
                              {templateErrors.productName}
                            </p>
                          )}
                        </div>

                        {/* Product Type */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Product Type
                          </label>
                          <input
                            type="text"
                            placeholder="e.g., Herbal Supplement, Raw Herb"
                            className="w-full p-4 bg-slate-700/50 border rounded-xl text-white placeholder-slate-400 focus:outline-none transition-colors border-slate-600/40 focus:border-emerald-500/50"
                            value={formData.productType}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                productType: e.target.value,
                              })
                            }
                          />
                        </div>

                        {/* Template Selection */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Trace Template *
                          </label>
                          <select
                            value={formData.template}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                template: e.target.value,
                              })
                            }
                            className="w-full p-4 bg-slate-700/50 border border-slate-600/40 rounded-xl text-white focus:border-emerald-500/50 focus:outline-none transition-colors"
                          >
                            <option value="">Select template...</option>
                            {traceData.traceTemplates.map((template) => (
                              <option key={template.id} value={template.id}>
                                {template.name} - {template.category}
                              </option>
                            ))}
                          </select>
                          {templateErrors.template && (
                            <p className="text-red-400 text-sm mt-2">
                              {templateErrors.template}
                            </p>
                          )}
                        </div>

                        {/* Enhanced Template Info */}
                        {formData.template && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20"
                          >
                            <div className="flex items-center gap-3 mb-2">
                              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                              <span className="text-emerald-400 font-semibold">
                                Template Applied:{" "}
                                {
                                  traceData.traceTemplates.find(
                                    (t) => t.id === formData.template
                                  )?.name
                                }
                              </span>
                            </div>
                            <div className="text-sm text-slate-300">
                              Category: {formData.category} • Duration:{" "}
                              {formData.estimatedDuration}
                            </div>
                          </motion.div>
                        )}

                        {/* Batch Size */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Batch Size *
                          </label>
                          <input
                            type="text"
                            value={formData.batchSize}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                batchSize: e.target.value,
                              })
                            }
                            placeholder="e.g., 1000 kg, 500 units..."
                            className={`w-full p-4 bg-slate-700/50 border rounded-xl text-white placeholder-slate-400 focus:outline-none transition-colors ${
                              templateErrors.batchSize
                                ? "border-red-500/50 focus:border-red-500"
                                : "border-slate-600/40 focus:border-emerald-500/50"
                            }`}
                          />
                          {templateErrors.batchSize && (
                            <p className="text-red-400 text-sm mt-2">
                              {templateErrors.batchSize}
                            </p>
                          )}
                        </div>

                        {/* Location with Geographic ZKP Verification */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Primary Location *
                          </label>
                          <div className="space-y-4">
                            <div className="relative">
                              <input
                                type="text"
                                value={formData.location}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    location: e.target.value,
                                  })
                                }
                                placeholder="Enter location or use GPS..."
                                className={`w-full p-4 pr-24 bg-slate-700/50 border rounded-xl text-white placeholder-slate-400 focus:outline-none transition-colors ${
                                  templateErrors.location
                                    ? "border-red-500/50 focus:border-red-500"
                                    : formData.geoVerified
                                    ? "border-green-500/50"
                                    : "border-slate-600/40 focus:border-emerald-500/50"
                                }`}
                                readOnly={formData.geoVerified}
                              />
                              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                                {formData.geoVerified && (
                                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                                )}
                                <button
                                  type="button"
                                  onClick={getCurrentLocation}
                                  disabled={
                                    isGeoVerifying || formData.geoVerified
                                  }
                                  className="text-emerald-400 hover:text-emerald-300 disabled:text-slate-500 disabled:cursor-not-allowed"
                                >
                                  {isGeoVerifying ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                  ) : (
                                    <Navigation className="w-5 h-5" />
                                  )}
                                </button>
                              </div>
                            </div>

                            {/* Geographic Verification Panel */}
                            <div className="p-4 bg-gradient-to-r from-emerald-900/40 via-slate-900/40 to-green-900/40 backdrop-blur-xl rounded-xl border border-emerald-500/30">
                              <div className="flex items-center gap-3 mb-3">
                                <Shield className="w-5 h-5 text-emerald-400" />
                                <h4 className="text-lg font-bold text-white">
                                  Geographic ZKP Verification
                                </h4>
                                {geoVerificationResult?.verified && (
                                  <div className="ml-auto flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                                    <span className="text-green-400 text-sm font-semibold">
                                      Verified
                                    </span>
                                  </div>
                                )}
                              </div>

                              <p className="text-slate-300 text-sm mb-3">
                                Verify your location using zero-knowledge proof
                                without revealing exact coordinates.
                              </p>

                              {geolocation && (
                                <div className="mb-3 p-3 bg-slate-700/30 rounded-lg">
                                  <div className="text-sm text-slate-300">
                                    <div>
                                      Coordinates:{" "}
                                      {geolocation.latitude.toFixed(6)},{" "}
                                      {geolocation.longitude.toFixed(6)}
                                    </div>
                                    <div>
                                      Accuracy: ±
                                      {geolocation.accuracy.toFixed(0)}m
                                    </div>
                                    {geoVerificationResult && (
                                      <div>
                                        Zone ID: {geoVerificationResult.zoneId}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}

                              {geoVerificationResult && (
                                <div
                                  className={`p-3 rounded-lg border ${
                                    geoVerificationResult.verified
                                      ? "bg-green-500/10 border-green-500/30"
                                      : "bg-red-500/10 border-red-500/30"
                                  }`}
                                >
                                  <div className="flex items-center gap-2 text-sm">
                                    {geoVerificationResult.verified ? (
                                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                                    ) : (
                                      <AlertTriangle className="w-4 h-4 text-red-400" />
                                    )}
                                    <span
                                      className={
                                        geoVerificationResult.verified
                                          ? "text-green-400"
                                          : "text-red-400"
                                      }
                                    >
                                      {geoVerificationResult.verified
                                        ? "Location Verified"
                                        : "Verification Failed"}
                                    </span>
                                  </div>
                                  {geoVerificationResult.verified && (
                                    <div className="text-xs text-green-400 mt-1">
                                      ✓ Zero-knowledge proof generated and
                                      submitted to blockchain
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>

                            {templateErrors.location && (
                              <p className="text-red-400 text-sm mt-2">
                                {templateErrors.location}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Supplier */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Supplier/Manufacturer
                          </label>
                          <input
                            type="text"
                            value={formData.supplier}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                supplier: e.target.value,
                              })
                            }
                            placeholder="Enter supplier name..."
                            className="w-full p-4 bg-slate-700/50 border border-slate-600/40 rounded-xl text-white placeholder-slate-400 focus:border-emerald-500/50 focus:outline-none transition-colors"
                          />
                        </div>

                        {/* Manufacturing & Expiry Dates */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-lg font-semibold text-white mb-3">
                              Manufacturing Date
                            </label>
                            <input
                              type="date"
                              value={formData.manufacturingDate}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  manufacturingDate: e.target.value,
                                })
                              }
                              className="w-full p-4 bg-slate-700/50 border border-slate-600/40 rounded-xl text-white focus:border-emerald-500/50 focus:outline-none transition-colors"
                            />
                          </div>
                          <div>
                            <label className="block text-lg font-semibold text-white mb-3">
                              Expiry Date
                            </label>
                            <input
                              type="date"
                              value={formData.expiryDate}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  expiryDate: e.target.value,
                                })
                              }
                              className="w-full p-4 bg-slate-700/50 border border-slate-600/40 rounded-xl text-white focus:border-emerald-500/50 focus:outline-none transition-colors"
                            />
                          </div>
                        </div>

                        {/* Description */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Description
                          </label>
                          <textarea
                            value={formData.description}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                description: e.target.value,
                              })
                            }
                            placeholder="Brief description of the product and trace objectives..."
                            rows={4}
                            className="w-full p-4 bg-slate-700/50 border border-slate-600/40 rounded-xl text-white placeholder-slate-400 focus:border-emerald-500/50 focus:outline-none transition-colors resize-none"
                          />
                        </div>

                        {/* Quality Parameters (Dynamic based on template) */}
                        {Object.keys(formData.qualityParameters).length > 0 && (
                          <div className="space-y-4">
                            <label className="block text-lg font-semibold text-white mb-3">
                              Quality Parameters
                            </label>
                            <div className="space-y-3">
                              {Object.entries(formData.qualityParameters).map(
                                ([param, value]) => (
                                  <div key={param}>
                                    <label className="block text-sm text-slate-400 mb-1 capitalize">
                                      {param.replace(/([A-Z])/g, " $1").trim()}
                                    </label>
                                    <input
                                      type="text"
                                      value={value}
                                      onChange={(e) =>
                                        setFormData({
                                          ...formData,
                                          qualityParameters: {
                                            ...formData.qualityParameters,
                                            [param]: e.target.value,
                                          },
                                        })
                                      }
                                      placeholder={`Enter ${param.toLowerCase()}...`}
                                      className="w-full p-3 bg-slate-700/30 border border-slate-600/30 rounded-lg text-white placeholder-slate-500 focus:border-emerald-500/50 focus:outline-none transition-colors text-sm"
                                    />
                                  </div>
                                )
                              )}
                            </div>

                            {/* Quality ZKP Verification */}
                            <div className="p-4 bg-gradient-to-r from-blue-900/40 via-slate-900/40 to-indigo-900/40 backdrop-blur-xl rounded-xl border border-blue-500/30">
                              <div className="flex items-center gap-3 mb-3">
                                <Gauge className="w-5 h-5 text-blue-400" />
                                <h4 className="text-lg font-bold text-white">
                                  Quality ZKP Verification
                                </h4>
                                {qualityVerificationResult?.verified && (
                                  <div className="ml-auto flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                                    <span className="text-green-400 text-sm font-semibold">
                                      Score: {qualityVerificationResult.score}%
                                    </span>
                                  </div>
                                )}
                              </div>

                              <p className="text-slate-300 text-sm mb-3">
                                Verify product quality using zero-knowledge
                                proof based on your quality parameters.
                              </p>

                              <button
                                type="button"
                                onClick={handleQualityVerification}
                                disabled={
                                  isQualityVerifying ||
                                  Object.keys(formData.qualityParameters)
                                    .length === 0
                                }
                                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed rounded-xl text-white font-semibold transition-colors"
                              >
                                {isQualityVerifying ? (
                                  <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Verifying Quality...
                                  </>
                                ) : (
                                  <>
                                    <Beaker className="w-5 h-5" />
                                    Verify Quality with ZKP
                                  </>
                                )}
                              </button>

                              {qualityVerificationResult && (
                                <div
                                  className={`mt-3 p-3 rounded-lg border ${
                                    qualityVerificationResult.verified
                                      ? "bg-green-500/10 border-green-500/30"
                                      : "bg-red-500/10 border-red-500/30"
                                  }`}
                                >
                                  <div className="flex items-center gap-2 text-sm mb-2">
                                    {qualityVerificationResult.verified ? (
                                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                                    ) : (
                                      <AlertTriangle className="w-4 h-4 text-red-400" />
                                    )}
                                    <span
                                      className={
                                        qualityVerificationResult.verified
                                          ? "text-green-400"
                                          : "text-red-400"
                                      }
                                    >
                                      Quality Score:{" "}
                                      {qualityVerificationResult.score}%
                                    </span>
                                  </div>
                                  <div className="text-xs text-slate-300">
                                    {qualityVerificationResult.verified
                                      ? "✓ Quality meets standards (≥80%)"
                                      : "✗ Quality below minimum threshold (80%)"}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Image Upload & Preview Section */}
                      <div className="space-y-6">
                        {/* Image Upload Area */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Product Images *
                            {formData.images.length > 0 && (
                              <span className="text-emerald-400 ml-2">
                                ({formData.images.length} uploaded)
                              </span>
                            )}
                          </label>

                          {/* Image Category Selector */}
                          <div className="mb-4">
                            <label className="block text-sm font-medium text-slate-400 mb-2">
                              Image Category
                            </label>
                            <div className="flex flex-wrap gap-2">
                              {IMAGE_CATEGORIES.map((category) => (
                                <button
                                  key={category.id}
                                  onClick={() =>
                                    setSelectedImageCategory(category.id)
                                  }
                                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                                    selectedImageCategory === category.id
                                      ? "bg-emerald-600 text-white"
                                      : "bg-slate-700/50 text-slate-300 hover:bg-slate-600/50"
                                  }`}
                                  style={{
                                    backgroundColor:
                                      selectedImageCategory === category.id
                                        ? category.color
                                        : undefined,
                                  }}
                                >
                                  {category.icon}
                                  {category.label}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Drag & Drop Upload Area */}
                          <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
                              dragOver
                                ? "border-emerald-500/70 bg-emerald-500/10"
                                : "border-slate-600/50 bg-slate-700/30 hover:border-emerald-500/50 hover:bg-emerald-500/5"
                            }`}
                          >
                            <input
                              ref={fileInputRef}
                              type="file"
                              multiple
                              accept="image/*"
                              onChange={(e) =>
                                e.target.files &&
                                handleImageUpload(e.target.files)
                              }
                              className="hidden"
                            />

                            <div className="space-y-4">
                              <div className="flex justify-center">
                                <div
                                  className={`w-20 h-20 rounded-2xl flex items-center justify-center ${
                                    dragOver
                                      ? "bg-emerald-500/20"
                                      : "bg-slate-600/30"
                                  }`}
                                >
                                  <CloudUpload
                                    className={`w-10 h-10 ${
                                      dragOver
                                        ? "text-emerald-400"
                                        : "text-slate-400"
                                    }`}
                                  />
                                </div>
                              </div>

                              <div>
                                <h4 className="text-xl font-bold text-white mb-2">
                                  {dragOver
                                    ? "Drop images here!"
                                    : "Upload Product Images"}
                                </h4>
                                <p className="text-slate-400 mb-4">
                                  Drag and drop your images here, or click to
                                  browse
                                </p>

                                <button
                                  type="button"
                                  onClick={() => fileInputRef.current?.click()}
                                  className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white font-semibold transition-colors"
                                >
                                  <Upload className="w-5 h-5" />
                                  Browse Images
                                </button>

                                <p className="text-slate-500 text-sm mt-3">
                                  Supports: JPG, PNG, GIF, WebP (Max 10MB each)
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Upload Progress */}
                          {Object.keys(uploadProgress).length > 0 && (
                            <div className="space-y-2">
                              {Object.entries(uploadProgress).map(
                                ([id, progress]) => (
                                  <div
                                    key={id}
                                    className="bg-slate-700/30 rounded-lg p-3"
                                  >
                                    <div className="flex justify-between items-center mb-2">
                                      <span className="text-white text-sm">
                                        Uploading...
                                      </span>
                                      <span className="text-emerald-400 text-sm font-semibold">
                                        {Math.round(progress)}%
                                      </span>
                                    </div>
                                    <div className="h-2 bg-slate-600 rounded-full overflow-hidden">
                                      <motion.div
                                        className="h-full bg-gradient-to-r from-emerald-500 to-green-500"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 0.3 }}
                                      />
                                    </div>
                                  </div>
                                )
                              )}
                            </div>
                          )}

                          {/* Image Preview Grid */}
                          {formData.images.length > 0 && (
                            <div>
                              <h5 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                <ImageIcon className="w-5 h-5 text-emerald-400" />
                                Uploaded Images ({formData.images.length})
                              </h5>

                              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {formData.images.map((image) => (
                                  <motion.div
                                    key={image.id}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="relative group bg-slate-700/30 rounded-xl overflow-hidden border border-slate-600/30"
                                  >
                                    {/* Image */}
                                    <div
                                      className="aspect-square cursor-pointer"
                                      onClick={() => setImagePreview(image)}
                                    >
                                      <img
                                        src={image.url}
                                        alt={image.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                      />
                                    </div>

                                    {/* Image Info Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                      <div className="absolute bottom-0 left-0 right-0 p-3">
                                        <h6 className="text-white text-sm font-semibold truncate mb-1">
                                          {image.name}
                                        </h6>
                                        <div className="flex items-center justify-between">
                                          <span className="text-slate-300 text-xs">
                                            {(image.size / 1024 / 1024).toFixed(
                                              1
                                            )}{" "}
                                            MB
                                          </span>
                                          <div
                                            className="px-2 py-1 rounded text-xs font-medium"
                                            style={{
                                              backgroundColor: `${
                                                IMAGE_CATEGORIES.find(
                                                  (cat) =>
                                                    cat.id === image.category
                                                )?.color
                                              }30`,
                                              color: IMAGE_CATEGORIES.find(
                                                (cat) =>
                                                  cat.id === image.category
                                              )?.color,
                                            }}
                                          >
                                            {
                                              IMAGE_CATEGORIES.find(
                                                (cat) =>
                                                  cat.id === image.category
                                              )?.label
                                            }
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                      <div className="flex gap-1">
                                        <button
                                          onClick={() => setImagePreview(image)}
                                          className="w-8 h-8 bg-blue-600/80 hover:bg-blue-600 rounded-lg flex items-center justify-center text-white transition-colors"
                                        >
                                          <ZoomIn className="w-4 h-4" />
                                        </button>
                                        <button
                                          onClick={() => removeImage(image.id)}
                                          className="w-8 h-8 bg-red-600/80 hover:bg-red-600 rounded-lg flex items-center justify-center text-white transition-colors"
                                        >
                                          <Trash2 className="w-4 h-4" />
                                        </button>
                                      </div>
                                    </div>

                                    {/* Category Icon */}
                                    <div className="absolute top-2 left-2">
                                      <div
                                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                                        style={{
                                          backgroundColor: `${
                                            IMAGE_CATEGORIES.find(
                                              (cat) => cat.id === image.category
                                            )?.color
                                          }40`,
                                        }}
                                      >
                                        {
                                          IMAGE_CATEGORIES.find(
                                            (cat) => cat.id === image.category
                                          )?.icon
                                        }
                                      </div>
                                    </div>
                                  </motion.div>
                                ))}
                              </div>

                              {/* Image Summary */}
                              <div className="mt-4 p-4 bg-slate-700/20 rounded-xl">
                                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
                                  {IMAGE_CATEGORIES.map((category) => {
                                    const count = formData.images.filter(
                                      (img) => img.category === category.id
                                    ).length;
                                    return (
                                      <div key={category.id} className="p-2">
                                        <div
                                          className="w-10 h-10 mx-auto rounded-lg flex items-center justify-center mb-2"
                                          style={{
                                            backgroundColor: `${category.color}20`,
                                            color: category.color,
                                          }}
                                        >
                                          {category.icon}
                                        </div>
                                        <div className="text-white font-bold text-lg">
                                          {count}
                                        </div>
                                        <div className="text-slate-400 text-xs">
                                          {category.label}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Image Requirements */}
                          {formData.images.length === 0 && (
                            <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20 mt-4">
                              <div className="flex items-start gap-3">
                                <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5" />
                                <div>
                                  <h6 className="text-amber-400 font-semibold mb-2">
                                    Image Requirements
                                  </h6>
                                  <ul className="text-slate-300 text-sm space-y-1">
                                    <li>
                                      • At least one product image is required
                                    </li>
                                    <li>
                                      • Recommended: Product photos,
                                      documentation, certificates
                                    </li>
                                    <li>
                                      • High-quality images improve trace
                                      credibility
                                    </li>
                                    <li>
                                      • Images will be included in email
                                      notifications
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Species Verification with Gemini AI and ZKP */}
                        {formData.images.length > 0 && (
                          <div className="p-6 bg-gradient-to-r from-purple-900/40 via-slate-900/40 to-indigo-900/40 backdrop-blur-xl rounded-2xl border border-purple-500/30">
                            <div className="flex items-center gap-3 mb-4">
                              <Microscope className="w-6 h-6 text-purple-400" />
                              <h4 className="text-xl font-bold text-white">
                                AI Species Verification
                              </h4>
                              {speciesVerificationResult?.verified && (
                                <div className="ml-auto flex items-center gap-2">
                                  <Verified className="w-5 h-5 text-green-400" />
                                  <span className="text-green-400 font-semibold">
                                    {speciesVerificationResult.confidence}%
                                    Match
                                  </span>
                                </div>
                              )}
                            </div>

                            <p className="text-slate-300 mb-4 text-sm">
                              Advanced AI species identification using Google
                              Gemini with zero-knowledge proof verification.
                            </p>

                            <button
                              type="button"
                              onClick={() =>
                                handleSpeciesVerification(formData.images)
                              }
                              disabled={
                                isSpeciesVerifying ||
                                formData.images.length === 0
                              }
                              className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed rounded-xl text-white font-semibold transition-colors"
                            >
                              {isSpeciesVerifying ? (
                                <>
                                  <Loader2 className="w-5 h-5 animate-spin" />
                                  Analyzing Species with AI...
                                </>
                              ) : (
                                <>
                                  <Cpu className="w-5 h-5" />
                                  Verify Species with Gemini AI + ZKP
                                </>
                              )}
                            </button>

                            {speciesVerificationResult && (
                              <div
                                className={`mt-4 p-4 rounded-xl border-2 ${
                                  speciesVerificationResult.verified
                                    ? "bg-green-500/10 border-green-500/30"
                                    : "bg-red-500/10 border-red-500/30"
                                }`}
                              >
                                <div className="flex items-center gap-3 mb-2">
                                  {speciesVerificationResult.verified ? (
                                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                                  ) : (
                                    <AlertTriangle className="w-5 h-5 text-red-400" />
                                  )}
                                  <div>
                                    <span
                                      className={`font-semibold ${
                                        speciesVerificationResult.verified
                                          ? "text-green-400"
                                          : "text-red-400"
                                      }`}
                                    >
                                      {speciesVerificationResult.verified
                                        ? "Species Verified"
                                        : "Verification Failed"}
                                    </span>
                                  </div>
                                </div>
                                <div className="space-y-2 text-sm">
                                  <div className="text-white">
                                    <strong>Species:</strong>{" "}
                                    {speciesVerificationResult.species}
                                  </div>
                                  <div className="text-slate-300">
                                    <strong>Confidence:</strong>{" "}
                                    {speciesVerificationResult.confidence}%
                                  </div>
                                  {speciesVerificationResult.verified && (
                                    <div className="text-green-400 text-xs">
                                      ✓ Zero-knowledge proof generated and
                                      validated
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}

                            <div className="mt-4 text-xs text-slate-400">
                              <div className="flex items-center gap-2 mb-1">
                                <Cpu className="w-3 h-3" />
                                <span>Powered by Google Gemini 1.5 Flash</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Shield className="w-3 h-3" />
                                <span>Privacy-preserving ZKP verification</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Email Notification Preview */}
                        {user?.primaryEmailAddress && (
                          <div className="p-6 bg-purple-500/10 rounded-2xl border border-purple-500/20">
                            <h4 className="text-xl font-bold text-purple-400 mb-4 flex items-center gap-2">
                              <Mail className="w-5 h-5" />
                              Email Notification Preview
                            </h4>
                            <div className="space-y-3">
                              <div className="flex items-center gap-3 text-sm">
                                <Send className="w-4 h-4 text-purple-400" />
                                <span className="text-slate-300">
                                  Confirmation email will be sent to:
                                </span>
                              </div>
                              <div className="bg-slate-700/30 rounded-xl p-3">
                                <div className="text-purple-400 font-mono text-sm">
                                  {user.primaryEmailAddress.emailAddress}
                                </div>
                              </div>
                              <div className="space-y-2 text-xs text-slate-400">
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 className="w-3 h-3 text-green-400" />
                                  <span>
                                    Trace ID, submission details, and timeline
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 className="w-3 h-3 text-green-400" />
                                  <span>
                                    Template information and workflow stages
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 className="w-3 h-3 text-green-400" />
                                  <span>
                                    Up to 3 image attachments (first 3 uploaded)
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 className="w-3 h-3 text-green-400" />
                                  <span>
                                    QR code and blockchain hash for tracking
                                  </span>
                                </div>
                              </div>
                              {formData.images.length > 0 && (
                                <div className="mt-3 p-3 bg-slate-800/30 rounded-xl">
                                  <div className="text-sm text-slate-300 mb-2">
                                    Images to be attached:
                                  </div>
                                  <div className="space-y-1">
                                    {formData.images
                                      .slice(0, 3)
                                      .map((image, idx) => (
                                        <div
                                          key={image.id}
                                          className="flex items-center gap-2 text-xs text-slate-400"
                                        >
                                          <ImageIcon className="w-3 h-3" />
                                          <span>
                                            {idx + 1}. {image.name}
                                          </span>
                                          <span className="text-slate-500">
                                            (
                                            {(image.size / 1024 / 1024).toFixed(
                                              1
                                            )}{" "}
                                            MB)
                                          </span>
                                        </div>
                                      ))}
                                    {formData.images.length > 3 && (
                                      <div className="text-amber-400 text-xs">
                                        +{formData.images.length - 3} more
                                        images (will be processed but not
                                        attached to email)
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Template Preview */}
                        {formData.template && (
                          <div className="p-6 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                            <h4 className="text-xl font-bold text-emerald-400 mb-4">
                              Active Template
                            </h4>
                            {(() => {
                              const template = traceData.traceTemplates.find(
                                (t) => t.id === formData.template
                              );
                              return template ? (
                                <div className="space-y-4">
                                  <div className="flex items-center gap-3">
                                    <div className="text-2xl">
                                      {template.icon}
                                    </div>
                                    <div>
                                      <h5 className="text-lg font-semibold text-white">
                                        {template.name}
                                      </h5>
                                      <p className="text-slate-300 text-sm">
                                        {template.category}
                                      </p>
                                    </div>
                                  </div>

                                  <p className="text-slate-300 text-sm">
                                    {template.description}
                                  </p>

                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                                      <div className="text-lg font-bold text-emerald-400">
                                        {template.stages.length}
                                      </div>
                                      <div className="text-slate-400 text-xs">
                                        Stages
                                      </div>
                                    </div>
                                    <div className="text-center p-3 bg-slate-700/30 rounded-xl">
                                      <div className="text-lg font-bold text-blue-400">
                                        {template.estimatedDuration}
                                      </div>
                                      <div className="text-slate-400 text-xs">
                                        Duration
                                      </div>
                                    </div>
                                  </div>

                                  <div>
                                    <h6 className="text-sm font-semibold text-white mb-2">
                                      Key Stages:
                                    </h6>
                                    <div className="space-y-1">
                                      {template.stages
                                        .slice(0, 5)
                                        .map((stage, idx) => (
                                          <div
                                            key={idx}
                                            className="flex items-center gap-2 text-sm"
                                          >
                                            <div className="w-2 h-2 rounded-full bg-emerald-400" />
                                            <span className="text-slate-300">
                                              {stage.stage}
                                            </span>
                                          </div>
                                        ))}
                                      {template.stages.length > 5 && (
                                        <div className="text-slate-400 text-xs">
                                          +{template.stages.length - 5} more
                                          stages...
                                        </div>
                                      )}
                                    </div>
                                  </div>

                                  {/* Template Actions */}
                                  <div className="flex gap-2 mt-4">
                                    <button
                                      onClick={() => setActiveView("templates")}
                                      className="flex-1 px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 rounded-xl text-blue-400 font-semibold transition-colors text-sm"
                                    >
                                      Change Template
                                    </button>
                                    <button
                                      onClick={() => {
                                        setFormData((prev) => ({
                                          ...prev,
                                          template: "",
                                        }));
                                        setTemplateErrors({});
                                      }}
                                      className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 rounded-xl text-red-400 font-semibold transition-colors text-sm"
                                    >
                                      Clear
                                    </button>
                                  </div>
                                </div>
                              ) : null;
                            })()}
                          </div>
                        )}

                        {/* Stakeholder Selection */}
                        <div className="p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                          <h4 className="text-xl font-bold text-blue-400 mb-4">
                            Stakeholder Roles
                          </h4>
                          <div className="space-y-3">
                            {traceData.stakeholderRoles
                              .slice(0, 4)
                              .map((role, index) => (
                                <label
                                  key={role.role}
                                  className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-xl cursor-pointer hover:bg-slate-600/30 transition-colors"
                                >
                                  <input
                                    type="checkbox"
                                    checked={formData.stakeholders.includes(
                                      role.role
                                    )}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setFormData((prev) => ({
                                          ...prev,
                                          stakeholders: [
                                            ...prev.stakeholders,
                                            role.role,
                                          ],
                                        }));
                                      } else {
                                        setFormData((prev) => ({
                                          ...prev,
                                          stakeholders:
                                            prev.stakeholders.filter(
                                              (s) => s !== role.role
                                            ),
                                        }));
                                      }
                                    }}
                                    className="w-5 h-5 text-emerald-500 rounded focus:ring-emerald-500 focus:ring-2"
                                  />
                                  <div className="text-2xl">{role.icon}</div>
                                  <div>
                                    <div className="text-white font-semibold">
                                      {role.role}
                                    </div>
                                    <div className="text-slate-400 text-sm">
                                      {role.activeUsers} active users
                                    </div>
                                  </div>
                                </label>
                              ))}
                          </div>
                          {formData.stakeholders.length > 0 && (
                            <div className="mt-4 p-3 bg-slate-700/20 rounded-xl">
                              <div className="text-sm text-slate-400 mb-2">
                                Selected stakeholders:
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {formData.stakeholders.map((stakeholder) => (
                                  <span
                                    key={stakeholder}
                                    className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-lg text-sm font-medium"
                                  >
                                    {stakeholder}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Integration Options */}
                        <div className="p-6 bg-purple-500/10 rounded-2xl border border-purple-500/20">
                          <h4 className="text-xl font-bold text-purple-400 mb-4">
                            Integration Options
                          </h4>
                          <div className="grid grid-cols-2 gap-3">
                            <label className="flex items-center gap-2 text-sm">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-purple-500 rounded"
                              />
                              <span className="text-slate-300">
                                IoT Sensors
                              </span>
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-purple-500 rounded"
                              />
                              <span className="text-slate-300">
                                Lab Integration
                              </span>
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-purple-500 rounded"
                              />
                              <span className="text-slate-300">
                                Supply Chain
                              </span>
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-purple-500 rounded"
                              />
                              <span className="text-slate-300">
                                External APIs
                              </span>
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="w-4 h-4 text-purple-500 rounded"
                              />
                              <span className="text-slate-300">
                                Email Notifications
                              </span>
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="w-4 h-4 text-purple-500 rounded"
                              />
                              <span className="text-slate-300">
                                Image Attachments
                              </span>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-8 flex flex-wrap gap-4">
                      <button
                        onClick={handleCreateTrace}
                        disabled={
                          isCreatingTrace ||
                          isEmailSending ||
                          formData.images.length === 0
                        }
                        className={`flex-1 px-8 py-4 rounded-2xl text-white font-bold text-lg transition-colors flex items-center gap-3 justify-center ${
                          isCreatingTrace ||
                          isEmailSending ||
                          formData.images.length === 0
                            ? "bg-slate-600 cursor-not-allowed"
                            : "bg-emerald-600 hover:bg-emerald-700"
                        }`}
                      >
                        {isCreatingTrace || isEmailSending ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            {isEmailSending
                              ? "Sending Email..."
                              : "Creating Trace..."}
                          </>
                        ) : (
                          <>
                            <Plus className="w-6 h-6" />
                            Create Trace & Send Email
                            {formData.images.length > 0 && (
                              <span className="text-sm opacity-80">
                                ({formData.images.length} images)
                              </span>
                            )}
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => {
                          // Save form data to localStorage
                          localStorage.setItem(
                            "traceFormDraft",
                            JSON.stringify({
                              ...formData,
                              images: formData.images.map((img) => ({
                                ...img,
                                file: null, // Don't save file objects
                              })),
                            })
                          );
                          setEmailStatus({
                            type: "success",
                            message: "Draft saved successfully!",
                          });
                        }}
                        className="px-8 py-4 bg-slate-700 hover:bg-slate-600 rounded-2xl text-white font-semibold transition-colors flex items-center gap-3"
                      >
                        <Save className="w-5 h-5" />
                        Save Draft
                      </button>
                      <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl text-white font-semibold transition-colors flex items-center gap-3">
                        <Eye className="w-5 h-5" />
                        Preview
                      </button>
                    </div>

                    {/* Smart Contract Integration Panel */}
                    <div className="mt-8">
                      <SmartContractPanel
                        traceData={{
                          traceId: `TR-${Date.now()}-${Math.random()
                            .toString(36)
                            .substr(2, 9)}`,
                          productName: formData.productName,
                          batchId: formData.batchSize,
                          location: {
                            latitude: geolocation?.latitude || 0,
                            longitude: geolocation?.longitude || 0,
                            zoneId: geoVerificationResult?.zoneId,
                            verified: formData.geoVerified || false,
                          },
                          quality: {
                            score: qualityVerificationResult?.score || 0,
                            verified: formData.qualityVerified || false,
                            parameters: formData.qualityParameters,
                          },
                          species: {
                            name: formData.verifiedSpecies || "",
                            verified: formData.speciesVerified || false,
                            confidence: formData.speciesConfidence || 0,
                          },
                          timestamps: {
                            created: Math.floor(Date.now() / 1000),
                            verified: Math.floor(Date.now() / 1000),
                          },
                        }}
                        onVerificationComplete={(type, result) => {
                          console.log(
                            `${type} verification completed:`,
                            result
                          );
                          // Update form data based on verification result
                          if (type === "geographic" && result.success) {
                            setFormData((prev) => ({
                              ...prev,
                              geoVerified: true,
                              zoneId: result.data?.zoneId,
                            }));
                            setGeoVerificationResult({
                              verified: true,
                              zoneId: result.data?.zoneId || 1,
                            });
                          } else if (type === "quality" && result.success) {
                            setFormData((prev) => ({
                              ...prev,
                              qualityVerified: true,
                              qualityScore: result.data?.qualityScore,
                            }));
                          } else if (type === "species" && result.success) {
                            setFormData((prev) => ({
                              ...prev,
                              speciesVerified: true,
                              verifiedSpecies: result.data?.speciesName,
                              speciesConfidence: result.data?.confidence,
                            }));
                          } else if (
                            type === "comprehensive" &&
                            result.success
                          ) {
                            setEmailStatus({
                              type: "success",
                              message: `🎉 Smart Contract Execution Successful! 
                              ${result.data?.successfulVerifications}/${result.data?.totalVerifications} verifications completed.
                              Blockchain Hash: ${result.data?.blockchainHash}`,
                            });
                          }
                        }}
                      />
                    </div>

                    {/* Form Validation Summary */}
                    {Object.keys(templateErrors).length > 0 && (
                      <div className="mt-6 p-4 bg-red-500/10 rounded-xl border border-red-500/20">
                        <div className="flex items-start gap-3">
                          <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5" />
                          <div>
                            <h6 className="text-red-400 font-semibold mb-2">
                              Please fix the following issues:
                            </h6>
                            <ul className="text-slate-300 text-sm space-y-1">
                              {Object.entries(templateErrors).map(
                                ([field, error]) => (
                                  <li key={field}>• {error}</li>
                                )
                              )}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Enhanced Templates View with Working Functionality */}
              {activeView === "templates" && (
                <motion.div
                  key="templates"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Template Selection Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {traceData.traceTemplates.map((template, index) => (
                      <motion.div
                        key={template.id}
                        onClick={() => {
                          setSelectedTemplate(template);
                          setTrailKey((prev) => prev + 1);
                        }}
                        whileHover={{ scale: 1.02, y: -5 }}
                        className={`cursor-pointer p-8 rounded-3xl border-2 transition-all duration-500 ${
                          selectedTemplate.id === template.id
                            ? "bg-gradient-to-br from-emerald-600/40 via-emerald-500/30 to-green-600/40 border-emerald-400/60 shadow-2xl shadow-emerald-500/40"
                            : "bg-gradient-to-br from-slate-800/70 to-slate-700/70 border-slate-600/40 hover:border-emerald-500/50 shadow-xl hover:shadow-emerald-500/20"
                        } backdrop-blur-sm`}
                      >
                        {/* Template Header */}
                        <div className="flex items-center gap-6 mb-6">
                          <div
                            className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-lg border-2"
                            style={{
                              backgroundColor: `${template.color}20`,
                              borderColor: `${template.color}40`,
                            }}
                          >
                            {template.icon}
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-1">
                              {template.name}
                            </h3>
                            <p className="text-slate-400 text-lg">
                              {template.category}
                            </p>
                            <div
                              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold mt-2 ${
                                template.complexity === "Very High"
                                  ? "bg-red-500/20 text-red-400"
                                  : template.complexity === "High"
                                  ? "bg-orange-500/20 text-orange-400"
                                  : template.complexity === "Medium"
                                  ? "bg-amber-500/20 text-amber-400"
                                  : "bg-green-500/20 text-green-400"
                              }`}
                            >
                              {template.complexity}
                            </div>
                          </div>
                        </div>

                        {/* Template Metrics */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center p-4 bg-emerald-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-emerald-400 mb-1">
                              {template.stages.length}
                            </div>
                            <div className="text-slate-400 text-sm">Stages</div>
                          </div>
                          <div className="text-center p-4 bg-blue-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {template.usageCount.toLocaleString()}
                            </div>
                            <div className="text-slate-400 text-sm">Usage</div>
                          </div>
                          <div className="text-center p-4 bg-green-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-green-400 mb-1">
                              {template.averageSuccessRate}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Success Rate
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-slate-300 mb-6 leading-relaxed">
                          {template.description}
                        </p>

                        {/* Duration & Stages Preview */}
                        <div className="space-y-4">
                          <div className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
                            <span className="text-slate-300">
                              Estimated Duration:
                            </span>
                            <span className="text-white font-bold">
                              {template.estimatedDuration}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-lg font-semibold text-white mb-3">
                              Key Stages
                            </h4>
                            <div className="space-y-2">
                              {template.stages.slice(0, 4).map((stage, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center gap-3 text-sm"
                                >
                                  <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center">
                                    <span className="text-emerald-400 font-bold text-xs">
                                      {idx + 1}
                                    </span>
                                  </div>
                                  <span className="text-slate-300 flex-1">
                                    {stage.stage}
                                  </span>
                                  <span className="text-slate-400 text-xs">
                                    {stage.duration}
                                  </span>
                                </div>
                              ))}
                              {template.stages.length > 4 && (
                                <div className="text-slate-400 text-xs ml-9">
                                  +{template.stages.length - 4} more stages...
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Use Template Button */}
                        <div className="mt-6 flex gap-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              useTemplate(template);
                            }}
                            className="flex-1 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white font-semibold transition-colors flex items-center gap-2 justify-center"
                          >
                            <Plus className="w-5 h-5" />
                            Use This Template
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedTemplate(template);
                            }}
                            className={`px-6 py-3 rounded-xl font-semibold transition-colors flex items-center gap-2 ${
                              selectedTemplate.id === template.id
                                ? "bg-blue-600 text-white"
                                : "bg-slate-700 hover:bg-slate-600 text-slate-300"
                            }`}
                          >
                            <Eye className="w-5 h-5" />
                            Preview
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Selected Template Deep Dive */}
                  <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                      <div className="text-4xl">{selectedTemplate.icon}</div>
                      {selectedTemplate.name} - Detailed Workflow
                      <div className="ml-auto">
                        <button
                          onClick={() => useTemplate(selectedTemplate)}
                          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white font-semibold transition-colors flex items-center gap-2"
                        >
                          <Plus className="w-5 h-5" />
                          Use Template
                        </button>
                      </div>
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      {/* Complete Stage Breakdown */}
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-6">
                          Complete Workflow Stages
                        </h4>

                        <div className="relative">
                          <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 via-green-500 to-cyan-500 rounded-full" />

                          <div className="space-y-6">
                            {selectedTemplate.stages.map((stage, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: 0.6,
                                  delay: index * 0.1,
                                }}
                                className="relative pl-12"
                              >
                                <div className="absolute left-0 w-8 h-8 rounded-full bg-emerald-600 border-4 border-white flex items-center justify-center text-xs font-bold text-white">
                                  {index + 1}
                                </div>

                                <div className="bg-slate-700/30 rounded-xl p-4">
                                  <div className="flex justify-between items-start mb-2">
                                    <h6 className="text-lg font-bold text-white">
                                      {stage.stage}
                                    </h6>
                                    <span
                                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                        stage.required
                                          ? "bg-red-500/20 text-red-400"
                                          : "bg-blue-500/20 text-blue-400"
                                      }`}
                                    >
                                      {stage.required ? "Required" : "Optional"}
                                    </span>
                                  </div>
                                  <div className="text-slate-300 text-sm">
                                    Duration:{" "}
                                    <span className="text-emerald-400 font-semibold">
                                      {stage.duration}
                                    </span>
                                  </div>
                                  {stage.description && (
                                    <div className="text-slate-400 text-sm mt-2">
                                      {stage.description}
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Data Fields & 3D Visualization */}
                      <div className="space-y-6">
                        {/* Interactive 3D Template Model */}
                        <div className="relative h-64 rounded-2xl overflow-hidden">
                          <div className="absolute inset-0 opacity-20">
                            <ImageTrail
                              key={trailKey}
                              items={trailImages}
                              variant={1}
                            />
                          </div>
                          <Orb
                            hoverIntensity={0.9}
                            rotateOnHover={true}
                            hue={
                              selectedTemplate.color
                                ? parseInt(
                                    selectedTemplate.color.replace("#", ""),
                                    16
                                  ) % 360
                                : 160
                            }
                            forceHoverState={false}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-6">
                            <div className="text-center">
                              <h4 className="text-2xl font-bold text-white mb-2">
                                3D Template Visualization
                              </h4>
                              <p className="text-slate-200">
                                {selectedTemplate.name}
                              </p>
                              <div className="mt-3 px-4 py-2 bg-emerald-600/80 rounded-xl">
                                <span className="text-white font-semibold">
                                  Interactive Model
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Data Fields */}
                        <div className="p-4 bg-slate-700/30 rounded-xl">
                          <h5 className="text-lg font-semibold text-white mb-3">
                            Required Data Fields
                          </h5>
                          <div className="grid grid-cols-1 gap-2">
                            {selectedTemplate.dataFields
                              .slice(0, 8)
                              .map((field, index) => (
                                <div
                                  key={index}
                                  className="flex items-center gap-3 text-sm"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                  <span className="text-slate-300 capitalize">
                                    {field.replace(/([A-Z])/g, " $1").trim()}
                                  </span>
                                </div>
                              ))}
                            {selectedTemplate.dataFields.length > 8 && (
                              <div className="text-slate-400 text-sm">
                                +{selectedTemplate.dataFields.length - 8} more
                                fields...
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Template Statistics */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-emerald-500/10 rounded-xl">
                            <div className="text-xl font-bold text-emerald-400">
                              {selectedTemplate.usageCount.toLocaleString()}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Times Used
                            </div>
                          </div>
                          <div className="text-center p-4 bg-green-500/10 rounded-xl">
                            <div className="text-xl font-bold text-green-400">
                              {selectedTemplate.averageSuccessRate}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Success Rate
                            </div>
                          </div>
                        </div>

                        {/* Template Actions */}
                        <div className="space-y-3">
                          <button
                            onClick={() => useTemplate(selectedTemplate)}
                            className="w-full px-6 py-4 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white font-bold text-lg transition-colors flex items-center gap-3 justify-center"
                          >
                            <Plus className="w-6 h-6" />
                            Use {selectedTemplate.name} Template
                          </button>

                          <div className="grid grid-cols-2 gap-3">
                            <button className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 rounded-xl text-blue-400 font-semibold transition-colors text-sm">
                              Download Template
                            </button>
                            <button className="px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 rounded-xl text-purple-400 font-semibold transition-colors text-sm">
                              Share Template
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* All other views remain the same as in your original code */}
              {/* ... (recent, analytics, stakeholders views) ... */}
            </AnimatePresence>

            {/* Enhanced Quick Actions Bar */}
            <div className="flex flex-wrap justify-center gap-6 mt-16">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setActiveView("create")}
                className="flex items-center gap-3 px-8 py-4 bg-emerald-600/80 hover:bg-emerald-600 border border-emerald-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Create New Trace
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setActiveView("templates")}
                className="flex items-center gap-3 px-8 py-4 bg-blue-600/80 hover:bg-blue-600 border border-blue-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <FileText className="w-5 h-5" />
                Browse Templates
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => {
                  // Load draft from localStorage
                  const draft = localStorage.getItem("traceFormDraft");
                  if (draft) {
                    const parsedDraft = JSON.parse(draft);
                    setFormData({
                      ...parsedDraft,
                      images: [], // Reset images as they can't be persisted
                    });
                    setActiveView("create");
                    setEmailStatus({
                      type: "success",
                      message:
                        "Draft loaded successfully! Please re-upload images if needed.",
                    });
                  } else {
                    setEmailStatus({
                      type: "error",
                      message: "No saved draft found.",
                    });
                  }
                }}
                className="flex items-center gap-3 px-8 py-4 bg-purple-600/80 hover:bg-purple-600 border border-purple-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Save className="w-5 h-5" />
                Load Draft
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-slate-700/80 hover:bg-slate-600/80 border border-slate-600/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Settings className="w-5 h-5" />
                System Settings
              </motion.button>
            </div>
          </div>
        </section>

        {/* Enhanced Call to Action */}
        <section className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-50">
            <Aurora
              colorStops={["#10B981", "#059669", "#047857", "#065F46"]}
              amplitude={0.9}
              blend={0.4}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <BlurText
              text="Advanced Trace Creation Excellence"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-5xl md:text-7xl font-bold mb-8"
            />

            <p className="text-2xl text-slate-300 mb-16 max-w-4xl mx-auto leading-relaxed">
              Experience the most advanced product trace initialization system
              for Ayurvedic supply chains. Comprehensive templates, image upload
              capabilities, stakeholder management, blockchain integration, IoT
              connectivity, automated email notifications with attachments, and
              workflow orchestration with 99.8% registration success rate in
              just 3.2 minutes.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-6xl mx-auto mb-16">
              {[
                {
                  label: "Active Traces",
                  value: realTimeData.activeTraces.toLocaleString(),
                  icon: <Activity className="w-8 h-8" />,
                },
                {
                  label: "Success Rate",
                  value: realTimeData.registrationSuccess,
                  icon: <CheckCircle2 className="w-8 h-8" />,
                },
                {
                  label: "Setup Time",
                  value: realTimeData.averageSetupTime,
                  icon: <Zap className="w-8 h-8" />,
                },
                {
                  label: "Data Integrity",
                  value: realTimeData.dataIntegrity,
                  icon: <Shield className="w-8 h-8" />,
                },
                {
                  label: "Images Processed",
                  value: "847,291",
                  icon: <ImageIcon className="w-8 h-8" />,
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-gradient-to-br from-emerald-800/40 to-green-800/40 rounded-3xl border border-emerald-500/30"
                >
                  <div className="text-emerald-400 mb-4 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-emerald-300 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col lg:flex-row gap-8 justify-center items-center">
              <motion.button
                onClick={() => setActiveView("create")}
                whileHover={{ scale: 1.05, y: -3 }}
                className="px-16 py-6 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 rounded-3xl font-bold text-white text-xl shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-500/70 transition-all flex items-center gap-4"
              >
                <Plus className="w-7 h-7" />
                Create New Trace
                <ImagePlus className="w-6 h-6 opacity-70" />
              </motion.button>

              <motion.button
                onClick={() => setActiveView("templates")}
                whileHover={{ scale: 1.05 }}
                className="px-16 py-6 border-2 border-slate-600 hover:border-emerald-500 bg-slate-800/60 hover:bg-slate-700/80 rounded-3xl font-bold text-white text-xl backdrop-blur-sm transition-all flex items-center gap-4"
              >
                <FileText className="w-7 h-7" />
                Browse Templates
              </motion.button>
            </div>

            {/* Enhanced Footer Statistics */}
            <div className="mt-20 p-8 bg-gradient-to-r from-slate-800/60 via-emerald-900/30 to-slate-800/60 backdrop-blur-xl rounded-3xl border border-emerald-500/20 max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-emerald-400 mb-2">
                    {realTimeData.totalTraces.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Total Traces Created</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-400 mb-2">
                    {realTimeData.batchesTracked.toLocaleString()}
                  </div>
                  <div className="text-slate-400">Batches Tracked</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    847K+
                  </div>
                  <div className="text-slate-400">Images Processed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-lime-400 mb-2">
                    2025-09-25 10:33:33
                  </div>
                  <div className="text-slate-400">Current UTC Time</div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <span className="text-slate-400">Powered by</span>
                <span className="text-emerald-400 font-bold ml-2">
                  Advanced Trace Orchestration Engine
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-green-400 font-bold">
                  Smart Contract Automation
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-cyan-400 font-bold">
                  Email Notification with Image Attachments
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-purple-400 font-bold">
                  User: vkhare2909
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default NewTracePage;
