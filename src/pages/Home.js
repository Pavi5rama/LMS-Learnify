import React from "react";
import { motion } from "framer-motion";
import { FaBookOpen, FaUserGraduate, FaPlayCircle } from "react-icons/fa";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>Master Skills Anytime, Anywhere 🌍</h1>
          <p>
            Upgrade your learning experience with AI-powered interactive lessons and expert mentors.
          </p>
          <button className="explore-btn">Explore Courses</button>
        </motion.div>
      </section>

      {/* Featured Courses */}
      <section className="courses">
        <h2>Top Trending Courses</h2>
        <div className="course-grid">
          {[
            {
              title: "Full Stack Development",
              icon: <FaBookOpen />,
              desc: "Master frontend & backend with projects."
            },
            {
              title: "AI & Machine Learning",
              icon: <FaUserGraduate />,
              desc: "Build real AI models and smart systems."
            },
            {
              title: "UI/UX Design",
              icon: <FaPlayCircle />,
              desc: "Design apps that people love to use."
            }
          ].map((course, index) => (
            <motion.div
              key={index}
              className="course-card"
              whileHover={{ scale: 1.05 }}
            >
              <div className="icon">{course.icon}</div>
              <h3>{course.title}</h3>
              <p>{course.desc}</p>
              <button className="enroll-btn">Enroll Now</button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Join Section */}
      <section className="join">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2>Join 1M+ Learners Today 🚀</h2>
          <p>
            Start your journey to success with Learnify and get lifetime access to premium content.
          </p>
          <button className="join-btn">Join Now</button>
        </motion.div>
      </section>

      <footer>
        <p>© 2025 Learnify. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
