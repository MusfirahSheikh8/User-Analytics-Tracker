import React, { useEffect } from "react";
import api from "./api";

const BASE_URL = "http://localhost:5000/analytics";

function AnalyticsTracker({ sessionId, userId = null }) {

  const sendEvent = async (eventType, eventName = null, metadata = null) => {
    const payload = {
      user_id: userId,
      session_id: sessionId,
      event_type: eventType,
      event_name: eventName,
      url: window.location.href,
      metadata,
    };

    try {
      await api.postEvent(payload);
    } catch (e) {
      console.error("Analytics post failed", e);
    }
  };

  useEffect(() => {
    if (!sessionId) return;

    sendEvent("session_start", null, { at: new Date().toISOString() });
    sendEvent("page_visit", "page_loaded", { path: window.location.pathname });

    const handleBeforeUnload = () => {
      const payload = {
        user_id: userId,
        session_id: sessionId,
        event_type: "session_end",
        event_name: null,
        url: window.location.href,
        metadata: { at: new Date().toISOString() }
      };

      const json = JSON.stringify(payload);

      if (navigator.sendBeacon) {
        navigator.sendBeacon(BASE_URL, json);
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);

  }, [sessionId]);

  const logEvent = (eventName) => {
    sendEvent("click", eventName, { at: new Date().toISOString() });
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <h2>Analytics Tracker</h2>
      <p>Buttons below are instrumented — clicks will be logged to the backend.</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={() => logEvent("click_Save")}>Save</button>
        <button onClick={() => logEvent("click_Cancel")}>Cancel</button>
        <button onClick={() => logEvent("click_Export")}>Export</button>
        <button onClick={() => logEvent("click_Dashboard")}>Dashboard</button>
        <button onClick={() => logEvent("click_Custom1")}>Custom 1</button>
        <button onClick={() => logEvent("click_Custom2")}>Custom 2</button>
      </div>
    </div>
  );
}

export default AnalyticsTracker;
