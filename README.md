<div align="center">

<a href="https://edulanka-red.vercel.app/">
  <img src="./client/public/web-app-manifest-512x512.png" alt="EduLanka Logo" width="130" height="130" />
</a>

# EduLanka — Learning Management System

**Learn Future-Ready Skills for Today's Digital World.**

A full-stack **MERN Learning Management System** engineered for seamless online teaching and learning — powered by **React 19**, **Express 5**, **MongoDB Atlas**, **Clerk Auth**, **Stripe Checkout**, and **Cloudinary**.

<p>
  <a href="https://edulanka-red.vercel.app/">
    <img src="https://img.shields.io/badge/Live_App-edulanka--red.vercel.app-0ea5e9?style=for-the-badge&logo=vercel&logoColor=white" alt="Live App" />
  </a>
  <a href="https://lms-backend-sepia-zeta.vercel.app/">
    <img src="https://img.shields.io/badge/Live_API-lms--backend.vercel.app-10b981?style=for-the-badge&logo=vercel&logoColor=white" alt="Live API" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Node.js-20+-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Clerk-Auth-6C47FF?style=flat-square&logo=clerk&logoColor=white" alt="Clerk" />
  <img src="https://img.shields.io/badge/Stripe-Payments-635BFF?style=flat-square&logo=stripe&logoColor=white" alt="Stripe" />
  <img src="https://img.shields.io/badge/Cloudinary-Media-3448C5?style=flat-square&logo=cloudinary&logoColor=white" alt="Cloudinary" />
</p>

<p>
  <a href="#-features">Features</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-screenshots">Screenshots</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-api-reference">API Reference</a> •
  <a href="#-testing--qa-documentation">QA & Docs</a>
</p>

</div>

---

## ✨ Features

<table>
  <tr>
    <th width="50%">🎓 Student Experience</th>
    <th width="50%">🧑‍🏫 Educator Studio</th>
  </tr>
  <tr>
    <td valign="top">
      <ul>
        <li><strong>Smart Course Discovery</strong> — Browse modern course cards with live search, discounts, and ratings.</li>
        <li><strong>Rich Course Details</strong> — Curriculum breakdown (chapters &amp; lectures), duration, ratings, and enrollment counts.</li>
        <li><strong>Free Preview Player</strong> — Watch selected preview lectures before purchasing.</li>
        <li><strong>Secure Stripe Checkout</strong> — Seamless course enrollment verified via Stripe webhooks.</li>
        <li><strong>Interactive Course Player</strong> — Stream YouTube lectures, track progress bars, and mark lessons complete.</li>
        <li><strong>Course Ratings</strong> — Submit and update 1–5 star ratings for enrolled courses.</li>
      </ul>
    </td>
    <td valign="top">
      <ul>
        <li><strong>One-Click Role Upgrade</strong> — Switch from a student account to an educator seamlessly via Clerk metadata.</li>
        <li><strong>Course Authoring &amp; Editing</strong> — Build courses with Quill rich-text descriptions, pricing, discounts, and Cloudinary thumbnails.</li>
        <li><strong>Full Content Management</strong> — Add, rename, edit, or remove chapters &amp; lectures anytime without breaking student progress.</li>
        <li><strong>Draft &amp; Publish Workflow</strong> — Save incomplete courses as drafts and publish when ready.</li>
        <li><strong>Analytics Dashboard</strong> — Live totals for earnings, enrollments, courses, and recent students.</li>
        <li><strong>Enrolled Students Roster</strong> — Track who purchased which course and when.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🏗 Architecture

```mermaid
flowchart LR
    User["Student / Educator Browser"] --> Client["React + Vite Client\n(Vercel)"]
    Client -- "Clerk JWT" --> Clerk["Clerk Auth"]
    Client -- "REST API (Axios)" --> Server["Express 5 Serverless API\n(Vercel)"]
    Server --> MongoDB[("MongoDB Atlas\n(lms database)")]
    Server --> Cloudinary["Cloudinary\n(Course Thumbnails)"]
    Server --> Stripe["Stripe Checkout"]
    Stripe -- "Webhook /stripe" --> Server
    Clerk -- "Webhook /clerk" --> Server
```

---

## 📸 Screenshots

