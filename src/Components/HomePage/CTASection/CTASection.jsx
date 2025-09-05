import React, { useState, useEffect } from 'react';
import './CTASection.css';

import Button from "@mui/material/Button";
import AuthDialog from '../Navbar/AuthDialog';

const CTASection = () => {
  const [isVisible, setIsVisible] = useState(false);

  const [open, setOpen] = useState(false);
  const [dialogType, setDialogType] = useState("login"); // 'login' | 'signup'

  const handleClickOpen = (type) => {
    setDialogType(type);
    setOpen(true);
  };


  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className={`cta-section ${isVisible ? 'visible' : ''}`}>
      <div className="cta-container">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Transform Your Finances?</h2>
          <p className="cta-subtitle">Sign up today and join thousands of users on their journey to financial freedom.</p>
          <Button onClick={() => handleClickOpen("signup")}>
            <button className="cta-buttons">
              Create Your Free Account
              <span className="button-shine"></span>
              <span className="button-icon">→</span>
            </button>
          </Button> 

        </div>

        <div className="cta-background-elements">
          <div className="cta-shape cta-shape-1"></div>
          <div className="cta-shape cta-shape-2"></div>
          <div className="cta-shape cta-shape-3"></div>
        </div>
      </div>
      {/* 🔹 Reusable popup */}
      <AuthDialog
        open={open}
        handleClose={() => setOpen(false)}
        dialogType={dialogType}
        setDialogType={setDialogType}
      />
    </section>
  );
};

export default CTASection;