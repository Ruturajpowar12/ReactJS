import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("MCA");
  const [submitted, setSubmitted] = useState(false);
  const [count, setCount] = useState(0);

  // Form Submit Event
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    alert("Registration Successful! Welcome, " + name);
  }

  // Reset Form
  function handleReset() {
    setName("");
    setEmail("");
    setCourse("MCA");
    setSubmitted(false);
  }

  return (
    <div
      style={{
        backgroundColor: "#eef2ff",
        minHeight: "100vh",
        padding: "25px",
        fontFamily: "Arial",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "#1e1b4b" }}>Student Registration Form</h1>

      <p style={{ color: "#475569" }}>React useState and Event Handling</p>

      <div
        style={{
          backgroundColor: "#ffffff",
          maxWidth: "400px",
          margin: "auto",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(79, 70, 229, 0.15)",
        }}
      >
        <h2 style={{ color: "#4338ca" }}>Enter Student Details</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={inputStyle}
          />

          <br />
          <br />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
          />

          <br />
          <br />

          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            style={inputStyle}
          >
            <option value="MCA">MCA</option>
            <option value="BCA">BCA</option>
            <option value="BSc IT">BSc IT</option>
          </select>

          <br />
          <br />

          <button type="submit" style={submitStyle}>
            Register
          </button>

          <button type="button" onClick={handleReset} style={resetStyle}>
            Reset
          </button>
        </form>

        {submitted && (
          <div
            style={{
              backgroundColor: "#d1fae5",
              padding: "12px",
              marginTop: "20px",
              borderRadius: "8px",
              color: "#065f46",
            }}
          >
            <h3>Registration Successful!</h3>
            <p>Name: {name}</p>
            <p>Email: {email}</p>
            <p>Course: {course}</p>
          </div>
        )}
      </div>

      {/* Counter Section */}
      <div
        style={{
          backgroundColor: "#ffffff",
          maxWidth: "400px",
          margin: "20px auto",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(5, 150, 105, 0.15)",
        }}
      >
        <h2 style={{ color: "#047857" }}>Click Counter</h2>

        <h1 style={{ color: "#059669" }}>{count}</h1>

        <button onClick={() => setCount(count + 1)} style={increaseStyle}>
          Increase
        </button>

        <button onClick={() => setCount(count - 1)} style={resetStyle}>
          Decrease
        </button>

        <button onClick={() => setCount(0)} style={counterResetStyle}>
          Reset
        </button>
      </div>

      <p style={{ color: "#475569" }}>Created By: Ruturaj Powar</p>
    </div>
  );
}

// Common Styles
const inputStyle = {
  width: "90%",
  padding: "10px",
  border: "1px solid #c7d2fe",
  borderRadius: "6px",
  fontSize: "14px",
  backgroundColor: "#f8fafc",
  color: "#1e293b",
};

const submitStyle = {
  backgroundColor: "#4f46e5",
  color: "white",
  padding: "10px 18px",
  border: "none",
  borderRadius: "6px",
  margin: "5px",
  cursor: "pointer",
};

const increaseStyle = {
  backgroundColor: "#059669",
  color: "white",
  padding: "10px 18px",
  border: "none",
  borderRadius: "6px",
  margin: "5px",
  cursor: "pointer",
};

const resetStyle = {
  backgroundColor: "#e11d48",
  color: "white",
  padding: "10px 18px",
  border: "none",
  borderRadius: "6px",
  margin: "5px",
  cursor: "pointer",
};

const counterResetStyle = {
  backgroundColor: "#475569",
  color: "white",
  padding: "10px 18px",
  border: "none",
  borderRadius: "6px",
  margin: "5px",
  cursor: "pointer",
};

export default App;