<div align="center">
  <table>
    <tr>
      <td align="center" width="50%">
        <img src="https://github.com/user-attachments/assets/23da35ca-a2b9-43c5-bd11-626cd733d4b1" alt="Home Hero" />
        <br /><sub><b>Landing Page &amp; Course Discovery</b></sub>
      </td>
      <td align="center" width="50%">
        <img src="https://github.com/user-attachments/assets/f8b7af58-d39c-49f8-a5ed-e043bc139f93" alt="Courses Showcase" />
        <br /><sub><b>Featured Courses &amp; Testimonials</b></sub>
      </td>
    </tr>
    <tr>
      <td align="center" width="50%">
        <img src="https://github.com/user-attachments/assets/9e9a4c13-6c00-4b37-929e-a9a412dc8359" alt="Course List" />
        <br /><sub><b>Course Catalog &amp; Search</b></sub>
      </td>
      <td align="center" width="50%">
        <img src="https://github.com/user-attachments/assets/b26d969e-803e-4a1b-98dd-e228226b86ed" alt="Course Details" />
        <br /><sub><b>Course Details &amp; Curriculum</b></sub>
      </td>
    </tr>
  </table>
</div>

<details>
<summary><b>View More Screens (Player, Enrollments &amp; Educator Dashboard)</b></summary>
<br />
<div align="center">
  <table>
    <tr>
      <td align="center" width="50%">
        <img src="https://github.com/user-attachments/assets/9f6330b7-bf7e-468b-b27d-8bcdde64086f" alt="My Enrollments" />
        <br /><sub><b>My Enrollments &amp; Progress</b></sub>
      </td>
      <td align="center" width="50%">
        <img src="https://github.com/user-attachments/assets/7d3e0f0b-2666-444b-8904-23ed1bfc6798" alt="Course Player" />
        <br /><sub><b>Interactive Video Player</b></sub>
      </td>
    </tr>
    <tr>
      <td align="center" width="50%">
        <img src="https://github.com/user-attachments/assets/4a0a152e-e83a-4a1a-aadc-bf32405f1acf" alt="Educator Dashboard" />
        <br /><sub><b>Educator Analytics Dashboard</b></sub>
      </td>
      <td align="center" width="50%">
        <img src="https://github.com/user-attachments/assets/0444a72f-3386-4a40-9f2d-6bd2f0656981" alt="Add & Edit Course" />
        <br /><sub><b>Course Authoring &amp; Editor</b></sub>
      </td>
    </tr>
    <tr>
      <td align="center" colspan="2">
        <img src="https://github.com/user-attachments/assets/7a09ef5f-52f2-4d4e-97c2-9fb9c1dba20c" alt="My Courses & Students" width="70%" />
        <br /><sub><b>Course Management &amp; Enrolled Students</b></sub>
      </td>
    </tr>
  </table>
</div>
</details>

---

## 🛠 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 7, Tailwind CSS 3, React Router 7, Axios, Quill Rich Text Editor, React YouTube, RC Progress, React Toastify |
| **Backend** | Node.js (ESM), Express 5, Mongoose 9, Multer, Svix |
| **Database** | MongoDB Atlas (with serverless connection caching & DNS SRV fallback) |
| **Auth** | Clerk (`@clerk/clerk-react`, `@clerk/express`) + automatic DB user sync |
| **Payments** | Stripe Checkout & Webhooks |
| **Media Storage** | Cloudinary |
| **Deployment** | Vercel (Frontend SPA + Serverless Backend API) |
| **QA & Analysis** | Selenium (Python UI automation), Custom SOLID/GRASP Static Analyzer |

---

## 📂 Project Structure

```text
-LMS-Website/
├── client/                     # React (Vite) frontend
│   ├── public/                 # Favicons, web manifest & static assets
│   ├── src/
│   │   ├── assets/             # Logos, icons & media assets
│   │   ├── components/         # Reusable student & educator UI components
│   │   ├── context/            # AppContext (courses, auth token, ratings)
│   │   └── pages/              # Student & Educator pages (incl. Add/Edit Course)
│   └── vercel.json             # SPA routing rewrites
├── server/                     # Express 5 serverless-ready API
│   ├── configs/                # MongoDB, Cloudinary & Multer setup
│   ├── controllers/            # Course, User, Educator & Webhook handlers
│   ├── middlewares/            # Educator route protection
│   ├── models/                 # User, Course, Purchase & CourseProgress schemas
│   ├── routes/                 # REST API route definitions
│   ├── server.js               # Express app entry & Vercel export
│   └── vercel.json             # @vercel/node serverless config
├── docs/                       # RTM, Architectural, Structural, Behavioural & UI/UX docs
├── scripts/                    # SOLID/GRASP static design analyzer
└── automation/                 # Selenium UI automation test scripts
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `v18+` (recommended `v20+`)
- Accounts for **MongoDB Atlas**, **Clerk**, **Stripe**, and **Cloudinary**

### 1. Clone the Repository

```bash
git clone https://github.com/widushan/-LMS-Website.git
cd -LMS-Website
```

### 2. Configure Environment Variables

Create `server/.env`:

```env
# Server
PORT=5000

