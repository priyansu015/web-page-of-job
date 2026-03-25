import React, { useState } from "react";

function PostJob() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Job Posted: ${title} at ${company}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Post a Job</h2>
      <input 
        type="text" 
        placeholder="Job Title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <input 
        type="text" 
        placeholder="Company"
        onChange={(e) => setCompany(e.target.value)}
      />
      <button type="submit">Post</button>
    </form>
  );
}

export default PostJob;