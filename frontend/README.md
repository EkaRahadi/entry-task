# Authentication App - Frontend

A modern React authentication interface built with Vite, Material UI, and React Hook Form.

## 🚀 Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **UI Library**: Material UI (MUI)
- **Form Handling**: React Hook Form
- **Routing**: React Router DOM
- **Validation**: Custom validation functions (no external libraries)

## 📦 Available Scripts

### Development
```bash
npm run dev      # Start development server (http://localhost:3000)
```

### Production
```bash
npm run build    # Build for production
npm run preview  # Preview production build
```

### Code Quality
```bash
npm run lint     # Run ESLint
npm run lint:fix # Auto-fix ESLint issues
```

### Testing
```bash
npm run test     # Run tests with Vitest
npm run test:ui  # Run tests with UI
```

## 🎯 Features

- ✅ **Beautiful Gradient UI**: Modern design with purple-blue and pink-red gradients
- ✅ **Authentication Forms**: Login and Registration forms with validation
- ✅ **Form Validation**: Real-time validation with custom rules
- ✅ **Loading States**: Visual feedback during form submission
- ✅ **Success Messages**: Auto-dismissing success alerts
- ✅ **Responsive Design**: Works on all screen sizes
- ✅ **Modern Build**: Fast development server with HMR
- ✅ **Code Splitting**: Optimized production builds

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── auth/           # Authentication components
│   │   │   ├── AuthFields.jsx     # Reusable form fields
│   │   │   ├── LoginForm.jsx      # Login form
│   │   │   └── RegisterForm.jsx  # Registration form
│   │   └── common/         # Common UI components
│   │       ├── AlertMessage.jsx   # Success/error alerts
│   │       └── LoadingSpinner.jsx # Loading indicators
│   ├── pages/              # Page components
│   │   ├── Login.jsx       # Login page
│   │   ├── Register.jsx    # Registration page
│   │   └── Dashboard.jsx   # Dashboard page
│   ├── utils/              # Utility functions
│   │   └── validators.js   # Custom validation functions
│   ├── App.jsx             # Main app with routing
│   └── main.jsx            # App entry point
├── public/                 # Static assets
└── package.json            # Project dependencies
```

## 🎨 Design

- **Login Page**: Purple-blue gradient background
- **Register Page**: Pink-red gradient background
- **Dashboard**: Consistent purple-blue gradient
- **Card Design**: Enhanced shadows and rounded corners
- **Typography**: Gradient headings with strong weights
- **Buttons**: Modern styling with hover animations

## 🔧 Configuration

### Vite Configuration
- Development server on port 3000
- Hot module replacement enabled
- Optimized production build with code splitting
- Automatic code splitting for better caching

### ESLint
- React and React Hooks rules configured
- Custom styling guidelines
- Code quality enforcement

## 📝 Form Validation Rules

### Login Form
- Email: Required, valid email format
- Password: Required, 8+ characters, uppercase letter, number

### Registration Form
- Name: Required, minimum 2 characters
- Email: Required, valid email format
- Password: Required, 8+ characters, uppercase letter, number
- Confirm Password: Must match password

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## 📄 License

This project is private and proprietary.

## 🤝 Contributing

This project is part of a larger system and is not yet open for external contributions.