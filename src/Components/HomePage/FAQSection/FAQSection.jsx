import React, { useState } from 'react';
import './FAQSection.css';
import "../../../App.css";
import { FaWhatsapp } from "react-icons/fa";

const FAQSection = () => {

  const phoneNumber = "919182586558";
  const message = "Hello, I need help with ExpenseTracker!";

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "Is my financial data secure?",
      answer: "Yes. We use industry-standard encryption and never sell your data. Your privacy is our top priority."
    },
    {
      question: "Is there a free plan?",
      answer: "Yes! Our core plan is free forever with all the essential features you need to get started."
    },
    {
      question: "Can I use it on my phone?",
      answer: "Absolutely. ExpenseTracker is a responsive web app, meaning it works perfectly on your desktop, tablet, and smartphone."
    },
    {
      question: "How often is my data synced?",
      answer: "Your data syncs in real-time across all your devices. Any changes you make are instantly available everywhere."
    },
    {
      question: "Can I export my financial data?",
      answer: "Yes, you can export your transactions and reports to CSV or PDF format at any time."
    }
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <div className="faq-header">
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common questions about ExpenseTracker</p>
        </div>

        <div className="faq-accordion">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleAccordion(index)}
                aria-expanded={activeIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span>{faq.question}</span>
                <svg
                  className="accordion-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>

              <div style={{marginTop:"10px"}}
                id={`faq-answer-${index}`}
                className="faq-answer"
                aria-hidden={activeIndex !== index}
              >
                <div className="answer-content">
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="faq-cta">
          <p>Still have questions?</p>
          <button className="cta-button" 
            onClick={handleWhatsAppClick}
          > 
            <FaWhatsapp size={20} style={{marginRight:"10px"}} />
            <span >Contact Support</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;