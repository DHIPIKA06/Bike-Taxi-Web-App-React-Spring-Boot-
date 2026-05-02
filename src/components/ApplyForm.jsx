import React, { useState } from 'react';
import './ApplyForm.css';

export default function ApplyForm() {
  const [form, setForm] = useState({
    name: '',
    bikeNumber: '',
    age: '',
    phoneNumber: ''
  });

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  // Real-time validation messages
  const [liveError, setLiveError] = useState({
    name: '',
    bikeNumber: '',
    age: '',
    phoneNumber: ''
  });

  // Handle input changes with validation
  const handleChange = (field, value) => {
    let msg = "";

    if (field === "name") {
      if (!/^[A-Za-z ]*$/.test(value)) {
        msg = "Only alphabets allowed";
        return setLiveError({ ...liveError, name: msg });
      } else {
        setLiveError({ ...liveError, name: "" });
      }
    }

    if (field === "bikeNumber") {
      if (!/^[A-Za-z0-9 ]*$/.test(value)) {
        msg = "Only A-Z, 0-9 allowed";
        return setLiveError({ ...liveError, bikeNumber: msg });
      } else {
        setLiveError({ ...liveError, bikeNumber: "" });
      }
    }

    if (field === "age") {
      if (!/^[0-9]*$/.test(value)) {
        msg = "Only numbers allowed";
        return setLiveError({ ...liveError, age: msg });
      } else {
        setLiveError({ ...liveError, age: "" });
      }
    }

    if (field === "phoneNumber") {
      if (!/^[0-9]*$/.test(value)) {
        msg = "Only numbers allowed";
        return setLiveError({ ...liveError, phoneNumber: msg });
      } else if (value.length > 10) {
        msg = "Maximum 10 digits allowed";
        return setLiveError({ ...liveError, phoneNumber: msg });
      } else {
        setLiveError({ ...liveError, phoneNumber: "" });
      }
    }

    setForm({ ...form, [field]: value });
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.bikeNumber.trim()) e.bikeNumber = 'Bike Number is required';
    if (!form.age) e.age = 'Age is required';
    if (!form.phoneNumber.trim()) e.phoneNumber = 'Phone Number is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const response = await fetch('http://localhost:8080/addBiketaxi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          bikeNumber: form.bikeNumber,
          age: parseInt(form.age),
          phoneNumber: form.phoneNumber
        })
      });

      if (response.ok) {
        setShowSuccess(true);
        setForm({ name: '', bikeNumber: '', age: '', phoneNumber: '' });
        setTimeout(() => setShowSuccess(false), 2000);
      }
    } catch (error) {
      console.error('Error submitting application:', error);
    }
  };

  return (
    <div className="apply-form-container">
      <h3>Apply to Join</h3>
      <p className="subtitle">Start earning with Faster Bike Taxi</p>

      <form onSubmit={handleSubmit}>

        {/* NAME */}
        <div className="apply-form-group">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
          {liveError.name && <span className="error-text">{liveError.name}</span>}
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        {/* BIKE NUMBER */}
        <div className="apply-form-group">
          <label>Bike Number</label>
          <input
            type="text"
            placeholder="TN 01 AB 1234"
            value={form.bikeNumber}
            onChange={(e) => handleChange("bikeNumber", e.target.value)}
          />
          {liveError.bikeNumber && <span className="error-text">{liveError.bikeNumber}</span>}
          {errors.bikeNumber && <span className="error-text">{errors.bikeNumber}</span>}
        </div>

        {/* AGE */}
        <div className="apply-form-group">
          <label>Age</label>
          <input
            type="text"
            placeholder="Enter your age"
            value={form.age}
            onChange={(e) => handleChange("age", e.target.value)}
          />
          {liveError.age && <span className="error-text">{liveError.age}</span>}
          {errors.age && <span className="error-text">{errors.age}</span>}
        </div>

        {/* PHONE NUMBER */}
        <div className="apply-form-group">
          <label>Phone Number</label>
          <input
            type="text"
            placeholder="10 digit mobile number"
            value={form.phoneNumber}
            onChange={(e) => handleChange("phoneNumber", e.target.value)}
          />
          {liveError.phoneNumber && <span className="error-text">{liveError.phoneNumber}</span>}
          {errors.phoneNumber && <span className="error-text">{errors.phoneNumber}</span>}
        </div>

        <button type="submit" className="submit-btn">
          Submit Application
        </button>
      </form>

      {showSuccess && (
        <div className="success-modal-overlay">
          <div className="success-modal-box">
            <h4>✅ Application Submitted Successfully</h4>
            <button onClick={() => setShowSuccess(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
