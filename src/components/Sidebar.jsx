import React from "react";
import { Building2, Plus, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setEditingCompany } from "../utils/companySlice";

const navigationItems = [
  { path: "/companies", label: "All Companies", icon: Building2, end: true },
  { path: "/companies/new", label: "Add New Company", icon: Plus, end: false },
];

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleNavClick = (path) => {
    if (path === "/companies/new") {
      dispatch(setEditingCompany(null));
    }
    navigate(path);
    setSidebarOpen(false);
  };

  return (
    <>
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-xl transform
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          transition-all duration-300 ease-out lg:translate-x-0 lg:static lg:inset-0 lg:shadow-none lg:border-r lg:border-gray-200`}
      >
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-6 bg-gradient-to-r from-green-600 to-emerald-700 text-white shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-lg font-semibold tracking-wide">CompanyHub</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors duration-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-4 space-y-2">
          <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Navigation
          </h3>

          {navigationItems.map(({ path, label, icon: Icon, end }) => {
            let isActive = false;
            if (end && path === "/companies") {
              isActive = location.pathname === "/companies";
            } else if (path === "/companies/new") {
              isActive = location.pathname === "/companies/new";
            } else if (path.includes("/edit")) {
              isActive = location.pathname.includes("/edit");
            }

            return (
              <button
                key={path}
                onClick={() => handleNavClick(path)}
                className={`group flex items-center w-full text-left px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-green-50 text-green-700 shadow-sm border border-green-200"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                <div
                  className={`flex items-center justify-center w-9 h-9 rounded-lg mr-3 transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-br from-green-500 to-emerald-600 shadow-md"
                      : "bg-gray-100 group-hover:bg-green-100"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive
                        ? "text-white"
                        : "text-gray-500 group-hover:text-green-600"
                    }`}
                  />
                </div>
                <span>{label}</span>
                {isActive && (
                  <div className="ml-auto w-2 h-2 rounded-full bg-green-500 shadow-sm"></div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden cursor-pointer"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
}
