# CREDEx Center Website Rehaul

A mobile-responsive, single-page (SPA) redesign of [credex.center](https://credex.center/), built with React, Bootstrap, and Bootswatch for a school quiz project.

> **Note:** This is a student project. CREDEx Center is a real organization, but all people, credential holders, credential IDs, email addresses, and the street address shown in this project are **fictional dummy data**. No content or images were copied from the original website.

**Author:** Gabrielle Lansangan · CPE-201

---

## Table of Contents

1. [Client Background](#1-client-background)
2. [Why the Current Website Needs Improvement](#2-why-the-current-website-needs-improvement)
3. [What I Improved](#3-what-i-improved)
4. [Design Direction](#4-design-direction)
5. [Tech Stack](#5-tech-stack)
6. [Routes and Screens](#6-routes-and-screens)
7. [Project Structure](#7-project-structure)
8. [Reusable Components](#8-reusable-components)
9. [Dummy Data](#9-dummy-data)
10. [Installation and Running the Project](#10-installation-and-running-the-project)
11. [Available Scripts](#11-available-scripts)
12. [Known Limitations](#12-known-limitations)

---

## 1. Client Background

**CREDEx Center** (Credential Exchange Limited) presents itself as *"The Credentialing Assessment Authority."* According to its website, the organization has been in the credentialing and assessment field since **1992** and works with:

- **Certification bodies**, to develop, administer, and manage certification programs
- **Academic institutions**, to design assessment strategies, from entrance exams to graduation assessments
- **Government authorities**, to build credentialing systems that support workforce development and public safety

The company's mission is to protect the integrity and value of credentials. Its site also lists a partner program, a directory of credential holders, a credential verification tool, and a contact page. Its headline figures are 387,000+ certified professionals, 26,500+ partner organizations, 48,000+ credential programs, and 69,000+ assessments.

Because CREDEx's entire business is **trust and verification**, its website has to look credible, load fast, and make verification easy. That is why I chose it for a rehaul.

---

## 2. Why the Current Website Needs Improvement

I audited the current site at [credex.center](https://credex.center/) before designing anything. These are the problems I found:

| # | Problem | Why it matters |
|---|---------|----------------|
| 1 | **Typos and copy errors** on the landing page ("Prefered Credentialing Partner", "regorous qualifications", "ASSESSEMENTS") | A company that sells *credibility* and *integrity of credentials* loses trust when its own copy has spelling mistakes. |
| 2 | **No team or "about us" section** | Visitors cannot see who is behind the organization, which weakens trust, especially for a credentialing authority. |
| 3 | **Services are shown as banner images with text baked in** | Content in images is not accessible, is hard to read on phones, and cannot be searched or translated. |
| 4 | **Only one call to action** ("Partner With CREDEx") | Visitors who want to verify a credential or contact the company have no clear next step on the landing page. |
| 5 | **Every page is a full reload** (WordPress multi-page site) | Navigation feels slower than a modern single-page app. |
| 6 | **Thin footer** with only an address and a copyright line | No quick links or contact paths at the bottom of the page. |
| 7 | **Generic visual identity** | The design does not clearly differentiate the brand or guide the eye through a hierarchy. |
| 8 | **Weak mobile experience** *(add your own findings from testing in DevTools)* | [Describe what you saw: overflow, tiny text, cramped menu, etc.] |

---

## 3. What I Improved

- **Informative landing page** that answers *who they are*, *what they do*, and *who is on the team*, with a hero, company overview, services, stats, and leadership section
- **Corrected copy** throughout, with no spelling mistakes
- **Services as real text and cards**, which are accessible, responsive, and reusable, instead of text baked into banner images
- **Multiple clear calls to action** (Partner, Verify, Contact) across the site
- **Working demo features** (not just visuals):
  - A **searchable Directory** of credential holders
  - A **Credential Verification** tool that checks an ID against dummy data
  - **Contact** and **Partner** forms with validation and success feedback
- **True SPA navigation** with React Router, so no page reloads between screens
- **Minimal full-screen menu** that is simple to use on phones
- **Fully responsive layout** using the Bootstrap grid and utilities
- **Consistent, reusable components** instead of repeated markup
- **Branded 404 page** so broken links still lead somewhere useful

---

## 4. Design Direction

The redesign uses a **bold editorial style**: one strong accent color, oversized heavy headlines, flat sharp panels, and lots of white space.

- **Theme:** [Bootswatch **United**](https://bootswatch.com/flatly/), customized with a coral accent (`#ec6650`) through CSS variables in `src/custom.css`
- **Typography:** [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) (Google Fonts), with a tight, uppercase `display-heading` style for hero headlines
- **Signature elements:**
  - Split hero with a dark "Company Overview" fact panel
  - A statement sentence with inline **pills** (image, filled, and outlined)
  - A full-screen **Menu** overlay navigation
  - Alternating light, coral, and dark sections

Per the project rules, **components are my own** and styling uses **Bootstrap classes only**. `custom.css` is kept small and only holds theme variables and a few typography/pill helpers.

---

## 5. Tech Stack

| Tool | Purpose |
|------|---------|
| [React](https://react.dev/) (latest) | UI library |
| [Vite](https://vite.dev/) | Dev server and build tool |
| JavaScript (JSX) | Language, **no TypeScript** |
| [Bootstrap](https://getbootstrap.com/) | Layout, utilities, and styling (**classes only**) |
| [Bootswatch](https://bootswatch.com/) (United theme) | Bootstrap theme |
| [React Router DOM](https://reactrouter.com/) | Client-side routing (SPA) |
| [Bootstrap Icons](https://icons.getbootstrap.com/) | Icon font *(remove this row if you did not use icons)* |
| [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) | Typeface (Google Fonts) |

**Not used:** react-bootstrap components, any component library (MUI, Chakra, Ant Design, etc.), TypeScript.

---

## 6. Routes and Screens

The app is a single-page application. Every navigation happens client-side with no page reloads.

| Route | Screen | What it is about |
|-------|--------|------------------|
| `/` | **Home** | Landing page: hero with background image, company overview panel, statement section, services, stats, and the leadership team |
| `/services` | **Services** | Detailed description of the three service areas (Certification, Academic Solutions, Government Authorities) |
| `/directory` | **Directory** | Searchable table of dummy credential holders (search by name or country) with Active/Expired status badges |
| `/verification` | **Verification** | Enter a credential ID (try `CRX-1001`) to see a demo verification result, or an error for unknown IDs |
| `/partner` | **Partner** | Partner benefits plus a partnership inquiry form (organization, contact, email, type, message) |
| `/contact` | **Contact** | Contact form with validation, plus office details and hours |
| `*` | **Not Found** | 404 page with a button back to the home page |

---

## 7. Project Structure

```
CREDEx-Center/
├── public/
├── src/
│   ├── assets/              # Images and logo
│   ├── components/          # Reusable components
│   │   ├── Button.jsx
│   │   ├── Footer.jsx
│   │   ├── FormInput.jsx
│   │   ├── InfoPanel.jsx
│   │   ├── Navbar.jsx
│   │   ├── PageHero.jsx
│   │   ├── Pill.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── StatCard.jsx
│   │   └── TeamCard.jsx
│   ├── data/                # Dummy data
│   │   ├── companyFacts.js
│   │   ├── directory.js
│   │   ├── partnerBenefits.js
│   │   ├── services.js
│   │   ├── stats.js
│   │   └── team.js
│   ├── pages/               # One file per route
│   │   ├── Contact.jsx
│   │   ├── Directory.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── Partner.jsx
│   │   ├── Services.jsx
│   │   └── Verification.jsx
│   ├── App.jsx              # Layout and route definitions
│   ├── custom.css           # Theme variables and small helpers
│   └── main.jsx             # Entry point (Router + theme imports)
├── index.html
├── package.json
└── README.md
```

---

## 8. Reusable Components

All components are custom-built (no UI library) and styled with Bootstrap classes.

| Component | Purpose | Used in |
|-----------|---------|---------|
| `Navbar` | Logo plus a full-screen Menu overlay, controlled with React state (no Bootstrap JS) | Every page (via `App`) |
| `Footer` | Brand, quick links, copyright | Every page (via `App`) |
| `Button` | Renders a router `Link` when given `to`, otherwise a normal `<button>`; supports `variant` and `size` | Home, Verification, Contact, Partner, NotFound |
| `SectionHeading` | Eyebrow label, title, and optional subtitle | Home, Partner |
| `ServiceCard` | Icon, title, and summary card | Home, Partner |
| `StatCard` | Large number with label | Home |
| `TeamCard` | Team member card | Home |
| `PageHero` | Banner for inner pages | Services, Directory, Verification, Partner, Contact |
| `FormInput` | Labeled form field that supports `input`, `textarea`, and `select` through an `as` prop | Directory, Verification, Contact, Partner |
| `Pill` | Inline image, filled, or outlined pill for the statement sentence | Home |
| `InfoPanel` | Dark label/value fact panel | Home |
| `ScrollToTop` | Resets scroll position when the route changes | `App` |

---

## 9. Dummy Data

All data is fictional and stored in `src/data/`:

| File | Contents |
|------|----------|
| `services.js` | The 3 service areas with icons, summaries, and details |
| `stats.js` | Headline statistics |
| `team.js` | Fictional leadership team |
| `directory.js` | Fictional credential holders with credential IDs, titles, countries, and statuses |
| `partnerBenefits.js` | Partner benefits and partnership types |
| `companyFacts.js` | Founded year, founder, and service summary for the overview panel |

**Try these demo credential IDs on the Verification page:** `CRX-1001`, `CRX-1002`, `CRX-1003`, `CRX-1004`.

---

## 10. Installation and Running the Project

### Prerequisites

- **Node.js** version **20.19 or higher** (22 LTS recommended). Download from [nodejs.org](https://nodejs.org/). npm is included.
- **Git**

Check your versions:

```bash
node -v
npm -v
git --version
```

### Mac

1. Open **Terminal** (`Command + Space`, type "Terminal").
2. Run:

```bash
git clone https://github.com/gabriellelansangan/CREDEx-Center.git
cd CREDEx-Center
npm install
npm run dev
```

3. Open the **Local** address printed in the terminal (usually `http://localhost:5173/`) in your browser.

### Windows

1. Open **PowerShell**, **Command Prompt**, or **Git Bash** (press the Windows key, then type the name).
2. Run:

```powershell
git clone https://github.com/gabriellelansangan/CREDEx-Center.git
cd CREDEx-Center
npm install
npm run dev
```

3. Open the **Local** address printed in the terminal (usually `http://localhost:5173/`) in your browser.

**Windows troubleshooting:**

- If PowerShell says *"running scripts is disabled on this system"*, either use **Command Prompt** or **Git Bash** instead, or run this once in PowerShell, then try again:
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
  ```
- If `node` or `npm` is not recognized, reinstall Node.js and restart your terminal.

### General troubleshooting (Windows and Mac)

- **Port already in use:** Vite automatically picks the next port (such as 5174). Use the URL shown in the terminal.
- **Blank page or install errors:** stop the server (`Ctrl + C`), then delete `node_modules` and `package-lock.json`, and run `npm install` again.
- **`npm run dev` says the script is missing:** make sure you are inside the project folder (the one that contains `package.json`).

To stop the dev server, press `Ctrl + C` in the terminal.

---

## 11. Available Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code for problems |

---

## 12. Known Limitations

- This is a **front-end only** project. There is no backend or database.
- The **Contact** and **Partner** forms only show a success message and do not send any data anywhere.
- The **Directory** and **Verification** features use a small hardcoded dummy dataset.

---

*Built for our DATASTALGO course · S.Y. 2026-2027*