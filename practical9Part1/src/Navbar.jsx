import React from "react";

function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#1e293b",
        color: "white",
        padding: "15px",
        borderRadius: "8px",
        marginBottom: "20px",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <h3 style={{ margin: 0 }}>StudentConnect</h3>

      <div>
        <span style={{ margin: "0 10px" }}>Home</span>
        <span style={{ margin: "0 10px" }}>About</span>
        <span style={{ margin: "0 10px" }}>Contact</span>
      </div>
    </nav>
  );
}

export default Navbar;
