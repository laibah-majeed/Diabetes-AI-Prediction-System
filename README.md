# DiabetesAI — Prediction Dashboard

A modern, professional diabetes prediction dashboard built with **React 18 + Vite + Bootstrap 5**.
Uses the **CoachPro teal/mint** color theme and a **CBC-style professional medical report**.

---

## 📁 Folder Structure

```
diabetes-app/
│
├── index.html
├── vite.config.js
├── package.json
├── README.md
│
└── src/
    ├── main.jsx                  ← Entry point (imports Bootstrap)
    ├── App.jsx                   ← Root router / shell
    │
    ├── styles/
    │   └── theme.css             ← CoachPro teal theme + all custom CSS
    │
    ├── utils/
    │   └── helpers.js            ← LocalStorage helpers + ML prediction logic
    │
    ├── components/
    │   ├── Icons.jsx             ← All SVG icon components
    │   ├── Sidebar.jsx           ← Fixed sidebar with nav items
    │   ├── Navbar.jsx            ← Top header bar
    │   ├── StatCard.jsx          ← Reusable stat card
    │   ├── PredictionForm.jsx    ← Medical input form
    │   ├── ResultCard.jsx        ← Prediction result display
    │   ├── HistoryTable.jsx      ← Prediction history table
    │   └── MedicalReport.jsx     ← Professional CBC-style report modal
    │
    └── pages/
        ├── Login.jsx
        ├── Signup.jsx
        ├── Dashboard.jsx
        ├── History.jsx
        ├── Reports.jsx
        └── Settings.jsx
```

---

## 🚀 Setup & Run

### 1. Install dependencies

```bash
cd diabetes-app
npm install
```

### 2. Start development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### 3. Build for production

```bash
npm run build
```

---

## 🎨 Theme

Inspired by the **CoachPro dashboard** design:
- Sidebar: Deep teal gradient (`#0a4a44 → #14b8a6`)
- Cards: Soft mint/teal backgrounds
- Fonts: **Nunito** (headings) + **DM Sans** (body) + **DM Mono** (values)
- Bootstrap 5 with custom `.btn-teal`, `.da-card`, `.da-input`, `.da-table` classes

---

## 📋 Medical Report

The report follows a **Complete Blood Count (CBC)** style layout:
- Patient details header (NAME / AGE / SEX / DATE)
- Parameter table with: Test | Result | Unit | Reference Range | Status Flag
- Flags: **N** (Normal), **H** (High), **HH** (Critical), **L** (Low)
- Color-coded values (red = abnormal, green = normal)
- Probability indicator bar
- Clinical interpretation paragraph
- Print + TXT download support

---

## 🔐 Auth

- Signup stores users in `localStorage`
- Login checks credentials against stored users
- Session stored as `isLoggedIn` + `currentUser`
- Protected dashboard redirects to login if not authenticated

---

## ⚙️ Tech Stack

| Tool | Version |
|------|---------|
| React | 18.x |
| Vite | 5.x |
| Bootstrap | 5.3 |
| Bootstrap Icons | 1.11 |
| React Router DOM | 6.x |
