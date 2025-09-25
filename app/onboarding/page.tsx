"use client";
import { useState, useRef, useEffect } from "react";
import { useUser, useAuth } from "@clerk/nextjs";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Layout from "../components/layout/Layout";
import BlurText from "../components/ui/BlurText";
import TextPressure from "../components/ui/TextPressure";
import ImageTrail from "../components/ui/ImageTrail";
import Aurora from "../components/ui/Aurora";
import Orb from "../components/ui/Orb";
import { useRoleProof, ROLE_MAPPING } from "../../hooks/useRoleProof";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Briefcase,
  Building,
  MapPin,
  Upload,
  FileText,
  Shield,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  Save,
  Eye,
  EyeOff,
  Camera,
  Plus,
  Trash2,
  Download,
  Clock,
  Award,
  Star,
  Target,
  Activity,
  TrendingUp,
  BarChart3,
  Users,
  Globe,
  Zap,
  Loader2,
  Info,
  Cpu,
  Lock,
  Verified,
} from "lucide-react";
import onboardingData from "../../public/data/onboarding-data.json";

// Form validation schema (same as before)
const validateStep = (step: number, formData: any) => {
  const errors: Record<string, string> = {};

  switch (step) {
    case 1:
      if (!formData.firstName?.trim())
        errors.firstName = "First name is required";
      if (!formData.lastName?.trim()) errors.lastName = "Last name is required";
      if (!formData.email?.trim()) {
        errors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = "Invalid email format";
      }
      if (!formData.phone?.trim()) {
        errors.phone = "Phone number is required";
      } else if (!/^\+?[\d\s-()]{10,}$/.test(formData.phone)) {
        errors.phone = "Invalid phone number";
      }
      if (!formData.dateOfBirth)
        errors.dateOfBirth = "Date of birth is required";
      break;

    case 2:
      if (!formData.role?.trim()) errors.role = "Role is required";
      if (!formData.organization?.trim())
        errors.organization = "Organization is required";
      if (!formData.experience) errors.experience = "Experience is required";
      if (!formData.specialization?.length)
        errors.specialization = "At least one specialization is required";
      break;

    case 3:
      if (!formData.businessType?.trim())
        errors.businessType = "Business type is required";
      if (!formData.address?.street?.trim())
        errors.addressStreet = "Street address is required";
      if (!formData.address?.city?.trim())
        errors.addressCity = "City is required";
      if (!formData.address?.state?.trim())
        errors.addressState = "State is required";
      if (!formData.address?.pincode?.trim())
        errors.addressPincode = "Pincode is required";
      break;

    case 4:
      if (!formData.documents?.length)
        errors.documents = "At least one document is required";
      break;

    case 5:
      if (!formData.termsAccepted)
        errors.terms = "Please accept terms and conditions";
      if (!formData.privacyAccepted)
        errors.privacy = "Please accept privacy policy";
      break;
  }

  return errors;
};

