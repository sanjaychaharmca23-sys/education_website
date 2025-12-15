import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Courses.css';

const UPSCCourse = () => {
  const navigate = useNavigate();
  const [showMore, setShowMore] = useState(false);

  const courseData = {
    title: "UPSC Civil Services 2025",
    subtitle: "Comprehensive preparation for IAS, IPS, and other civil services examinations with expert guidance.",
    price: 12999,
    originalPrice: 24999,
    image: "https://images.unsplash.com/photo-1588670412293-76ef2543c38f?w=800",
    rating: 4.9,
    students: "3,200",
    duration: "18 months",
    category: "Government Exams",
    popular: true,
    type: "paid",
    earlyBirdOffer: true,
    discount: 48,
    highlights: [
      "Prelims & Mains Preparation",
      "Interview Guidance",
      "Current Affairs Updates",
      "Answer Writing Practice",
      "Doubt Clearing Sessions",
      "Study Material & Notes",
      "Mock Interviews",
      "Personality Development"
    ],
    syllabus: {
      "Preliminary Exam": [
        "General Studies Paper I",
        "CSAT Paper II",
        "Current Affairs",
        "History & Culture",
        "Geography",
        "Polity & Governance"
      ],
      "Mains Exam": [
        "Essay Paper",
        "General Studies I-IV",
        "Optional Subject",
        "Ethics & Integrity",
        "Answer Writing Practice"
      ],
      "Interview": [
        "Personality Test",
        "Communication Skills",
        "Current Affairs Discussion",
        "Mock Interviews",
        "Dress Code & Etiquette"
      ]
    },
    instructors: [
      {
        name: "Mr. Rajiv Sharma",
        qualification: "IAS Officer (Retired)",
        experience: "20 years in Civil Services",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
      },
      {
        name: "Dr. Meera Patel",
        qualification: "PhD Political Science, JNU",
        experience: "15 years teaching UPSC",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop"
      },
      {
        name: "Ms. Anjali Gupta",
        qualification: "IPS Officer",
        experience: "12 years in Civil Services",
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
            <Link to="/courses">Courses</Link> / <span>UPSC</span>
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

              {courseData.earlyBirdOffer && (
                <div className="early-bird-offer">
                  <span className="timer-icon">⏰</span>
                  <span>Limited time offer - Enroll now to save extra!</span>
                </div>
              )}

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

export default UPSCCourse;