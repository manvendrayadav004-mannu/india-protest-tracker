# India Protest Tracker

A neutral, factual public record of major organized public movements in India.

## Tech Stack
- Next.js 14 (App Router)
- Tailwind CSS
- Leaflet.js (real interactive India map)
- Local JSON data storage — no database needed

## Deployment on Vercel (Free, Step by Step)

### Step 1 — Create accounts (one time only)
1. Go to **github.com** → Sign up for a free account
2. Go to **vercel.com** → Sign up (use "Continue with GitHub")

### Step 2 — Upload project to GitHub
1. On GitHub, click the **+** icon → **New repository**
2. Name it `india-protest-tracker`, set it to Public or Private, click **Create**
3. On your computer, install **GitHub Desktop** from desktop.github.com
4. Open GitHub Desktop → **Add Existing Repository** → select your project folder
5. Click **Publish repository** → it will appear on your GitHub

### Step 3 — Deploy on Vercel
1. Go to **vercel.com/new**
2. Click **Import Git Repository** → select `india-protest-tracker`
3. Leave all settings as-is → click **Deploy**
4. Wait ~60 seconds → your site is live at a `.vercel.app` URL!

### Every time you make changes
1. Edit your files (especially `data/movements.json`)
2. Open GitHub Desktop → you'll see your changes listed
3. Write a short message like "Added new movement" in the Summary box
4. Click **Commit to main** → then **Push origin**
5. Vercel auto-detects the push and rebuilds — live in ~60 seconds

---

## How to Add a Movement

Open `data/movements.json` and add a new block. Copy this template:

```json
{
  "id": 9,
  "title": "Movement Name Here",
  "category": "Farmers",
  "state": "Maharashtra",
  "location": "Nashik",
  "lat": 19.99,
  "lng": 73.79,
  "startDate": "April 2025",
  "status": "Ongoing",
  "summary": "2-3 factual sentences about the movement.",
  "demands": ["First demand", "Second demand"],
  "organizations": ["Organization name"],
  "stakeholders": ["Community", "State Government"],
  "timeline": [
    { "date": "April 2025", "event": "Movement begins." }
  ],
  "sources": [
    { "title": "The Hindu", "url": "https://www.thehindu.com" }
  ]
}
```

**Valid category values:** Farmers · Labour · Students · Environment · Reservation · Women's Rights · Civil Liberties · Health · Governance · Indigenous / Tribal · Infrastructure / Land · Other

**Valid status values:** Ongoing · Active · Subsided · Resolved

---

## Getting Coordinates (lat/lng)
1. Go to maps.google.com
2. Right-click the location on the map
3. Click the coordinates at the top of the menu — they copy automatically
4. First number = lat, second = lng

---

## Local Development (optional)
```bash
npm install
npm run dev
```
Open http://localhost:3000
