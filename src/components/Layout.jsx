import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import DeleteConfirmModal from "./DeleteConfirmModal";
import { useSelector } from "react-redux";

export default function Layout({ children, sidebarOpen, setSidebarOpen }) {
  const { showDeleteConfirm } = useSelector((state) => state.companies);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
        <Header setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-auto px-4 py-6 sm:px-6 lg:px-8">
          {children || <Outlet />}
        </main>
      </div>

    
      {showDeleteConfirm && <DeleteConfirmModal />}
    </div>
  );
}
