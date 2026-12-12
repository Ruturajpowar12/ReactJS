import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>Welcome to Student Portal</h1>
      <h2>Learn Today, Lead Tomorrow!</h2>

      <p>Explore new opportunities and build your future with us.</p>

      <Link to="/courses" className="home-btn">
        Explore Courses
      </Link>
    </div>
  );
}

export default Home;
