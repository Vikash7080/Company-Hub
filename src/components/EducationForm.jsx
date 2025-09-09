import React from "react";
import { Plus, X, GraduationCap } from "lucide-react";

export default function EducationForm({ formData, setFormData }) {
  const handleEducationChange = (index, field, value) => {
    const updatedEducation = [...formData.education];
    updatedEducation[index] = {
      ...updatedEducation[index], // clone object to avoid mutation
      [field]: value,
    };
    setFormData({ ...formData, education: updatedEducation });
  };

  const addEducation = () => {
    setFormData({
      ...formData,
      education: [...formData.education, { schoolName: "", courseName: "", completedYear: "" }],
    });
  };

  const removeEducation = (index) => {
    const updatedEducation = formData.education.filter((_, i) => i !== index);
    setFormData({ ...formData, education: updatedEducation });
  };

  const formatCompletedYear = (value) => {
    if (value.includes("-")) {
      const date = new Date(value);
      return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
    }
    return value;
  };

  return (
    <div className="max-w-4xl mx-auto p-6 sm:p-8 bg-white rounded-2xl shadow-lg border border-gray-200">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-green-600 rounded-xl shadow-md">
          <GraduationCap className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-800">Education</h3>
          <p className="text-gray-500 text-sm">Add your educational background</p>
        </div>
      </div>

      {/* Education Cards */}
      <div className="space-y-6">
        {formData.education.map((edu, index) => (
          <div
            key={index}
            className="group relative bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-green-300 hover:shadow-md transition-all duration-300"
          >
            {/* Card header with remove button */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">
                  Education {index + 1}
                </span>
              </div>
              {formData.education.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeEducation(index)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Form fields */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">College Name</label>
                <input
                  type="text"
                  value={edu.schoolName}
                  onChange={(e) => handleEducationChange(index, "schoolName", e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 placeholder-gray-400"
                  placeholder="e.g., Stanford University"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Course Name</label>
                <input
                  type="text"
                  value={edu.courseName}
                  onChange={(e) => handleEducationChange(index, "courseName", e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 placeholder-gray-400"
                  placeholder="e.g., Bachelor of Science"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Completed Year</label>
                <input
                  type="text"
                  value={edu.completedYear}
                  onChange={(e) => handleEducationChange(index, "completedYear", e.target.value)}
                  onBlur={(e) => {
                    const formatted = formatCompletedYear(e.target.value);
                    if (formatted !== e.target.value) {
                      handleEducationChange(index, "completedYear", formatted);
                    }
                  }}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 placeholder-gray-400"
                  placeholder="e.g., Mar 2021"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add education button */}
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={addEducation}
          className="group flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-xl shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 cursor-pointer"
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-200" />
          Add Education
        </button>
      </div>
    </div>
  );
}
