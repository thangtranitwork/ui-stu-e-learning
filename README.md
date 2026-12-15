# STU E-Learning Platform (Frontend)

## Overview

**STU E-Learning** is a modern React web application for online learning, interactive quizzes, community discussions, and real-time messaging.

## Key Features

- **Course Discovery & Learning:** Browse courses, view structured lessons, track completion progress, and leave reviews.
- **Interactive Quizzes:** Timed quizzes with instant feedback, attempt history, and quiz creation tools.
- **Community & Real-time Chat:** Rich-text discussion posts (with compressed image uploads and XSS sanitization via DOMPurify), comments, likes, friend management, and STOMP WebSocket chat.
- **Authentication & Role Guards:** JWT login/register, OAuth2 social login, automatic access-token refresh via `apiFetch`, and route guards (`ProtectedRoute`) for authenticated, `CONTRIBUTOR`, and `ADMIN` views.

## Tech Stack

- **Frontend:** React 18, React Router v6
- **Styling:** Tailwind CSS, Plus Jakarta Sans
- **Icons:** FontAwesome
- **Real-time:** `@stomp/stompjs` over `sockjs-client`
- **Rich Text & Security:** `react-quill`, `dompurify`

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Run

1. **Clone the repository:**
   ```bash
   git clone https://github.com/thangtranitwork/ui-stu-e-learning.git
   cd ui-stu-e-learning
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment (optional):**
   Create a `.env` file in the root directory if your backend is not running on `http://localhost:8080`:
   ```env
   REACT_APP_BACKEND_URL=http://localhost:8080
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```text
src/
├── api/                # Centralized fetch client & token refresh
├── assets/             # Static images and icons
├── components/         # Reusable UI components (Avatar, RichContent, ProtectedRoute, etc.)
├── constant/           # Environment URLs & app constants
├── GlobalStyles/       # Tailwind base & rich-content styles
├── pages/              # Route views (Home, Courses, Quizzes, Posts, Chat, Admin, etc.)
├── routes/             # Public & role-protected route definitions
├── utils/              # HTML sanitization (DOMPurify) & helpers
├── App.jsx             # Root component & token refresh loop
└── index.js            # Application entry point
```

## Available Scripts

- `npm start`: Runs the app in development mode.
- `npm run build`: Builds the production bundle into `build/`.
- `npm test`: Runs the test suite.
