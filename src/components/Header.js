import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../redux/slices/themeSlice";
import { toggleLanguage } from "../redux/slices/languageSlice";

const translations = {
  en: { home: "Home", cart: "Cart" },
  ar: { home: "الرئيسية", cart: "السلة" },
};

const Header = () => {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);
  const theme = useSelector(state => state.theme);
  const language = useSelector(state => state.language);
  const t = translations[language];

  return (
    <nav className={`navbar navbar-expand-lg ${theme === "dark" ? "navbar-dark bg-dark" : "navbar-light bg-light"} shadow`}>
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">{t.home}</Link>
        <div className="d-flex">
          <Link className="btn btn-outline-primary me-2" to="/cart">
            {t.cart} <span className="badge bg-danger">{cart.length}</span>
          </Link>
          <button className="btn btn-outline-secondary me-2" onClick={() => dispatch(toggleTheme())}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          <button className="btn btn-outline-success" onClick={() => dispatch(toggleLanguage())}>
            {language === "en" ? "AR" : "EN"}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
