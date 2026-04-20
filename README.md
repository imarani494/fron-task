# 🎬 CrewCast — Film Crew Booking Platform

A production-grade React application for browsing and booking verified film professionals across India. Built with React 18, React Router v6, and Vite.

---

## 📸 Features

- **Home Page** — Hero section, stats, browse by role, featured professionals, and CTA
- **Browse Crew** — Full crew listing with left-side filter panel (Rating, Role, Location)
- **Dynamic Filtering** — Apply/Reset filters with live result count
- **Professional Profiles** — Detailed profile pages with bio, skills, portfolio, and languages
- **Booking System** — Multi-field booking form with validation and confirmation popup
- **My Dashboard** — View all booking history with full details
- **Breadcrumb Navigation** — e.g. Home > Browse Crew > Profile
- **Mock API** — All data served from `src/data/data.json` (no backend required)

---

## 🗂️ Project Structure

```
Dash-management/
├── public/
│   └── index.html
├── src/
│   ├── context/
│   │   └── AppContext.jsx         # Global state — bookings, addBooking()
│   ├── data/
│   │   └── data.json              # Mock API — 12 professionals, roles, locations
│   ├── components/
│   │   ├── Navbar.jsx             # Fixed top navbar with active link highlighting
│   │   ├── CrewCard.jsx           # Professional card component
│   │   └── BookingModal.jsx       # Booking form + confirmation modal
│   ├── pages/
│   │   ├── HomePage.jsx           # Landing page
│   │   ├── BrowsePage.jsx         # Crew listing with filters
│   │   ├── ProfilePage.jsx        # Individual professional profile
│   │   └── DashboardPage.jsx      # User booking history
│   ├── App.jsx                    # Routes setup
│   ├── index.js                   # Entry point
│   └── index.css                  # Global design system (CSS variables, dark theme)
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v16 or higher
- npm v7 or higher

### Installation

```bash
# 1. Navigate into the project folder
cd Dash-management

# 2. Install all dependencies
npm install

# 3. Install required packages if not already present
npm install react-router-dom lucide-react

# 4. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| react | ^18.2.0 | UI library |
| react-dom | ^18.2.0 | DOM rendering |
| react-router-dom | ^6.22.0 | Client-side routing |
| lucide-react | ^0.383.0 | Icon library |
| vite | latest | Build tool & dev server |

---

## 🗺️ Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | HomePage | Landing page with hero, stats, featured crew |
| `/browse` | BrowsePage | Browse all professionals with filters |
| `/profile/:id` | ProfilePage | Individual professional profile + booking |
| `/dashboard` | DashboardPage | User's booking history |

---

## 🔍 Filter Options (Browse Page)

| Filter | Type | Description |
|---|---|---|
| Min Rating | Range slider (1–5) | Minimum star rating |
| Max Rating | Range slider (1–5) | Maximum star rating |
| Role / Profession | Dropdown | e.g. Director, Cinematographer |
| Location | Dropdown | e.g. Mumbai MH, Delhi DL |

Click **Apply Filters** to update results. Click **Reset** to clear all filters.

---

## 📋 Booking Form Fields

| Field | Validation |
|---|---|
| Your Name | Required |
| Contact Number | Required, must be 10 digits |
| Booking Date | Required, must be a future date |
| Description / Requirement | Required |

On successful submission, a **confirmation popup** displays the Booking ID, professional details, and booking date. The booking is saved to the dashboard.

---

## 🎨 Design System

The app uses a custom dark theme defined via CSS variables in `index.css`:

```css
--bg: #0A0A0F           /* Main background */
--accent: #FF5C35       /* Primary accent (orange-red) */
--text-primary: #F0EEF8 /* Main text */
--text-secondary: #8B8A9E
--gold: #F4C542         /* Star ratings */
--success: #3DDC84      /* Available status */
```

Fonts used: **Syne** (headings) + **DM Sans** (body) via Google Fonts.

---

## 🗄️ Mock Data

All professional data lives in `src/data/data.json`. It includes:

- **12 verified professionals** across roles and cities
- Fields: name, role, location, rating, reviews, hourlyRate, bio, skills, portfolio, languages, availability

To add more professionals, simply append to the `professionals` array in `data.json` following the same schema.

---

## ⚠️ Common Setup Issues

| Error | Fix |
|---|---|
| `Failed to resolve import "react-router-dom"` | Run `npm install react-router-dom` |
| `Failed to resolve import "lucide-react"` | Run `npm install lucide-react` |
| `Unexpected token` on JSX in `.js` files | Rename all files to `.jsx` |
| `Missing script: "dev"` | Make sure you are inside the `Dash-management` folder |

---

## 👨‍💻 Built With

- **React 18** — Component-based UI
- **React Router v6** — Declarative routing with `<Routes>` and `<Route>`
- **Context API** — Global state management (no Redux needed)
- **Vite** — Fast dev server and build tool
- **Lucide React** — Clean, consistent icon set
- **CSS Variables** — Themeable design system without any CSS framework

---

## 📄 License

This project was built as a frontend internship task. Free to use and modify.
