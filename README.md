# Admin Issuer Portal — Certificate & Digital Signature Management UI

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)

A **React admin dashboard** for managing **certificate issuers**, **digital signatures**, and **PDF document workflows**. Built for organizations—universities, academies, and professional institutes—to issue certificates, place signature fields on templates, and track signing activity with a full **audit trail**.

---

## Table of Contents

- [What is Admin Issuer Portal?](#what-is-admin-issuer-portal)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [Project Structure](#project-structure)
- [Design Reference](#design-reference)
- [Author & Contact](#author--contact)
- [License](#license)

**Suggested GitHub topics:** `react` `typescript` `admin-dashboard` `certificate-management` `digital-signature` `pdf` `vite` `tailwindcss` `radix-ui`

---

## What is Admin Issuer Portal?

**Admin Issuer Portal** is a **certificate management** and **document signing** admin UI. It helps you:

- **Manage issuers** — Add and verify people who sign certificates (e.g., deans, program directors).
- **Design signature layouts** — Place and configure signature fields on certificate templates (issuer, recipient, drawn/typed).
- **Preview & generate PDFs** — View certificate PDFs, download/print, and see an audit trail of who signed and when.
- **Monitor activity** — Dashboard with metrics (certificates issued, pending signatures, PDFs generated) and recent activity.

Use cases: **certificate issuance**, **digital signature workflows**, **issuer verification**, and **PDF signing** for education and professional credentials.

---

## Features

| Area | Description |
|------|-------------|
| **Dashboard** | Metrics (issuers, certificates issued, pending signatures, PDFs), recent certificates, audit activity, quick actions (New Certificate, Upload Template, Invite Issuer). |
| **Issuers** | Searchable/filterable list of issuers with detail panel (organization, verification status, signature method, templates, documents issued). |
| **Signature Editor** | Canvas to place signature fields on certificates; zoom, grid, placeholders; assign signers (Issuer/Recipient); configure field properties (required, method, lock). |
| **PDF Preview** | Preview generated PDFs, zoom, pagination, download/print, signer info overlay, and full audit trail (events, timestamps, actors, IP, device). |

Additional UI components in the codebase support **document management**, **signature requests**, **user management**, and **settings** for a complete admin experience.

---

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — Build and dev server
- **Tailwind CSS** — Styling
- **Radix UI** — Accessible components (dialogs, dropdowns, tabs, etc.)
- **Lucide React** — Icons
- **Recharts** — Charts (e.g., on dashboard)
- **React Hook Form** — Forms

---

## Prerequisites

- **Node.js** 18+ (recommended: LTS)
- **npm** (or yarn/pnpm)

Check versions:

```bash
node -v   # e.g. v20.x
npm -v    # e.g. 10.x
```

---

## Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/KuchikiRenji/Admin_Issuer_Portal_UI.git
   cd Admin_Issuer_Portal_UI
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

---

## Running the Project

- **Development** (with hot reload):

  ```bash
  npm run dev
  ```

  The app usually runs at **http://localhost:3000**. Vite may open it in your browser automatically.

- **Production build**

  ```bash
  npm run build
  ```

  Output is in the `build` folder. Serve it with any static host.

---

## Project Structure

```
Admin_Issuer_Portal_UI/
├── index.html
├── package.json
├── vite.config.ts
├── src/
│   ├── App.tsx              # Main app, navigation (Dashboard, Issuers, Signature Editor, PDF Preview)
│   ├── main.tsx
│   ├── index.css
│   ├── components/
│   │   ├── Dashboard.tsx
│   │   ├── IssuerList.tsx
│   │   ├── IssuerDetailPanel.tsx
│   │   ├── SignatureEditor.tsx
│   │   ├── SignatureField.tsx
│   │   ├── SignatureModal.tsx
│   │   ├── SignaturePropertiesPanel.tsx
│   │   ├── PDFPreview.tsx
│   │   ├── DocumentManagement.tsx
│   │   ├── SignatureRequests.tsx
│   │   ├── UserManagement.tsx
│   │   ├── Settings.tsx
│   │   └── ui/              # Reusable UI (e.g. Radix-based)
│   └── styles/
└── README.md
```

---

## Design Reference

The UI is based on a Figma design:

- [Admin Issuer Portal UI (Figma)](https://www.figma.com/design/JFpeqh6ITbumpZHhhIW0R/Admin-Issuer-Portal-UI)

---

## Author & Contact

**KuchikiRenji**

- Email: [KuchikiRenji@outlook.com](mailto:KuchikiRenji@outlook.com)

For questions, suggestions, or collaboration, reach out via email.

---

## License

This project is private. All rights reserved unless otherwise stated in the repository.

---

### Keywords (for search and SEO)

Admin Issuer Portal, certificate management, digital signature, PDF signing, issuer management, document signing workflow, React admin dashboard, certificate issuance, signature field editor, audit trail, document management UI, signing requests, issuer verification.
