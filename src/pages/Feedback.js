import React, { useState } from "react";

const FeedbackPage = () => {
  const [form, setForm] = useState({ email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ email: "", message: "" });
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20 }}>
      <h2>Send Us Your Feedback</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Your Email (optional)"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={{ width: "100%", marginBottom: 10, padding: 10 }}
        />
        <textarea
          placeholder="Your Feedback"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
          rows={4}
          style={{ width: "100%", marginBottom: 10, padding: 10 }}
        />
        <button type="submit">Submit</button>
      </form>
      {submitted && <p style={{ color: "green" }}>Thank you for your feedback!</p>}
    </div>
  );
};

export default FeedbackPage;
