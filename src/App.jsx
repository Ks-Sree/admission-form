import React, { useState } from "react";

function AdmissionForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    gender: "",
    dob: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Full Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nDate of Birth: ${formData.dob}\nCourse: ${formData.course}\nGender: ${formData.gender}`
    );
  };

  const handleClear = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      course: "",
      gender: "",
      dob: ""
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url("https://i.pinimg.com/736x/46/af/1a/46af1a72a9d3eea911c10271b60da360.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
        padding: "20px"
      }}
    >
      <div
        style={{
          maxWidth: "500px",
          width: "100%",
          padding: "35px",
          borderRadius: "15px",
          background: "rgba(255, 255, 255, 0.9)",
          boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
          backdropFilter: "blur(6px)"
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "25px",
            color: "#2C3E50"
          }}
        >
          College Admission Form
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Full Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "5px",
                fontSize: "14px"
              }}
            />
          </div>

          {/* Email */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "5px",
                fontSize: "14px"
              }}
            />
          </div>

          {/* Phone */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Phone:</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Enter your phone number"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "5px",
                fontSize: "14px"
              }}
            />
          </div>

          {/* Date of Birth */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Date of Birth:</label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "5px",
                fontSize: "14px"
              }}
            />
          </div>

          {/* Course */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Course Applied:</label>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "5px",
                fontSize: "14px"
              }}
            >
              <option value="">Select a course</option>
              <option value="B.Tech">B.Tech</option>
              <option value="B.Sc">B.Sc</option>
              <option value="B.Com">B.Com</option>
              <option value="BA">BA</option>
              <option value="MBA">MBA</option>
            </select>
          </div>

          {/* Gender */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "bold" }}>Gender:</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "5px",
                fontSize: "14px"
              }}
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Buttons */}
          <div style={{ textAlign: "center" }}>
            <button
              type="submit"
              style={{
                padding: "12px 30px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "14px",
                backgroundColor: "#2980B9",
                color: "#FFF",
                marginRight: "10px"
              }}
            >
              Submit
            </button>
            <button
              type="button"
              onClick={handleClear}
              style={{
                padding: "12px 30px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "14px",
                backgroundColor: "#BDC3C7",
                color: "#2C3E50"
              }}
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function App() {
  return <AdmissionForm />;
}

export default App;
