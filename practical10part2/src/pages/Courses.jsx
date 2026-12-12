import React from "react";

function Courses() {
  return (
    <div className="courses">
      <h1>Our Courses</h1>

      <div className="course-container">
        <div className="course-card">
          <h2>MCA</h2>
          <p>Master of Computer Applications</p>
        </div>

        <div className="course-card">
          <h2>BCA</h2>
          <p>Bachelor of Computer Applications</p>
        </div>

        <div className="course-card">
          <h2>BSc IT</h2>
          <p>Bachelor of Science in Information Technology</p>
        </div>
      </div>
    </div>
  );
}

export default Courses;
