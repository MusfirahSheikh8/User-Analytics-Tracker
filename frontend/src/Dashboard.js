import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid
} from "recharts";
import api from "./api";

function Dashboard() {
  const [topEvents, setTopEvents] = useState([]);
  const [eventsOverTime, setEventsOverTime] = useState([]);
  const [avgSessionSeconds, setAvgSessionSeconds] = useState(0);
  const [totalUsersToday, setTotalUsersToday] = useState(0);

  const fetchAll = async () => {
    try {
      const [top, overTime, avg, users] = await Promise.all([
        api.getMostClicked(),
        api.getEventsOverTime(7),
        api.getAvgSessionTime(),
        api.getTotalUsersToday()
      ]);
      setTopEvents(top.map(r => ({ name: r.event_name || '(unnamed)', clicks: r.clicks })));
      setEventsOverTime(overTime.map(r => ({ day: r.day, count: r.count })));
      setAvgSessionSeconds(avg.avg_seconds || 0);
      setTotalUsersToday(users.total_users || 0);
    } catch (e) {
      console.error("Failed fetching dashboard data", e);
    }
  };

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <section style={{ marginBottom: 24 }}>
        <h3>Top Clicked Buttons</h3>
        {topEvents.length === 0 ? <p>No clicks yet</p> :
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={topEvents}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="clicks" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        }
      </section>

      <section style={{ marginBottom: 24 }}>
        <h3>Events Over Time (last 7 days)</h3>
        {eventsOverTime.length === 0 ? <p>No events yet</p> :
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={eventsOverTime}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#8884d8" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        }
      </section>

      <section>
        <h3>Session & Users</h3>
        <p><strong>Average session time:</strong> {Math.round(avgSessionSeconds)} seconds</p>
        <p><strong>Unique users today:</strong> {totalUsersToday}</p>
      </section>
    </div>
  );
}

export default Dashboard;
