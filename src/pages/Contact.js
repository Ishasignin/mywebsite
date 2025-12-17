import React, { useState } from "react";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(""); // For feedback

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("Sending...");

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Message not sent!");
      }

      setStatus("Message sent successfully!");
      setForm({ name: "", email: "", message: "" }); // Reset form
    } catch (error) {
      setStatus("Error sending message.");
      console.error(error);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20 }} className="contact-page">
      {/* Scoped styles */}
      <style>{`
        .contact-page textarea, 
        .contact-page input {
          text-transform: none !important;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          font-size: 2rem;
          padding: 12px 16px;
          border: 1.5px solid #ddd;
          border-radius: 8px;
          box-sizing: border-box;
          transition: border-color 0.3s ease;
        }
        .contact-page textarea:focus, 
        .contact-page input:focus {
          outline: none;
          border-color: #0077ff;
          box-shadow: 0 0 6px rgba(0, 119, 255, 0.4);
        }
        .contact-page button {
          background-color: #0077ff;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.3s ease;
          margin-top: 8px;
        }
        .contact-page button:hover {
          background-color: #005bb5;
        }
      `}</style>
      {/* Google Map Embed */}
      <div style={{ marginTop: "40px" }}>
        <h3>Find Us Here</h3>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.265588856342!2d73.91455641541671!3d18.562061287384868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c147b8b3a3bf%3A0x6f7fdcc8e4d6c77e!2sPhoenix%20Marketcity%20-%20Viman%20Nagar!5e0!3m2!1sen!2sin!4v1664345115285!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Location Map"
        ></iframe>
      </div>
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          style={{ width: "100%", marginBottom: 10 }}
        />
        <input
          placeholder="Your Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          style={{ width: "100%", marginBottom: 10 }}
        />
        <textarea
          placeholder="Your Message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
          rows={4}
          style={{ width: "100%", marginBottom: 10 }}
        />
        <button type="submit">Submit</button>
      </form>

      {status && <p>{status}</p>} {/* Feedback message */}
    </div>
  );
};

export default ContactPage;
