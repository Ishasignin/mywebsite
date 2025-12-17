// import React, { useState, useEffect } from "react";

// const ReviewsPage = () => {
//   const [reviews, setReviews] = useState([]);
//   const [form, setForm] = useState({ name: "", text: "" });

//   useEffect(() => {
//     fetch("http://localhost:5000/api/reviews")
//       .then(res => res.json())
//       .then(data => setReviews(data.reverse()));
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await fetch("http://localhost:5000/api/reviews", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ ...form, productId: "general" }) // default ID
//     });

//     setForm({ name: "", text: "" });

//     const updated = await fetch("http://localhost:5000/api/reviews").then(res => res.json());
//     setReviews(updated.reverse());
//   };

//   return (
//     <div style={{ maxWidth: 600, margin: "40px auto", padding: 20 }} className="reviews-page">
//       {/* Scoped style to override global uppercase only inside this page */}
//       <style>{`
//         .reviews-page textarea {
//           text-transform: none !important;
//         }
//       `}</style>

//       <h2>Leave a Review</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           placeholder="Your Name"
//           value={form.name}
//           onChange={e => setForm({ ...form, name: e.target.value })}
//           required
//           style={{ width: "100%", marginBottom: 10, textTransform: "none" }} 
//         />
//         <textarea
//           placeholder="Your Review"
//           value={form.text}
//           onChange={e => setForm({ ...form, text: e.target.value })}
//           required
//           rows={4}
//           style={{ width: "100%", marginBottom: 10 }}
//         />
//         <button type="submit">Submit</button>
//       </form>

//       <h2>All Reviews</h2>
//       {reviews.length === 0 && <p>No reviews yet.</p>}
//       {reviews.map((r, i) => (
//         <div key={i} style={{ background: "#f4f4f4", padding: 10, marginBottom: 10 }}>
//           <strong style={{ fontSize: '3.2rem', fontWeight: '700' }}>{r.name}</strong>:<br />
//           <span style={{ fontSize: '2rem', fontWeight: '400', color: '#333' }}>{r.text}</span>
//           <br />
//           <small style={{ fontSize: '0.8rem', color: '#666' }}>{new Date(r.time).toLocaleString()}</small>
//         </div>
//       ))}

//     </div>
//   );
// };

// export default ReviewsPage;

import React, { useState, useEffect } from "react";

const ReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ name: "", text: "" });

  useEffect(() => {
    fetch("http://localhost:5000/api/reviews")
      .then(res => res.json())
      .then(data => setReviews(data.reverse()));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, productId: "general" }) // default ID
    });

    setForm({ name: "", text: "" });

    const updated = await fetch("http://localhost:5000/api/reviews").then(res => res.json());
    setReviews(updated.reverse());
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20 }} className="reviews-page">
      <style>{`
        .reviews-page textarea, 
        .reviews-page input {
          text-transform: none !important;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          font-size: 2rem;
          padding: 12px 16px;
          border: 1.5px solid #ddd;
          border-radius: 8px;
          box-sizing: border-box;
          transition: border-color 0.3s ease;
        }
        .reviews-page textarea:focus, 
        .reviews-page input:focus {
          outline: none;
          border-color: #0077ff;
          box-shadow: 0 0 6px rgba(0, 119, 255, 0.4);
        }
        .reviews-page button {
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
        .reviews-page button:hover {
          background-color: #005bb5;
        }
        .review-card {
          background: white;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          border-radius: 15px;
          padding: 20px;
          margin-bottom: 20px;
          transition: transform 0.2s ease;
        }
        .review-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.15);
        }
        .review-name {
          font-size: 2.4rem;
          font-weight: 700;
          color: #222;
          margin-bottom: 8px;
        }
        .review-text {
          font-size: 2rem;
          line-height: 1.5;
          color: #444;
          margin-bottom: 12px;
          white-space: pre-line;
        }
        .review-date {
          font-size: 1.5rem;
          color: #999;
          font-style: italic;
        }
      `}</style>

      <h2>Leave a Review</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Your Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
          style={{ width: "100%", marginBottom: 10 }}
        />
        <textarea
          placeholder="Your Review"
          value={form.text}
          onChange={e => setForm({ ...form, text: e.target.value })}
          required
          rows={4}
          style={{ width: "100%", marginBottom: 10 }}
        />
        <button type="submit">Submit</button>
      </form>

      <h2 style={{ marginTop: "20px" }}>All Reviews</h2>
      {reviews.length === 0 && <p>No reviews yet.</p>}
      {reviews.map((r, i) => (
        <div key={i} className="review-card">
          <div className="review-name">{r.name}</div>
          <div className="review-text">{r.text}</div>
          <div className="review-date">{new Date(r.time).toLocaleString()}</div>
        </div>
      ))}
    </div>
  );
};

export default ReviewsPage;
