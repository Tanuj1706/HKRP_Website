# HKRP Innovations — Corporate Website

Official website for **HKRP Innovations**, a leading provider of Smart Energy Management solutions leveraging Industrial IoT and cloud technologies.

🌐 Built with **React 19 + TypeScript + Vite + SCSS**

---

## 🚀 Features

- **Fully Responsive** — Optimised for all devices from 320px phones to 4K desktops
- **Multi-page SPA** — React Router powered navigation with smooth scroll-to-top
- **Dynamic Careers** — Job listings fetched live from Google Sheets via API
- **Contact Form** — Integrated with Tally.so for zero-backend form handling
- **Animated UI** — Hover effects, gradient transitions, and micro-animations
- **SEO Ready** — Semantic HTML structure with proper heading hierarchy

---

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, Solution Arenas, Empowering section, What/How We Do, Stats, Clients |
| About | `/about` | Vision/Mission, Facility, Leadership Team, Journey Timeline |
| IoT Platform | `/iot-platform` | Connect, Communicate, Compute, Manage, Analyze modules |
| IoT Detail | `/iot-platform/:id` | Detailed view of each IoT platform module |
| Events | `/events` | Event gallery with image cards |
| Event Detail | `/events/:id` | Individual event details |
| Clients | `/clients` | Private & Government client logos in bubble layout |
| Careers | `/careers` | Dynamic job listings with expandable cards & apply links |
| Contact | `/contact` | Embedded Tally.so contact form |

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 19 |
| Language | TypeScript |
| Build Tool | Vite 8 |
| Styling | SCSS (Sass) |
| Routing | React Router DOM v7 |
| Fonts | Google Fonts (Poppins, Raleway) |
| Linting | ESLint + TypeScript ESLint |

---

## 📦 Project Structure

```
src/
├── assets/              # Images, GIFs, logos
├── components/
│   ├── Navbar/          # Fixed header with mobile hamburger menu
│   ├── Footer/          # Site-wide footer with contact info & map link
│   ├── Layout/          # Shared layout wrapper (Navbar + Outlet + Footer)
│   └── ScrollToTop.tsx  # Scroll restoration on route change
├── data/                # Static data files (careers JSON)
├── pages/
│   ├── Home/            # Landing page with all homepage sections
│   ├── About/           # Company info, team, timeline
│   ├── IotPlatform/     # IoT platform listing
│   ├── IotPlatformDetail/ # Individual platform detail
│   ├── Events/          # Events gallery
│   ├── EventsDetail/    # Event detail view
│   ├── Clients/         # Client logos (Private & Govt)
│   ├── Careers/         # Job openings (fetched from Google Sheets)
│   └── Contact/         # Contact form (Tally.so embed)
├── App.tsx              # Route definitions
├── App.scss             # App-level styles
├── index.scss           # Global styles, resets, utilities
└── main.tsx             # Entry point
```

---

## ⚡ Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd hkrp-react

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Opens the dev server at `http://localhost:5173` with hot module replacement.

### Production Build

```bash
npm run build
```

Outputs optimised static files to the `dist/` directory.

### Preview Build

```bash
npm run preview
```

Serves the production build locally for testing.

### Lint

```bash
npm run lint
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Target Devices |
|------------|----------------|
| `≤ 480px` | Small phones (iPhone SE, Galaxy S) |
| `≤ 768px` | Large phones, small tablets |
| `≤ 1024px` | Tablets (iPad, Surface) |
| `> 1024px` | Laptops & Desktops |

---

## 🎨 Design System

- **Primary Gradient**: `#e91e8c` → `#9c27b0` (Pink to Purple)
- **Secondary Blue**: `#1a3a6b` → `#2196f3`
- **Dark Text**: `#1a1a2e`
- **Body Font**: Poppins
- **Heading Font**: Raleway
- **Border Radius**: 8px–16px cards, 50% circles

---

## 📬 External Integrations

| Service | Purpose |
|---------|---------|
| [Tally.so](https://tally.so) | Contact form & job application forms |
| [OpenSheet](https://opensheet.elk.sh) | Fetches job listings from Google Sheets |
| [Google Maps](https://maps.google.com) | Footer address link |

---

## 📝 License

© 2024 HKRP Innovations. All rights reserved.
