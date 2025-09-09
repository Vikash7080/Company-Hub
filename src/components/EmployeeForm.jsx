import React from "react";
import { User } from "lucide-react";

export default function EmployeeForm({ formData, setFormData }) {
  
  const employee = formData?.employee || {
    employeeName: "",
    designation: "",
    joinDate: "",
    email: "",
    phoneNumber: ""
  };

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      employee: { ...employee, [field]: value },
    });
  };

  const designations = ["Developer", "Manager", "System Admin", "Team Lead", "PM"];

  return (
    <div className="max-w-4xl mx-auto p-8 bg-gradient-to-br from-slate-50 to-white rounded-2xl shadow-xl border border-slate-200">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl shadow-lg">
          <User className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            Employee Information
          </h3>
          <p className="text-slate-500 text-sm">Add employee details</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-slate-200 hover:border-green-300 hover:shadow-lg transition-all duration-300">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Employee Name
              </label>
              <input
                type="text"
                value={employee.employeeName}
                onChange={(e) => handleChange("employeeName", e.target.value)}
                maxLength={25}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 text-gray-900 placeholder-gray-400 bg-gray-50/50 hover:bg-white focus:bg-white"
                placeholder="Enter employee name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Designation
              </label>
              <select
                value={employee.designation}
                onChange={(e) => handleChange("designation", e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 text-gray-900 bg-gray-50/50 hover:bg-white focus:bg-white"
              >
                <option value="">Select designation</option>
                {designations.map((d, i) => (
                  <option key={i} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Join Date
            </label>
            <input
              type="date"
              value={employee.joinDate}
              max={new Date().toISOString().split("T")[0]} 
              onChange={(e) => handleChange("joinDate", e.target.value)}
              required
              className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 text-gray-900 bg-gray-50/50 hover:bg-white focus:bg-white max-w-xs"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Employee Email
              </label>
              <input
                type="email"
                value={employee.email}
                onChange={(e) => handleChange("email", e.target.value)}
                maxLength={100}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 text-gray-900 placeholder-gray-400 bg-gray-50/50 hover:bg-white focus:bg-white"
                placeholder="employee@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Employee Phone Number
              </label>
              <input
                type="tel"
                value={employee.phoneNumber}
                onChange={(e) => handleChange("phoneNumber", e.target.value)}
                maxLength={15}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 text-gray-900 placeholder-gray-400 bg-gray-50/50 hover:bg-white focus:bg-white"
                placeholder="+91-9876543210"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}