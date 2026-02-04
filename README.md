# Interactive Branch Locator Map

React-based branch locator with **OpenStreetMap** - 100% FREE forever!

## Features

✅ **100% FREE** - No API key, no credit card, no limits!  
✅ **Click-to-Zoom** - Click markers or list items to zoom  
✅ **Smooth Animations** - Beautiful fly-to animations  
✅ **Responsive Design** - Works on all devices  
✅ **County Grouping** - Expandable location lists  
✅ **Custom Markers** - Blue markers for selected locations  
✅ **Popups** - Click markers to see location details  

## Tech Stack

- React 18 + TypeScript + Vite
- **Leaflet** + **react-leaflet** (FREE!)
- **OpenStreetMap** tiles (FREE!)
- CSS3 for styling

## Quick Start

### 1. Install
```bash
npm install
```

### 2. Run
```bash
npm run dev
```

### 3. Open
http://localhost:5174/

**That's it!** No API key needed, no configuration required! 🎉

---

## How It Works

### ✅ What's FREE Forever
- OpenStreetMap tiles
- Unlimited map loads
- All markers and interactions
- Zoom, pan, click functionality
- No credit card ever needed

### 🎯 All Features Working
1. **Click map markers** → Zooms and highlights location
2. **Click location names** → Flies to that branch
3. **Popups** → Shows branch name and county
4. **Selected state** → Blue marker for active location
5. **Smooth animations** → Beautiful fly-to effects

## Customize Your Locations

Edit `src/locationData.ts`:
```typescript
export const branchLocations: Branch[] = [
  { 
    id: '1', 
    name: 'Your City', 
    county: 'Your County',
    lat: 42.8864, 
    lng: -78.8784 
  },
  // Add more branches...
];
```

### Get Coordinates (Free!)
1. Go to: https://www.openstreetmap.org/
2. Search for your location
3. Right-click → "Show address"
4. Copy latitude and longitude

**Or use Google Maps:**
1. Right-click any location
2. Click the coordinates
3. First number = latitude, second = longitude

---

## Content Customization

Edit `src/components/ContentSection.tsx`:
```typescript
<h1>Your Company Name & Areas</h1>
<p>Your custom description...</p>
<button>CALL (YOUR-NUMBER)</button>
```

---

## Map Customization

### Change Map Style
In `MapSection.tsx`, change tile URL:

**Default OpenStreetMap:**
```typescript
url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
```

**Dark Mode:**
```typescript
url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
```

**Watercolor Style:**
```typescript
url="https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg"
```

### Change Zoom Levels
Edit `src/locationData.ts`:
```typescript
export const DEFAULT_ZOOM = 10;      // Initial view
export const FOCUSED_ZOOM = 14;      // When clicking
```

---

## Why OpenStreetMap?

### ✅ Advantages
- **$0 forever** - No hidden costs
- **No API key** - Works immediately
- **No limits** - Unlimited usage
- **No tracking** - Privacy-friendly
- **Open source** - Community-driven
- **Fast** - CDN-delivered tiles

### 🆚 vs Google Maps
| Feature | OpenStreetMap | Google Maps |
|---------|--------------|-------------|
| Cost | FREE forever | $7/1000 loads |
| API Key | Not needed | Required |
| Credit Card | Never | Required |
| Limit | Unlimited | 28k/month free |
| Setup Time | 0 minutes | 15+ minutes |

---

## Build for Production

```bash
npm run build
```

Deploy the `dist/` folder to any hosting:
- Vercel
- Netlify
- GitHub Pages
- Your own server

---

## Troubleshooting

**Markers not showing?**
- Check console for errors
- Verify coordinates are correct (latitude first, longitude second)

**Map tiles not loading?**
- Check internet connection
- Try different tile provider

**Zoom not working?**
- Verify location coordinates are valid
- Check browser console for errors

---

## Need Help?

- Leaflet Docs: https://leafletjs.com/
- React-Leaflet: https://react-leaflet.js.org/
- OpenStreetMap: https://www.openstreetmap.org/

---

**Built with ❤️ using React + Leaflet + OpenStreetMap**  
**100% Free • No API Key • No Limits** 🎉
