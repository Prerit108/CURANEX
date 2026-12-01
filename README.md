# Curanex — Smart Healthcare & Live OPD Tracking Prototype

Curanex is a React + Vite frontend prototype for an outpatient healthcare and hospital queue management platform. It demonstrates how patients can discover doctors and hospitals, book in-clinic OPD or video consultations, track live OPD token queues from home, and interact with a bilingual (English & Hindi) AI health coach (**Aarohi**).

> **Note:** This repository is a **frontend-only prototype** powered by local mock data (`src/data/mockData.js`). There is no backend server, database, or live payment/SMS integration.

---

## Key Features

- **Home Overview Page (`HomePage.jsx`)**: Introduces Curanex, its core capabilities, target audience (patients & hospitals), and interactive prototype quick-launch cards.
- **Live OPD Queue Simulator (`LiveOpdDemo.jsx` & `TrackVisitModal.jsx`)**: Simulates real-time token movement (`Now Serving`, `Your Token`, `Patients Ahead`, estimated wait time), status alerts, and optional Web Audio chimes.
- **Specialties & Hospital Directory (`SpecialtiesGrid.jsx` & `TrustedHospitals.jsx`)**: Browse 14 medical specialties with symptom tags and filter partner hospitals by city.
- **3-Step Appointment Booking Flow (`BookingModal.jsx`)**: Choose between In-Hospital OPD or Video Consult, pick a date and time slot, enter patient details, and generate a simulated `CNX-######` token pass.
- **Aarohi AI Health Coach (`AarohiModal.jsx`)**: Interactive bilingual chat widget (English & हिन्दी) with quick health/OPD prompts and medical disclaimers.
- **Hospital B2B Section & FAQs (`DoctorGrowthB2B.jsx` & `FaqSection.jsx`)**: Hospital onboarding demo inquiry form and accordion FAQ section.
- **Demo Phone OTP Login (`AuthModal.jsx`)**: Simulated 10-digit mobile number and 4-digit OTP authentication modal.

---

## Tech Stack

- **React 18** (`react`, `react-dom`)
- **Vite 6** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS 3** (`tailwindcss`, `postcss`, `autoprefixer`)
- **Lucide React** (`lucide-react`)

---

## Project Structure

```text
Curanex/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── data/
    │   └── mockData.js
    └── components/
        ├── AarohiModal.jsx
        ├── AuthModal.jsx
        ├── BookingModal.jsx
        ├── DoctorGrowthB2B.jsx
        ├── FaqSection.jsx
        ├── Footer.jsx
        ├── Header.jsx
        ├── HeroBanner.jsx
        ├── HomePage.jsx
        ├── HowItWorks.jsx
        ├── LiveOpdDemo.jsx
        ├── MobileTabBar.jsx
        ├── PromoHighlights.jsx
        ├── SpecialtiesGrid.jsx
        ├── TrackVisitModal.jsx
        ├── TrustedHospitals.jsx
        └── WhyChooseUs.jsx
```

---

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   Open **`http://localhost:3000/`** in your browser (configured in `vite.config.js`).

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview the production build**
   ```bash
   npm run preview
   ```
