import React from "react";
import { useParams } from "react-router-dom";

function JobDetail() {
  const { id } = useParams();

  return (
    <div>
      <h2>Job Detail</h2>
      <p>Job ID: {id}</p>
      <p>Description: This is a great job opportunity!</p>
    </div>
  );
}

export default JobDetail;