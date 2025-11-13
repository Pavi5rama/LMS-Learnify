import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-card">
        <h1>Pavithra B</h1>
        <h2>Founder & Lead Instructor at Learnify LMS</h2>

        <p>
          Pavithra is a passionate educator and technology mentor with over 5 years
          of experience in online teaching. She specializes in software development,
          web technologies, and mechanical CAD tools. Her mission is to empower
          learners to bridge the gap between theory and real-world applications.
        </p>

        <div className="contact-grid">
          <div className="contact-section">
            <h3>Professional Expertise</h3>
            <ul>
              <li>Full Stack Web Development (React, Spring Boot)</li>
              <li>Mechanical Design and Simulation</li>
              <li>Corporate Training & Mentorship</li>
              <li>Curriculum Design for LMS Platforms</li>
            </ul>
          </div>

          <div className="contact-section contact-details">
            <h3>Get in Touch</h3>
            <p>📧 <strong>Email:</strong> pavithrab1206@gmail.com</p>
            <p>🌐 <strong>Website:</strong> www.learnify.com</p>
            <p>📞 <strong>Phone:</strong> +91 95858 72705</p>
            <p>📍 <strong>Location:</strong> Chennai, India</p>
          </div>
        </div>
          
        <div className="contact-footer">
          <h3>Let’s Collaborate</h3>
          <p>
            Pavithra is open to speaking opportunities, collaborations, and
            custom LMS development projects. Fill out the contact form on our
            website or send an email to connect.
          </p>
          <button>Contact Pavithra</button>
        </div>
      </div>
    </div>
  );
}

export default Contact;
