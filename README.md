# Company Management CRUD Application

A comprehensive web application for managing company and employee information with full CRUD (Create, Read, Update, Delete) functionality.

## 📋 Overview

This application provides a user-friendly interface for managing company data, including basic company information, employee details, skills, and education records. Built with modern web technologies, it features a responsive design with side navigation and robust form validation.

## ✨ Features

### Core Functionality
- **Create**: Add new companies with detailed employee information
- **Read**: View all companies in a structured table format
- **Update**: Edit existing company and employee details
- **Delete**: Remove companies with confirmation prompts

### Key Components
- 📊 **Company List Page** - Tabular view of all companies
- ➕ **New Company Form** - Multi-section form for data entry
- 🎯 **Side Navigation** - Easy navigation between views
- ✅ **Form Validation** - Real-time validation with error messages
- 🔔 **Toast Notifications** - Success/error feedback using Toastify

## 🗄️ State Management with Redux

- The application uses **Redux Toolkit** for centralized state management.  
- **redux-persist** is integrated to store data in local storage, ensuring persistence across page reloads.  
- All company, employee, skills, and education information is stored in the **Redux store**.  
- When the application loads for the first time:
  - The **Company List page** fetches data directly from the Redux store.  
  - Since no companies exist initially, the page displays a **“No Data Available”** state.  
- As soon as a user creates a company, the new record is dispatched to the Redux store and immediately appears in the Company List.  

This design ensures predictable state flow, persistence, and scalability for larger datasets.

## 🛠️ Technologies Used

- **Frontend Framework**: React.js
- **State Management**: Redux Toolkit + React Redux
- **Persistence**: redux-persist
- **Styling**: TailwindCSS
- **Icons**: Lucide React Icons
- **Notifications**: React Toastify
- **Routing**: React Router DOM
- **Form Handling**: React Hooks (useState, useEffect)
- **Date Handling**: Native JavaScript Date API


## 🎨 UI Components

### Company List Table
- Displays all companies with columns:
  - Company Name
  - Email
  - Phone Number
  - Created At
  - Actions (Edit/Delete icons)

### Side Navigation
- **Company List**: Navigate to view all companies
- **New Company**: Navigate to add new company form

### Notifications
- Success: "Company details saved successfully"
- Delete Confirmation: Alert dialog before deletion
- Validation Errors: Inline error messages

## ⚡ Key Features Implementation

### Form Validation
- Real-time validation on input change
- Error messages displayed below each field
- Submit button disabled until all validations pass

### CRUD Operations
- **Create**: Multi-step form with nested data structure
- **Read**: Paginated table view with search functionality
- **Update**: Pre-populated forms for editing
- **Delete**: Confirmation modal with cascade delete

### Responsive Design
- Mobile-first approach
- Collapsible side navigation on smaller screens
- Responsive tables with horizontal scroll


**Note**: This project was developed as part of a UI development internship assignment, demonstrating proficiency in React.js, form handling, state management, and CRUD operations.
