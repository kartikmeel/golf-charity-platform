# ✨ Digital Heroes: Play with Purpose

A modern, full-stack web application built for the Digital Heroes assessment. This platform allows users to log their golf scores using the Stableford format, track their rolling performance, and contribute to global charities.

👉 **[View Live Deployment on Vercel](https://golf-charity-platform-puce.vercel.app/)**

## 🚀 Key Features

* **Strict Scoring Logic:** Custom frontend validation strictly enforces the 1-45 Stableford scoring constraint before any database interaction.
* **Rolling Performance Tracking:** Efficient Supabase database queries automatically limit and render only the user's latest 5 scores in reverse chronological order ($O(1)$ limit operation).
* **Charity Integration:** Built-in contribution selection logic enforcing a 10% floor for active subscribers.
* **Admin Dashboard Architecture:** A secure, toggleable Admin Control Center to execute the algorithmic random draw for the monthly prize pool.
* **Premium UI/UX:** Developed a custom glassmorphism design system using raw CSS and Flexbox, moving away from traditional sports clichés to deliver a high-end, fintech-inspired user experience.

## 🛠️ Tech Stack

* **Frontend:** React.js (Vite), JavaScript (ES6+), HTML5
* **Styling:** Custom Vanilla CSS (Glassmorphism, CSS Variables, Flexbox)
* **Backend / Database:** Supabase (PostgreSQL)
* **Hosting:** Vercel

## 💻 Run Locally

To run this project on your local machine:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/kartikmeel/golf-charity-platform.git](https://github.com/kartikmeel/golf-charity-platform.git)
   cd golf-charity-platform
