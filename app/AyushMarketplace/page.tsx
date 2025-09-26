"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Layout from "../components/layout/Layout";
import { useCart } from "@/providers/CartProvider";
import { useRouter } from "next/navigation";
import { CartIcon } from "../components/cart/CartIcon";
import { CartSidebar } from "../components/cart/CartSidebar";
import { useToast } from "@/providers/ToastProvider";
import {
  ShoppingCart,
  Heart,
  Star,
  Filter,
  Search,
  Grid3X3,
  List,
  ChevronDown,
  Plus,
  Minus,
  Share2,
  Eye,
  Award,
  Shield,
  Truck,
  RefreshCw,
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Leaf,
  Pill,
  Beaker,
  FlaskConical,
  Package,
  Users,
  TrendingUp,
  DollarSign,
  User,
  ShoppingBag,
  CreditCard,
  Zap,
  Globe,
  Calendar,
  BookOpen,
  Microscope,
  Target,
  Activity,
  Database,
  Wifi,
  Settings,
  Download,
  Upload,
} from "lucide-react";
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
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

// Sample marketplace data
const marketplaceData = {
  featuredProducts: [
    {
      id: "AYUSH-001",
      name: "Premium Ashwagandha Capsules",
      category: "Adaptogens",
      price: 899,
      originalPrice: 1299,
      rating: 4.8,
      reviews: 1247,
      image:
        "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
      seller: "Himalaya Wellness",
      certifications: ["AYUSH", "GMP", "ISO"],
      inStock: true,
      discount: 31,
      description:
        "Clinically tested Ashwagandha root extract with 300mg per capsule",
      benefits: ["Stress Relief", "Energy Boost", "Immune Support"],
      ingredients: "Ashwagandha Root Extract (Withania somnifera)",
      dosage: "1-2 capsules daily",
      pack: "60 Capsules",
      expiry: "2026-12-31",
      batch: "ASH2024-Q3",
    },
    {
      id: "AYUSH-002",
      name: "Turmeric Curcumin Complex",
      category: "Anti-inflammatory",
      price: 649,
      originalPrice: 899,
      rating: 4.7,
      reviews: 892,
      image:
        "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=400&fit=crop",
      seller: "Patanjali Ayurved",
      certifications: ["AYUSH", "Organic", "GMP"],
      inStock: true,
      discount: 28,
      description:
        "High bioavailability curcumin with piperine for enhanced absorption",
      benefits: ["Joint Health", "Anti-inflammatory", "Antioxidant"],
      ingredients: "Turmeric Extract, Curcumin 95%, Black Pepper Extract",
      dosage: "1 capsule twice daily",
      pack: "90 Capsules",
      expiry: "2026-08-15",
      batch: "TUR2024-Q2",
    },
    {
      id: "AYUSH-003",
      name: "Brahmi Memory Enhancer",
      category: "Cognitive Health",
      price: 749,
      originalPrice: 999,
      rating: 4.6,
      reviews: 654,
      image:
        "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=400&h=400&fit=crop",
      seller: "Dabur India",
      certifications: ["AYUSH", "GMP"],
      inStock: true,
      discount: 25,
      description:
        "Standardized Brahmi extract for memory and cognitive function",
      benefits: ["Memory Enhancement", "Focus", "Mental Clarity"],
      ingredients: "Brahmi Leaf Extract (Bacopa monnieri)",
      dosage: "2 capsules daily with meals",
      pack: "60 Capsules",
      expiry: "2026-11-20",
      batch: "BRA2024-Q3",
    },
    {
      id: "AYUSH-004",
      name: "Triphala Digestive Blend",
      category: "Digestive Health",
      price: 399,
      originalPrice: 549,
      rating: 4.9,
      reviews: 1589,
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop",
      seller: "Baidyanath",
      certifications: ["AYUSH", "Organic", "Fair Trade"],
      inStock: true,
      discount: 27,
      description:
        "Traditional Ayurvedic blend of Amalaki, Bibhitaki, and Haritaki",
      benefits: ["Digestive Health", "Detox", "Immunity"],
      ingredients: "Amalaki, Bibhitaki, Haritaki fruits powder",
      dosage: "1-2 teaspoons with warm water",
      pack: "100g Powder",
      expiry: "2026-10-10",
      batch: "TRI2024-Q2",
    },
  ],
  categories: [
    { name: "Adaptogens", count: 245, icon: "🌿", color: "#10B981" },
    { name: "Digestive Health", count: 189, icon: "🥗", color: "#3B82F6" },
    { name: "Cognitive Health", count: 156, icon: "🧠", color: "#8B5CF6" },
    { name: "Joint & Bone", count: 134, icon: "🦴", color: "#F59E0B" },
    { name: "Immune Support", count: 198, icon: "🛡️", color: "#EF4444" },
    { name: "Respiratory", count: 112, icon: "🫁", color: "#06B6D4" },
    { name: "Heart Health", count: 98, icon: "❤️", color: "#EC4899" },
    { name: "Skin Care", count: 167, icon: "✨", color: "#84CC16" },
  ],
  marketStats: {
    totalProducts: 1299,
    activeVendors: 67,
    dailyOrders: 2847,
    customerSatisfaction: 94.6,
    averageRating: 4.7,
    totalRevenue: 12500000,
    growthRate: 34.2,
    repeatCustomers: 78.9,
  },
  topVendors: [
    {
      id: "V001",
      name: "Himalaya Wellness",
      logo: "🏔️",
      rating: 4.8,
      products: 89,
      orders: 15420,
      revenue: 2800000,
      established: "1930",
      certifications: ["AYUSH", "GMP", "ISO", "WHO-GMP"],
      location: "Bengaluru, Karnataka",
      speciality: "Herbal Supplements",
    },
    {
      id: "V002",
      name: "Patanjali Ayurved",
      logo: "🕉️",
      rating: 4.7,
      products: 156,
      orders: 18950,
      revenue: 3200000,
      established: "2006",
      certifications: ["AYUSH", "Organic", "GMP"],
      location: "Haridwar, Uttarakhand",
      speciality: "Ayurvedic Medicines",
    },
    {
      id: "V003",
      name: "Dabur India",
      logo: "🌺",
      rating: 4.6,
      products: 134,
      orders: 13780,
      revenue: 2400000,
      established: "1884",
      certifications: ["AYUSH", "GMP", "ISO"],
      location: "Ghaziabad, Uttar Pradesh",
      speciality: "Healthcare & FMCG",
    },
  ],
  recentOrders: [
    {
      orderId: "ORD-2024-5891",
      customer: "Rajesh Kumar",
      product: "Ashwagandha Capsules",
      amount: 899,
      status: "Delivered",
      date: "2024-09-08",
      rating: 5,
    },
    {
      orderId: "ORD-2024-5890",
      customer: "Priya Sharma",
      product: "Turmeric Complex",
      amount: 649,
      status: "In Transit",
      date: "2024-09-09",
      rating: null,
    },
    {
      orderId: "ORD-2024-5889",
      customer: "Amit Singh",
      product: "Brahmi Extract",
      amount: 749,
      status: "Processing",
      date: "2024-09-09",
      rating: null,
    },
  ],
  salesData: [
    { month: "Jan", sales: 850000, orders: 2100, customers: 1890 },
    { month: "Feb", sales: 920000, orders: 2350, customers: 2020 },
    { month: "Mar", sales: 1100000, orders: 2800, customers: 2340 },
    { month: "Apr", sales: 1050000, orders: 2650, customers: 2180 },
    { month: "May", sales: 1250000, orders: 3100, customers: 2680 },
    { month: "Jun", sales: 1380000, orders: 3450, customers: 2890 },
    { month: "Jul", sales: 1420000, orders: 3580, customers: 3020 },
    { month: "Aug", sales: 1520000, orders: 3820, customers: 3180 },
    { month: "Sep", sales: 1650000, orders: 4100, customers: 3420 },
  ],
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-br from-emerald-900/95 via-slate-900/95 to-blue-900/95 backdrop-blur-xl p-6 rounded-2xl border-2 border-emerald-500/50 shadow-2xl">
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
                  ? entry.name === "sales"
                    ? `₹${(entry.value / 100000).toFixed(1)}L`
                    : entry.value.toLocaleString()
                  : entry.value}
              </span>
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const AyushMarketplace = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("popularity");
  const [selectedProduct, setSelectedProduct] = useState(
    marketplaceData.featuredProducts[0]
  );
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [activeView, setActiveView] = useState("marketplace");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCartSidebar, setShowCartSidebar] = useState(false);

  const { cart, addToCart, getTotalItems, getTotalAmount } = useCart();
  const router = useRouter();
  const { showCartToast, showToast } = useToast();

  const heroRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef);
  const isProductsInView = useInView(productsRef);

  const handleAddToCart = async (product: any) => {
    try {
      await addToCart({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
      });
      showCartToast(product.name, "added");
    } catch (error) {
      console.error("Failed to add to cart:", error);
      showToast("Failed to add item to cart. Please try again.", "error");
    }
  };

  const toggleWishlist = (product: any) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  const handleCheckout = () => {
    if (getTotalItems() > 0) {
      router.push("/checkout");
    }
  };

  // Filter products based on category and search
  const filteredProducts = marketplaceData.featuredProducts.filter(
    (product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.seller.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }
  );

  const COLORS = [
    "#10B981",
    "#3B82F6",
    "#8B5CF6",
    "#F59E0B",
    "#EF4444",
    "#06B6D4",
    "#EC4899",
    "#84CC16",
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 text-white overflow-hidden">
        {/* Enhanced Hero Section */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          {/* Floating herbal elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
            {[...Array(25)].map((_, i) => (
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
                  delay: Math.random() * 15,
                }}
                className="absolute text-4xl"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              >
                {i % 8 === 0 && "🌿"}
                {i % 8 === 1 && "🍃"}
                {i % 8 === 2 && "🌱"}
                {i % 8 === 3 && "🌿"}
                {i % 8 === 4 && "🍀"}
                {i % 8 === 5 && "🌾"}
                {i % 8 === 6 && "🌿"}
                {i % 8 === 7 && "🍃"}
              </motion.div>
            ))}
          </div>

          <div className="container mx-auto px-6 z-10 relative">
            <div className="max-w-7xl mx-auto text-center">
              {/* Status Bar */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex flex-wrap items-center gap-8 mb-12 px-12 py-6 bg-gradient-to-r from-emerald-900/90 via-slate-900/90 to-green-900/90 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-emerald-400" />
                  <span className="text-emerald-400 font-mono font-bold text-lg">
                    LIVE MARKETPLACE
                  </span>
                </div>
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Users className="w-6 h-6 text-green-400" />
                  <span className="text-green-400 font-bold text-lg">
                    {marketplaceData.marketStats.activeVendors} Active Vendors
                  </span>
                </div>
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <ShoppingCart className="w-6 h-6 text-blue-400" />
                  <span className="text-blue-400 font-bold">
                    {marketplaceData.marketStats.dailyOrders} Orders Today
                  </span>
                </div>
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                <div className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-amber-400" />
                  <span className="text-amber-400 font-bold">
                    {marketplaceData.marketStats.customerSatisfaction}%
                    Satisfaction
                  </span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-emerald-400 via-green-400 to-blue-400 bg-clip-text text-transparent"
              >
                AYUSH Marketplace
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-3xl font-bold text-slate-200 mb-8"
              >
                Certified Herbal Medicines & Wellness Products
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-2xl text-slate-300 mb-16 max-w-5xl mx-auto leading-relaxed"
              >
                India's largest marketplace for AYUSH-certified herbal
                medicines, Ayurvedic formulations, and traditional wellness
                products. Connect with verified vendors and access authentic,
                lab-tested products with complete regulatory compliance and
                quality assurance.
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
                    label: "Products Listed",
                    value:
                      marketplaceData.marketStats.totalProducts.toLocaleString(),
                    icon: <Package className="w-8 h-8" />,
                    color: "emerald",
                    change: "+12.5%",
                  },
                  {
                    label: "Certified Vendors",
                    value: marketplaceData.marketStats.activeVendors,
                    icon: <Shield className="w-8 h-8" />,
                    color: "blue",
                    change: "+8.3%",
                  },
                  {
                    label: "Daily Revenue",
                    value: `₹${(
                      marketplaceData.marketStats.totalRevenue / 100000
                    ).toFixed(1)}L`,
                    icon: <TrendingUp className="w-8 h-8" />,
                    color: "purple",
                    change: "+34.2%",
                  },
                  {
                    label: "Customer Rating",
                    value: marketplaceData.marketStats.averageRating.toFixed(1),
                    icon: <Star className="w-8 h-8" />,
                    color: "amber",
                    change: "4.7/5.0",
                  },
                ].map((metric, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`p-8 rounded-3xl border-2 bg-gradient-to-br shadow-2xl transition-all duration-500 ${
                      metric.color === "emerald"
                        ? "from-emerald-900/60 to-emerald-800/60 border-emerald-500/40 shadow-emerald-500/20"
                        : metric.color === "blue"
                        ? "from-blue-900/60 to-blue-800/60 border-blue-500/40 shadow-blue-500/20"
                        : metric.color === "purple"
                        ? "from-purple-900/60 to-purple-800/60 border-purple-500/40 shadow-purple-500/20"
                        : "from-amber-900/60 to-amber-800/60 border-amber-500/40 shadow-amber-500/20"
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
                    <div className="flex items-center justify-center gap-2 text-sm font-semibold text-emerald-400">
                      <TrendingUp className="w-4 h-4" />
                      {metric.change}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* View Controls */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="flex flex-wrap items-center justify-center gap-6"
              >
                <div className="flex items-center gap-4 px-8 py-4 bg-slate-800/60 rounded-2xl border border-slate-600/40">
                  <span className="text-slate-400 font-medium">
                    Marketplace:
                  </span>
                  {[
                    {
                      id: "marketplace",
                      label: "Products",
                      icon: <ShoppingBag className="w-5 h-5" />,
                    },
                    {
                      id: "vendors",
                      label: "Vendors",
                      icon: <Users className="w-5 h-5" />,
                    },
                    {
                      id: "analytics",
                      label: "Analytics",
                      icon: <BarChart className="w-5 h-5" />,
                    },
                    {
                      id: "orders",
                      label: "Orders",
                      icon: <Package className="w-5 h-5" />,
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

        {/* Main Content */}
        <section ref={productsRef} className="py-24 relative">
          <div className="container mx-auto px-6 relative z-10">
            <AnimatePresence mode="wait">
              {activeView === "marketplace" && (
                <motion.div
                  key="marketplace"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Search and Filter Bar */}
                  <div className="bg-gradient-to-r from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                    <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                      {/* Search */}
                      <div className="flex-1 max-w-md">
                        <div className="relative">
                          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search products, vendors..."
                            className="w-full pl-12 pr-4 py-4 bg-slate-700/50 border border-slate-600/50 rounded-2xl text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      {/* Filters */}
                      <div className="flex items-center gap-4">
                        <select
                          value={selectedCategory}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="px-6 py-4 bg-slate-700/50 border border-slate-600/50 rounded-2xl text-white focus:border-emerald-500 focus:outline-none"
                        >
                          <option value="All">All Categories</option>
                          {marketplaceData.categories.map((cat) => (
                            <option key={cat.name} value={cat.name}>
                              {cat.name}
                            </option>
                          ))}
                        </select>

                        <select
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value)}
                          className="px-6 py-4 bg-slate-700/50 border border-slate-600/50 rounded-2xl text-white focus:border-emerald-500 focus:outline-none"
                        >
                          <option value="popularity">Popularity</option>
                          <option value="price-low">Price: Low to High</option>
                          <option value="price-high">Price: High to Low</option>
                          <option value="rating">Highest Rated</option>
                          <option value="newest">Newest First</option>
                        </select>

                        <div className="flex items-center gap-2 border border-slate-600/50 rounded-2xl p-2">
                          <button
                            onClick={() => setViewMode("grid")}
                            className={`p-3 rounded-xl transition-colors ${
                              viewMode === "grid"
                                ? "bg-emerald-600 text-white"
                                : "text-slate-400 hover:text-white"
                            }`}
                          >
                            <Grid3X3 className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => setViewMode("list")}
                            className={`p-3 rounded-xl transition-colors ${
                              viewMode === "list"
                                ? "bg-emerald-600 text-white"
                                : "text-slate-400 hover:text-white"
                            }`}
                          >
                            <List className="w-5 h-5" />
                          </button>
                        </div>

                        {/* Cart Icon */}
                        <div
                          onClick={() => setShowCartSidebar(true)}
                          className="p-4 bg-emerald-600 rounded-2xl text-white cursor-pointer hover:bg-emerald-700 transition-colors"
                        >
                          <CartIcon className="text-white" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Product Categories */}
                  <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-4 mb-8">
                    {marketplaceData.categories.map((category, index) => (
                      <motion.div
                        key={category.name}
                        onClick={() => setSelectedCategory(category.name)}
                        whileHover={{ scale: 1.05, y: -3 }}
                        className={`cursor-pointer p-6 rounded-2xl text-center transition-all duration-300 ${
                          selectedCategory === category.name
                            ? "bg-gradient-to-br from-emerald-600/40 to-green-600/40 border-2 border-emerald-400/60 shadow-xl shadow-emerald-500/20"
                            : "bg-gradient-to-br from-slate-800/70 to-slate-700/70 border border-slate-600/40 hover:border-emerald-500/50 shadow-lg hover:shadow-emerald-500/20"
                        } backdrop-blur-sm`}
                      >
                        <div className="text-3xl mb-3">{category.icon}</div>
                        <h3 className="text-lg font-bold text-white mb-1">
                          {category.name}
                        </h3>
                        <p className="text-slate-400 text-sm">
                          {category.count} products
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Products Grid */}
                  <div
                    className={`grid gap-8 ${
                      viewMode === "grid"
                        ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
                        : "grid-cols-1"
                    }`}
                  >
                    {filteredProducts.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setSelectedProduct(product)}
                        className={`cursor-pointer bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-xl rounded-3xl border-2 border-slate-600/40 hover:border-emerald-500/50 shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 overflow-hidden group ${
                          viewMode === "list" ? "flex gap-6 p-6" : "p-6"
                        }`}
                      >
                        {/* Product Image */}
                        <div
                          className={`relative overflow-hidden rounded-2xl ${
                            viewMode === "list"
                              ? "w-48 h-48 flex-shrink-0"
                              : "mb-6 h-64"
                          }`}
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />

                          {/* Discount Badge */}
                          {product.discount > 0 && (
                            <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                              -{product.discount}%
                            </div>
                          )}

                          {/* Wishlist Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWishlist(product);
                            }}
                            className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
                              isInWishlist(product.id)
                                ? "bg-red-500 text-white"
                                : "bg-white/20 text-white hover:bg-red-500"
                            }`}
                          >
                            <Heart className="w-5 h-5" />
                          </button>

                          {/* Quick View */}
                          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="w-full py-2 bg-emerald-600/90 text-white rounded-xl font-semibold hover:bg-emerald-600">
                              Quick View
                            </button>
                          </div>
                        </div>

                        {/* Product Info */}
                        <div className="flex-1">
                          {/* Certifications */}
                          <div className="flex gap-2 mb-3">
                            {product.certifications
                              .slice(0, 2)
                              .map((cert, idx) => (
                                <span
                                  key={idx}
                                  className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-full"
                                >
                                  {cert}
                                </span>
                              ))}
                          </div>

                          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                            {product.name}
                          </h3>

                          <p className="text-slate-400 text-sm mb-3 line-clamp-2">
                            {product.description}
                          </p>

                          {/* Seller Info */}
                          <div className="flex items-center gap-2 mb-3">
                            <div className="text-blue-400 text-sm">by</div>
                            <div className="text-blue-400 font-semibold text-sm">
                              {product.seller}
                            </div>
                          </div>

                          {/* Rating */}
                          <div className="flex items-center gap-2 mb-4">
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < Math.floor(product.rating)
                                      ? "text-amber-400 fill-current"
                                      : "text-slate-600"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-white font-semibold">
                              {product.rating}
                            </span>
                            <span className="text-slate-400 text-sm">
                              ({product.reviews.toLocaleString()} reviews)
                            </span>
                          </div>

                          {/* Benefits */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {product.benefits
                              .slice(0, 3)
                              .map((benefit, idx) => (
                                <span
                                  key={idx}
                                  className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded-lg"
                                >
                                  {benefit}
                                </span>
                              ))}
                          </div>

                          {/* Price */}
                          <div className="flex items-center gap-3 mb-4">
                            <span className="text-2xl font-bold text-emerald-400">
                              ₹{product.price.toLocaleString()}
                            </span>
                            {product.originalPrice > product.price && (
                              <span className="text-lg text-slate-400 line-through">
                                ₹{product.originalPrice.toLocaleString()}
                              </span>
                            )}
                          </div>

                          {/* Stock Status */}
                          <div
                            className={`flex items-center gap-2 mb-4 ${
                              product.inStock
                                ? "text-emerald-400"
                                : "text-red-400"
                            }`}
                          >
                            <div
                              className={`w-2 h-2 rounded-full ${
                                product.inStock
                                  ? "bg-emerald-400"
                                  : "bg-red-400"
                              }`}
                            />
                            <span className="text-sm font-semibold">
                              {product.inStock ? "In Stock" : "Out of Stock"}
                            </span>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-3">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAddToCart(product);
                              }}
                              disabled={!product.inStock}
                              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-600 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
                            >
                              <ShoppingCart className="w-5 h-5" />
                              Add to Cart
                            </button>
                            <button className="px-4 py-3 border border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-xl transition-colors">
                              <Share2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Selected Product Details Modal/Sidebar */}
                  {selectedProduct && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gradient-to-br from-slate-800/90 to-emerald-900/20 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl"
                    >
                      <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                        <Package className="w-8 h-8 text-emerald-400" />
                        Product Details - {selectedProduct.name}
                      </h3>

                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                        {/* Product Image and Gallery */}
                        <div>
                          <div className="relative mb-6">
                            <img
                              src={selectedProduct.image}
                              alt={selectedProduct.name}
                              className="w-full h-96 object-cover rounded-2xl"
                            />
                            {selectedProduct.discount > 0 && (
                              <div className="absolute top-4 left-4 bg-red-500 text-white font-bold px-4 py-2 rounded-full">
                                -{selectedProduct.discount}% OFF
                              </div>
                            )}
                          </div>

                          {/* Product Certifications */}
                          <div className="mb-6">
                            <h4 className="text-xl font-bold text-white mb-4">
                              Certifications
                            </h4>
                            <div className="grid grid-cols-2 gap-3">
                              {selectedProduct.certifications.map(
                                (cert, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20"
                                  >
                                    <Shield className="w-5 h-5 text-emerald-400" />
                                    <span className="text-emerald-400 font-semibold">
                                      {cert}
                                    </span>
                                  </div>
                                )
                              )}
                            </div>
                          </div>

                          {/* Product Details */}
                          <div className="space-y-4">
                            <div className="p-4 bg-slate-700/30 rounded-xl">
                              <div className="text-slate-400 text-sm mb-1">
                                Batch Number:
                              </div>
                              <div className="text-white font-mono">
                                {selectedProduct.batch}
                              </div>
                            </div>
                            <div className="p-4 bg-slate-700/30 rounded-xl">
                              <div className="text-slate-400 text-sm mb-1">
                                Expiry Date:
                              </div>
                              <div className="text-white font-semibold">
                                {selectedProduct.expiry}
                              </div>
                            </div>
                            <div className="p-4 bg-slate-700/30 rounded-xl">
                              <div className="text-slate-400 text-sm mb-1">
                                Pack Size:
                              </div>
                              <div className="text-white font-semibold">
                                {selectedProduct.pack}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Product Information */}
                        <div className="space-y-6">
                          {/* Price and Rating */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-4xl font-bold text-emerald-400">
                                ₹{selectedProduct.price.toLocaleString()}
                              </span>
                              {selectedProduct.originalPrice >
                                selectedProduct.price && (
                                <span className="text-2xl text-slate-400 line-through">
                                  ₹
                                  {selectedProduct.originalPrice.toLocaleString()}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-5 h-5 ${
                                      i < Math.floor(selectedProduct.rating)
                                        ? "text-amber-400 fill-current"
                                        : "text-slate-600"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-white font-bold">
                                {selectedProduct.rating}
                              </span>
                              <span className="text-slate-400">
                                ({selectedProduct.reviews.toLocaleString()})
                              </span>
                            </div>
                          </div>

                          {/* Description */}
                          <div>
                            <h4 className="text-xl font-bold text-white mb-3">
                              Description
                            </h4>
                            <p className="text-slate-300 leading-relaxed">
                              {selectedProduct.description}
                            </p>
                          </div>

                          {/* Benefits */}
                          <div>
                            <h4 className="text-xl font-bold text-white mb-3">
                              Key Benefits
                            </h4>
                            <div className="grid grid-cols-1 gap-2">
                              {selectedProduct.benefits.map(
                                (benefit, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center gap-3 p-3 bg-blue-500/10 rounded-xl"
                                  >
                                    <CheckCircle2 className="w-5 h-5 text-blue-400" />
                                    <span className="text-slate-300">
                                      {benefit}
                                    </span>
                                  </div>
                                )
                              )}
                            </div>
                          </div>

                          {/* Ingredients */}
                          <div>
                            <h4 className="text-xl font-bold text-white mb-3">
                              Ingredients
                            </h4>
                            <p className="text-slate-300 p-3 bg-green-500/10 rounded-xl border border-green-500/20">
                              {selectedProduct.ingredients}
                            </p>
                          </div>

                          {/* Dosage */}
                          <div>
                            <h4 className="text-xl font-bold text-white mb-3">
                              Dosage
                            </h4>
                            <p className="text-slate-300 p-3 bg-amber-500/10 rounded-xl border border-amber-500/20">
                              <strong>Recommended:</strong>{" "}
                              {selectedProduct.dosage}
                            </p>
                          </div>

                          {/* Seller Info */}
                          <div className="p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                            <h4 className="text-lg font-semibold text-blue-400 mb-3">
                              Seller Information
                            </h4>
                            <div className="text-white font-semibold text-xl">
                              {selectedProduct.seller}
                            </div>
                            <div className="text-slate-400 text-sm mt-1">
                              Verified AYUSH Partner
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-4">
                            <button
                              onClick={() => handleAddToCart(selectedProduct)}
                              className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-lg transition-colors flex items-center justify-center gap-3"
                            >
                              <ShoppingCart className="w-6 h-6" />
                              Add to Cart - ₹
                              {selectedProduct.price.toLocaleString()}
                            </button>
                            <button
                              onClick={handleCheckout}
                              className="px-6 py-4 border-2 border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-2xl font-bold transition-colors"
                            >
                              Buy Now
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {activeView === "vendors" && (
                <motion.div
                  key="vendors"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent"
                  >
                    Certified AYUSH Vendors
                  </motion.h2>

                  {/* Vendor Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                    {marketplaceData.topVendors.map((vendor, index) => (
                      <motion.div
                        key={vendor.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-8 bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-xl rounded-3xl border-2 border-slate-600/40 hover:border-emerald-500/50 shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500"
                      >
                        {/* Vendor Header */}
                        <div className="flex items-center gap-6 mb-6">
                          <div className="w-20 h-20 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center text-4xl border-2 border-emerald-500/30">
                            {vendor.logo}
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-1">
                              {vendor.name}
                            </h3>
                            <p className="text-slate-400">{vendor.location}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < Math.floor(vendor.rating)
                                        ? "text-amber-400 fill-current"
                                        : "text-slate-600"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-white font-semibold">
                                {vendor.rating}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Vendor Stats */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="text-center p-4 bg-emerald-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-emerald-400 mb-1">
                              {vendor.products}
                            </div>
                            <div className="text-slate-400 text-sm">
                              Products
                            </div>
                          </div>
                          <div className="text-center p-4 bg-blue-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {vendor.orders.toLocaleString()}
                            </div>
                            <div className="text-slate-400 text-sm">Orders</div>
                          </div>
                          <div className="text-center p-4 bg-purple-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-purple-400 mb-1">
                              ₹{(vendor.revenue / 100000).toFixed(1)}L
                            </div>
                            <div className="text-slate-400 text-sm">
                              Revenue
                            </div>
                          </div>
                          <div className="text-center p-4 bg-amber-500/10 rounded-2xl">
                            <div className="text-2xl font-bold text-amber-400 mb-1">
                              {vendor.established}
                            </div>
                            <div className="text-slate-400 text-sm">Est.</div>
                          </div>
                        </div>

                        {/* Certifications */}
                        <div className="mb-6">
                          <h4 className="text-lg font-semibold text-white mb-3">
                            Certifications
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {vendor.certifications.map((cert, idx) => (
                              <span
                                key={idx}
                                className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full"
                              >
                                {cert}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Speciality */}
                        <div className="mb-6 p-4 bg-slate-700/30 rounded-xl">
                          <div className="text-slate-400 text-sm mb-1">
                            Speciality:
                          </div>
                          <div className="text-white font-semibold">
                            {vendor.speciality}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3">
                          <button className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition-colors">
                            View Products
                          </button>
                          <button className="px-4 py-3 border border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-xl transition-colors">
                            <Mail className="w-5 h-5" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeView === "analytics" && (
                <motion.div
                  key="analytics"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent"
                  >
                    Marketplace Analytics
                  </motion.h2>

                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Sales Trend */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-emerald-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-emerald-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <TrendingUp className="w-6 h-6 text-emerald-400" />
                        Sales Trend (2024)
                      </h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={marketplaceData.salesData}>
                            <defs>
                              <linearGradient
                                id="salesGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                              >
                                <stop
                                  offset="5%"
                                  stopColor="#10B981"
                                  stopOpacity={0.8}
                                />
                                <stop
                                  offset="95%"
                                  stopColor="#10B981"
                                  stopOpacity={0.1}
                                />
                              </linearGradient>
                            </defs>
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="#374151"
                              opacity={0.3}
                            />
                            <XAxis dataKey="month" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                            <Area
                              type="monotone"
                              dataKey="sales"
                              name="Sales (₹)"
                              stroke="#10B981"
                              fill="url(#salesGradient)"
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Category Distribution */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-blue-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-blue-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Package className="w-6 h-6 text-blue-400" />
                        Category Distribution
                      </h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={marketplaceData.categories}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={120}
                              paddingAngle={5}
                              dataKey="count"
                              label={(entry) => `${entry.name}: ${entry.count}`}
                            >
                              {marketplaceData.categories.map(
                                (entry, index) => (
                                  <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                  />
                                )
                              )}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Order Volume */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-purple-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <BarChart className="w-6 h-6 text-purple-400" />
                        Order Volume Growth
                      </h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={marketplaceData.salesData}>
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="#374151"
                              opacity={0.3}
                            />
                            <XAxis dataKey="month" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                            <Bar
                              dataKey="orders"
                              name="Orders"
                              fill="#8B5CF6"
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Customer Growth */}
                    <div className="bg-gradient-to-br from-slate-800/80 via-amber-900/20 to-slate-800/80 backdrop-blur-xl rounded-3xl border-2 border-amber-500/30 p-8 shadow-2xl">
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Users className="w-6 h-6 text-amber-400" />
                        Customer Acquisition
                      </h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={marketplaceData.salesData}>
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="#374151"
                              opacity={0.3}
                            />
                            <XAxis dataKey="month" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                            <Line
                              type="monotone"
                              dataKey="customers"
                              name="New Customers"
                              stroke="#F59E0B"
                              strokeWidth={3}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  {/* Key Metrics Summary */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                      {
                        label: "Total Revenue",
                        value: `₹${(
                          marketplaceData.marketStats.totalRevenue / 10000000
                        ).toFixed(1)}Cr`,
                        icon: <DollarSign className="w-8 h-8" />,
                        color: "emerald",
                        change: "+34.2%",
                      },
                      {
                        label: "Growth Rate",
                        value: `${marketplaceData.marketStats.growthRate}%`,
                        icon: <TrendingUp className="w-8 h-8" />,
                        color: "blue",
                        change: "YoY",
                      },
                      {
                        label: "Repeat Customers",
                        value: `${marketplaceData.marketStats.repeatCustomers}%`,
                        icon: <Users className="w-8 h-8" />,
                        color: "purple",
                        change: "+12.3%",
                      },
                      {
                        label: "Avg Rating",
                        value:
                          marketplaceData.marketStats.averageRating.toFixed(1),
                        icon: <Star className="w-8 h-8" />,
                        color: "amber",
                        change: "4.7/5.0",
                      },
                    ].map((metric, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.05, y: -5 }}
                        className={`p-6 rounded-2xl border-2 bg-gradient-to-br shadow-xl transition-all duration-300 ${
                          metric.color === "emerald"
                            ? "from-emerald-900/60 to-emerald-800/60 border-emerald-500/40"
                            : metric.color === "blue"
                            ? "from-blue-900/60 to-blue-800/60 border-blue-500/40"
                            : metric.color === "purple"
                            ? "from-purple-900/60 to-purple-800/60 border-purple-500/40"
                            : "from-amber-900/60 to-amber-800/60 border-amber-500/40"
                        }`}
                      >
                        <div
                          className={`text-${metric.color}-400 mb-3 flex justify-center`}
                        >
                          {metric.icon}
                        </div>
                        <div
                          className={`text-2xl font-bold text-${metric.color}-300 mb-1 text-center`}
                        >
                          {metric.value}
                        </div>
                        <div className="text-slate-400 text-center mb-2">
                          {metric.label}
                        </div>
                        <div className="flex items-center justify-center gap-1 text-xs font-semibold text-emerald-400">
                          <TrendingUp className="w-3 h-3" />
                          {metric.change}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeView === "orders" && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent"
                  >
                    Order Management
                  </motion.h2>

                  {/* Order Status Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    {[
                      {
                        status: "Processing",
                        count: 156,
                        color: "blue",
                        icon: <RefreshCw className="w-6 h-6" />,
                      },
                      {
                        status: "In Transit",
                        count: 234,
                        color: "amber",
                        icon: <Truck className="w-6 h-6" />,
                      },
                      {
                        status: "Delivered",
                        count: 892,
                        color: "emerald",
                        icon: <CheckCircle2 className="w-6 h-6" />,
                      },
                      {
                        status: "Issues",
                        count: 12,
                        color: "red",
                        icon: <AlertTriangle className="w-6 h-6" />,
                      },
                    ].map((item, index) => (
                      <motion.div
                        key={item.status}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`p-6 rounded-2xl border-2 bg-gradient-to-br shadow-xl ${
                          item.color === "blue"
                            ? "from-blue-900/60 to-blue-800/60 border-blue-500/40"
                            : item.color === "amber"
                            ? "from-amber-900/60 to-amber-800/60 border-amber-500/40"
                            : item.color === "emerald"
                            ? "from-emerald-900/60 to-emerald-800/60 border-emerald-500/40"
                            : "from-red-900/60 to-red-800/60 border-red-500/40"
                        }`}
                      >
                        <div
                          className={`text-${item.color}-400 mb-3 flex justify-center`}
                        >
                          {item.icon}
                        </div>
                        <div
                          className={`text-3xl font-bold text-${item.color}-300 mb-1 text-center`}
                        >
                          {item.count}
                        </div>
                        <div className="text-slate-400 text-center">
                          {item.status}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Recent Orders */}
                  <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-xl rounded-3xl border-2 border-slate-600/40 p-8 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                      <ShoppingBag className="w-6 h-6 text-emerald-400" />
                      Recent Orders
                    </h3>

                    <div className="space-y-4">
                      {marketplaceData.recentOrders.map((order, index) => (
                        <motion.div
                          key={order.orderId}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center justify-between p-6 bg-slate-700/30 rounded-2xl border border-slate-600/30 hover:border-emerald-500/50 transition-colors"
                        >
                          <div className="flex items-center gap-6">
                            <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                              <Package className="w-6 h-6 text-emerald-400" />
                            </div>
                            <div>
                              <h4 className="text-lg font-bold text-white mb-1">
                                {order.orderId}
                              </h4>
                              <p className="text-slate-400 text-sm">
                                {order.customer} • {order.product}
                              </p>
                              <p className="text-slate-500 text-xs">
                                {order.date}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-6">
                            <div className="text-right">
                              <div className="text-xl font-bold text-emerald-400">
                                ₹{order.amount.toLocaleString()}
                              </div>
                              {order.rating && (
                                <div className="flex items-center gap-1 justify-end">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-3 h-3 ${
                                        i < order.rating
                                          ? "text-amber-400 fill-current"
                                          : "text-slate-600"
                                      }`}
                                    />
                                  ))}
                                </div>
                              )}
                            </div>

                            <div
                              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                                order.status === "Delivered"
                                  ? "bg-emerald-500/20 text-emerald-400"
                                  : order.status === "In Transit"
                                  ? "bg-amber-500/20 text-amber-400"
                                  : "bg-blue-500/20 text-blue-400"
                              }`}
                            >
                              {order.status}
                            </div>

                            <button className="p-2 text-slate-400 hover:text-white transition-colors">
                              <Eye className="w-5 h-5" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Cart Summary (if items in cart) */}
            {getTotalItems() > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="fixed bottom-8 right-8 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl p-6 shadow-2xl border-2 border-emerald-400/30 z-50"
              >
                <div className="flex items-center gap-4">
                  <ShoppingCart className="w-6 h-6 text-white" />
                  <div>
                    <div className="text-white font-bold text-lg">
                      {getTotalItems()} items in cart
                    </div>
                    <div className="text-emerald-100">
                      Total: ₹{getTotalAmount().toLocaleString()}
                    </div>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="ml-4 px-6 py-3 bg-white text-emerald-600 rounded-xl font-bold hover:bg-emerald-50 transition-colors"
                  >
                    Checkout
                  </button>
                </div>
              </motion.div>
            )}

            {/* Quick Actions */}
            <div className="flex flex-wrap justify-center gap-6 mt-16">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-emerald-600/80 hover:bg-emerald-600 border border-emerald-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Upload className="w-5 h-5" />
                List Your Product
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-blue-600/80 hover:bg-blue-600 border border-blue-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Users className="w-5 h-5" />
                Become Vendor
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-purple-600/80 hover:bg-purple-600 border border-purple-500/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Award className="w-5 h-5" />
                Get Certified
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-8 py-4 bg-slate-700/80 hover:bg-slate-600/80 border border-slate-600/50 rounded-2xl text-white font-semibold transition-all shadow-lg"
              >
                <Download className="w-5 h-5" />
                Export Data
              </motion.button>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 relative">
          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent"
            >
              Join India's Largest AYUSH Marketplace
            </motion.h2>

            <p className="text-2xl text-slate-300 mb-16 max-w-4xl mx-auto leading-relaxed">
              Connect with certified vendors, access authentic herbal medicines,
              and grow your wellness business with our comprehensive marketplace
              platform. AYUSH-compliant, lab-tested products with complete
              regulatory support.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
              {[
                {
                  label: "Certified Products",
                  value:
                    marketplaceData.marketStats.totalProducts.toLocaleString(),
                  icon: <Package className="w-8 h-8" />,
                },
                {
                  label: "Active Vendors",
                  value: marketplaceData.marketStats.activeVendors,
                  icon: <Users className="w-8 h-8" />,
                },
                {
                  label: "Daily Orders",
                  value:
                    marketplaceData.marketStats.dailyOrders.toLocaleString(),
                  icon: <ShoppingCart className="w-8 h-8" />,
                },
                {
                  label: "Customer Rating",
                  value: `${marketplaceData.marketStats.customerSatisfaction}%`,
                  icon: <Star className="w-8 h-8" />,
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
                whileHover={{ scale: 1.05, y: -3 }}
                className="px-16 py-6 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 rounded-3xl font-bold text-white text-xl shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-500/70 transition-all flex items-center gap-4"
              >
                <ShoppingBag className="w-7 h-7" />
                Start Shopping
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-16 py-6 border-2 border-slate-600 hover:border-emerald-500 bg-slate-800/60 hover:bg-slate-700/80 rounded-3xl font-bold text-white text-xl backdrop-blur-sm transition-all flex items-center gap-4"
              >
                <Users className="w-7 h-7" />
                Become a Vendor
              </motion.button>
            </div>

            {/* Footer Statistics */}
            <div className="mt-20 p-8 bg-gradient-to-r from-slate-800/60 via-emerald-900/30 to-slate-800/60 backdrop-blur-xl rounded-3xl border border-emerald-500/20 max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-emerald-400 mb-2">
                    ₹
                    {(
                      marketplaceData.marketStats.totalRevenue / 10000000
                    ).toFixed(1)}
                    Cr+
                  </div>
                  <div className="text-slate-400">Total GMV</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-400 mb-2">
                    {marketplaceData.marketStats.growthRate}%
                  </div>
                  <div className="text-slate-400">YoY Growth</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400 mb-2">
                    24/7
                  </div>
                  <div className="text-slate-400">Customer Support</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-400 mb-2">
                    {marketplaceData.marketStats.averageRating}/5
                  </div>
                  <div className="text-slate-400">Average Rating</div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <span className="text-slate-400">Powered by</span>
                <span className="text-emerald-400 font-bold ml-2">
                  AYUSH Marketplace Platform
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-green-400 font-bold">
                  Certified & Compliant
                </span>
                <span className="text-slate-400 mx-2">•</span>
                <span className="text-blue-400 font-bold">Secure Payments</span>
              </div>
            </div>
          </div>
        </section>

        {/* Cart Sidebar */}
        <CartSidebar
          isOpen={showCartSidebar}
          onClose={() => setShowCartSidebar(false)}
        />
      </div>
    </Layout>
  );
};

export default AyushMarketplace;