# MongoDB (do NOT include /lms or a trailing slash — appended automatically)
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net

# Clerk
CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...

# Stripe
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
CURRENCY=LKR

# Cloudinary
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_api_secret
```

Create `client/.env`:

```env
VITE_BACKEND_URL=http://localhost:5000
VITE_CURRENCY=Rs
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```

### 3. Run Locally

**Start the Backend (`http://localhost:5000`):**

```bash
cd server
npm install
npm run server
```

**Start the Frontend (`http://localhost:5173`):**

```bash
cd client
npm install
npm run dev
```

> **Vercel Deployment Tip:** Set the environment variables above in each Vercel project's **Settings → Environment Variables**, point `VITE_BACKEND_URL` to your deployed backend URL (e.g. `https://lms-backend-sepia-zeta.vercel.app`), and allow `0.0.0.0/0` in MongoDB Atlas **Network Access**.

---

## 🔌 API Reference

**Base URL:** `http://localhost:5000` (Local) | `https://lms-backend-sepia-zeta.vercel.app` (Production)

### Public Endpoints

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| `GET` | `/` | Health check (`API Working`) |
| `GET` | `/api/course/all` | Fetch all published courses (without full lecture URLs) |
| `GET` | `/api/course/:id` | Fetch single course details with preview-gated lectures |

### Student / User Endpoints *(Requires `Authorization: Bearer <Clerk Token>`)*

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| `GET` | `/api/user/data` | Get (or auto-sync from Clerk) authenticated user profile |
| `GET` | `/api/user/enrolled-courses` | List user's enrolled courses with populated details |
| `POST` | `/api/user/purchase` | Create Stripe Checkout session for a course |
| `POST` | `/api/user/update-course-progress` | Mark a lecture as completed |
| `POST` | `/api/user/get-course-progress` | Fetch user's progress for a specific course |
| `POST` | `/api/user/add-rating` | Submit or update a 1–5 star rating for an enrolled course |

### Educator Endpoints *(Requires Educator Clerk Role)*

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| `GET` | `/api/educator/update-role` | Upgrade current user to `educator` role |
| `POST` | `/api/educator/add-course` | Create a new course with thumbnail upload (`multipart/form-data`) |
| `GET` | `/api/educator/course/:id` | Fetch full course data for editing (owner only) |
| `PUT` | `/api/educator/course/:id` | Update course metadata, chapters, lectures, publish status & optional thumbnail |
| `GET` | `/api/educator/courses` | List all courses created by the educator |
| `GET` | `/api/educator/dashboard` | Get earnings, total courses & enrolled student overview |
| `GET` | `/api/educator/enrolled-students` | List completed course purchases with student & date info |

### Webhooks

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| `POST` | `/clerk` | Clerk user lifecycle sync (`user.created`, `user.updated`, `user.deleted`) |
| `POST` | `/stripe` | Stripe payment confirmation & automatic course enrollment |

---

## 🧪 Testing & QA Documentation

### Software Engineering & Design Docs (`docs/`)

| Document | Focus |
| :--- | :--- |
| [`Requirement_Analysis_RTM.md`](./docs/Requirement_Analysis_RTM.md) | Requirements Traceability Matrix |
| [`Architectural_Design.md`](./docs/Architectural_Design.md) | High-level System Architecture |
| [`Structural_Design.md`](./docs/Structural_Design.md) | Component & Data Modeling |
| [`Behavioural_Design.md`](./docs/Behavioural_Design.md) | Workflows & Sequence Diagrams |
| [`UI_UX_Design.md`](./docs/UI_UX_Design.md) | Interface & Experience Design |
| [`Design_Evaluation.md`](./docs/Design_Evaluation.md) | Quality & Design Evaluation |
| [`SOLID_GRASP_Evaluation_Guide.md`](./docs/SOLID_GRASP_Evaluation_Guide.md) | SOLID & GRASP Evaluation Rubric |

### Automated UI Testing (`automation/ui/`)

Selenium Python tests for core student flows:
- `test_course_list.py` — Navigate course catalog and open first course
- `test_search_and_open_course.py` — Search courses by keyword and open result
- `test_course_list_page_ui.py` — Verify course catalog UI elements

### SOLID / GRASP Design Metrics Analyzer

```bash
node scripts/analyze-design.js
```

Generates a console summary and writes `design-analysis-report.json` with file complexity, coupling/cohesion metrics, and SOLID/GRASP recommendations.

---

<div align="center">
  <img src="./client/public/web-app-manifest-512x512.png" alt="EduLanka" width="44" />
  <br />
  <sub>Built with ❤️ for learners &amp; educators — <a href="https://edulanka-red.vercel.app/"><b>Try EduLanka Live</b></a></sub>
</div>
