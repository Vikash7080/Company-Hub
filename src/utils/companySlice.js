import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  companies: [],
  showDeleteConfirm: null,
  currentPage: "list",
  editingCompany: null,
  searchQuery: "",   //
};

const companySlice = createSlice({
  name: "companies",
  initialState,
  reducers: {
    addCompany: (state, action) => {
      state.companies.push(action.payload);
      state.currentPage = "list";
      state.editingCompany = null;
    },
    updateCompany: (state, action) => {
      const index = state.companies.findIndex(
        (c) => c.id === action.payload.id
      );
      if (index !== -1) {
        state.companies[index] = action.payload;
      }
      state.currentPage = "list";
      state.editingCompany = null;
    },
    deleteCompany: (state, action) => {
      state.companies = state.companies.filter(
        (c) => c.id !== action.payload
      );
    },
    setShowDeleteConfirm: (state, action) => {
      state.showDeleteConfirm = action.payload;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setEditingCompany: (state, action) => {
      state.editingCompany = action.payload;
    },
    setSearchQuery: (state, action) => {   // 
      state.searchQuery = action.payload;
    },
  },
});

export const {
  addCompany,
  updateCompany,
  deleteCompany,
  setShowDeleteConfirm,
  setCurrentPage,
  setEditingCompany,
  setSearchQuery,  
} = companySlice.actions;

export default companySlice.reducer;
