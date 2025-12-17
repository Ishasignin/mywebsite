import React, { useState,useEffect  } from "react";
import { Link } from "react-router-dom";  // Import Link for navigation
import "../styles/WelcomePage.css";
import { FaYoutube, FaFacebookF, FaInstagram,FaDiscord } from "react-icons/fa";

const rashis = [
  {
    name: "Aries",
    image: "/images/rashi/r1.png",
  },
  {
    name: "Taurus",
    image: "/images/rashi/r2.png",
  },
  {
    name: "Gemini",
    image: "/images/rashi/r3.png",
  },
  {
    name: "Cancer",
    image: "/images/rashi/r4.png",
  },
  {
    name: "Leo",
    image: "/images/rashi/r5.png",
  },
  {
    name: "Virgo",
    image: "/images/rashi/r6.png",
  },
  {
    name: "Libra",
    image: "/images/rashi/r7.png",
  },
  {
    name: "Scorpio",
    image: "/images/rashi/r8.png",
  },
  {
    name: "Saggitarus",
    image: "/images/rashi/r9.png",
  },
  {
    name: "Capricorn",
    image: "/images/rashi/r10.png",
  },
  {
    name: "Aquarius",
    image: "/images/rashi/r11.png",
  },
  {
    name: "Pisces",
    image: "/images/rashi/r12.png",
  },
  // Add more zodiac signs as needed
];
const articles = [
  {
    title: "Yearly Horoscope 2025",
    link: "/articles/yearly-horoscope-2025"
  },
  {
    title: "Jupiter Transit 2025",
    link: "/articles/jupiter-transit-2025"
  },
  {
    title: "Saturn Transit 2025",
    link: "/articles/saturn-transit-2025"
  },
  {
    title: "Rahu/Ketu Transit 2025",
    link: "/articles/rahu-ketu-transit-2025"
  },
  {
    title: "Compatible Gemstones",
    link: "/articles/Compatible-Gemstones"
  },
  {
    title: "Characteristics of rashis",
    link: "/articles/characteristics-of-rashis"
  },
  {
    title: "Compatible Rashis",
    link: "/articles/Compatible-Rashis"
  },
  {
    title: "Houses in Kundali",
    link: "/articles/Houses-in-Kundali"
  }
];
const WelcomePage = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = () => setDrawerOpen(false);
  const [currentSlide, setCurrentSlide] = useState(0);  // Keep track of the current slide

  // Function to change slide on dot click
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Automatically change slide every 5 seconds (Optional)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);  // There are 3 slides, loop back to the first one
    }, 5000); // Change every 5 seconds
    return () => clearInterval(interval); // Cleanup the interval on component unmount
  }, []);

  return (
    <div className={`main-layout ${drawerOpen ? "drawer-open" : ""}`}>
      {/* Backdrop Overlay */}
      {drawerOpen && <div className="backdrop" onClick={closeDrawer}></div>}

      {/* Side Drawer */}
      <nav className="drawer">
        <button className="close-btn" onClick={closeDrawer}>
          ×
        </button>
        <ul>
          <li><Link to="/" onClick={closeDrawer}>Home</Link></li>
          <li><Link to="/horoscope" onClick={closeDrawer}>Horoscopes</Link></li>
          <li><Link to="/articles" onClick={closeDrawer}>Articles</Link></li>
          <li><Link to="/home" onClick={closeDrawer}>IshaStore</Link></li>
          <li><Link to="/products" onClick={closeDrawer}>Products</Link></li>
          <li><Link to="/appointment" onClick={closeDrawer}>Appointments</Link></li>
          <li><Link to="/reviews" onClick={closeDrawer}>Reviews</Link></li>
          <li><Link to="/feedback" onClick={closeDrawer}>Feedback</Link></li>
          <li><Link to="/contact" onClick={closeDrawer}>Contact Us</Link></li>
          <li><Link to="/about" onClick={closeDrawer}>About Us</Link></li>
        </ul>

          <div className="social-icons">
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
              <FaYoutube />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <FaDiscord />
            </a>
          </div>
      </nav>

      {/* Main Content */}
      <div className="main-content">
        
        {/* Settings Icon (Small Square Button) */}
        <button
          className="settings-btn"
          onClick={() => setDrawerOpen(!drawerOpen)}
        >
          ⚙️
        </button>
        <div className="yearly-horo">
          
          <h2>Get to know Yearly Horoscopes</h2>
          <p>select your Rashi from here for details</p>
        </div>
        
        
        {/* Zodiac Scroll */}
        <div className="rashi-scroll">
          {rashis.map((rashi, idx) => (
            <Link
              to={`/horoscope/${rashi.name.toLowerCase()}`}
              className="rashi-card"
              key={idx}
            >
              <img src={rashi.image} alt={rashi.name} className="rashi-img" />
              <h3>{rashi.name}</h3>
              <p className="rashi-description">{rashi.description}</p>
            </Link>
          ))}
        </div>
        <div className="ad-banner">
          <div className="banner-images" style={{ transform: `translateX(-${currentSlide * 33.33}%)` }}>
            <div className="banner-image">
              <img src="/images/banner/ad1.jpg" alt="Ad 1" />
            </div>
            <div className="banner-image">
              <img src="/images/banner/ad2.png" alt="Ad 2" />
            </div>
            <div className="banner-image">
              <img src="/images/banner/ad3.jpg" alt="Ad 3" />
            </div>
          </div>

          {/* Banner Navigation Dots */}
          <div className="banner-dots">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className={`dot ${currentSlide === index ? "active" : ""}`}
                onClick={() => goToSlide(index)}
              ></span>
            ))}
          </div>
        </div>


        
        
        
        
        <div className="yearly-horo">
          <h2>Articles</h2>
          <div className="article-list">
            {articles.map((article, idx) => (
              <Link to={article.link} key={idx} className="article-link">
                <h3>{article.title}</h3>
              </Link>
            ))}
          </div>
        </div>
        {/* Yearly Horoscope Section */}
        <div className="yearly-horo">
          <h2>Visit our shop</h2>
          <p>Get some good and high quality products to charm your furture </p>
          <Link to="/home">
            <button className="shop-btn">Go to Store</button>
          </Link>
        </div>

      </div>
    </div>
  );
};
export default WelcomePage;
