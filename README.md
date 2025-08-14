# Square Events API Integration

[![CI](https://github.com/yourusername/square-events-api/workflows/CI/badge.svg)](https://github.com/yourusername/square-events-api/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A production-ready React application for integrating with Square's Events API to view and manage webhook events.

## ✨ Features

- **🔐 Secure Authentication**: API key login with localStorage storage
- **📊 Event Dashboard**: View events from the last 28 days
- **📋 Event Details**: Expandable JSON data view for each event
- **💾 Data Export**: Download user data for individual events
- **🛡️ Security**: CSRF protection, input validation, and secure headers
- **🌐 Internationalization Ready**: Centralized string constants
- **⚡ Performance**: Optimized production build
- **🔄 Loading States**: Visual feedback during API operations
- **📱 Responsive**: Works on desktop and mobile devices

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- Square Developer Account
- Square API Access Token ([Get one here](https://developer.squareup.com/))

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/square-events-api.git
cd square-events-api

# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 🔑 Getting Your Square API Key

1. Visit [Square Developer Dashboard](https://developer.squareup.com/)
2. Create or select your application
3. Copy your **Access Token** from the Credentials tab
4. Use Sandbox token for testing, Production for live data

## 📖 Usage

### Login
- Enter your Square API Access Token
- Token is securely stored in browser localStorage
- Click "Login" to access the dashboard

### Dashboard
- **Fetch Events**: Retrieves events from Square API
- **Event List**: Shows all events with key details
- **Event Data**: Click to expand full JSON payload
- **Download Users**: Export event-related user data
- **Logout**: Clears stored credentials

## 🏗️ Architecture

```
src/
├── components/
│   ├── App.js          # Main app with auth state
│   ├── Login.js        # API key input form
│   ├── Dashboard.js    # Main dashboard component
│   └── EventsList.js   # Events display and actions
├── utils/
│   └── security.js     # Security utilities
├── constants/
│   └── strings.js      # Internationalization strings
└── index.js           # React entry point
```

## 🔒 Security Features

- **CSRF Protection**: All API requests include CSRF tokens
- **Input Validation**: Square API key format validation
- **Error Sanitization**: Prevents credential exposure
- **Security Headers**: CSP, X-Frame-Options, XSS protection
- **Secure Storage**: API keys stored in localStorage only
- **HTTPS Required**: Production deployment requires HTTPS

## 🛠️ Development

### Available Scripts

```bash
npm start      # Development server
npm run build  # Production build
```

### Environment Setup

No environment variables required - the app uses Square's public API endpoints.

## 🚀 Production Deployment

### Build for Production

```bash
npm run build
```

### Deploy Options

- **Static Hosting**: Deploy `build/` folder to Netlify, Vercel, or GitHub Pages
- **CDN**: Upload to AWS S3 + CloudFront
- **Web Server**: Serve with nginx, Apache, or Node.js

### Security Requirements

- ✅ HTTPS enabled
- ✅ Use production Square API keys
- ✅ Configure proper CORS if needed

## 🔧 Configuration

### API Integration

- **Base URL**: `https://connect.squareup.com`
- **API Version**: `2025-07-16`
- **Endpoints Used**:
  - `GET /v2/events` - Retrieve webhook events
  - `GET /v2/events/{event_id}/users` - Download user data

### Customization

- **Date Range**: Modify in `Dashboard.js`
- **Event Filtering**: Add filters in `EventsList.js`
- **Styling**: Update inline styles or add CSS
- **Internationalization**: Modify `constants/strings.js`

## 🐛 Troubleshooting

### Common Issues

**Login Issues:**
- Verify API key format (starts with `sandbox-` or `sq0atp-`)
- Check Square Developer Dashboard for key status
- Ensure proper application permissions

**No Events Displayed:**
- Events only show from last 28 days
- Verify webhook configuration in Square Dashboard
- Check browser console for API errors

**Build Failures:**
- Clear node_modules: `rm -rf node_modules package-lock.json && npm install`
- Check Node.js version compatibility

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Development Process

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Test thoroughly: `npm run build`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- [Square API Documentation](https://developer.squareup.com/docs)
- [Square Events API Reference](https://developer.squareup.com/reference/square/events-api)
- [Square Developer Community](https://developer.squareup.com/forums)
- [React Documentation](https://reactjs.org/)

## 📊 Project Status

- ✅ Production Ready
- ✅ Security Audited
- ✅ Performance Optimized
- ✅ Mobile Responsive
- ✅ CI/CD Configured

---

**Made with ❤️ for the Square developer community**