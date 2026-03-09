# 🚀 Quick Start Guide

## Step 1: Install Dependencies ✅
Already done! All packages are installed.

## Step 2: Configure API Keys 🔑

### Required: OpenAI API Key
1. Get your API key from: https://platform.openai.com/api-keys
2. Open `server/.env`
3. Replace `your_openai_api_key_here` with your actual key:
   ```
   OPENAI_API_KEY=sk-proj-...
   ```

### Optional: Google Maps API Key
1. Get your API key from: https://developers.google.com/maps/documentation/javascript/get-api-key
2. Enable Places API in Google Cloud Console
3. Add to `server/.env`:
   ```
   GOOGLE_MAPS_API_KEY=AIza...
   ```
4. Add to `client/.env.local`:
   ```
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIza...
   ```

## Step 3: Start the Application 🎉

Open a terminal and run:
```bash
cd e-waste-guide
npm run dev
```

This will start:
- ✅ Backend server on http://localhost:5000
- ✅ Frontend on http://localhost:3000

## Step 4: Test It Out 🧪

1. Open http://localhost:3000 in your browser
2. Enter a device description like: "Old laptop with swollen battery"
3. (Optional) Enable location to find recycling centers
4. Click "Analyze Device"

---

## Troubleshooting 🔧

### Backend won't start?
- Check if OpenAI API key is set in `server/.env`
- Verify port 5000 is not in use

### Frontend errors?
- Ensure backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in `client/.env.local`

### No recycling centers showing?
- This is normal if Google Maps API key is not configured
- The app works fine without it

---

## What's Next? 🌟

- Deploy to production (Vercel for frontend, Railway for backend)
- Add user authentication
- Implement barcode scanning
- Add more AI models
- Create mobile app

---

**Need help?** Check the main README.md or open an issue on GitHub.
