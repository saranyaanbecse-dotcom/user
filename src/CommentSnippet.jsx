import React from "react";

function CommentSnippet({ user, comment }) {
  return (
    <div style={{ background: "#f9f9f9", padding: "8px", margin: "8px 0" }}>
      💬 <strong>{user}</strong> commented: "{comment}"
    </div>
  );
}

export default CommentSnippet;
