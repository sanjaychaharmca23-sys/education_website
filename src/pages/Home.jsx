import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlay, FiArrowRight, FiBook, FiAward, FiUsers, FiStar, FiCheckCircle, FiClock, FiGift, FiHeart } from 'react-icons/fi';
import './Home.css';

const Home = () => {
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [animatedStats, setAnimatedStats] = useState({
    students: 0,
    teachers: 0,
    successRate: 0,
    rating: 0
  });

  // Banner data - You can manually update images here
  const banners = [
    {
      id: 1,
      title: "Achieve Your JEE Dreams",
      subtitle: "Join India's Best JEE Preparation Platform",
      buttonText: "Explore Courses",
      buttonLink: "/courses/jee",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&h=600&fit=crop",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      id: 2,
      title: "NEET Excellence Awaits",
      subtitle: "Learn from Top Medical Entrance Experts",
      buttonText: "Start Learning",
      buttonLink: "/courses/neet",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&h=600&fit=crop",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      id: 3,
      title: "Power Up Your Skills",
      subtitle: "Join Power Batch for Intensive Preparation",
      buttonText: "Join Now",
      buttonLink: "/power-batch",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=600&fit=crop",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
      id: 4,
      title: "Edu Tech Store - Books & Materials",
      subtitle: "Get Best Quality Books at Affordable Prices",
      buttonText: "Shop Now",
      buttonLink: "/books",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=1200&h=600&fit=crop",
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    }
  ];

  // Animate stats on load
  useEffect(() => {
    const animateValue = (obj, key, start, end, duration) => {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        setAnimatedStats(prev => ({ ...prev, [key]: value }));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    };

    // Animate each stat
    animateValue(animatedStats, 'students', 0, 50000, 2000);
    animateValue(animatedStats, 'teachers', 0, 200, 2000);
    animateValue(animatedStats, 'successRate', 0, 95, 2000);
    animateValue(animatedStats, 'rating', 0, 49, 2000); // Will display as 4.9
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners.length]);

  const goToSlide = (index) => {
    setCurrentBannerIndex(index);
  };

  const nextSlide = () => {
    setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentBannerIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div className="home">
      {/* Hero Banner Carousel */}
      <section className="banner-carousel">
        <div className="banner-container">
          {banners.map((banner, index) => (
            <div
              key={banner.id}
              className={`banner-slide ${index === currentBannerIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${banner.image})` }}
            >
              <div className="banner-overlay" style={{ background: banner.gradient }}></div>
              <div className="banner-content">
                <h1 className="banner-title">{banner.title}</h1>
                <p className="banner-subtitle">{banner.subtitle}</p>
                <Link to={banner.buttonLink} className="banner-btn">
                  {banner.buttonText} <FiArrowRight />
                </Link>
              </div>
            </div>
          ))}
          
          <button className="banner-nav prev" onClick={prevSlide}>‹</button>
          <button className="banner-nav next" onClick={nextSlide}>›</button>
          
          <div className="banner-indicators">
            {banners.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentBannerIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
        
        {/* Wave Animation at Bottom */}
        <div className="wave-animation">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" className="shape-fill"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" className="shape-fill"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" className="shape-fill"></path>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <FiUsers className="stat-icon" />
              <h3>{animatedStats.students.toLocaleString()}+</h3>
              <p>Active Students</p>
            </div>
            <div className="stat-card">
              <FiBook className="stat-icon" />
              <h3>{animatedStats.teachers}+</h3>
              <p>Expert Teachers</p>
            </div>
            <div className="stat-card">
              <FiAward className="stat-icon" />
              <h3>{animatedStats.successRate}%</h3>
              <p>Success Rate</p>
            </div>
            <div className="stat-card">
              <FiStar className="stat-icon" />
              <h3>{(animatedStats.rating / 10).toFixed(1)}/5</h3>
              <p>Student Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="section popular-courses">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Popular <span className="gradient-text">Courses</span></h2>
            <p className="section-subtitle">Choose from our most sought-after programs</p>
            <div className="section-controls">
              <button className="control-btn active">All Courses</button>
              <button className="control-btn">JEE</button>
              <button className="control-btn">NEET</button>
              <button className="control-btn">CBSE</button>
            </div>
          </div>
          
          <div className="courses-grid">
            {popularCoursesData.map((course, index) => (
              <div key={course.id} className="course-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="course-image">
                  <img src={course.image} alt={course.title} />
                  <span className="course-badge">{course.badge}</span>
                  <div className="course-overlay">
                    <div className="overlay-content">
                      <span className="overlay-icon">👁️</span>
                      <span>Preview Course</span>
                    </div>
                  </div>
                </div>
                <div className="course-info">
                  <div className="course-header">
                    <h3>{course.title}</h3>
                    <div className="course-rating">
                      <FiStar className="star-filled" />
                      <span>{course.rating}</span>
                    </div>
                  </div>
                  <p>{course.description}</p>
                  <div className="course-meta">
                    <span className="meta-item"><FiUsers /> {course.students}</span>
                    <span className="meta-item"><FiClock /> 12 Months</span>
                    <span className="meta-item"><FiAward /> Certificate</span>
                  </div>
                  <div className="course-footer">
                    <div className="price">
                      <span className="original">₹{course.originalPrice}</span>
                      <span className="current">₹{course.currentPrice}</span>
                      <span className="discount">-{Math.round((1 - course.currentPrice / course.originalPrice) * 100)}%</span>
                    </div>
                    <div className="course-actions">
                      <Link to={`/courses/${course.id}`} className="btn btn-primary">
                        <FiPlay /> Enroll Now
                      </Link>
                      <button className="btn btn-outline wishlist-btn">
                        <FiHeart />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="section-footer">
            <Link to="/courses" className="btn btn-large btn-primary">
              View All Courses <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Enhanced Enrollment Section */}
      <section className="section enrollment-section">
        <div className="container">
          <div className="enrollment-content">
            <div className="enrollment-text">
              <h2>Start Your <span className="gradient-text">Learning Journey</span> Today</h2>
              <p>Join thousands of students who have transformed their careers with our expert-led courses.</p>
              
              <div className="enrollment-features">
                <div className="feature-item">
                  <FiCheckCircle className="feature-icon" />
                  <div>
                    <h4>Expert Instructors</h4>
                    <p>Learn from industry experts and top educators</p>
                  </div>
                </div>
                <div className="feature-item">
                  <FiClock className="feature-icon" />
                  <div>
                    <h4>Flexible Schedule</h4>
                    <p>Study at your own pace, anytime, anywhere</p>
                  </div>
                </div>
                <div className="feature-item">
                  <FiGift className="feature-icon" />
                  <div>
                    <h4>Special Offers</h4>
                    <p>Exclusive discounts and early bird offers</p>
                  </div>
                </div>
              </div>
              
              <div className="enrollment-actions">
                <Link to="/courses" className="btn btn-primary btn-large">
                  Explore Courses <FiArrowRight />
                </Link>
                <Link to="/join" className="btn btn-secondary btn-large">
                  Free Trial
                </Link>
              </div>
            </div>
            
            <div className="enrollment-visual">
              <div className="visual-card">
                <div className="card-header">
                  <h3>Enrollment Process</h3>
                  <div className="steps">
                    <div className="step active">
                      <span className="step-number">1</span>
                      <span className="step-text">Choose Course</span>
                    </div>
                    <div className="step">
                      <span className="step-number">2</span>
                      <span className="step-text">Enroll & Pay</span>
                    </div>
                    <div className="step">
                      <span className="step-number">3</span>
                      <span className="step-text">Start Learning</span>
                    </div>
                  </div>
                </div>
                <div className="card-body">
                  <div className="animation-placeholder">
                    <div className="pulse-circle"></div>
                    <div className="floating-elements">
                      <div className="element el-1">📚</div>
                      <div className="element el-2">🎓</div>
                      <div className="element el-3">💡</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <h2 className="section-title">Why Choose <span className="gradient-text">EduPulse</span></h2>
          <p className="section-subtitle">Experience the future of online education</p>
          
          <div className="features-grid">
            {featuresData.map((feature, index) => (
              <div key={index} className="feature-box">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Success Journey?</h2>
            <p>Join 50,000+ students already learning with EduPulse</p>
            <div className="cta-buttons">
              <Link to="/courses" className="btn btn-large btn-white">
                Explore Courses <FiArrowRight />
              </Link>
              <Link to="/contact" className="btn btn-large btn-outline-white">
                Talk to Counselor
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Sample data
const popularCoursesData = [
  {
    id: 'jee-main-advanced-2025',
    title: 'JEE Main & Advanced 2025',
    description: 'Complete IIT-JEE preparation with live classes, daily practice problems, and weekly test series led by top IIT faculty.',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400',
    badge: '🔥 Bestseller',
    students: '15,000+',
    rating: '4.9',
    originalPrice: '15999',
    currentPrice: '8999'
  },
  {
    id: 'neet-ug-2025',
    title: 'NEET UG 2025',
    description: 'Medical entrance exam preparation with experienced faculty, comprehensive study material, and doubt clearing sessions.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400',
    badge: '⭐ Popular',
    students: '12,000+',
    rating: '4.8',
    originalPrice: '14999',
    currentPrice: '7999'
  },
  {
    id: 'cbse-class-11-12',
    title: 'CBSE Class 11-12 PCM',
    description: 'Board exam preparation with concept clarity, practice tests, and personalized learning paths for CBSE students.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400',
    badge: '🆕 New',
    students: '20,000+',
    rating: '4.9',
    originalPrice: '9999',
    currentPrice: '5999'
  },
  {
    id: 'foundation-6-10',
    title: 'Foundation Course (6-10)',
    description: 'Build a strong foundation in Math & Science for competitive exams with interactive learning modules.',
    image: 'https://images.unsplash.com/photo-1509062522246-375596ef158f?w=400',
    badge: '🏆 Trending',
    students: '8,000+',
    rating: '4.7',
    originalPrice: '7999',
    currentPrice: '4999'
  }
];

const featuresData = [
  {
    icon: '🎥',
    title: 'Live Interactive Classes',
    description: 'Engage with expert teachers in real-time with instant doubt resolution'
  },
  {
    icon: '📚',
    title: 'Study Material',
    description: 'Access comprehensive notes, PDFs, and practice questions'
  },
  {
    icon: '✅',
    title: 'Test Series',
    description: 'Regular tests with detailed analytics and performance insights'
  },
  {
    icon: '📱',
    title: 'Learn Anywhere',
    description: 'Access on mobile, tablet, or desktop. Learn at your own pace'
  },
  {
    icon: '👨‍🏫',
    title: 'Expert Faculty',
    description: 'Learn from IIT-JEE and NEET toppers with years of experience'
  },
  {
    icon: '💰',
    title: 'Affordable Pricing',
    description: 'Quality education at prices that won\'t break the bank'
  }
];

export default Home;