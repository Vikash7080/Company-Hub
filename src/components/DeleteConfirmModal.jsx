import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteCompany, setShowDeleteConfirm } from "../utils/companySlice";
import { AlertTriangle, X, Trash2 } from "lucide-react";

export default function DeleteConfirmModal() {
  const dispatch = useDispatch();
  const { showDeleteConfirm } = useSelector((state) => state.companies);

  if (!showDeleteConfirm) return null;

  const handleConfirm = () => {
    dispatch(deleteCompany(showDeleteConfirm));
    dispatch(setShowDeleteConfirm(null));
  };

  const handleCancel = () => {
    dispatch(setShowDeleteConfirm(null));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md transform transition-all duration-300 scale-100 opacity-100 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Delete Company</h2>
              <p className="text-sm text-gray-500">This action cannot be undone</p>
            </div>
          </div>
          <button
            onClick={handleCancel}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors duration-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Warning Content */}
        <div className="mb-8">
          <div className="bg-red-50 border border-red-200 rounded-xl p-3">
            <div className="flex items-start space-x-3">
              <Trash2 className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-red-800 mb-1">
                  Permanent Deletion Warning
                </h3>
                <p className="text-sm text-red-700">
                  Are you sure you want to delete this company? This action is
                  permanent and cannot be undone. All associated data will be lost.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-3">
          <button
            onClick={handleCancel}
            className="px-6 py-3 rounded-xl border border-gray-200 text-gray-700 font-medium bg-gray-50 hover:bg-gray-100 transition-all duration-200 flex items-center space-x-2 cursor-pointer"
          >
            <span>Keep Company</span>
          </button>
          <button
            onClick={handleConfirm}
            className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-xl hover:from-red-700 hover:to-red-800 focus:ring-2 focus:ring-red-400 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete Forever</span>
          </button>
        </div>
      </div>
    </div>
  );
}
