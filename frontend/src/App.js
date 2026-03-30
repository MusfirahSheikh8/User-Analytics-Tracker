import React, { useState, useEffect } from "react";
import AnalyticsTracker from "./AnalyticsTracker";
import Dashboard from "./Dashboard";

function App() {
  const [sessionId, setSessionId] = useState("");

  useEffect(() => {
    let existing = localStorage.getItem("sessionId");

    if (!existing) {
      if (typeof crypto !== "undefined" && crypto.randomUUID) {
        existing = crypto.randomUUID();
      } else {
        existing = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      }
      localStorage.setItem("sessionId", existing);
    }

    setSessionId(existing);
  }, []);

  return (
    <div style={{ width: "90%", margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
      
      <h1>User Analytics Tracker</h1>

      <p>
        Session ID: <code>{sessionId}</code>
      </p>

      <AnalyticsTracker sessionId={sessionId} userId={null} />

      <h2>Dashboard</h2>
      <Dashboard />

    </div>
  );
}

export default App;
