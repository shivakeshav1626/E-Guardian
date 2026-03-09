# E-Waste Disposal and Recycling Guide

🌍 **AI-Powered Electronic Waste Disposal Assistant**

A full-stack web application that helps users safely dispose of electronic waste by identifying devices, detecting hazardous components, generating step-by-step disposal instructions, and suggesting nearby recycling centers.

![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

---

## 🎯 Features

- **AI-Powered Analysis**: Uses OpenAI GPT-4 to analyze devices and identify hazards
- **Risk Assessment**: Categorizes devices into Low, Medium, or High risk levels
- **Safety Instructions**: Provides step-by-step disposal guidelines tailored to each device
- **Recycling Center Locator**: Finds nearby certified e-waste recycling facilities using Google Maps API
- **Environmental Impact**: Calculates CO₂ savings and material recovery potential
- **Modern UI**: Beautiful, responsive interface built with Next.js and Tailwind CSS
- **Real-time Validation**: Input validation and error handling for better UX
- **Optional Database**: MongoDB integration for storing disposal history

---

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS**
- **Lucide Icons**
- **Framer Motion** (animations)
- **Axios** (HTTP client)

### Backend
- **Node.js**
- **Express.js**
- **OpenAI API** (GPT-4)
- **Google Maps API** (Places API)
- **MongoDB** (optional)
- **Mongoose** (ODM)

---

## 📁 Project Structure

```
e-waste-guide/
├── client/                    # Next.js Frontend
│   ├── app/
│   │   ├── globals.css       # Global styles
│   │   ├── layout.js         # Root layout
│   │   └── page.js           # Home page
│   ├── components/
│   │   ├── DeviceInputForm.js
│   │   ├── ResultCard.js
│   │   ├── HazardBadge.js
│   │   ├── ImpactCard.js
│   │   ├── RecyclingMap.js
│   │   ├── Header.js
│   │   └── Footer.js
│   ├── next.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
├── server/                    # Express Backend
│   ├── controllers/
│   │   └── deviceController.js
│   ├── services/
│   │   ├── aiService.js      # OpenAI integration
│   │   └── mapsService.js    # Google Maps integration
│   ├── routes/
│   │   └── deviceRoutes.js
│   ├── models/
│   │   └── DeviceHistory.js
│   ├── utils/
│   │   └── db.js             # MongoDB connection
│   ├── index.js              # Server entry point
│   └── package.json
│
├── .env.example              # Environment variables template
├── .gitignore
├── package.json              # Root package.json
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))
- Google Maps API key (optional, [Get one here](https://developers.google.com/maps/documentation/javascript/get-api-key))
- MongoDB instance (optional, [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### Installation

1. **Clone the repository**
   ```bash
   cd E-Guardian1
   cd e-waste-guide
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**

   **Backend** - Create `server/.env`:
   ```env
   PORT=5000
   NODE_ENV=development
   
   # Required
   OPENAI_API_KEY=your_openai_api_key_here
   
   # Optional
   GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
   MONGODB_URI=mongodb://localhost:27017/ewaste-guide
   
   CLIENT_URL=http://localhost:3000
   ```

   **Frontend** - Create `client/.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend on `http://localhost:3000`

5. **Open your browser**
   Navigate to `http://localhost:3000`

---

## 📝 API Documentation

### POST /api/device/analyze

Analyze a device and get disposal instructions.

**Request Body:**
```json
{
  "deviceDescription": "Old laptop with swollen battery",
  "location": {
    "latitude": 37.7749,
    "longitude": -122.4194
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "deviceType": "Laptop",
    "riskLevel": "High",
    "hazards": [
      "Lithium-ion battery (fire/explosion risk)",
      "Lead in solder and circuit boards",
      "Mercury in display backlight"
    ],
    "disposalSteps": [
      "Power off the device completely and unplug from power",
      "Handle the swollen battery with extreme care - do not puncture",
      "Place device in a fireproof container if possible",
      "Contact local hazardous waste facility immediately",
      "Do NOT throw in regular trash or recycling bin"
    ],
    "environmentalImpact": {
      "CO2_saved_kg": 15.5,
      "materials_recovered": ["Copper", "Aluminum", "Gold", "Rare earth elements"],
      "impact_message": "Proper recycling of this laptop can save 15.5kg of CO2 emissions"
    },
    "recyclingCenters": [
      {
        "name": "EcoTech Recycling Center",
        "address": "123 Green St, San Francisco, CA",
        "location": {
          "latitude": 37.7750,
          "longitude": -122.4195
        },
        "rating": 4.5,
        "isOpen": true,
        "placeId": "ChIJ..."
      }
    ],
    "analyzedAt": "2026-02-15T10:30:00.000Z"
  }
}
```

### GET /api/device/history

Get recent device disposal history (requires MongoDB).

**Response:**
```json
{
  "success": true,
  "data": [...]
}
```

---

## 🎨 UI Components

### DeviceInputForm
- Text input for device description
- Optional location services
- Real-time validation
- Character counter

### HazardBadge
- Color-coded risk levels (Low/Medium/High)
- Appropriate icons for each level

### ResultCard
- Device type and risk assessment
- Hazard warnings
- Step-by-step disposal instructions

### ImpactCard
- CO₂ savings visualization
- Recoverable materials list
- Environmental impact message

### RecyclingMap
- List of nearby recycling centers
- Ratings and open status
- Direct navigation links

---

## 🔐 Environment Variables

### Required
- `OPENAI_API_KEY` - Your OpenAI API key for GPT-4 access

### Optional
- `GOOGLE_MAPS_API_KEY` - For recycling center lookup
- `MONGODB_URI` - For storing device history
- `PORT` - Backend server port (default: 5000)
- `CLIENT_URL` - Frontend URL for CORS (default: http://localhost:3000)

---

## 🧪 Testing

```bash
# Test backend health
curl http://localhost:5000/health

# Test device analysis
curl -X POST http://localhost:5000/api/device/analyze \
  -H "Content-Type: application/json" \
  -d '{"deviceDescription":"broken smartphone"}'
```

---

## 🚢 Production Deployment

### Backend (Node.js)

**Recommended platforms:**
- Railway
- Render
- Heroku
- DigitalOcean App Platform

**Build command:**
```bash
cd server && npm install
```

**Start command:**
```bash
cd server && npm start
```

### Frontend (Next.js)

**Recommended platforms:**
- Vercel (recommended for Next.js)
- Netlify
- Cloudflare Pages

**Build command:**
```bash
cd client && npm run build
```

**Environment variables to set:**
- `NEXT_PUBLIC_API_URL` - Your production backend URL
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`

---

## 🔧 Configuration

### AI System Prompt

The AI behavior is controlled via the system prompt in `server/services/aiService.js`. You can customize:
- Risk assessment criteria
- Disposal step generation
- Environmental impact calculations

### Styling

Customize the theme in `client/tailwind.config.js`:
```javascript
colors: {
  eco: {
    500: '#22c55e',  // Primary green
    600: '#16a34a',  // Darker green
    // ... other shades
  }
}
```

---

## 🐛 Troubleshooting

### Backend won't start
- Ensure all environment variables are set in `server/.env`
- Check if port 5000 is already in use
- Verify OpenAI API key is valid

### Frontend can't connect to backend
- Check `NEXT_PUBLIC_API_URL` in `client/.env.local`
- Ensure backend server is running
- Check for CORS issues in browser console

### Location services not working
- Ensure HTTPS in production (geolocation requires secure context)
- Check browser permissions for location access
- Verify Google Maps API key has Places API enabled

### MongoDB connection fails
- Check `MONGODB_URI` format
- Ensure MongoDB is running
- Verify network connectivity
- Application works without MongoDB (optional feature)

---

## 📚 Learn More

### E-Waste Resources
- [EPA E-Waste Management](https://www.epa.gov/recycle/electronics-donation-and-recycling)
- [E-Waste Facts and Statistics](https://www.unep.org/news-and-stories/press-release/growing-e-waste-poses-risks-health-and-environment)

### Technology Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference)
- [Google Maps Places API](https://developers.google.com/maps/documentation/places/web-service)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- OpenAI for GPT-4 API
- Google for Maps Platform
- The open-source community

---

## 📞 Support

For questions or issues, please open an issue on GitHub or contact:
- Email: info@ewasteguide.com
- GitHub: [Repository Issues](https://github.com/yourusername/e-waste-guide/issues)

---

## 🌟 Show Your Support

Give a ⭐️ if this project helped you!

---

**Built with 💚 for a sustainable future**
