import React from "react";
import PostSnippet from "./PostSnippet";
import CommentSnippet from "./CommentSnippet";

function ActivityItem({ activity }) {
  const { type, user } = activity;

  if (type === "post") {
    return <PostSnippet user={user} title={activity.title} />;
  } else if (type === "comment") {
    return <CommentSnippet user={user} comment={activity.comment} />;
  } else if (type === "like") {
    return <p>❤️ {user} liked "{activity.post}"</p>;
  } else if (type === "follow") {
    return <p>👥 {user} followed {activity.target}</p>;
  } else {
    return <p>⚠️ Unknown activity type.</p>;
  }
}

export default ActivityItem;
