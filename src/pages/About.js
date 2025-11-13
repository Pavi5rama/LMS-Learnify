import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="hero-content">
          <h1>Welcome to <span className="highlight">Learnify</span></h1>
          <p className="tagline">
            Empowering learners to turn passion into profession — guided by Pavithra, 
            your mentor in mastering technology and innovation.
          </p>
          <button className="enroll-btn">Start Learning Now</button>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1603570417034-3f15e5a4d71e?auto=format&fit=crop&w=1000&q=80"
            alt="Learnify Learning"
          />
        </div>
      </section>

      <section className="about-info">
        <h2>About Learnify</h2>
        <p>
          Learnify is a beginner-friendly platform founded by <strong>Pavithra B</strong>, 
          a passionate Software Engineer and educator. Our mission is to make 
          high-quality, affordable, and engaging learning accessible to everyone — 
          from aspiring developers to creative professionals.
        </p>

        <p>
          Our AI-powered recommendation engine personalizes each learner’s journey, 
          helping you discover the right courses based on your goals, skill level, 
          and career path.
        </p>
      </section>

      <section className="about-highlights">
        <div className="highlight-card">
          <h3>🎯 Personalized Learning</h3>
          <p>
            Adaptive course recommendations tailored to your interests and progress.
          </p>
        </div>
        <div className="highlight-card">
          <h3>💡 Expert Instructors</h3>
          <p>
            Learn from industry professionals with hands-on experience and mentoring mindset.
          </p>
        </div>
        <div className="highlight-card">
          <h3>🚀 Career Growth</h3>
          <p>
            Build job-ready skills and earn certifications that add real value to your career.
          </p>
        </div>
      </section>

      <section className="cta-section">
        <h2>Join 10,000+ Learners Today</h2>
        <p>
          Unlock unlimited access to skill-based learning with AI-powered insights, 
          curated by Pavithra and our expert team.
        </p>
        <button className="cta-btn">Explore Courses</button>
      </section>
    </div>
  );
}

export default About;

// 