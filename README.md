# PasaheGuide (Finals) — Local Tricycle / Jeepney Fare Guide & Commuter Complaint Portal

Upgraded from the Midterm HTML/CSS/JS version to **React + TypeScript + Vite + Firebase Cloud Firestore**.

## Features
- 5 pages: Home, Fare Guide (`/browse`), File Complaint (`/create`), Tracker (`/tracker`), Admin (`/admin`)
- Reusable components: Navbar, Footer, Button, Modal, Toast, ItemCard, StatCard, InputField, StatusBadge
- Full CRUD on Firestore (`complaints` collection) in `src/firebase/firestoreService.ts`
- Form validation in `src/utils/validation.ts`
- If no Firebase keys are set, the app falls back to localStorage so it still runs

## Setup
```bash
npm install
cp .env.example .env   # then fill in your Firebase keys
npm run dev
```

## Firebase
1. Create a project at https://console.firebase.google.com
2. Add a Web App, copy the config values into `.env`
3. Build → Firestore Database → Create database
4. Rules (for class demo only):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /complaints/{id} { allow read, write: if true; }
  }
}
```

## Deploy to Vercel
Push to GitHub (`.env` is ignored), import in Vercel, add the same `VITE_FIREBASE_*` variables under Environment Variables, deploy. `vercel.json` handles page refresh on routes.
