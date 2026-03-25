import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import JobDetail from "./components/JobDetail";
import PostJob from "./components/PostJob";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/job/:id" element={<JobDetail />} />
        <Route path="/post" element={<PostJob />} />
      </Routes>
    </Router>
  );
}

export default App;