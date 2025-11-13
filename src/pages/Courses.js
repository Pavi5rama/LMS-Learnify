import React from "react";
import "./Courses.css";

function Courses() {
  const courses = [
    {
      id: 1,
      title: "Full Stack Web Development",
      category: "Computer Science",
      instructor: "John Doe",
      description: "Learn to build modern web apps using React, Node.js, and MongoDB.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "Artificial Intelligence & Machine Learning",
      category: "Computer Science",
      instructor: "Jane Smith",
      description: "Master the fundamentals of AI and build real-world ML projects.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "Thermodynamics & Fluid Mechanics",
      category: "Mechanical Engineering",
      instructor: "Rahul Mehta",
      description:
        "Understand key mechanical principles and apply them to energy systems.",
      image:
        "https://images.unsplash.com/photo-1600431521340-491eca880813?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      title: "Automobile Design & Dynamics",
      category: "Mechanical Engineering",
      instructor: "Sneha Patel",
      description:
        "Explore vehicle design concepts, aerodynamics, and manufacturing techniques.",
      image:
        "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="courses-page">
      <h1 className="page-title">Our Courses</h1>
      <p className="page-subtitle">
        Browse skill-based courses curated by industry experts
      </p>

      <div className="courses-grid">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <img src={course.image} alt={course.title} className="course-image" />
            <div className="course-content">
              <h3 className="course-title">{course.title}</h3>
              <p className="course-category">{course.category}</p>
              <p className="course-description">{course.description}</p>
              <p className="course-instructor">Instructor: {course.instructor}</p>
              <button className="enroll-btn">Enroll Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
