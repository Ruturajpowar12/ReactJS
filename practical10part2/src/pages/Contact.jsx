import React from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();

  return (
    <div className="contact">
      <div className="contact-box">
        <h1>Contact Us</h1>

        <p>Email: studentportal@gmail.com</p>
        <p>Phone: 9876543210</p>
        <p>Location: Ratnagiri, Maharashtra</p>

        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    </div>
  );
}

export default Contact;
