import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Layout from "./components/Layout";
import CompanyList from "./components/CompanyList";
import CompanyForm from "./components/CompanyForm";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Layout sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
      <Routes>
        
        <Route path="/" element={<Navigate to="/companies" replace />} />

        
        <Route path="/companies" element={<CompanyList />} />
        <Route path="/companies/new" element={<CompanyForm />} />
        <Route path="/companies/:id/edit" element={<CompanyForm />} />
      </Routes>

      <ToastContainer
          position="top-right"
          autoClose={3000}  
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"   
        />

    </Layout>
  );
}
