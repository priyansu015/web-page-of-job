import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function JobList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    setJobs([
      { id: 1, title: "Frontend Developer", company: "Google" },
      { id: 2, title: "Backend Developer", company: "Amazon" }
    ]);
  }, []);

  return (
    <div>
      <h2>Job Listings</h2>
      {jobs.map(job => (
        <div key={job.id}>
          <h3>{job.title}</h3>
          <p>{job.company}</p>
          <Link to={`/job/${job.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default JobList;