import React from "react";
import ActivityItem from "./ActivityItem";

function ActivityFeed({ activities }) {
  if (activities.length === 0) {
    return <p>No activities to display.</p>;
  }

  return (
    <div>
      {activities.map(activity => (
        <ActivityItem key={activity.id} activity={activity} />
      ))}
    </div>
  );
}

export default ActivityFeed;
