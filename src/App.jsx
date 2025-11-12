import React, { useState } from "react";
import ActivityFeed from "./ActivityFeed";

function App() {
  const [showRecentOnly, setShowRecentOnly] = useState(false);

  const activities = [
    {
      id: 1,
      type: "post",
      user: "Alice",
      title: "My First React Project!",
      time: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
    },
    {
      id: 2,
      type: "comment",
      user: "Bob",
      comment: "Great work, Alice!",
      time: new Date(Date.now() - 26 * 60 * 60 * 1000) // 26 hours ago
    },
    {
      id: 3,
      type: "like",
      user: "Charlie",
      post: "My First React Project!",
      time: new Date(Date.now() - 3 * 60 * 60 * 1000)
    },
    {
      id: 4,
      type: "follow",
      user: "Diana",
      target: "Alice",
      time: new Date(Date.now() - 1 * 60 * 60 * 1000)
    },
    {
      id: 5,
      type: "unknown",
      user: "Eve",
      time: new Date()
    }
  ];

  // Filter activities less than 24 hours old if showRecentOnly is true
  const filteredActivities = showRecentOnly
    ? activities.filter(
        act => (Date.now() - act.time.getTime()) / (1000 * 60 * 60) < 24
      )
    : activities;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>📰 User Activity Feed</h2>

      <label>
        <input
          type="checkbox"
          checked={showRecentOnly}
          onChange={() => setShowRecentOnly(!showRecentOnly)}
        />
        Show recent (last 24 hrs) only
      </label>

      <ActivityFeed activities={filteredActivities} />
    </div>
  );
}

export default App;
