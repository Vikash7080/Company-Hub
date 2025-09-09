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

## 🛠️ Technologies Used

- **Frontend Framework**: React.js
- **Styling**: HTML5 & CSS3
- **Icons**: Lucide React Icons
- **Notifications**: React Toastify
- **Form Handling**: React Hooks (useState, useEffect)
- **Date Handling**: Native JavaScript Date API

## 📁 Project Structure

```
company-crud-app/
├── src/
│   ├── components/
│   │   ├── CompanyList.jsx
│   │   ├── NewCompany.jsx
│   │   ├── SideNavigation.jsx
│   │   └── FormComponents/
│   │       ├── CompanyBasicInfo.jsx
│   │       ├── EmployeeInfo.jsx
│   │       ├── SkillsInfo.jsx
│   │       └── EducationInfo.jsx
│   ├── styles/
│   │   ├── App.css
│   │   ├── CompanyList.css
│   │   ├── Forms.css
│   │   └── Navigation.css
│   ├── utils/
│   │   └── validation.js
│   └── App.js
├── public/
│   └── index.html
├── package.json
└── README.md
```

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/company-crud-app.git
   cd company-crud-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📝 Form Fields & Validation

### Company Basic Information
| Field | Type | Validation |
|-------|------|------------|
| Company Name | Text | Required, Max 50 characters |
| Company Address | Textarea | Optional |
| Email | Email | Required, Max 100 characters |
| Phone Number | Tel | Required, Max 15 characters |

### Employee Information
| Field | Type | Validation |
|-------|------|------------|
| Employee Name | Text | Required, Max 25 characters |
| Designation | Select | Required (Developer/Manager/System Admin/Team Lead/PM) |
| Join Date | Date | Required, Past dates only |
| Email | Email | Required, Max 100 characters |
| Phone Number | Tel | Required, Max 15 characters |

### Skills Information
| Field | Type | Validation |
|-------|------|------------|
| Skill Set Name | Multi-select | Required, Virtual scroll enabled |
| Skill Rating | Number | Required, Range 1-5 |

**Available Skills**: Java, Angular, CSS, HTML, JavaScript, UI, SQL, React, PHP, GIT, AWS, Python, Django, C, C++, C#, Unity, R, AI, NLP, Photoshop, Node.js

### Education Information
| Field | Type | Validation |
|-------|------|------------|
| School/College Name | Text | Required, Max 50 characters |
| Course Name | Text | Required, Max 25 characters |
| Completed Year | Month/Year | Required, Format: Mar 2021 |

## 💾 Data Structure

The application stores company data in the following JSON format:

```json
{
  "companyName": "string",
  "address": "string",
  "email": "string",
  "phoneNumber": "string",
  "empInfo": [
    {
      "empName": "string",
      "designation": "number",
      "joinDate": "date",
      "email": "string",
      "phoneNumber": "string",
      "skillInfo": [
        {
          "skillName": "string",
          "skillRating": "number"
        }
      ],
      "educationInfo": [
        {
          "instituteName": "string",
          "courseName": "string",
          "completedYear": "string"
        }
      ]
    }
  ]
}
```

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

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-toastify": "^9.1.0",
  "lucide-react": "^0.263.1"
}
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourname)

## 🙏 Acknowledgments

- Assignment provided by [Company Name]
- Icons by Lucide React
- Toast notifications by React Toastify

## 📞 Support

For support, email: your.email@example.com

---

**Note**: This project was developed as part of a UI development internship assignment, demonstrating proficiency in React.js, form handling, state management, and CRUD operations.