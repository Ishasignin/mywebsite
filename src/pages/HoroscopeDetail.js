import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

// Function to format the description by splitting newlines
const formatDescription = (description) => {
  return description.split("\n").map((line, index) => (
    <p key={index}>{line}</p>
  ));
};

const HoroscopeDetail = () => {
  const { rashiName } = useParams();  // Get dynamic 'rashiName' from URL
  const [horoscopeData, setHoroscopeData] = useState(null);

  useEffect(() => {
    // Fetching the JSON data
    import("./HoroscopeData.json")
      .then((data) => {
        setHoroscopeData(data);
      })
      .catch((err) => console.error("Failed to load horoscope data:", err));
  }, []);

  if (!horoscopeData) {
    return <div style={styles.loadingMessage}>Loading horoscope data...</div>;
  }

  const rashi = horoscopeData[rashiName];

  if (!rashi) {
    return <div style={styles.errorMessage}>Sorry, no information found for this horoscope.</div>;
  }

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.backLink}>← Back to Home</Link>

      <div style={styles.contentContainer}>
        <div style={styles.imageContainer}>
          <img src={rashi.image} alt={rashi.title} style={styles.image} />
        </div>
        
        <div style={styles.textContainer}>
          <h1 style={styles.title}>{rashi.title}</h1>
          <div style={styles.description}>{formatDescription(rashi.fullDescription)}</div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "1400px",
    margin: "40px auto",
    padding: "20px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
  },
  backLink: {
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
  },
  contentContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: "20px",
  },
  imageContainer: {
    flex: 1,
    minWidth: "300px",
    maxWidth: "500px",
  },
  image: {
    width: "100%",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
  },
  textContainer: {
    flex: 2,
    maxWidth: "900px",
  },
  title: {
    fontSize: "36px",
    fontWeight: "700",
    marginBottom: "20px",
    color: "#333",
  },
  description: {
    fontSize: "18px",
    lineHeight: "1.6",
    color: "#555",
  },
  loadingMessage: {
    textAlign: "center",
    fontSize: "20px",
    color: "#333",
  },
  errorMessage: {
    textAlign: "center",
    fontSize: "20px",
    color: "#FF0000",
  },
};

export default HoroscopeDetail;
