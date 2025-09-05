import React, { useEffect, useState } from 'react';
import './HeroSection.css';
import "../../../App.css"; 

import Button from "@mui/material/Button";
import AuthDialog from '../Navbar/AuthDialog';
 
const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [dialogType, setDialogType] = useState("signup"); // 'login' | 'signup'

  useEffect(() => {
    // Trigger animations after component mounts
    setIsVisible(true);
  }, []);


  const handleClickOpen = (type) => {
    setDialogType(type);
    setOpen(true);
  };

  return (
    <section className={`hero-section ${isVisible ? 'visible' : ''}`}>
      <div className="hero-content">
        <h1 className="slide-in-left take-control">Take Control of Your Money <span className="highlight">Effortlessly</span></h1>
        <p className="fade-in">The simplest way to track your spending, visualize your habits, and achieve your financial goals. All in one place.</p>
        <div className="hero-buttons">
          <Button onClick={() => handleClickOpen("signup")}>
            <button type="button" className="btn-primary slide-in-left">Get Started For Free</button>
          </Button>

        </div>
      </div>
      <div className="hero-visual">
        <div className="dashboard-mockup scale-in">
          <div className="dashboard-header">
            <div className="header-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="header-title">Expense Dashboard</div>
          </div>
          <div className="dashboard-content">
            <div className="stats-cards">
              <div className="stat-card">
                <div className="stat-title">Total Income</div>
                <div className="stat-amount income">$4,250.00</div>
              </div>
              <div className="stat-card">
                <div className="stat-title">Total Expense</div>
                <div className="stat-amount expense">$2,840.00</div>
              </div>
              <div className="stat-card">
                <div className="stat-title">Balance</div>
                <div className="stat-amount balance">$1,410.00</div>
              </div>
            </div>
            <div className="chart-container">
              <div className="pie-chart">
                <div className="pie"></div>
                <div className="chart-legend">
                  <div className="legend-item">
                    <span className="color-dot food"></span>
                    <span>Food</span>
                  </div>
                  <div className="legend-item">
                    <span className="color-dot transport"></span>
                    <span>Transport</span>
                  </div>
                  <div className="legend-item">
                    <span className="color-dot entertainment"></span>
                    <span>Entertainment</span>
                  </div>
                  <div className="legend-item">
                    <span className="color-dot bills"></span>
                    <span>Bills</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AuthDialog
        open={open}
        handleClose={() => setOpen(false)}
        dialogType={dialogType}
        setDialogType={setDialogType}
      />

    </section>
  );
}

export default HeroSection;