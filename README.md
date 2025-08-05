# 📅 Interview Scheduler Pro

<div align="center">

![Interview Scheduler](https://img.shields.io/badge/Interview-Scheduler-blue?style=for-the-badge&logo=calendar&logoColor=white)
![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-12.0.0-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)

**A comprehensive interview scheduling application with modern glassmorphism design**

[🚀 Live Demo](https://interviewschedulerai.netlify.app) | [📖 Documentation](#-documentation) | [🐛 Report Bug](https://github.com/3a7anton/interview-scheduler/issues)

</div>

---

## ✨ About The Project

Interview Scheduler Pro is a cutting-edge web application designed to streamline the interview process for HR teams and candidates. Built with React 19, TypeScript, and Firebase, it features a stunning glassmorphism UI, real-time calendar management, automated email notifications, and comprehensive analytics.

### 🎯 Key Highlights

- **Premium Glassmorphism Design** - Modern UI with backdrop blur effects and gradient overlays
- **Smart Authentication System** - Firebase Auth with Google OAuth and demo mode
- **Real-time Calendar Integration** - Interactive booking with Google Calendar sync
- **Automated Email Notifications** - Custom email templates using EmailJS
- **Advanced Analytics Dashboard** - Comprehensive booking statistics and insights
- **Role-based Access Control** - Separate interfaces for HR managers and candidates
- **Mobile-First Responsive** - Optimized for all devices with smooth animations
- **Comprehensive Error Handling** - Error boundaries with graceful recovery

## 🌟 Live Demo

**🔗 [View Live Application](https://interviewschedulerai.netlify.app)**

Try the demo with these credentials:
- **HR Manager**: `hr@demo.com` (any password)
- **Candidate**: `candidate@demo.com` (any password)

## 🚀 Features

<table>
<tr>
<td width="50%">

### 🎨 **User Interface**
- ✨ Modern Glassmorphism Design
- 🎯 Purple Gradient Theme
- 📱 Mobile-First Responsive Layout
- 🎭 Smooth Framer Motion Animations
- 🌈 Custom CSS Architecture

### 🔐 **Authentication & Security**
- 🔑 Firebase Authentication
- 🚀 Google OAuth Integration
- 👤 Role-based Access Control
- 🛡️ Secure Database Rules
- 🔒 Protected Routes

</td>
<td width="50%">

### 📊 **Core Functionality**
- 📅 Real-time Calendar Management
- 📧 Automated Email Notifications
- 📈 Advanced Analytics Dashboard
- 🗓️ Google Calendar Sync
- ⏰ Availability Management

### 💻 **Developer Experience**
- 🔧 Demo Mode (No Setup Required)
- 🚦 Comprehensive Error Boundaries
- 📋 TypeScript Support
- ⚡ Vite Build System
- 🧪 Easy Testing Environment

</td>
</tr>
</table>

## 🛠️ Tech Stack

<div align="center">

| Frontend | Backend | Styling | Tools |
|:--------:|:-------:|:-------:|:-----:|
| ![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=flat-square&logo=react) | ![Firebase](https://img.shields.io/badge/Firebase-12.0.0-FFCA28?style=flat-square&logo=firebase) | ![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?style=flat-square&logo=css3) | ![Vite](https://img.shields.io/badge/Vite-7.0.6-646CFF?style=flat-square&logo=vite) |
| ![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=flat-square&logo=typescript) | ![Firestore](https://img.shields.io/badge/Firestore-Database-FF6F61?style=flat-square&logo=firebase) | ![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.23.12-FF0066?style=flat-square&logo=framer) | ![ESLint](https://img.shields.io/badge/ESLint-9.30.1-4B32C3?style=flat-square&logo=eslint) |
| ![React Router](https://img.shields.io/badge/React_Router-7.7.1-CA4245?style=flat-square&logo=react-router) | ![Google OAuth](https://img.shields.io/badge/Google_OAuth-0.12.2-4285F4?style=flat-square&logo=google) | ![GSAP](https://img.shields.io/badge/GSAP-3.13.0-88CE02?style=flat-square&logo=greensock) | ![Git](https://img.shields.io/badge/Git-Version_Control-F05032?style=flat-square&logo=git) |

</div>

### 📦 Key Dependencies

- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Firebase** - Authentication & real-time database
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon library
- **EmailJS** - Email service integration
- **Date-fns** - Date manipulation utilities

## � Quick Start

### �📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18.0 or higher
- **npm** or **yarn** package manager
- **Git** for version control

### � Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/3a7anton/interview-scheduler.git
   cd interview-scheduler
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Setup** - Choose one option:

   <details>
   <summary><b>🎮 Option A: Quick Demo Mode (Recommended)</b></summary>
   
   ```bash
   npm run setup
   # Choose option 3: "Switch to demo mode"
   ```
   
   This sets up the app with mock data - perfect for testing!
   </details>

   <details>
   <summary><b>🔥 Option B: Full Firebase Setup</b></summary>
   
   ```bash
   npm run firebase:config
   # Follow the interactive setup wizard
   ```
   
   You'll need Firebase credentials for production features.
   </details>

   <details>
   <summary><b>⚙️ Option C: Manual Configuration</b></summary>
   
   Create a `.env` file in the root directory:
   ```env
   # Firebase Configuration
   VITE_FIREBASE_API_KEY=your_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id

   # Optional: EmailJS Configuration
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key

   # Optional: Google OAuth
   VITE_GOOGLE_CLIENT_ID=your_google_client_id
   ```
   </details>

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173` to view the application.

## 📸 Screenshots

<div align="center">

| Dashboard | Calendar | Mobile View |
|:---------:|:--------:|:-----------:|
| ![Dashboard](https://via.placeholder.com/300x200/667eea/ffffff?text=Dashboard) | ![Calendar](https://via.placeholder.com/300x200/764ba2/ffffff?text=Calendar) | ![Mobile](https://via.placeholder.com/200x300/667eea/ffffff?text=Mobile) |

</div>

## 🎮 Demo Credentials

When using demo mode, you can log in with these test accounts:

| Role | Email | Password | Access Level |
|:----:|:-----:|:--------:|:------------:|
| 👔 HR Manager | `hr@demo.com` | Any password | Full admin access |
| 👤 Candidate | `candidate@demo.com` | Any password | Candidate features |

## 🏗️ Project Structure

```
interview-scheduler/
├── 📁 public/                 # Static assets
├── 📁 src/
│   ├── 📁 components/         # Reusable UI components
│   │   ├── 📁 Layout/         # Layout components
│   │   └── 📁 ErrorBoundary/  # Error handling
│   ├── 📁 contexts/           # React contexts
│   ├── 📁 pages/              # Application pages
│   │   ├── 📁 Auth/           # Authentication pages
│   │   ├── 📁 Dashboard/      # Main dashboard
│   │   ├── 📁 Calendar/       # Calendar management
│   │   ├── 📁 Bookings/       # Booking management
│   │   ├── 📁 Analytics/      # Analytics dashboard
│   │   └── 📁 Settings/       # User settings
│   ├── 📁 services/           # API integrations
│   ├── 📁 hooks/              # Custom React hooks
│   ├── 📁 types/              # TypeScript definitions
│   └── 📁 config/             # Configuration files
├── 📁 scripts/                # Build scripts
└── 📄 README.md               # You are here
```

## 🔧 Configuration

### Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication and Firestore Database
3. Configure authentication providers (Email/Password, Google)
4. Set up Firestore security rules (provided in `/firestore.rules`)
5. Get your configuration values from Project Settings

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create credentials for OAuth 2.0 client ID
3. Add your domain to authorized origins
4. Copy the client ID to your `.env` file

### EmailJS Setup

1. Create account at [EmailJS](https://www.emailjs.com)
2. Create email service and template
3. Get service ID, template ID, and public key
4. Add credentials to `.env` file

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ErrorBoundary/   # Error handling component
│   └── ...
├── contexts/            # React contexts
│   └── AuthContext.tsx  # Authentication state management
├── pages/               # Application pages
│   ├── Auth/           # Login/Signup pages
│   ├── Dashboard/      # Main dashboard
│   ├── Calendar/       # Calendar management
│   ├── Bookings/       # Booking management
│   ├── Analytics/      # Analytics dashboard
│   ├── Settings/       # User settings
│   └── ...
├── services/           # External service integrations
│   ├── database.ts     # Firestore operations
│   ├── calendar.ts     # Google Calendar integration
│   └── email.ts        # EmailJS integration
├── config/             # Configuration files
│   └── firebase.ts     # Firebase initialization
├── types/              # TypeScript type definitions
└── styles/             # CSS files
```

## 🔒 Security

### Firestore Security Rules

The application includes comprehensive Firestore security rules located in `/firestore.rules`. These rules ensure:

- Users can only access their own data
- Role-based access control (HR vs candidates)
- Data validation and sanitization
- Rate limiting and abuse prevention

To deploy the rules:
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login and initialize project
firebase login
firebase init firestore

# Deploy rules
firebase deploy --only firestore:rules
```

### Error Handling

The application includes comprehensive error handling:

- **ErrorBoundary Component**: Catches and displays React errors gracefully
- **Authentication Errors**: User-friendly error messages for auth failures
- **Network Errors**: Graceful handling of connectivity issues
- **Firestore Errors**: Fallback mechanisms for database operations

## 🎨 Design System

### Glassmorphism Theme

The application uses a consistent glassmorphism design system:

- **Background**: `backdrop-filter: blur(20px)` with semi-transparent overlays
- **Colors**: Purple gradient theme (`#667eea` to `#764ba2`)
- **Shadows**: Multi-layer box shadows for depth
- **Animations**: Smooth transitions with `cubic-bezier(0.4,0,0.2,1)`

### CSS Architecture

- **Custom Properties**: Consistent color and spacing variables
- **Modular CSS**: Component-specific stylesheets
- **Responsive Design**: Mobile-first breakpoints
- **Animation Framework**: Keyframe animations for interactive elements

## 📱 Demo Mode

The application includes a full-featured demo mode that works without any external services:

- **Authentication**: Demo users (HR and candidate roles)
- **Database**: Local mock data with realistic booking scenarios
- **Email**: Console logging instead of actual email sending
- **Calendar**: Mock calendar events and availability

Demo credentials:
- HR User: `hr@demo.com` / any password
- Candidate: `candidate@demo.com` / any password

## 🚀 Deployment

### 📦 Build for Production

```bash
npm run build
```

### 🌐 Deploy to Netlify (Recommended for SPAs)

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/3a7anton/interview-scheduler)

#### Option 1: GitHub Integration (Recommended)
1. **Fork** this repository to your GitHub account
2. **Sign up/Login** to [Netlify](https://netlify.com)
3. **Connect your GitHub** account to Netlify
4. **Import your repository**:
   - Click "New site from Git"
   - Choose "GitHub" and authorize Netlify
   - Select your forked repository
5. **Configure build settings**:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: `20.x` (set in Environment Variables)
6. **Add environment variables** in Netlify dashboard:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_GOOGLE_CLIENT_ID`
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
7. **Deploy!** 🚀

#### Option 2: Manual Upload
```bash
# Build the project
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy to Netlify
netlify deploy --prod --dir=dist
```

#### Option 3: Drag & Drop
1. Run `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist` folder to the deploy area
4. Add environment variables in site settings

### 🎯 Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/3a7anton/interview-scheduler)

1. Fork this repository
2. Connect your GitHub account to [Vercel](https://vercel.com)
3. Import your forked repository
4. Add environment variables in Vercel dashboard
5. Deploy!

### 🔥 Deploy to Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login and initialize hosting
firebase login
firebase init hosting

# Build and deploy
npm run build
firebase deploy
```

## 🔧 Available Scripts

| Command | Description |
|:--------|:------------|
| `npm run dev` | 🚀 Start development server |
| `npm run build` | 📦 Build for production |
| `npm run preview` | 👀 Preview production build |
| `npm run lint` | 🔍 Run ESLint |
| `npm run setup` | ⚙️ Interactive Firebase setup |
| `npm run firebase:config` | 🔥 Configure Firebase credentials |
| `npm run firebase:demo` | 🎮 Switch to demo mode |

## 🤝 Contributing

We love contributions! Here's how you can help:

### � Development Workflow

1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/3a7anton/interview-scheduler.git`
3. **Create** a feature branch: `git checkout -b feature/amazing-feature`
4. **Make** your changes and test thoroughly
5. **Commit** with conventional commits: `git commit -m 'feat: add amazing feature'`
6. **Push** to your branch: `git push origin feature/amazing-feature`
7. **Open** a Pull Request

### 📝 Commit Convention

```
feat: add new feature
fix: bug fix
docs: documentation changes
style: code style changes
refactor: code refactoring
test: adding tests
chore: maintenance tasks
```

## 🐛 Troubleshooting

<details>
<summary><b>🔥 Firebase Issues</b></summary>

- Check environment variables are set correctly
- Verify Firebase project configuration
- Try demo mode: `npm run firebase:demo`
- Check Firebase console for errors
</details>

<details>
<summary><b>⚡ Build Issues</b></summary>

- Clear node_modules: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npm run lint`
- Verify all dependencies are installed
</details>

<details>
<summary><b>🔐 Authentication Issues</b></summary>

- Verify Firebase Auth is enabled
- Check authorized domains in Firebase console
- Review browser console for detailed error messages
- Test with demo credentials first
</details>

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License - Feel free to use this project for personal and commercial purposes!
```

## 💬 Support & Community

<div align="center">

**Need help? We're here for you!**

[![GitHub Issues](https://img.shields.io/github/issues/3a7anton/interview-scheduler?style=for-the-badge)](https://github.com/3a7anton/interview-scheduler/issues)
[![GitHub Discussions](https://img.shields.io/badge/GitHub-Discussions-181717?style=for-the-badge&logo=github)](https://github.com/3a7anton/interview-scheduler/discussions)

</div>

- 🐛 [Report bugs](https://github.com/3a7anton/interview-scheduler/issues/new?template=bug_report.md)
- 💡 [Request features](https://github.com/3a7anton/interview-scheduler/issues/new?template=feature_request.md)
- 💬 [Join discussions](https://github.com/3a7anton/interview-scheduler/discussions)
- � Email: support@interview-scheduler.com

---

<div align="center">

**⭐ Star this repository if you found it helpful!**

[![GitHub stars](https://img.shields.io/github/stars/3a7anton/interview-scheduler?style=social)](https://github.com/3a7anton/interview-scheduler/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/3a7anton/interview-scheduler?style=social)](https://github.com/3a7anton/interview-scheduler/network/members)

**Built with ❤️ by [ABU AHAD ANTON](https://github.com/3a7anton)**

*Streamlining interviews, one booking at a time* 📅

</div>
