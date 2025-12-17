import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import SingleProduct from "./pages/SingleProduct";
import ErrorPage from "./pages/ErrorPage";
import { GlobalStyle } from "./pages/GlobalStyle";
import { ThemeProvider } from "styled-components";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WelcomePage from "./pages/WelcomePage";
import HoroscopeDetail from "./pages/HoroscopeDetail";
import ArticleDetail from "./pages/ArticleDetail";
import HoroscopeDrawer from "./pages/HoroscopeDrawer";
import ArticlesDrawer from "./pages/ArticlesDrawer";
import Reviews from "./pages/Reviews";
import Feedback from "./pages/Feedback";
import Appointment from "./pages/Appointment";
import ScrollToTop from './components/ScrollToTop';

const App = () => {
  const theme = {
    colors: {
      heading: "rgb(24 24 29)",
      text: "rgba(29 ,29, 29, .8)",
      white: "#fff",
      black: " #212529",
      helper: "#8490ff",

      bg: "#F6F8FA",
      footer_bg: "#0a1435",
      btn: "rgb(98 84 243)",
      border: "rgba(98, 84, 243, 0.5)",
      hr: "#ffffff",
      gradient:
        "linear-gradient(0deg, rgb(132 144 255) 0%, rgb(98 189 252) 100%)",
      shadow:
        "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px,rgba(27, 31, 35, 0.15) 0px 0px 0px 1px;",
      shadowSupport: " rgba(0, 0, 0, 0.16) 0px 1px 4px",
    },
    media: {
      mobile: "768px",
      tab: "998px",
    },
  };

  return (
    <ThemeProvider theme={theme}>
      <Router>
        <GlobalStyle />
        <Header />
        
        {/* Place ScrollToTop component just inside the Router */}
        <ScrollToTop />
        
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/horoscope" element={<HoroscopeDrawer />} />
          <Route path="/horoscope/:rashiName" element={<HoroscopeDetail />} />
          <Route path="/articles" element={<ArticlesDrawer />} />
          <Route path="/articles/:articleId" element={<ArticleDetail />} />          
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/Appointment" element={<Appointment />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/singleproduct/:id" element={<SingleProduct />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>

        <Footer />
      </Router>
    </ThemeProvider>
  );
};

export default App;
