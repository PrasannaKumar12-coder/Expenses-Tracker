import React, { useState, useEffect } from 'react';
import './TestimonialSection.css';
import "../../../App.css";

const TestimonialSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      text: "This app completely changed how I manage my money. I've saved over $1,000 in three months just by seeing my spending habits clearly!",
      author: "Jane Doe",
      role: "Happy User",
      avatar: "JD"
    },
    {
      text: "ExpenseTracker helped me pay off $5,000 in credit card debt. The visualization tools made it easy to identify where I was overspending.",
      author: "Michael Chen",
      role: "Financial Analyst",
      avatar: "MC"
    },
    {
      text: "As a freelancer, tracking irregular income was always challenging. This app simplified everything and helped me save for taxes effortlessly.",
      author: "Sarah Johnson",
      role: "Freelance Designer",
      avatar: "SJ"
    }
  ];

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
    setIsAutoPlaying(false);
    // Resume auto-play after manual interaction
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentTestimonial((currentTestimonial + 1) % testimonials.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrev = () => {
    setCurrentTestimonial((currentTestimonial - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };



  return (
    <section className="testimonial-section" >
      <div className="testimonial-container">
        <div className="testimonial-header">
          <h2 className='testimonial-heading'>Loved by Thousands of Users</h2>
          <p>Discover what our users are saying about their experience with ExpenseTracker</p>
        </div>

        <div className="testimonial-content">
          <div className="testimonial-card">
            <div className="quote-icon">"</div>
            <div className="testimonial-text">
              <p>{testimonials[currentTestimonial].text}</p>
            </div>
            <div className="testimonial-author">
              <div className="author-avatar">
                {testimonials[currentTestimonial].avatar}
              </div>
              <div className="author-details">
                <h4>{testimonials[currentTestimonial].author}</h4>
                <p>{testimonials[currentTestimonial].role}</p>
              </div>
            </div>
          </div>

          <div className="testimonial-controls">
            <button className="control-btn prev" onClick={goToPrev}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            
            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                  onClick={() => goToTestimonial(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                ></button>
              ))}
            </div>
            
            <button className="control-btn next" onClick={goToNext}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>

        <div className="testimonial-stats">
          <div className="stat">
            <h3>50,000+</h3>
            <p>Active Users</p>
          </div>
          <div className="stat">
            <h3>4.8/5</h3>
            <p>App Rating</p>
          </div>
          <div className="stat">
            <h3>$12M+</h3>
            <p>Saved by Users</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;