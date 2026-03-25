import React, { useState } from "react";
import "./Home.css";

function Home() {
  const [search, setSearch] = useState("");

  return (
    <div className="home">

      {/* HERO SECTION */}
      <div className="hero">
        <div className="hero-text">
          <h3>4536+ Jobs listed</h3>
          <h1>Find your Dream Job</h1>
          <p>We provide online job listings with quick access.</p>

          <button className="btn">Upload Your Resume</button>
        </div>

        <div className="hero-img">
          <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="job" />
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search job..."
          onChange={(e) => setSearch(e.target.value)}
        />
        <input type="text" placeholder="Location" />
        <select>
          <option>Category</option>
          <option>IT</option>
          <option>Marketing</option>
        </select>
        <button>Find Job</button>
      </div>

    </div>
  );
}

export default Home;