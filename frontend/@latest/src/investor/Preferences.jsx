import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Target,
  DollarSign,
  TrendingUp,
  Globe,
  Filter,
  Briefcase,
  Calendar,
  AlertCircle,
  CheckCircle,
  Save,
  ArrowLeft,
  XCircle,
  Star,
  Shield,
  Zap,
  Building2,
  PieChart,
  Users
} from "lucide-react";

const Preferences = () => {
  const [preferences, setPreferences] = useState({
    preferredSectors: [],
    minInvestment: "",
    maxInvestment: "",
    preferredStage: "",
    investmentPhilosophy: "",
    geographicFocus: "",
    dealFlowPreference: "",
    riskTolerance: "medium",
    investmentHorizon: "",
    checkSize: "",
    teamExperience: "",
    marketSize: "",
    exitStrategy: ""
  });
  
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  // Available options
  const sectors = [
    "Technology",
    "Healthcare",
    "Fintech",
    "Renewable Energy",
    "E-commerce",
    "SaaS",
    "AI & Machine Learning",
    "Biotech",
    "EdTech",
    "CleanTech",
    "Real Estate Tech",
    "Cybersecurity",
    "Gaming",
    "Food & Beverage",
    "Consumer Goods"
  ];

  const fundingStages = [
    { value: "pre_seed", label: "Pre-Seed" },
    { value: "seed", label: "Seed" },
    { value: "series_a", label: "Series A" },
    { value: "series_b", label: "Series B" },
    { value: "series_c", label: "Series C+" }
  ];

  const investmentHorizons = [
    { value: "short", label: "Short-term (1-3 years)" },
    { value: "medium", label: "Medium-term (3-5 years)" },
    { value: "long", label: "Long-term (5+ years)" }
  ];

  const riskTolerances = [
    { value: "low", label: "Low", color: "bg-green-100 text-green-800" },
    { value: "medium", label: "Medium", color: "bg-yellow-100 text-yellow-800" },
    { value: "high", label: "High", color: "bg-red-100 text-red-800" }
  ];

  const dealFlowPreferences = [
    { value: "high", label: "High volume, quick decisions" },
    { value: "medium", label: "Balanced approach" },
    { value: "low", label: "Selective, deep due diligence" }
  ];

  const teamExperiences = [
    { value: "experienced", label: "Experienced team required" },
    { value: "mixed", label: "Mix of experience and new talent" },
    { value: "flexible", label: "Flexible on team experience" }
  ];

  const marketSizes = [
    { value: "large", label: "Large market (>$1B)" },
    { value: "medium", label: "Medium market ($100M-$1B)" },
    { value: "small", label: "Niche market (<$100M)" }
  ];

  const exitStrategies = [
    { value: "acquisition", label: "Acquisition" },
    { value: "ipo", label: "IPO" },
    { value: "secondary", label: "Secondary sale" },
    { value: "dividend", label: "Dividend payout" }
  ];

  // Fetch existing preferences
  useEffect(() => {
    fetchPreferences();
  }, []);

  const fetchPreferences = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(
        "http://localhost:5000/api/investors/preferences",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      
      if (response.data) {
        setPreferences(prev => ({
          ...prev,
          ...response.data,
          preferredSectors: response.data.preferredSectors || [],
          minInvestment: response.data.minInvestment || "",
          maxInvestment: response.data.maxInvestment || "",
          preferredStage: response.data.preferredStage || "",
          investmentPhilosophy: response.data.investmentPhilosophy || "",
          geographicFocus: response.data.geographicFocus || "",
          dealFlowPreference: response.data.dealFlowPreference || "",
          riskTolerance: response.data.riskTolerance || "medium",
          investmentHorizon: response.data.investmentHorizon || "",
          checkSize: response.data.checkSize || "",
          teamExperience: response.data.teamExperience || "",
          marketSize: response.data.marketSize || "",
          exitStrategy: response.data.exitStrategy || ""
        }));
      }
    } catch (error) {
      if (error.response?.status !== 404) {
        setError("Failed to load preferences");
        console.error("Error fetching preferences:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSectorToggle = (sector) => {
    setPreferences(prev => {
      const isSelected = prev.preferredSectors.includes(sector);
      return {
        ...prev,
        preferredSectors: isSelected
          ? prev.preferredSectors.filter(s => s !== sector)
          : [...prev.preferredSectors, sector]
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await axios.post(
        "http://localhost:5000/api/investors/preferences",
        preferences,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setSuccess("Preferences saved successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      setError("Failed to save preferences");
      console.error("Error saving preferences:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field, value) => {
    setPreferences(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-12 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading your preferences...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Dashboard
        </button>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Investment Preferences</h1>
            <p className="text-gray-600">
              Customize your investment criteria to get better startup matches
            </p>
          </div>
          <div className="p-3 bg-green-100 rounded-lg">
            <Target className="h-8 w-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Success/Error Messages */}
      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-700 flex items-center">
            <CheckCircle className="h-5 w-5 mr-2" />
            {success}
          </p>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 flex items-center">
            <AlertCircle className="h-5 w-5 mr-2" />
            {error}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Preferences Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <Target className="h-5 w-5 text-green-600 mr-2" />
            Basic Preferences
          </h2>
          
          <div className="space-y-6">
            {/* Preferred Sectors */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                <span className="flex items-center">
                  <Building2 className="h-4 w-4 mr-2" />
                  Preferred Sectors
                </span>
                <span className="text-sm text-gray-500">Select sectors you're interested in</span>
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {sectors.map((sector) => (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => handleSectorToggle(sector)}
                    className={`px-4 py-3 rounded-lg border text-sm font-medium transition duration-200 ${
                      preferences.preferredSectors.includes(sector)
                        ? "bg-green-100 border-green-500 text-green-700"
                        : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {sector}
                  </button>
                ))}
              </div>
            </div>

            {/* Funding Stage */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                <span className="flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Preferred Funding Stage
                </span>
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {fundingStages.map((stage) => (
                  <button
                    key={stage.value}
                    type="button"
                    onClick={() => handleChange("preferredStage", stage.value)}
                    className={`px-4 py-3 rounded-lg border text-sm font-medium transition duration-200 ${
                      preferences.preferredStage === stage.value
                        ? "bg-blue-100 border-blue-500 text-blue-700"
                        : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {stage.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Investment Range */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <span className="flex items-center">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Minimum Investment
                  </span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-500">$</span>
                  </div>
                  <input
                    type="number"
                    value={preferences.minInvestment}
                    onChange={(e) => handleChange("minInvestment", e.target.value)}
                    className="pl-8 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g., 25000"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <span className="flex items-center">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Maximum Investment
                  </span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-500">$</span>
                  </div>
                  <input
                    type="number"
                    value={preferences.maxInvestment}
                    onChange={(e) => handleChange("maxInvestment", e.target.value)}
                    className="pl-8 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g., 500000"
                  />
                </div>
              </div>
            </div>

           
          </div>
        </div>

       

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200 font-medium flex items-center"
          >
            <XCircle className="h-5 w-5 mr-2" />
            Cancel
          </button>
          
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition duration-200 font-medium flex items-center shadow-lg hover:shadow-xl"
          >
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Saving...
              </>
            ) : (
              <>
                <Save className="h-5 w-5 mr-2" />
                Save Preferences
              </>
            )}
          </button>
        </div>
      </form>

     
    </div>
  );
};

export default Preferences;