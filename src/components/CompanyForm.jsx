import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { addCompany, updateCompany } from "../utils/companySlice";
import SkillForm from "./SkillForm";
import EducationForm from "./EducationForm";
import EmployeeForm from "./EmployeeForm";
import { Loader2 } from "lucide-react";
import { toast } from "react-toastify";

export default function CompanyForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { companies } = useSelector((state) => state.companies);

  const existingCompany = id ? companies.find((c) => c.id === id) : null;

  const [formData, setFormData] = useState({
    companyName: "",
    companyAddress: "",
    email: "",
    phoneNumber: "",
    createdAt: new Date().toISOString().split("T")[0],
    employee: {
      employeeName: "",
      designation: "",
      joinDate: "",
      email: "",
      phoneNumber: "",
    },
    skills: [],
    education: [{ schoolName: "", courseName: "", completedYear: "" }],
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (existingCompany) {
      setFormData(existingCompany);
    } else {
      setFormData({
        companyName: "",
        companyAddress: "",
        email: "",
        phoneNumber: "",
        createdAt: new Date().toISOString().split("T")[0],
        employee: {
          employeeName: "",
          designation: "",
          joinDate: "",
          email: "",
          phoneNumber: "",
        },
        skills: [],
        education: [{ schoolName: "", courseName: "", completedYear: "" }],
      });
    }
  }, [existingCompany, id]);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      if (existingCompany) {
        dispatch(updateCompany(formData));
        toast.success("Company updated successfully ✅");
      } else {
        dispatch(addCompany({ ...formData, id: Date.now().toString() }));
        toast.success("Company added successfully 🎉");
      }
      setLoading(false);
      navigate("/companies");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-green-700 mb-2">
            {existingCompany ? "Update Company" : "Add a New Company"}
          </h2>
          <p className="text-gray-500">
            {existingCompany
              ? "Modify company information"
              : "Fill in the details to add a new company"}
          </p>
        </div>

        {/* Company Info Section */}
        <div className="max-w-4xl mx-auto p-8 bg-white rounded-2xl shadow-lg border border-gray-200">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-green-600 rounded-xl shadow-md">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m0 0H3m16 0v-3.87a3.37 3.37 0 00-.94-2.61c-.26-.26-.61-.42-1.06-.42h-2.28c-.45 0-.8.16-1.06.42A3.37 3.37 0 0013 17.13V21"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800">
                Company Information
              </h3>
              <p className="text-gray-500 text-sm">
                Enter basic company details
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-green-300 hover:shadow-md transition-all duration-300">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => handleChange("companyName", e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 text-gray-900 placeholder-gray-400 bg-white"
                  placeholder="Enter company name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Company Address
                </label>
                <textarea
                  value={formData.companyAddress}
                  onChange={(e) => handleChange("companyAddress", e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 text-gray-900 placeholder-gray-400 bg-white"
                  placeholder="Enter company address"
                  rows="3"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 text-gray-900 placeholder-gray-400 bg-white"
                    placeholder="company@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => handleChange("phoneNumber", e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 text-gray-900 placeholder-gray-400 bg-white"
                    placeholder="+91-3333333333"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Date Created
                </label>
                <input
                  type="date"
                  value={formData.createdAt}
                  onChange={(e) => handleChange("createdAt", e.target.value)}
                  className="px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 text-gray-900 bg-white max-w-xs"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Employee Section */}
        <EmployeeForm formData={formData} setFormData={setFormData} />

        {/* Skills Section */}
        <SkillForm formData={formData} setFormData={setFormData} />

        {/* Education Section */}
        <EducationForm formData={formData} setFormData={setFormData} />

        {/* Submit Buttons */}
        <div className="max-w-4xl mx-auto p-8 bg-white rounded-2xl shadow-lg border border-gray-200">
          <div className="flex justify-end items-center gap-4">
            {/* Cancel Button */}
            <button
              type="button"
              onClick={() => navigate("/companies")}
              className="px-8 py-3 rounded-lg border border-gray-300 text-gray-600 font-medium hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <span>Cancel</span>
            </button>

            {/* Add/Update Company Button */}
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <span>{existingCompany ? "Update Company" : "Add Company"}</span>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
