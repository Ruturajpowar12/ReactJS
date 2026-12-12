import React, { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    course: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (form.password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters";
    }

    if (!form.course) {
      newErrors.course = "Please select a course";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess("Registration Successful!");

      console.log("Student Details:", form);

      setForm({
        name: "",
        email: "",
        password: "",
        course: "",
      });
    } else {
      setSuccess("");
    }
  }

  return (
    <div className="page">
      <form className="form-box" onSubmit={handleSubmit}>
        <h1>Student Registration</h1>

        <p>Fill in your details to register</p>

        <label>Full Name</label>

        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={form.name}
          onChange={handleChange}
        />

        <span>{errors.name}</span>

        <label>Email Address</label>

        <input
          type="text"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
        />

        <span>{errors.email}</span>

        <label>Password</label>

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
        />

        <span>{errors.password}</span>

        <label>Select Course</label>

        <select name="course" value={form.course} onChange={handleChange}>
          <option value="">Choose Course</option>
          <option value="MCA">MCA</option>
          <option value="BCA">BCA</option>
          <option value="BSc IT">BSc IT</option>
        </select>

        <span>{errors.course}</span>

        <button type="submit">Register Now</button>

        {success && <h3 className="success">{success}</h3>}
      </form>
    </div>
  );
}

export default App;
