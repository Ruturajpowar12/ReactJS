import React from "react";
import Greeting from "./Greeting";
import { Footer } from "./Footer";
import ImageComponent from "./ImageComponent";
import Navbar from "./Navbar";

function App() {
  return (
    <div
      style={{
        textAlign: "center",
        fontFamily: "Arial",
        backgroundColor: "#f1f5f9",
        minHeight: "100vh",
        padding: "30px 15px",
      }}
    >
      <Navbar />

      <h3 style={{ color: "#475569" }}>Created By: Ruturaj Powar</h3>

      <div
        style={{
          backgroundColor: "#dbeafe",
          padding: "18px",
          margin: "20px auto",
          maxWidth: "500px",
          borderRadius: "10px",
        }}
      >
        <Greeting name="Ruturaj" course="MCA" />
      </div>

      <div
        style={{
          margin: "30px auto",
          maxWidth: "850px",
        }}
      >
        <h2 style={{ color: "#7c3aed" }}>Explore Technology</h2>

        <p
          style={{
            color: "#475569",
            fontSize: "16px",
          }}
        >
          A collection of images related to web development and technology.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <ImageComponent url="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400" />
            <h3 style={{ color: "#2563eb" }}>Web Development</h3>
          </div>

          <div>
            <ImageComponent url="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400" />
            <h3 style={{ color: "#0891b2" }}>Online Learning</h3>
          </div>

          <div>
            <ImageComponent url="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400" />
            <h3 style={{ color: "#16a34a" }}>Teamwork</h3>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;
