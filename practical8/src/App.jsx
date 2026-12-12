import React, { Component } from "react";
import "./index.css";

class Student extends Component {
  render() {
    return (
      <div className="card">
        <h2 className="heading">Class Component</h2>
        <h3 className="heading2">Hello, I am {this.props.name}</h3>
        <p className="text">This component is created using a Class.</p>
      </div>
    );
  }
}

function Welcome() {
  return (
    <div className="card">
      <h2 className="heading">Functional Component</h2>
      <h3 className="heading2">Welcome to ReactJS!</h3>
      <p className="text">This component is created using a Function.</p>
    </div>
  );
}

function App() {
  return (
    <div className="page">
      <h1 className="title">ReactJS Components</h1>
      <h3 className="heading">Created By: Ruturaj Powar</h3>

      <div className="card-container">
        <Student name="Student" />
        <Welcome />
      </div>
    </div>
  );
}

export default App;
