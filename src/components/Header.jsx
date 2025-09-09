import React from "react";
import { Menu, Building2 } from "lucide-react";
import { useLocation, useParams } from "react-router-dom";

export default function Header({ setSidebarOpen }) {
  const location = useLocation();
  const { id } = useParams();

  const getTitle = () => {
    if (location.pathname === "/companies") return "CompanyHub Management";
    if (location.pathname === "/companies/new") return "Add a New Company";
    if (id) return "Edit CompanyHub Profile";
    return "CompanyHub Dashboard";
  };

  return (
    <header className="relative bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm">
      <div className="relative flex items-center justify-between px-6 py-4">
        {/* Left Section */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => setSidebarOpen && setSidebarOpen(true)}
            className="lg:hidden group relative p-3 rounded-xl bg-white/60 hover:bg-white border border-gray-200 hover:border-green-300 transition-all duration-300 hover:shadow-md cursor-pointer"
          >
            <Menu className="w-5 h-5 text-gray-600 group-hover:text-green-600 transition-colors" />
          </button>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center justify-center w-12 h-12 rounded-2xl bg-green-600 shadow-md">
              <Building2 className="w-6 h-6 text-white drop-shadow-sm" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
                {getTitle()}
              </h1>
            </div>
          </div>
        </div>

    
        <div className="flex items-center gap-3"></div>
      </div>
    </header>
  );
}
