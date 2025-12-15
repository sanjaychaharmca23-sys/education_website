import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Courses.css';

const FoundationCourse = () => {
  const navigate = useNavigate();
  const [showMore, setShowMore] = useState(false);

  const courseData = {
    title: "Foundation Course (6-10)",
    subtitle: "Build a strong foundation in Math & Science for competitive exams with interactive learning modules.",
    price: 4999,
    originalPrice: 7999,
    image: "https://images.unsplash.com/photo-1509062522246-375596ef158f?w=800",
    rating: 4.7,
    students: "8,000",
    duration: "24 months",
    category: "Foundation",
    popular: false,
    type: "paid",
    earlyBirdOffer: false,
    discount: 38,
    highlights: [
      "Interactive Video Lessons",
      "Concept Building Exercises",
      "Regular Assessments",
      "Doubt Clearing Sessions",
      "Printed Study Material",
      "Olympiad Preparation",
      "Scholarship Test Prep",
      "Parent Progress Reports"
    ],
    syllabus: {
      "Mathematics": [
        "Number Systems",
        "Algebra Basics",
        "Geometry Fundamentals",
        "Statistics & Probability",
        "Mensuration"
      ],
      "Science": [
        "Physics - Motion & Forces",
        "Chemistry - Matter & Reactions",
        "Biology - Life Processes",
        "Environmental Science",
        "Scientific Methodology"
      ],
      "English": [
        "Grammar & Vocabulary",
        "Reading Comprehension",
        "Writing Skills",
        "Literature Appreciation"
      ]
    },
    instructors: [
      {
        name: "Ms. Priya Desai",
        qualification: "MSc Mathematics, Mumbai University",
        experience: "12 years teaching Foundation",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop"
      },
      {
        name: "Dr. Ravi Kumar",
        qualification: "PhD Physics, Delhi University",
        experience: "10 years teaching Foundation",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
      },
      {
        name: "Ms. Sneha Patel",
        qualification: "MSc Biology, Gujarat University",
        experience: "9 years teaching Foundation",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop"
      }
    ]
  };

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handleEnrollClick = () => {
    navigate(`/enroll/${courseData.title.toLowerCase().replace(/\s+/g, '-')}`);
  };

  return (
    <div className="courses-page">
      <div className="course-detail-hero">
        <div className="hero-content">
          <div className="breadcrumb">
            <Link to="/courses">Courses</Link> / <span>Foundation (6-10)</span>
          </div>
          <h1>{courseData.title}</h1>
          <p>{courseData.subtitle}</p>
          
          <div className="course-meta">
            <div className="meta-item">
              <span className="icon">⭐</span>
              <span>{courseData.rating} Rating</span>
            </div>
            <div className="meta-item">
              <span className="icon">👥</span>
              <span>{courseData.students} Students</span>
            </div>
            <div className="meta-item">
              <span className="icon">📅</span>
              <span>{courseData.duration}</span>
            </div>
            <div className="meta-item">
              <span className="icon">📖</span>
              <span>{courseData.category}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="course-detail-layout">
          {/* Left Column - Course Info */}
          <div className="course-info-column">
            <div className="course-image-card">
              <img src={courseData.image} alt={courseData.title} />
              <div className="image-overlay">
                <span className="category-badge">{courseData.category}</span>
              </div>
            </div>

            <div className="course-highlights">
              <h3>Course Highlights</h3>
              <ul>
                {courseData.highlights.map((highlight, index) => (
                  <li key={index}>
                    <span className="highlight-icon">✓</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="instructors-section">
              <h3>Meet Your Instructors</h3>
              <div className="instructors-grid">
                {courseData.instructors.map((instructor, index) => (
                  <div key={index} className="instructor-card">
                    <img src={instructor.image} alt={instructor.name} />
                    <div className="instructor-info">
                      <h4>{instructor.name}</h4>
                      <p className="qualification">{instructor.qualification}</p>
                      <p className="experience">{instructor.experience} experience</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Pricing & Enrollment */}
          <div className="enrollment-column">
            <div className="pricing-card">
              <div className="price-info">
                <div className="price-original">₹{formatNumber(courseData.originalPrice)}</div>
                <div className="price-current">₹{formatNumber(courseData.price)}</div>
                <div className="discount-badge">{courseData.discount}% OFF</div>
              </div>
              
              <div className="savings-info">
                You save ₹{formatNumber(courseData.originalPrice - courseData.price)}
              </div>

              <button 
                onClick={handleEnrollClick}
                className="btn btn-primary btn-large"
              >
                Enroll Now
              </button>

              <div className="money-back">
                <span className="guarantee-icon">🛡️</span>
                <span>30-Day Money Back Guarantee</span>
              </div>
            </div>

            <div className="syllabus-preview">
              <h3>Course Curriculum</h3>
              <div className="syllabus-accordion">
                {Object.entries(courseData.syllabus).map(([subject, topics], index) => (
                  <div key={index} className="syllabus-section">
                    <div 
                      className="section-header"
                      onClick={() => setShowMore(!showMore)}
                    >
                      <h4>{subject}</h4>
                      <span className="toggle-icon">{showMore ? '−' : '+'}</span>
                    </div>
                    {showMore && (
                      <ul className="topics-list">
                        {topics.map((topic, topicIndex) => (
                          <li key={topicIndex}>{topic}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="gift-section">
              <div className="gift-icon">🎁</div>
              <div className="gift-text">
                <strong>Special Gift:</strong> Enroll now and get free pen set + study materials worth ₹999!
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoundationCourse;