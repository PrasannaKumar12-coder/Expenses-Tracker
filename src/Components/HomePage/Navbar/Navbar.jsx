import React, { useState, useEffect } from "react";
import "./Navbar.css";
import "../../../App.css";

import Button from "@mui/material/Button";
import AuthDialog from "./AuthDialog";

const Navbar = () => {
  // dark mode
  const [darkMode, setDarkMode] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [open, setOpen] = useState(false);
  const [dialogType, setDialogType] = useState("login"); // 'login' | 'signup'

  const handleClickOpen = (type) => {
    setDialogType(type);
    setOpen(true);
  };

  // dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [darkMode]);

  return (
    <nav>
      <div>
        <h1>
          <a href="#heroSection">ExpenseTracker</a>
        </h1>
      </div>

      {/* Hamburger */}
      <button
        className={`menu-toggle ${isMenuOpen ? "active" : ""}`}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Backdrop */}
      <div
        className={`menu-backdrop ${isMenuOpen ? "active" : ""}`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      {/* Navbar items */}
      <div className={`navbar-fetures ${isMenuOpen ? "active" : ""}`}>
        {isMenuOpen && (
          <button className="close-menu" onClick={() => setIsMenuOpen(false)}>
            &times;
          </button>
        )}

        <p><a href="#whyChooseUs">Features</a></p>
        <p>
          <a href="#testimonialSections">Testimonials</a>
        </p>
        <p>
          <a href="#faqSection">FAQ</a>
        </p>
        <p onClick={() => setDarkMode((prev) => !prev)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </p>

        <Button onClick={() => handleClickOpen("login")}>
          <button className="login-btn">Login</button>
        </Button>

        <Button onClick={() => handleClickOpen("signup")}>
          <button type="button" className="signup-btn">Sign Up</button>
        </Button>
      </div>

      {/* 🔹 Reusable popup */}
      <AuthDialog
        open={open}
        handleClose={() => setOpen(false)}
        dialogType={dialogType}
        setDialogType={setDialogType}
      />

    </nav>
  );
};

export default Navbar;