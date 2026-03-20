import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import {
  Upload,
  Building2,
  DollarSign,
  Target,
  FileText,
  Sparkles,
  Award,
  CheckCircle,
  X,
  AlertCircle
} from "lucide-react";

const CreateStartup = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [currentStep, setCurrentStep] = useState(1);
  
  const [formData, setFormData] = useState({
    startupName: "",
    sector: "",
    fundingStage: "pre_seed",
    fundingRequired: "",
    description: "",
  });

  // Industry sectors based on your needs
  const sectors = [
    "Technology",
    "Healthcare",
    "Fintech",
    "E-commerce",
    "SaaS",
    "AI & Machine Learning",
    "Clean Energy",
    "Biotech",
    "EdTech",
    "FoodTech",
    "Real Estate",
    "Retail",
    "Manufacturing",
    "Transportation",
    "Other"
  ];

  // Funding stages that match typical startup stages
  const fundingStages = [
    { value: "idea", label: "Idea Stage", description: "Just an idea, no MVP yet" },
    { value: "pre_seed", label: "Pre-Seed", description: "MVP in development" },
    { value: "seed", label: "Seed", description: "MVP ready, early traction" },
    { value: "series_a", label: "Series A", description: "Product-market fit, scaling" },
    { value: "series_b", label: "Series B", description: "Rapid growth and expansion" },
    { value: "series_c", label: "Series C+", description: "Market leader, further expansion" }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.startupName.trim()) {
      newErrors.startupName = "Startup name is required";
    } else if (formData.startupName.length < 3) {
      newErrors.startupName = "Startup name must be at least 3 characters";
    }
    
    if (!formData.sector) {
      newErrors.sector = "Please select an industry sector";
    }
    
    if (!formData.fundingStage) {
      newErrors.fundingStage = "Please select funding stage";
    }
    
    if (!formData.fundingRequired) {
      newErrors.fundingRequired = "Funding amount is required";
    } else if (parseFloat(formData.fundingRequired) <= 0) {
      newErrors.fundingRequired = "Funding amount must be greater than 0";
    }
    
    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.length < 50) {
      newErrors.description = "Description should be at least 50 characters";
    } else if (formData.description.length > 5000) {
      newErrors.description = "Description should not exceed 5000 characters";
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Jump to first step with error
      if (validationErrors.startupName || validationErrors.sector) {
        setCurrentStep(1);
      } else if (validationErrors.fundingStage || validationErrors.fundingRequired) {
        setCurrentStep(2);
      } else {
        setCurrentStep(3);
      }
      return;
    }
    
    setIsLoading(true);
    setErrors({});

    try {
      // Format data for backend
      const submitData = {
        ...formData,
        fundingRequired: parseFloat(formData.fundingRequired)
      };

      // Make API call
      const response = await axios.post(
        "http://localhost:5000/api/startups",
        submitData,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      // Show success message
      alert("🎉 Startup created successfully!");
      
      // Update user context to indicate they now have a startup
      // You might want to add this to your AuthContext
      
      // Redirect to My Startup page
      navigate("/startup/mine");
      
    } catch (error) {
      console.error("Error creating startup:", error);
      
      // Handle specific error messages from backend
      if (error.response) {
        if (error.response.status === 400 && error.response.data.message === "Startup already exists") {
          setErrors({ general: "You already have a startup profile. You can edit it from 'My Startup' page." });
          navigate("/startup/mine");
          return;
        }
        setErrors({ general: error.response.data.message || "Failed to create startup" });
      } else if (error.request) {
        setErrors({ general: "Network error. Please check your connection." });
      } else {
        setErrors({ general: "Something went wrong. Please try again." });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            {/* Startup Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Startup Name *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Building2 className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  name="startupName"
                  required
                  value={formData.startupName}
                  onChange={handleChange}
                  className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 ${
                    errors.startupName ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Enter your startup name"
                />
              </div>
              {errors.startupName && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.startupName}
                </p>
              )}
            </div>

            {/* Industry Sector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Industry Sector *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Target className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  name="sector"
                  required
                  value={formData.sector}
                  onChange={handleChange}
                  className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 appearance-none ${
                    errors.sector ? 'border-red-300' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Industry Sector</option>
                  {sectors.map(sector => (
                    <option key={sector} value={sector}>{sector}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {errors.sector && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.sector}
                </p>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            {/* Funding Stage */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Funding Stage *
              </label>
              <div className={`space-y-3 ${errors.fundingStage ? 'border-red-300' : ''}`}>
                {fundingStages.map(stage => (
                  <label
                    key={stage.value}
                    className={`flex items-center p-4 border rounded-xl cursor-pointer transition duration-200 ${
                      formData.fundingStage === stage.value
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name="fundingStage"
                      value={stage.value}
                      checked={formData.fundingStage === stage.value}
                      onChange={handleChange}
                      className="h-4 w-4 text-blue-600"
                    />
                    <div className="ml-3">
                      <span className="font-medium text-gray-900">{stage.label}</span>
                      <p className="text-sm text-gray-500">{stage.description}</p>
                    </div>
                  </label>
                ))}
              </div>
              {errors.fundingStage && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.fundingStage}
                </p>
              )}
            </div>

            {/* Funding Required */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Funding Required ($) *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <DollarSign className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="number"
                  name="fundingRequired"
                  required
                  min="0"
                  step="1000"
                  value={formData.fundingRequired}
                  onChange={handleChange}
                  className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 ${
                    errors.fundingRequired ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Enter amount needed (e.g., 50000)"
                />
              </div>
              {errors.fundingRequired && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.fundingRequired}
                </p>
              )}
              <p className="mt-2 text-sm text-gray-500">
                Typical ranges: Pre-seed: $10K-$150K, Seed: $150K-$2M, Series A: $2M-$15M
              </p>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Startup Description *
              </label>
              <textarea
                name="description"
                required
                value={formData.description}
                onChange={handleChange}
                rows="8"
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 ${
                  errors.description ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Describe your startup, what problem it solves, your target market, competitive advantage, and vision..."
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.description}
                </p>
              )}
              <div className="flex justify-between mt-2">
                <p className="text-sm text-gray-500">
                  {formData.description.length}/5000 characters
                </p>
                <p className="text-sm text-gray-500">
                  {formData.description.length >= 50 ? '✅' : '❌'} Minimum 50 characters
                </p>
              </div>
            </div>

            {/* Description Tips */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <h4 className="font-medium text-blue-900 mb-2 flex items-center">
                <FileText className="h-4 w-4 mr-2" />
                What to include in your description:
              </h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• What problem does your startup solve?</li>
                <li>• How does your solution work?</li>
                <li>• Who are your target customers?</li>
                <li>• What makes you different from competitors?</li>
                <li>• Your short-term and long-term goals</li>
                <li>• Your team's expertise (if relevant)</li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const steps = [
    { number: 1, title: "Basic Info", icon: Building2 },
    { number: 2, title: "Funding", icon: DollarSign },
    { number: 3, title: "Description", icon: FileText },
  ];

  const handleNext = () => {
    // Validate current step before proceeding
    let stepErrors = {};
    
    if (currentStep === 1) {
      if (!formData.startupName.trim()) {
        stepErrors.startupName = "Startup name is required";
      }
      if (!formData.sector) {
        stepErrors.sector = "Please select an industry sector";
      }
    } else if (currentStep === 2) {
      if (!formData.fundingStage) {
        stepErrors.fundingStage = "Please select funding stage";
      }
      if (!formData.fundingRequired) {
        stepErrors.fundingRequired = "Funding amount is required";
      }
    }
    
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit(new Event('submit'));
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full mb-4">
          <Sparkles className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Create Your Startup Profile
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Complete your profile to start matching with investors. Required fields are marked with *.
        </p>
      </div>

      {/* General Error Message */}
      {errors.general && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
          <div className="flex items-center">
            <AlertCircle className="h-5 w-5 text-red-600 mr-3" />
            <p className="text-red-600">{errors.general}</p>
          </div>
        </div>
      )}

      {/* Progress Steps */}
      <div className="mb-10">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-4 left-0 right-0 h-1 bg-gray-200 -z-10"></div>
          <div 
            className="absolute top-4 left-0 h-1 bg-green-600 -z-10 transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          ></div>
          
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${
                  currentStep >= step.number
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                <step.icon className="h-4 w-4" />
              </div>
              <span className={`text-sm font-medium ${
                currentStep >= step.number ? 'text-green-700' : 'text-gray-500'
              }`}>
                {step.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Form Container */}
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Step {currentStep}: {steps[currentStep - 1]?.title}
          </h2>
          <p className="text-gray-600">
            {currentStep === 1 && "Tell us about your startup's basic information"}
            {currentStep === 2 && "Share your funding status and requirements"}
            {currentStep === 3 && "Describe your startup in detail to attract investors"}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {renderStep()}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-10 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={handleBack}
              disabled={currentStep === 1}
              className={`px-6 py-3 rounded-xl font-medium transition duration-200 ${
                currentStep === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Back
            </button>
            
            <div className="text-right">
              <button
                type="button"
                onClick={handleNext}
                disabled={isLoading}
                className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium rounded-xl hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 shadow-lg hover:shadow-xl"
              >
                {isLoading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating...
                  </span>
                ) : currentStep === steps.length ? (
                  <span className="flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Create Startup
                  </span>
                ) : (
                  <span className="flex items-center">
                    Next
                    <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                )}
              </button>
              <p className="text-xs text-gray-500 mt-2">
                {currentStep} of {steps.length} steps
              </p>
            </div>
          </div>
        </form>
      </div>

     
    </div>
  );
};

export default CreateStartup;