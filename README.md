# AI Passive Income Advisor (Vanilla Web Version)

A modern web application designed to recommend personalized passive income opportunities based on user financial data and goals, powered by the Google Gemini API.

This version is built using **Vanilla HTML, CSS, and JavaScript** served directly by a Node.js Express backend, making it extremely lightweight and easy to run without any complex frontend build steps.

## Features
- **User Input Dashboard:** Captures financial goals and risk tolerance.
- **AI Recommendation Engine:** Generates personalized strategies using Gemini 1.5 Pro.
- **Financial Visualizations:** Projects growth trajectories using Chart.js.
- **Chatbot:** A floating AI assistant for financial queries.
- **Soft-tech UI:** Built using custom CSS with glassmorphism and a premium minimal aesthetic.

## Tech Stack
- **Frontend:** Vanilla HTML5, CSS3, ES6 JavaScript, Chart.js
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **AI:** Google Generative AI (Gemini)

## Setup & Deployment Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (running locally or via Atlas)
- Google Gemini API Key

### 1. Backend Setup & Running the App
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - Copy `.env.example` to `.env` (or simply create a `.env` file).
   - Open `.env` and add your **MongoDB URI** and **Gemini API Key**.
4. Start the server:
   ```bash
   npm start
   ```
   (Or use `npm run dev` if you want nodemon to automatically restart the server on file changes).

### 2. Access the App
The Express server will automatically serve the frontend files. Open your browser and go to:
[http://localhost:5000](http://localhost:5000)
