import React from "react";

function PostSnippet({ user, title }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "8px", margin: "8px 0" }}>
      <h4>📝 New Post by {user}</h4>
      <p><strong>{title}</strong></p>
    </div>
  );
}

export default PostSnippet;
