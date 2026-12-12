import React from "react";

function Greeting(props) {
  return (
    <div
      style={{
        backgroundColor: "#e0f2fe",
        padding: "20px",
        borderRadius: "10px",
        border: "1px solid #7dd3fc",
        maxWidth: "450px",
        margin: "auto",
      }}
    >
      <h2 style={{ color: "#0369a1" }}>Welcome to StudentConnect!</h2>

      <h3 style={{ color: "#334155" }}>Hello, {props.name}</h3>

      <p style={{ color: "#475569" }}>Course: {props.course}</p>

      <p style={{ color: "#0369a1" }}>
        Learn Together • Share Ideas • Grow Together
      </p>
    </div>
  );
}

export default Greeting;
