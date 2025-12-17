import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

// Function to format the description by splitting newlines
const formatDescription = (description) => {
  return description.split("\n").map((line, index) => (
    <span key={index}>
      {line}
      <br />
    </span>
  ));
};

const ArticleDetail = () => {
  const { articleId } = useParams();  // Get dynamic 'articleId' from URL
  const [articleData, setArticleData] = useState(null); // State to hold article data
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  // Fetch article data dynamically on mount
  useEffect(() => {
    // Dynamically importing the ArticleData.json
    import("./ArticleData.json")
      .then((data) => {
        setArticleData(data); // Set the fetched data to state
        setLoading(false); // Set loading to false once data is loaded
      })
      .catch((err) => {
        setError("Failed to load article data."); // Handle errors
        setLoading(false);
      });
  }, []);

  // Show loading spinner or message while fetching data
  if (loading) {
    return <div>Loading article data...</div>;
  }

  // If there was an error, show error message
  if (error) {
    return <div>{error}</div>;
  }

  // Find the article by its ID
  const article = articleData[articleId];

  // If the article doesn't exist, show a "not found" message
  if (!article) {
    return <div>Sorry, no article found.</div>;
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "auto" }}>
      <Link
        to="/"
        style={{
          fontSize: "18px",
          color: "#fff",  // White text for better visibility
          backgroundColor: "#4f9ef2ff", // Blue background color
          textDecoration: "none",
          padding: "10px 20px", // Adequate padding to make it look like a button
          border: "none", // No border around the button
          borderRadius: "5px", // Rounded corners for a modern look
          display: "inline-block",
          textAlign: "center",
          cursor: "pointer", // Shows a pointer on hover
          transition: "background-color 0.3s ease", // Smooth color transition on hover
          marginBottom: "20px"
        }}
      >
        ← Back to Home
      </Link>

      <h1>{article.title}</h1>
      <img
        src={article.image}
        alt={article.title}
        style={{
          width: "1200px",   // Fixed width
          height: "auto",  // Fixed height
          objectFit: "cover", // Ensures image doesn't get stretched
          marginBottom: "20px"
        }}
      />
      <p style={{ fontSize: "30px", marginTop: "20px", color: "#333" }}>
        {formatDescription(article.description)}
      </p>
    </div>
  );
};

export default ArticleDetail;
