import React from "react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa"; // bullet icon

const articles = [
  { title: "Yearly Horoscope 2025", link: "/articles/yearly-horoscope-2025" },
  { title: "Jupiter Transit 2025", link: "/articles/jupiter-transit-2025" },
  { title: "Saturn Transit 2025", link: "/articles/saturn-transit-2025" },
  { title: "Rahu/Ketu Transit 2025", link: "/articles/rahu-ketu-transit-2025" },
  { title: "Compatible Gemstones", link: "/articles/compatible-gemstones" },
  { title: "Characteristics of Rashis", link: "/articles/characteristics-of-rashis" },
  { title: "Compatible Rashis", link: "/articles/compatible-rashis" },
  { title: "Houses in Kundali", link: "/articles/houses-in-kundali" },
];

const HoroscopeArticlesPage = () => {
  return (
    <div className="horoscope-articles-page">
      <h2>Horoscope Insights</h2>
      <p className="subtitle">Explore astrology-based articles and predictions</p>

      <div className="article-grid">
        {articles.map((article, idx) => (
          <Link to={article.link} key={idx} className="article-item">
            <FaStar className="bullet-icon" />
            <span>{article.title}</span>
          </Link>
        ))}
      </div>

      <style>{`
        .horoscope-articles-page {
          padding: 30px;
          max-width: 1000px;
          margin: 0 auto;
          font-family: 'Segoe UI', sans-serif;
          color: #333;
          text-align: center;
        }

        .horoscope-articles-page h2 {
          font-size: 2rem;
          color: #673ab7;
          margin-bottom: 10px;
        }

        .subtitle {
          font-size: 1rem;
          color: #666;
          margin-bottom: 30px;
        }

        .article-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          text-align: left;
        }

        .article-item {
          background-color: #fdf7ff;
          padding: 15px 20px;
          border-left: 4px solid #9c27b0;
          border-radius: 8px;
          text-decoration: none;
          color: #333;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: background-color 0.3s, transform 0.2s;
        }

        .article-item:hover {
          background-color: #f3e8ff;
          transform: translateX(5px);
        }

        .bullet-icon {
          color: #9c27b0;
        }

        @media (max-width: 768px) {
          .article-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default HoroscopeArticlesPage;
