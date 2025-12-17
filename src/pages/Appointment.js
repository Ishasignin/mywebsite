import React, { useState } from "react";

const AppointmentPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ name: "", email: "", phone: "", date: "", time: "", message: "" });
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20 }}>
      <h2>Book an Appointment</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Your Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={{ width: "100%", marginBottom: 10, padding: 10 }}
        />
        <input
          type="email"
          placeholder="Your Email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={{ width: "100%", marginBottom: 10, padding: 10 }}
        />
        <input
          placeholder="Phone (optional)"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          style={{ width: "100%", marginBottom: 10, padding: 10 }}
        />
        <input
          type="date"
          required
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          style={{ width: "100%", marginBottom: 10, padding: 10 }}
        />
        <input
          type="time"
          required
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
          style={{ width: "100%", marginBottom: 10, padding: 10 }}
        />
        <textarea
          placeholder="Message (optional)"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          style={{ width: "100%", marginBottom: 10, padding: 10 }}
        />
        <button type="submit">Submit</button>
      </form>

      {submitted && <p style={{ color: "green", marginTop: 10 }}>Appointment submitted successfully!</p>}
    </div>
  );
};

export default AppointmentPage;
