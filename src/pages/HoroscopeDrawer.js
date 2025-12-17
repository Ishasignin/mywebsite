import React from "react";
import { Link } from "react-router-dom";

const rashis = [
  { name: "Aries", image: "/images/rashi/r1.png" },
  { name: "Taurus", image: "/images/rashi/r2.png" },
  { name: "Gemini", image: "/images/rashi/r3.png" },
  { name: "Cancer", image: "/images/rashi/r4.png" },
  { name: "Leo", image: "/images/rashi/r5.png" },
  { name: "Virgo", image: "/images/rashi/r6.png" },
  { name: "Libra", image: "/images/rashi/r7.png" },
  { name: "Scorpio", image: "/images/rashi/r8.png" },
  { name: "Saggitarus", image: "/images/rashi/r9.png" },
  { name: "Capricorn", image: "/images/rashi/r10.png" },
  { name: "Aquarius", image: "/images/rashi/r11.png" },
  { name: "Pisces", image: "/images/rashi/r12.png" },
];

const HoroscopeListPage = () => {
  return (
    <div className="horoscope-list-page">
      <h2>Choose Your Rashi</h2>
      <div className="rashi-grid">
        {rashis.map((rashi, idx) => (
          <Link
            to={`/horoscope/${rashi.name.toLowerCase()}`}
            className="rashi-card"
            key={idx}
          >
            <img src={rashi.image} alt={rashi.name} className="rashi-img" />
            <h3>{rashi.name}</h3>
          </Link>
        ))}
      </div>

      {/* Inline CSS (can move to a separate CSS file if needed) */}
      <style>{`
        .horoscope-list-page {
          padding: 20px;
          text-align: center;
        }

        .rashi-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 20px;
          justify-items: center;
          margin-top: 30px;
        }

        .rashi-card {
          text-decoration: none;
          color: inherit;
          background-color: #f4f4f4;
          border-radius: 8px;
          padding: 10px;
          width: 100px;
          transition: transform 0.2s;
        }

        .rashi-card:hover {
          transform: scale(1.05);
        }

        .rashi-img {
          width: 80px;
          height: 80px;
          object-fit: contain;
          margin-bottom: 8px;
        }

        @media (max-width: 768px) {
          .rashi-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 480px) {
          .rashi-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export default HoroscopeListPage;
