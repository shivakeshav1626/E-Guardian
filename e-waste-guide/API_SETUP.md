# API Configuration Guide

## Issues Found & Solutions

### ✅ Fixed Issues:
- **404 Errors**: Added routes for `/`, `/favicon.ico` to suppress harmless browser requests

### 🔧 API Keys That Need Fixing:

#### 1. OpenAI API Key (CRITICAL - Currently Invalid)
**Current Status**: ❌ 401 Unauthorized Error

**How to Fix**:
1. Go to https://platform.openai.com/api-keys
2. Create a new API key (or verify your existing one)
3. Update in `server/.env`:
   ```
   OPENAI_API_KEY=sk-proj-YOUR_NEW_KEY_HERE
   ```

**Note**: The current key `sk-or-v1-3970af0804eef...` is returning 401 errors.

#### 2. Google Maps API Key (Optional - Currently Denied)
**Current Status**: ⚠️ REQUEST_DENIED

**How to Fix**:
1. Go to https://console.cloud.google.com/
2. Enable these APIs:
   - Places API
   - Maps JavaScript API
3. Create/copy your API key
4. Update in `server/.env`:
   ```
   GOOGLE_MAPS_API_KEY=YOUR_GOOGLE_MAPS_KEY_HERE
   ```

**Note**: The recycling center map feature won't work without this key.

## Current Server Status:
- ✅ Backend: Running on port 5000
- ✅ Frontend: Running on port 3000
- ✅ MongoDB: Connected
- ❌ OpenAI API: Invalid key
- ⚠️ Google Maps: Not configured

## Testing After Fixes:
After updating the API keys, restart the backend server:
```bash
cd e-waste-guide/server
npm start
```