const OnboardingPage = () => {
  // Clerk hooks
  const { user, isLoaded: userLoaded } = useUser();
  const { isSignedIn, isLoaded: authLoaded } = useAuth();

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<any>({
    // Personal Information (will be populated from Clerk)
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    profileImageUrl: "",
    clerkUserId: "",

    // Professional Details
    role: "",
    organization: "",
    experience: "",
    specialization: [],

    // Business Information
    businessType: "",
    registrationNumber: "",
    gstNumber: "",
    address: {
      street: "",
      city: "",
      state: "",
      country: "India",
      pincode: "",
    },

    // Certifications & Documents
    certifications: [],
    documents: [],
    licenses: [],

    // Verification
    termsAccepted: false,
    privacyAccepted: false,

    // System fields
    userId: "",
    registrationDate: "2025-09-10 09:28:19",
    currentUser: "vkhare2909",
    status: "pending",
    completedSteps: [],
    authProvider: "clerk",
    onboardingStarted: "",
    lastUpdated: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [trailKey, setTrailKey] = useState(0);
  const [isLoadingClerkData, setIsLoadingClerkData] = useState(true);
  const [roleVerificationResult, setRoleVerificationResult] = useState<{
    verified: boolean;
    confidence: number;
    proof?: any;
  } | null>(null);
  const [isVerifyingRole, setIsVerifyingRole] = useState(false);

  // ZKP Role Proof Hook
  const {
    verifyRoleOffchain,
    isLoading: isRoleProofLoading,
    error: roleProofError,
  } = useRoleProof();

  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isHeroInView = useInView(heroRef);
  const isFormInView = useInView(formRef);

  // Initialize form data from Clerk user information
  useEffect(() => {
    const initializeData = async () => {
      if (userLoaded && authLoaded && user) {
        setIsLoadingClerkData(true);

        // Check if user has already completed onboarding
        const hasCompletedOnboarding = user.unsafeMetadata?.onboardingCompleted;

        if (hasCompletedOnboarding) {
          // Redirect to homepage if onboarding is already complete
          window.location.href = "/";
          return;
        }

        const userId = `USER-${Date.now()}-${Math.random()
          .toString(36)
          .substr(2, 9)
          .toUpperCase()}`;

        // Pre-populate form with Clerk user data
        setFormData((prev) => ({
          ...prev,
          // Clerk user data
          clerkUserId: user.id,
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          email: user.emailAddresses[0]?.emailAddress || "",
          phone: user.phoneNumbers[0]?.phoneNumber || "",
          profileImageUrl: user.imageUrl || "",

          // System fields
          userId,
          registrationDate:
            new Date().toISOString().split("T")[0] +
            " " +
            new Date().toLocaleTimeString(),
          currentUser: user.username || user.firstName || "user",
          onboardingStarted: new Date().toISOString(),
          lastUpdated: new Date().toISOString(),

          // Additional Clerk metadata if available
          ...(user.unsafeMetadata || {}),
        }));

        setIsLoadingClerkData(false);
      }
    };

    initializeData();
  }, [user, userLoaded, authLoaded]);

  // Role options
  const roleOptions = [
    { value: "farmer", label: "Farmer/Cultivator", icon: "👨‍🌾" },
    { value: "processor", label: "Processor/Manufacturer", icon: "🏭" },
    { value: "distributor", label: "Distributor/Wholesaler", icon: "🚛" },
    { value: "retailer", label: "Retailer", icon: "🏪" },
    { value: "researcher", label: "Researcher/Scientist", icon: "🔬" },
    { value: "regulator", label: "Regulator/Inspector", icon: "🏛️" },
    { value: "consumer", label: "Consumer/End User", icon: "👤" },
  ];

  // Business type options
  const businessTypeOptions = [
    "Sole Proprietorship",
    "Partnership",
    "Private Limited Company",
    "Public Limited Company",
    "LLP",
    "NGO/Trust",
    "Government Entity",
    "Other",
  ];

  // Specialization options
  const specializationOptions = [
    "Ayurvedic Herbs",
    "Organic Farming",
    "Quality Control",
    "Supply Chain Management",
    "Traditional Medicine",
    "Export/Import",
    "Research & Development",
    "Regulatory Compliance",
    "Sustainable Agriculture",
    "Value Addition",
    "Processing Technology",
    "Market Analysis",
  ];

  // Handle role verification
  const handleRoleVerification = async () => {
    if (!formData.role || !formData.experience) {
      setErrors({
        roleVerification: "Please complete role and experience fields first",
      });
      return;
    }

    setIsVerifyingRole(true);
    setErrors({});

    try {
      const roleKey = formData.role
        .toLowerCase()
        .replace(/\s+/g, "") as keyof typeof ROLE_MAPPING;
      const hasLicense = formData.licenses && formData.licenses.length > 0;
      const orgVerified =
        formData.organization && formData.organization.trim() !== "";

      const result = await verifyRoleOffchain(
        roleKey in ROLE_MAPPING ? roleKey : "farmer",
        parseInt(formData.experience) || 0,
        hasLicense,
        orgVerified
      );

      setRoleVerificationResult(result);

      if (result.verified) {
        setFormData((prev) => ({
          ...prev,
          roleVerified: true,
          roleVerificationScore: result.confidence,
          roleProof: result.proof,
          lastUpdated: new Date().toISOString(),
        }));
      } else {
        setErrors({
          roleVerification: `Role verification failed. Confidence score: ${result.confidence}%. Please check your credentials.`,
        });
      }
    } catch (error) {
      console.error("Role verification error:", error);
      setErrors({
        roleVerification: "Role verification failed. Please try again.",
      });
    } finally {
      setIsVerifyingRole(false);
    }
  };

  // Handle next step
  const handleNextStep = async () => {
    const stepErrors = validateStep(currentStep, formData);
    setErrors(stepErrors);

    // For step 2 (Professional Details), perform role verification
    if (currentStep === 2 && Object.keys(stepErrors).length === 0) {
      if (!formData.roleVerified) {
        await handleRoleVerification();
        if (!roleVerificationResult?.verified) {
          return; // Don't proceed if role verification fails
        }
      }
    }

    if (Object.keys(stepErrors).length === 0) {
      setFormData((prev) => ({
        ...prev,
        completedSteps: [...prev.completedSteps, currentStep],
        lastUpdated: new Date().toISOString(),
      }));
      setCurrentStep((prev) => Math.min(prev + 1, 5));
      setTrailKey((prev) => prev + 1);
    }
  };

  // Handle previous step
  const handlePreviousStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    setErrors({});
  };

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles((prev) => [...prev, ...files]);
    setFormData((prev) => ({
      ...prev,
      documents: [
        ...prev.documents,
        ...files.map((file) => ({
          name: file.name,
          size: file.size,
          type: file.type,
          uploadDate: new Date().toISOString(),
        })),
      ],
      lastUpdated: new Date().toISOString(),
    }));
  };

  // Handle specialization toggle
  const toggleSpecialization = (spec: string) => {
    setFormData((prev) => ({
      ...prev,
      specialization: prev.specialization.includes(spec)
        ? prev.specialization.filter((s: string) => s !== spec)
        : [...prev.specialization, spec],
      lastUpdated: new Date().toISOString(),
    }));
  };

  // Handle form submission
  const handleSubmit = async () => {
    const stepErrors = validateStep(5, formData);
    setErrors(stepErrors);

    if (Object.keys(stepErrors).length === 0) {
      setIsSubmitting(true);

      try {
        const userData = {
          ...formData,
          status: "completed",
          submissionDate: new Date().toISOString(),
          onboardingCompleted: true,
          completionTime: Math.round(
            (Date.now() - new Date(formData.onboardingStarted).getTime()) /
              1000 /
              60
          ), // minutes
        };

        // Save to JSON/API
        const response = await fetch("/api/onboarding/save", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        });

        if (!response.ok) {
          throw new Error("Failed to save onboarding data");
        }

        const result = await response.json();

        // Also save to user dashboard data
        try {
          const userDashboardData = {
            userId: userData.userId,
            clerkUserId: userData.clerkUserId,
            name: `${userData.firstName} ${userData.lastName}`,
            email: userData.email,
            role: userData.role,
            organization: userData.organization,
            joinDate: userData.submissionDate,
            profileImageUrl: userData.profileImageUrl,
            experience: userData.experience,
            specialization: userData.specialization,
            businessType: userData.businessType,
            address: userData.address,
            status: "active",
            lastActive: new Date().toISOString(),
            onboardingCompleted: true,
          };

          const userDashboardResponse = await fetch(
            "/api/user-dashboard/save",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(userDashboardData),
            }
          );

          if (!userDashboardResponse.ok) {
            console.warn(
              "Failed to save user dashboard data, but onboarding was successful"
            );
          }
        } catch (dashboardError) {
          console.warn("Error saving user dashboard data:", dashboardError);
        }

        // Update Clerk user metadata with onboarding completion
        if (user) {
          try {
            await user.update({
              unsafeMetadata: {
                ...user.unsafeMetadata,
                onboardingCompleted: true,
                OushadhiChainUserId: userData.userId,
                role: userData.role,
              },
            });
          } catch (error) {
            console.error("Error updating user metadata:", error);
          }
        }

        alert("Onboarding completed successfully! Welcome to OushadhiChain!");

        // Redirect to homepage
        window.location.href = "/";
      } catch (error) {
        console.error("Onboarding submission error:", error);

        // Save to localStorage as backup
        localStorage.setItem(
          `OushadhiChain-user-${formData.userId}`,
          JSON.stringify(formData)
        );

        alert(
          "Error submitting onboarding. Your data has been saved locally. Please contact support."
        );
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // Show loading if Clerk is still loading
  if (!authLoaded || !userLoaded || isLoadingClerkData) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/10 to-slate-900 text-white flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Loading Your Profile...
            </h2>
            <p className="text-slate-400">
              Preparing your onboarding experience
            </p>
          </div>
        </div>
      </Layout>
    );
  }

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
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/10 to-slate-900 text-white overflow-hidden">
        {/* Enhanced Hero Section */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <Aurora
              colorStops={["#3B82F6", "#1E40AF", "#6366F1", "#4F46E5"]}
              blend={0.8}
              amplitude={1.4}
            />
          </div>

          {/* Floating onboarding elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
            {[...Array(18)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [-40, 40, -40],
                  x: [-25, 25, -25],
                  rotate: [0, 360, 0],
                }}
                transition={{
                  duration: 15 + Math.random() * 10,
                  repeat: Infinity,
                  delay: Math.random() * 15,
                }}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              >
                {i % 9 === 0 && <User className="w-10 h-10 text-blue-400" />}
                {i % 9 === 1 && (
                  <FileText className="w-8 h-8 text-indigo-400" />
                )}
                {i % 9 === 2 && <Shield className="w-9 h-9 text-purple-400" />}
                {i % 9 === 3 && (
                  <CheckCircle2 className="w-7 h-7 text-cyan-400" />
                )}
                {i % 9 === 4 && <Briefcase className="w-8 h-8 text-blue-300" />}
                {i % 9 === 5 && (
                  <Building className="w-6 h-6 text-indigo-300" />
                )}
                {i % 9 === 6 && <Award className="w-9 h-9 text-purple-300" />}
                {i % 9 === 7 && <Target className="w-7 h-7 text-cyan-300" />}
                {i % 9 === 8 && <Star className="w-6 h-6 text-blue-500" />}
              </motion.div>
            ))}
          </div>

          <div className="container mx-auto px-6 z-10 relative">
            <div className="max-w-7xl mx-auto text-center">
              {/* Enhanced Status Bar with Clerk Info */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex flex-wrap items-center gap-8 mb-12 px-12 py-6 bg-gradient-to-r from-blue-900/90 via-slate-900/90 to-indigo-900/90 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-blue-400" />
                  <span className="text-blue-400 font-mono font-bold text-lg">
                    {new Date().toISOString().split("T")[0]}{" "}
                    {new Date().toLocaleTimeString()}
                  </span>
                </div>
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  {user?.imageUrl && (
                    <img
                      src={user.imageUrl}
                      alt="Profile"
                      className="w-6 h-6 rounded-full border-2 border-indigo-400"
                    />
                  )}
                  <User className="w-6 h-6 text-indigo-400" />
                  <span className="text-indigo-400 font-bold text-lg">
                    {user?.firstName || user?.username || "user"}
                  </span>
                </div>
                <div className="w-3 h-3 bg-indigo-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Users className="w-6 h-6 text-purple-400" />
                  <span className="text-purple-400 font-bold">
                    Step {currentStep} of 5
                  </span>
                </div>
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-cyan-400" />
                  <span className="text-cyan-400 font-bold">
                    {onboardingData.onboardingStats.completionRate} Complete
                    Rate
                  </span>
                </div>
              </motion.div>

              <BlurText
                text={`Welcome${user?.firstName ? `, ${user.firstName}` : ""}!`}
                delay={200}
                animateBy="words"
                direction="top"
                className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent"
              />

              <div className="relative h-32 w-full mb-12">
                <TextPressure
                  text="Complete Your OushadhiChain Journey"
                  flex={true}
                  alpha={true}
                  stroke={true}
                  width={true}
                  weight={true}
                  italic={false}
                  textColor="#3B82F6"
                  strokeColor="#1E40AF"
                  minFontSize={24}
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-2xl text-slate-300 mb-16 max-w-5xl mx-auto leading-relaxed"
              >
                Great to see you here! We've already pulled some information
                from your account to make this easier. Complete your profile
                setup to access comprehensive traceability tools, blockchain
                verification, and collaborative stakeholder networks. Just a few
                more steps to unlock the full OushadhiChain experience!
              </motion.p>

              {/* Clerk User Info Preview */}
              {user && (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 }}
                  className="mb-16 p-8 bg-gradient-to-r from-green-800/40 via-slate-800/40 to-blue-800/40 backdrop-blur-xl rounded-3xl border-2 border-green-500/30 max-w-4xl mx-auto"
                >
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 justify-center">
                    <CheckCircle2 className="w-8 h-8 text-green-400" />
                    Account Information Retrieved
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="text-center">
                      {user.imageUrl && (
                        <img
                          src={user.imageUrl}
                          alt="Profile"
                          className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-green-400"
                        />
                      )}
                      <div className="text-lg font-bold text-white">
                        {user.firstName} {user.lastName}
                      </div>
                      <div className="text-green-400 text-sm">
                        Profile Image & Name
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Email:</span>
                        <span className="text-white font-semibold">
                          {user.emailAddresses[0]?.emailAddress}
                        </span>
                      </div>
                      {user.phoneNumbers[0] && (
                        <div className="flex justify-between">
                          <span className="text-slate-400">Phone:</span>
                          <span className="text-white font-semibold">
                            {user.phoneNumbers[0]?.phoneNumber}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-slate-400">Joined:</span>
                        <span className="text-white font-semibold">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">User ID:</span>
                        <span className="text-purple-400 font-mono text-sm">
                          {formData.userId}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Progress Overview (same as before) */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="mb-16 p-8 bg-gradient-to-r from-blue-800/40 via-slate-800/40 to-indigo-800/40 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 max-w-4xl mx-auto"
              >
                <h3 className="text-2xl font-bold text-white mb-6">
                  Onboarding Progress
                </h3>

                {/* Progress Bar */}
                <div className="mb-8">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-400">Overall Progress</span>
                    <span className="text-white font-semibold">
                      {Math.round((currentStep / 5) * 100)}%
                    </span>
                  </div>
                  <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(currentStep / 5) * 100}%` }}
                      transition={{ duration: 1.5 }}
                    />
                  </div>
                </div>

                {/* Step Indicators */}
                <div className="grid grid-cols-5 gap-4">
                  {onboardingData.onboardingSteps.map((step, index) => (
                    <div key={step.step} className="text-center">
                      <div
                        className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center font-bold transition-all duration-300 ${
                          currentStep > step.step
                            ? "bg-green-600 text-white"
                            : currentStep === step.step
                            ? "bg-blue-600 text-white"
                            : "bg-slate-700 text-slate-400"
                        }`}
                      >
                        {currentStep > step.step ? (
                          <CheckCircle2 className="w-6 h-6" />
                        ) : (
                          step.step
                        )}
                      </div>
                      <div
                        className={`text-sm font-semibold ${
                          currentStep >= step.step
                            ? "text-white"
                            : "text-slate-400"
                        }`}
                      >
                        {step.title}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Key Benefits (same as before) */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
              >
                {[
                  {
                    label: "Blockchain Access",
                    value: "Full Integration",
                    icon: <Shield className="w-8 h-8" />,
                    color: "blue",
                  },
                  {
                    label: "Network Users",
                    value:
                      onboardingData.onboardingStats.totalUsers.toLocaleString(),
                    icon: <Users className="w-8 h-8" />,
                    color: "indigo",
                  },
                  {
                    label: "Success Rate",
                    value: onboardingData.onboardingStats.verificationSuccess,
                    icon: <CheckCircle2 className="w-8 h-8" />,
                    color: "purple",
                  },
                  {
                    label: "Setup Time",
                    value: onboardingData.onboardingStats.averageCompletionTime,
                    icon: <Zap className="w-8 h-8" />,
                    color: "cyan",
                  },
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`p-8 rounded-3xl border-2 bg-gradient-to-br shadow-2xl transition-all duration-500 ${
                      benefit.color === "blue"
                        ? "from-blue-900/60 to-blue-800/60 border-blue-500/40 shadow-blue-500/20"
                        : benefit.color === "indigo"
                        ? "from-indigo-900/60 to-indigo-800/60 border-indigo-500/40 shadow-indigo-500/20"
                        : benefit.color === "purple"
                        ? "from-purple-900/60 to-purple-800/60 border-purple-500/40 shadow-purple-500/20"
                        : "from-cyan-900/60 to-cyan-800/60 border-cyan-500/40 shadow-cyan-500/20"
                    }`}
                  >
                    <div
                      className={`text-${benefit.color}-400 mb-4 flex justify-center`}
                    >
                      {benefit.icon}
                    </div>
                    <div
                      className={`text-3xl font-bold text-${benefit.color}-300 mb-2`}
                    >
                      {benefit.value}
                    </div>
                    <div className="text-slate-400 text-lg">
                      {benefit.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Start Onboarding Button */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 }}
                className="flex justify-center"
              >
                <motion.button
                  onClick={() => {
                    const formElement =
                      document.getElementById("onboarding-form");
                    formElement?.scrollIntoView({ behavior: "smooth" });
                  }}
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="px-16 py-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-3xl font-bold text-white text-xl shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all flex items-center gap-4"
                >
                  <User className="w-7 h-7" />
                  Continue Setup
                  <ArrowRight className="w-7 h-7" />
                </motion.button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Onboarding Form Section - Same as before but with pre-populated Step 1 */}
        <section id="onboarding-form" ref={formRef} className="py-24 relative">
          <div className="absolute inset-0 z-0 opacity-40">
            <Aurora
              colorStops={["#1E40AF", "#3B82F6", "#6366F1"]}
              amplitude={0.6}
              blend={0.3}
            />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <BlurText
              text="Complete Your Profile"
              delay={100}
              animateBy="words"
              direction="top"
              className="text-4xl md:text-6xl font-bold text-center mb-16"
            />

            <div className="max-w-4xl mx-auto">
              {/* Form Container */}
              <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                {/* Form Header */}
                <div className="mb-8">
                  <h3 className="text-3xl font-bold text-white mb-4">
                    Step {currentStep}:{" "}
                    {onboardingData.onboardingSteps[currentStep - 1]?.title}
                  </h3>
                  <p className="text-slate-300 text-lg">
                    {
                      onboardingData.onboardingSteps[currentStep - 1]
                        ?.description
                    }
                  </p>

                  {/* Progress for current step */}
                  <div className="mt-6">
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-blue-500 rounded-full"
                        initial={{ width: `${((currentStep - 1) / 5) * 100}%` }}
                        animate={{ width: `${(currentStep / 5) * 100}%` }}
                        transition={{ duration: 0.8 }}
                      />
                    </div>
                  </div>
                </div>

                {/* Form Fields (Pre-populated Step 1) */}
                <AnimatePresence mode="wait">
                  {/* Step 1: Personal Information - Pre-populated from Clerk */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      {/* Clerk Data Notice */}
                      <div className="p-4 bg-green-500/10 rounded-xl border border-green-500/20 mb-6">
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-green-400" />
                          <span className="text-green-400 font-semibold">
                            Information automatically filled from your account
                          </span>
                        </div>
                        <p className="text-slate-300 text-sm mt-2">
                          Please review and update any fields as needed.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* First Name - Pre-filled */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            First Name *
                          </label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="text"
                              value={formData.firstName}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  firstName: e.target.value,
                                  lastUpdated: new Date().toISOString(),
                                })
                              }
                              placeholder="Enter your first name"
                              className={`w-full p-4 pl-12 bg-slate-700/50 border rounded-xl text-white placeholder-slate-400 focus:outline-none transition-colors ${
                                errors.firstName
                                  ? "border-red-500"
                                  : "border-slate-600/40 focus:border-blue-500/50"
                              }`}
                            />
                            {formData.firstName && (
                              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                                <CheckCircle2 className="w-5 h-5 text-green-400" />
                              </div>
                            )}
                            {errors.firstName && (
                              <p className="text-red-400 text-sm mt-2">
                                {errors.firstName}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Last Name - Pre-filled */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Last Name *
                          </label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="text"
                              value={formData.lastName}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  lastName: e.target.value,
                                  lastUpdated: new Date().toISOString(),
                                })
                              }
                              placeholder="Enter your last name"
                              className={`w-full p-4 pl-12 bg-slate-700/50 border rounded-xl text-white placeholder-slate-400 focus:outline-none transition-colors ${
                                errors.lastName
                                  ? "border-red-500"
                                  : "border-slate-600/40 focus:border-blue-500/50"
                              }`}
                            />
                            {formData.lastName && (
                              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                                <CheckCircle2 className="w-5 h-5 text-green-400" />
                              </div>
                            )}
                            {errors.lastName && (
                              <p className="text-red-400 text-sm mt-2">
                                {errors.lastName}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Email - Pre-filled and readonly */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Email Address * (From your account)
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="email"
                              value={formData.email}
                              readOnly
                              className="w-full p-4 pl-12 bg-slate-700/30 border border-green-500/40 rounded-xl text-white cursor-not-allowed"
                            />
                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                              <CheckCircle2 className="w-5 h-5 text-green-400" />
                            </div>
                          </div>
                          <p className="text-green-400 text-sm mt-2">
                            ✓ Verified from your account
                          </p>
                        </div>

                        {/* Phone - Allow editing */}
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Phone Number *
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="tel"
                              value={formData.phone}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  phone: e.target.value,
                                  lastUpdated: new Date().toISOString(),
                                })
                              }
                              placeholder="+91 9876543210"
                              className={`w-full p-4 pl-12 bg-slate-700/50 border rounded-xl text-white placeholder-slate-400 focus:outline-none transition-colors ${
                                errors.phone
                                  ? "border-red-500"
                                  : "border-slate-600/40 focus:border-blue-500/50"
                              }`}
                            />
                            {formData.phone && (
                              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                                <CheckCircle2 className="w-5 h-5 text-green-400" />
                              </div>
                            )}
                            {errors.phone && (
                              <p className="text-red-400 text-sm mt-2">
                                {errors.phone}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Date of Birth */}
                        <div className="md:col-span-2">
                          <label className="block text-lg font-semibold text-white mb-3">
                            Date of Birth *
                          </label>
                          <div className="relative max-w-md">
                            <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="date"
                              value={formData.dateOfBirth}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  dateOfBirth: e.target.value,
                                  lastUpdated: new Date().toISOString(),
                                })
                              }
                              className={`w-full p-4 pl-12 bg-slate-700/50 border rounded-xl text-white focus:outline-none transition-colors ${
                                errors.dateOfBirth
                                  ? "border-red-500"
                                  : "border-slate-600/40 focus:border-blue-500/50"
                              }`}
                            />
                            {errors.dateOfBirth && (
                              <p className="text-red-400 text-sm mt-2">
                                {errors.dateOfBirth}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Professional Details */}
                  {currentStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      {/* Role */}
                      <div>
                        <label className="block text-lg font-semibold text-white mb-3">
                          Your Role *
                        </label>
                        <div className="relative">
                          <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <select
                            value={formData.role}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                role: e.target.value,
                                lastUpdated: new Date().toISOString(),
                              })
                            }
                            className={`w-full p-4 pl-12 bg-slate-700/50 border rounded-xl text-white appearance-none focus:outline-none transition-colors ${
                              errors.role
                                ? "border-red-500"
                                : "border-slate-600/40 focus:border-blue-500/50"
                            }`}
                          >
                            <option value="" disabled>
                              Select your role
                            </option>
                            {roleOptions.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.icon} {option.label}
                              </option>
                            ))}
                          </select>
                          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                            <ArrowRight className="w-5 h-5 text-slate-400" />
                          </div>
                          {errors.role && (
                            <p className="text-red-400 text-sm mt-2">
                              {errors.role}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Organization */}
                      <div>
                        <label className="block text-lg font-semibold text-white mb-3">
                          Organization Name *
                        </label>
                        <div className="relative">
                          <Building className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="text"
                            value={formData.organization}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                organization: e.target.value,
                                lastUpdated: new Date().toISOString(),
                              })
                            }
                            placeholder="e.g., Ayurvedic Research Institute"
                            className={`w-full p-4 pl-12 bg-slate-700/50 border rounded-xl text-white placeholder-slate-400 focus:outline-none transition-colors ${
                              errors.organization
                                ? "border-red-500"
                                : "border-slate-600/40 focus:border-blue-500/50"
                            }`}
                          />
                          {errors.organization && (
                            <p className="text-red-400 text-sm mt-2">
                              {errors.organization}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Experience */}
                      <div>
                        <label className="block text-lg font-semibold text-white mb-3">
                          Years of Experience *
                        </label>
                        <div className="relative">
                          <Award className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <select
                            value={formData.experience}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                experience: e.target.value,
                                lastUpdated: new Date().toISOString(),
                              })
                            }
                            className={`w-full p-4 pl-12 bg-slate-700/50 border rounded-xl text-white appearance-none focus:outline-none transition-colors ${
                              errors.experience
                                ? "border-red-500"
                                : "border-slate-600/40 focus:border-blue-500/50"
                            }`}
                          >
                            <option value="" disabled>
                              Select your experience level
                            </option>
                            <option value="0-2">0-2 Years</option>
                            <option value="3-5">3-5 Years</option>
                            <option value="6-10">6-10 Years</option>
                            <option value="10+">10+ Years</option>
                          </select>
                          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                            <ArrowRight className="w-5 h-5 text-slate-400" />
                          </div>
                          {errors.experience && (
                            <p className="text-red-400 text-sm mt-2">
                              {errors.experience}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Specializations */}
                      <div>
                        <label className="block text-lg font-semibold text-white mb-3">
                          Specializations * (Select all that apply)
                        </label>
                        <div className="flex flex-wrap gap-3">
                          {specializationOptions.map((spec) => (
                            <button
                              key={spec}
                              type="button"
                              onClick={() => toggleSpecialization(spec)}
                              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                                formData.specialization.includes(spec)
                                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                                  : "bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 hover:text-white border border-slate-600/40"
                              }`}
                            >
                              {spec}
                            </button>
                          ))}
                        </div>
                        {errors.specialization && (
                          <p className="text-red-400 text-sm mt-2">
                            {errors.specialization}
                          </p>
                        )}
                      </div>

                      {/* Role Verification Section */}
                      <div className="p-6 bg-gradient-to-r from-emerald-900/40 via-slate-900/40 to-green-900/40 backdrop-blur-xl rounded-2xl border-2 border-emerald-500/30">
                        <div className="flex items-center gap-3 mb-4">
                          <Shield className="w-6 h-6 text-emerald-400" />
                          <h4 className="text-xl font-bold text-white">
                            ZKP Role Verification
                          </h4>
                          {roleVerificationResult?.verified && (
                            <div className="ml-auto flex items-center gap-2">
                              <Verified className="w-5 h-5 text-green-400" />
                              <span className="text-green-400 font-semibold">
                                Verified
                              </span>
                            </div>
                          )}
                        </div>

                        <p className="text-slate-300 mb-4 text-sm">
                          Secure zero-knowledge proof verification of your
                          professional credentials without revealing sensitive
                          information.
                        </p>

                        {!roleVerificationResult && (
                          <button
                            type="button"
                            onClick={handleRoleVerification}
                            disabled={
                              isVerifyingRole ||
                              !formData.role ||
                              !formData.experience
                            }
                            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-600 disabled:cursor-not-allowed rounded-xl text-white font-semibold transition-colors"
                          >
                            {isVerifyingRole ? (
                              <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Generating ZK Proof...
                              </>
                            ) : (
                              <>
                                <Lock className="w-5 h-5" />
                                Verify Role with ZKP
                              </>
                            )}
                          </button>
                        )}

                        {roleVerificationResult && (
                          <div
                            className={`p-4 rounded-xl border-2 ${
                              roleVerificationResult.verified
                                ? "bg-green-500/10 border-green-500/30"
                                : "bg-red-500/10 border-red-500/30"
                            }`}
                          >
                            <div className="flex items-center gap-3 mb-2">
                              {roleVerificationResult.verified ? (
                                <CheckCircle2 className="w-5 h-5 text-green-400" />
                              ) : (
                                <AlertTriangle className="w-5 h-5 text-red-400" />
                              )}
                              <span
                                className={`font-semibold ${
                                  roleVerificationResult.verified
                                    ? "text-green-400"
                                    : "text-red-400"
                                }`}
                              >
                                {roleVerificationResult.verified
                                  ? "Role Verified"
                                  : "Verification Failed"}
                              </span>
                            </div>
                            <div className="text-sm text-slate-300">
                              Confidence Score:{" "}
                              {roleVerificationResult.confidence}%
                            </div>
                            {roleVerificationResult.verified && (
                              <div className="mt-2 text-xs text-green-400">
                                ✓ Zero-knowledge proof generated and validated
                              </div>
                            )}
                          </div>
                        )}

                        {errors.roleVerification && (
                          <div className="mt-3 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                            <p className="text-red-400 text-sm">
                              {errors.roleVerification}
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Business Information */}
                  {currentStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      {/* Business Type */}
                      <div>
                        <label className="block text-lg font-semibold text-white mb-3">
                          Business Type *
                        </label>
                        <div className="relative">
                          <Building className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <select
                            value={formData.businessType}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                businessType: e.target.value,
                                lastUpdated: new Date().toISOString(),
                              })
                            }
                            className={`w-full p-4 pl-12 bg-slate-700/50 border rounded-xl text-white appearance-none focus:outline-none transition-colors ${
                              errors.businessType
                                ? "border-red-500"
                                : "border-slate-600/40 focus:border-blue-500/50"
                            }`}
                          >
                            <option value="" disabled>
                              Select your business type
                            </option>
                            {businessTypeOptions.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                            <ArrowRight className="w-5 h-5 text-slate-400" />
                          </div>
                          {errors.businessType && (
                            <p className="text-red-400 text-sm mt-2">
                              {errors.businessType}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Registration Number */}
                      <div>
                        <label className="block text-lg font-semibold text-white mb-3">
                          Registration Number (Optional)
                        </label>
                        <div className="relative">
                          <FileText className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="text"
                            value={formData.registrationNumber}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                registrationNumber: e.target.value,
                                lastUpdated: new Date().toISOString(),
                              })
                            }
                            placeholder="e.g., ARI-2023-001"
                            className="w-full p-4 pl-12 bg-slate-700/50 border border-slate-600/40 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-blue-500/50 transition-colors"
                          />
                        </div>
                      </div>

                      {/* GST Number */}
                      <div>
                        <label className="block text-lg font-semibold text-white mb-3">
                          GST Number (Optional)
                        </label>
                        <div className="relative">
                          <FileText className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="text"
                            value={formData.gstNumber}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                gstNumber: e.target.value,
                                lastUpdated: new Date().toISOString(),
                              })
                            }
                            placeholder="e.g., 07ABCDE1234F1Z5"
                            className="w-full p-4 pl-12 bg-slate-700/50 border border-slate-600/40 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-blue-500/50 transition-colors"
                          />
                        </div>
                      </div>

                      {/* Address */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                          <label className="block text-lg font-semibold text-white mb-3">
                            Street Address *
                          </label>
                          <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="text"
                              value={formData.address.street}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  address: {
                                    ...formData.address,
                                    street: e.target.value,
                                  },
                                  lastUpdated: new Date().toISOString(),
                                })
                              }
                              placeholder="e.g., 123 Research Park"
                              className={`w-full p-4 pl-12 bg-slate-700/50 border rounded-xl text-white placeholder-slate-400 focus:outline-none transition-colors ${
                                errors.addressStreet
                                  ? "border-red-500"
                                  : "border-slate-600/40 focus:border-blue-500/50"
                              }`}
                            />
                            {errors.addressStreet && (
                              <p className="text-red-400 text-sm mt-2">
                                {errors.addressStreet}
                              </p>
                            )}
                          </div>
                        </div>
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            City *
                          </label>
                          <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="text"
                              value={formData.address.city}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  address: {
                                    ...formData.address,
                                    city: e.target.value,
                                  },
                                  lastUpdated: new Date().toISOString(),
                                })
                              }
                              placeholder="e.g., Gurugram"
                              className={`w-full p-4 pl-12 bg-slate-700/50 border rounded-xl text-white placeholder-slate-400 focus:outline-none transition-colors ${
                                errors.addressCity
                                  ? "border-red-500"
                                  : "border-slate-600/40 focus:border-blue-500/50"
                              }`}
                            />
                            {errors.addressCity && (
                              <p className="text-red-400 text-sm mt-2">
                                {errors.addressCity}
                              </p>
                            )}
                          </div>
                        </div>
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            State *
                          </label>
                          <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="text"
                              value={formData.address.state}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  address: {
                                    ...formData.address,
                                    state: e.target.value,
                                  },
                                  lastUpdated: new Date().toISOString(),
                                })
                              }
                              placeholder="e.g., Haryana"
                              className={`w-full p-4 pl-12 bg-slate-700/50 border rounded-xl text-white placeholder-slate-400 focus:outline-none transition-colors ${
                                errors.addressState
                                  ? "border-red-500"
                                  : "border-slate-600/40 focus:border-blue-500/50"
                              }`}
                            />
                            {errors.addressState && (
                              <p className="text-red-400 text-sm mt-2">
                                {errors.addressState}
                              </p>
                            )}
                          </div>
                        </div>
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Pincode *
                          </label>
                          <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="text"
                              value={formData.address.pincode}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  address: {
                                    ...formData.address,
                                    pincode: e.target.value,
                                  },
                                  lastUpdated: new Date().toISOString(),
                                })
                              }
                              placeholder="e.g., 122001"
                              className={`w-full p-4 pl-12 bg-slate-700/50 border rounded-xl text-white placeholder-slate-400 focus:outline-none transition-colors ${
                                errors.addressPincode
                                  ? "border-red-500"
                                  : "border-slate-600/40 focus:border-blue-500/50"
                              }`}
                            />
                            {errors.addressPincode && (
                              <p className="text-red-400 text-sm mt-2">
                                {errors.addressPincode}
                              </p>
                            )}
                          </div>
                        </div>
                        <div>
                          <label className="block text-lg font-semibold text-white mb-3">
                            Country
                          </label>
                          <div className="relative">
                            <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="text"
                              value={formData.address.country}
                              readOnly
                              className="w-full p-4 pl-12 bg-slate-700/30 border border-slate-600/40 rounded-xl text-white cursor-not-allowed"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: Certifications & Documents */}
                  {currentStep === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      {/* Certifications */}
                      <div>
                        <label className="block text-lg font-semibold text-white mb-3">
                          Certifications (Optional)
                        </label>
                        <div className="space-y-3">
                          {formData.certifications.map(
                            (cert: string, index: number) => (
                              <div
                                key={index}
                                className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl"
                              >
                                <div className="flex items-center gap-3">
                                  <Award className="w-5 h-5 text-amber-400" />
                                  <span className="text-white font-semibold">
                                    {cert}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setFormData((prev) => ({
                                      ...prev,
                                      certifications:
                                        prev.certifications.filter(
                                          (_: string, i: number) => i !== index
                                        ),
                                      lastUpdated: new Date().toISOString(),
                                    }))
                                  }
                                  className="text-red-400 hover:text-red-300"
                                >
                                  <Trash2 className="w-5 h-5" />
                                </button>
                              </div>
                            )
                          )}
                          <div className="relative">
                            <input
                              type="text"
                              placeholder="Add a new certification"
                              onKeyDown={(e) => {
                                if (
                                  e.key === "Enter" &&
                                  e.currentTarget.value.trim()
                                ) {
                                  setFormData((prev) => ({
                                    ...prev,
                                    certifications: [
                                      ...prev.certifications,
                                      e.currentTarget.value.trim(),
                                    ],
                                    lastUpdated: new Date().toISOString(),
                                  }));
                                  e.currentTarget.value = "";
                                }
                              }}
                              className="w-full p-4 pl-12 bg-slate-700/50 border border-slate-600/40 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-blue-500/50 transition-colors"
                            />
                            <Plus className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                          </div>
                        </div>
                      </div>

                      {/* Documents Upload */}
                      <div>
                        <label className="block text-lg font-semibold text-white mb-3">
                          Upload Supporting Documents *
                        </label>
                        <div className="relative mb-4">
                          <input
                            type="file"
                            ref={fileInputRef}
                            multiple
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className={`w-full p-4 bg-blue-600/80 hover:bg-blue-700/80 rounded-xl text-white font-semibold flex items-center justify-center gap-3 transition-colors ${
                              errors.documents ? "border-red-500 border-2" : ""
                            }`}
                          >
                            <Upload className="w-5 h-5" />
                            Choose Files
                          </button>
                          {errors.documents && (
                            <p className="text-red-400 text-sm mt-2">
                              {errors.documents}
                            </p>
                          )}
                        </div>

                        {/* Display Uploaded Files */}
                        <div className="space-y-3">
                          {formData.documents.map((doc: any, index: number) => (
                            <div
                              key={index}
                              className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl"
                            >
                              <div className="flex items-center gap-3">
                                <FileText className="w-5 h-5 text-blue-400" />
                                <div>
                                  <span className="text-white font-semibold">
                                    {doc.name}
                                  </span>
                                  <p className="text-slate-400 text-sm">
                                    {(doc.size / 1024 / 1024).toFixed(2)} MB •{" "}
                                    {new Date(
                                      doc.uploadDate
                                    ).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    documents: prev.documents.filter(
                                      (_: any, i: number) => i !== index
                                    ),
                                    lastUpdated: new Date().toISOString(),
                                  }))
                                }
                                className="text-red-400 hover:text-red-300"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 5: Review & Submit */}
                  {currentStep === 5 && (
                    <motion.div
                      key="step5"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20 mb-6">
                        <div className="flex items-center gap-3">
                          <Info className="w-5 h-5 text-blue-400" />
                          <span className="text-blue-400 font-semibold">
                            Review your details before submitting
                          </span>
                        </div>
                        <p className="text-slate-300 text-sm mt-2">
                          Ensure all information is accurate to complete your
                          onboarding.
                        </p>
                      </div>

                      {/* Summary of all steps */}
                      <div className="space-y-4">
                        <h4 className="text-xl font-bold text-white mb-3">
                          Personal Information
                        </h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="text-slate-400">Name:</div>
                          <div className="text-white font-semibold">
                            {formData.firstName} {formData.lastName}
                          </div>
                          <div className="text-slate-400">Email:</div>
                          <div className="text-white font-semibold">
                            {formData.email}
                          </div>
                          <div className="text-slate-400">Phone:</div>
                          <div className="text-white font-semibold">
                            {formData.phone}
                          </div>
                          <div className="text-slate-400">Date of Birth:</div>
                          <div className="text-white font-semibold">
                            {formData.dateOfBirth}
                          </div>
                        </div>

                        <h4 className="text-xl font-bold text-white mt-6 mb-3">
                          Professional Details
                        </h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="text-slate-400">Role:</div>
                          <div className="text-white font-semibold">
                            {formData.role}
                          </div>
                          <div className="text-slate-400">Organization:</div>
                          <div className="text-white font-semibold">
                            {formData.organization}
                          </div>
                          <div className="text-slate-400">Experience:</div>
                          <div className="text-white font-semibold">
                            {formData.experience} years
                          </div>
                          <div className="text-slate-400">Specializations:</div>
                          <div className="text-white font-semibold">
                            {formData.specialization.join(", ")}
                          </div>
                        </div>

                        <h4 className="text-xl font-bold text-white mt-6 mb-3">
                          Business Information
                        </h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="text-slate-400">Business Type:</div>
                          <div className="text-white font-semibold">
                            {formData.businessType}
                          </div>
                          <div className="text-slate-400">Registration #:</div>
                          <div className="text-white font-semibold">
                            {formData.registrationNumber || "N/A"}
                          </div>
                          <div className="text-slate-400">GST Number:</div>
                          <div className="text-white font-semibold">
                            {formData.gstNumber || "N/A"}
                          </div>
                          <div className="text-slate-400">Address:</div>
                          <div className="text-white font-semibold">
                            {formData.address.street}, {formData.address.city},{" "}
                            {formData.address.state}, {formData.address.pincode}
                            , {formData.address.country}
                          </div>
                        </div>

                        <h4 className="text-xl font-bold text-white mt-6 mb-3">
                          Certifications & Documents
                        </h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="text-slate-400">Certifications:</div>
                          <div className="text-white font-semibold">
                            {formData.certifications.length > 0
                              ? formData.certifications.join(", ")
                              : "None"}
                          </div>
                          <div className="text-slate-400">Documents:</div>
                          <div className="text-white font-semibold">
                            {formData.documents.length > 0
                              ? formData.documents
                                  .map((doc: any) => doc.name)
                                  .join(", ")
                              : "None"}
                          </div>
                        </div>
                      </div>

                      {/* Terms and Privacy */}
                      <div className="mt-8 space-y-4">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            id="termsAccepted"
                            checked={formData.termsAccepted}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                termsAccepted: e.target.checked,
                                lastUpdated: new Date().toISOString(),
                              })
                            }
                            className="form-checkbox h-5 w-5 text-blue-600 rounded border-slate-600 bg-slate-700 focus:ring-blue-500"
                          />
                          <label
                            htmlFor="termsAccepted"
                            className="ml-3 text-slate-300"
                          >
                            I agree to the{" "}
                            <a
                              href="#"
                              className="text-blue-400 hover:underline"
                            >
                              Terms and Conditions
                            </a>{" "}
                            *
                          </label>
                        </div>
                        {errors.terms && (
                          <p className="text-red-400 text-sm mt-2">
                            {errors.terms}
                          </p>
                        )}

                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            id="privacyAccepted"
                            checked={formData.privacyAccepted}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                privacyAccepted: e.target.checked,
                                lastUpdated: new Date().toISOString(),
                              })
                            }
                            className="form-checkbox h-5 w-5 text-blue-600 rounded border-slate-600 bg-slate-700 focus:ring-blue-500"
                          />
                          <label
                            htmlFor="privacyAccepted"
                            className="ml-3 text-slate-300"
                          >
                            I agree to the{" "}
                            <a
                              href="#"
                              className="text-blue-400 hover:underline"
                            >
                              Privacy Policy
                            </a>{" "}
                            *
                          </label>
                        </div>
                        {errors.privacy && (
                          <p className="text-red-400 text-sm mt-2">
                            {errors.privacy}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="mt-8 flex justify-between">
                  <button
                    onClick={handlePreviousStep}
                    disabled={currentStep === 1}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                      currentStep === 1
                        ? "bg-slate-700/50 text-slate-500 cursor-not-allowed"
                        : "bg-slate-700 hover:bg-slate-600 text-white"
                    }`}
                  >
                    <ArrowLeft className="w-5 h-5" />
                    Previous
                  </button>

                  {currentStep < 5 ? (
                    <button
                      onClick={handleNextStep}
                      className="flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-white font-semibold transition-colors"
                    >
                      Next Step
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="flex items-center gap-2 px-8 py-3 bg-green-600 hover:bg-green-700 disabled:bg-green-800 rounded-xl text-white font-semibold transition-colors"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          Complete Registration
                          <CheckCircle2 className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Processing Animation (same as before) */}
        <AnimatePresence>
          {isSubmitting && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            >
              <div className="text-center">
                <div className="relative mb-8">
                  <div className="w-32 h-32 border-4 border-blue-500 rounded-2xl mx-auto flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full"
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
                  Processing Your Registration...
                </h3>
                <p className="text-slate-300 text-lg">
                  Creating your OushadhiChain profile
                </p>
                <div className="mt-6 flex items-center justify-center gap-2">
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                  <div className="w-3 h-3 bg-indigo-400 rounded-full animate-pulse delay-75" />
                  <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse delay-150" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
};

export default OnboardingPage;
