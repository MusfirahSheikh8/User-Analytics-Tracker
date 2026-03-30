# 🚀 User Analytics Tracker (Full-Stack)

A lightweight, scalable **user analytics tracking system** inspired by tools like Google Analytics and Mixpanel.
This project captures user interactions, stores them in a PostgreSQL database, and visualizes insights through a React dashboard.

---
## 🎥 Demo Video
https://www.loom.com/share/df6aee33d00d43ccb81c744c2ad5f0b9

## 📌 Overview

This project demonstrates a complete **end-to-end analytics pipeline**:

* Event tracking from frontend (clicks, sessions, page visits)
* Backend API for ingestion and aggregation
* PostgreSQL for structured analytics storage
* Interactive dashboard for visualization

It is designed as a **foundation for a SaaS analytics product**.

---

## 🧱 Tech Stack

### Frontend

* React (Create React App)
* Recharts (data visualization)
* Axios (API communication)

### Backend

* Node.js
* Express.js
* PostgreSQL (`pg`)

### Other

* UUID-based session tracking
* REST APIs for analytics
* JSONB for flexible metadata storage

---

## ✨ Features

### 📊 Event Tracking

* Tracks user actions (button clicks, page visits)
* Supports custom event names
* Captures metadata (timestamps, paths, etc.)

### 🧠 Session Management

* Unique session ID per user
* Session start & end tracking
* Persistent session via localStorage

### 📈 Analytics Dashboard

* Top clicked buttons (bar chart)
* Average session duration
* Unique users per day
* Events over time

### ⚡ Backend APIs

* Event ingestion endpoint
* Aggregated analytics endpoints
* Optimized queries with indexes

---

## 🗂️ Project Structure

```
user-analytics-trackerr/
│
├── backend/
│   ├── routes/
│   │   └── analytics.js
│   ├── index.js
│   ├── db.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── Dashboard.js
│   │   ├── AnalyticsTracker.js
│   │   └── api.js
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone https://github.com/MusfirahSheikh8/user-analytics-tracker.git
cd user-analytics-tracker
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```env
PORT=3001
DATABASE_URL=postgres://postgres:password@localhost:5432/user_analytics
API_KEY=your-secret-api-key
```

---

### 3️⃣ Database Setup

Open PostgreSQL and run:

```sql
CREATE DATABASE user_analytics;
```

Then:

```sql
CREATE TABLE analytics (
  id bigserial PRIMARY KEY,
  user_id varchar(255),
  session_id varchar(255) NOT NULL,
  event_type varchar(50) NOT NULL,
  event_name varchar(255),
  url text,
  metadata jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_analytics_session ON analytics(session_id);
CREATE INDEX idx_analytics_event_type ON analytics(event_type);
CREATE INDEX idx_analytics_created_at ON analytics(created_at);
```

---

### 4️⃣ Run Backend
```
cd ../backend
npm install
npm run dev
```

Server runs on:

```
http://localhost:3001
```

---

### 5️⃣ Frontend Setup

```
cd ../frontend
npm install
npm start
```

App runs on:

```
http://localhost:3000
```

---

## 🔌 API Endpoints

### POST `/analytics`

Track user events

```json
{
  "event_type": "click",
  "event_name": "click_Save",
  "session_id": "uuid",
  "metadata": {
    "at": "timestamp"
  }
}
```

---

### GET `/analytics/top-buttons`

Returns most clicked buttons

---

### GET `/analytics/stats`

Returns:

* Average session duration
* Unique users today

---

## 📊 How It Works

1. Frontend generates a **session ID**
2. User actions trigger events
3. Events are sent to backend API
4. Backend stores data in PostgreSQL
5. Dashboard fetches aggregated insights

---

## 🧠 Design Decisions

* **JSONB metadata** for flexible event data
* **Session-based tracking** instead of user auth (MVP simplicity)
* **Indexed queries** for performance
* **Separation of concerns** (tracker vs dashboard)

---

## 🚀 Future Improvements

* Multi-project (SaaS) support
* API key authentication
* Real-time analytics (WebSockets)
* Funnel & conversion tracking
* UI upgrade with Tailwind + Vite
* Export analytics (CSV / reports)

---

## 💼 Why This Project Matters

This project demonstrates:

* Full-stack development (React + Node + PostgreSQL)
* Real-world system design (analytics pipeline)
* Data modeling and query optimization
* Scalable architecture thinking

---

## 👨‍💻 Author

**Musfirah Sheikh**
Full-Stack Developer

---

## ⭐ Final Note

This is not just a demo — it is a **production-ready foundation** for building a modern analytics SaaS platform.
