import React from "react";
import { Link, useLocation } from "react-router-dom";
import { t } from "../i18n";
import { FaSun, FaMoon } from "react-icons/fa";
import { useTheme } from "../contexts/ThemeContext.jsx";
import VersionInfo from "./VersionInfo";

const Header = ({ title }) => {
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const isVersionPage = location.pathname === "/versao";

  return (
    <header className="header">
      <h1>{title}</h1>
      <div className="header-controls">
        <Link
          to="/versao"
          className={`header-nav-link${isVersionPage ? " active" : ""}`}
          title="Ver versão da API"
          aria-current={isVersionPage ? "page" : undefined}
        >
          Versão
        </Link>
        <VersionInfo />
        <button 
          className="theme-toggle" 
          onClick={toggleTheme}
          title={isDarkMode ? t("temaClaro") : t("temaEscuro")}
        >
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </header>
  );
};

Header.defaultProps = {
  title: "BIA",
};

export default Header;
