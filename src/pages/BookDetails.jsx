import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiShoppingCart, FiStar, FiHeart, FiShare2, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import './Books.css';

const BookDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const books = [
    {
      id: 'book-1',
      title: 'JEE Main Physics Complete Guide',
      author: 'Dr. Rajesh Kumar',
      category: 'jee',
      price: 599,
      originalPrice: 899,
      rating: 4.8,
      reviews: 256,
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
      bestseller: true,
      description: 'Comprehensive guide covering all topics for JEE Main Physics with solved examples and practice problems. This book is designed specifically for students preparing for the Joint Entrance Examination (JEE) Main. It covers all the essential topics with detailed explanations, solved examples, and practice problems.',
      features: [
        'Covers all JEE Main Physics syllabus topics',
        'Detailed theory with illustrations',
        'Solved examples for better understanding',
        'Practice problems with solutions',
        'Previous year questions with solutions',
        'Chapter-wise summary for quick revision'
      ],
      pages: 850,
      language: 'English',
      publisher: 'EduTech Publications',
      edition: '2025 Edition'
    },
    {
      id: 'book-2',
      title: 'NEET Biology Mastery',
      author: 'Dr. Priya Sharma',
      category: 'neet',
      price: 549,
      originalPrice: 799,
      rating: 4.9,
      reviews: 342,
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500',
      bestseller: true,
      description: 'Master NEET Biology with this complete package featuring diagrams, flowcharts, and practice questions. This book is specially designed for NEET aspirants with comprehensive coverage of the biology syllabus.',
      features: [
        'Complete NEET Biology syllabus coverage',
        'High-quality diagrams and flowcharts',
        'Chapter-end practice questions',
        'NCERT line-by-line explanations',
        'Previous year NEET questions',
        'Special focus on important topics'
      ],
      pages: 920,
      language: 'English',
      publisher: 'EduTech Publications',
      edition: '2025 Edition'
    },
    {
      id: 'book-3',
      title: 'Mathematics Problem Solving',
      author: 'Prof. Amit Verma',
      category: 'jee',
      price: 649,
      originalPrice: 949,
      rating: 4.7,
      reviews: 198,
      image: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=500',
      bestseller: false,
      description: 'Advanced problem-solving techniques for JEE Mathematics with step-by-step solutions. This book focuses on developing problem-solving skills required for JEE Advanced.',
      features: [
        'Advanced problem-solving techniques',
        'Step-by-step solutions',
        'Topic-wise practice problems',
        'Tips and tricks for quick solving',
        'Graphical approaches to problems',
        'Common mistakes and how to avoid them'
      ],
      pages: 780,
      language: 'English',
      publisher: 'EduTech Publications',
      edition: '2025 Edition'
    },
    {
      id: 'book-4',
      title: 'Chemistry Complete Package',
      author: 'Dr. Sunita Patel',
      category: 'jee',
      price: 699,
      originalPrice: 999,
      rating: 4.8,
      reviews: 289,
      image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500',
      bestseller: false,
      description: 'Complete Chemistry reference for JEE with theory, examples, and practice exercises. Covers Physical, Organic, and Inorganic Chemistry comprehensively.',
      features: [
        'Complete JEE Chemistry coverage',
        'Theory with real-life examples',
        'Solved numerical problems',
        'Reaction mechanisms explained',
        'Periodic table reference',
        'Practice exercises with answers'
      ],
      pages: 950,
      language: 'English',
      publisher: 'EduTech Publications',
      edition: '2025 Edition'
    },
    {
      id: 'book-5',
      title: 'NEET Chemistry Solved Papers',
      author: 'Dr. Arun Singh',
      category: 'neet',
      price: 499,
      originalPrice: 699,
      rating: 4.6,
      reviews: 187,
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500',
      bestseller: false,
      description: 'Previous years solved papers for NEET Chemistry with detailed explanations. Perfect for understanding exam pattern and difficulty level.',
      features: [
        '15 years of NEET Chemistry papers',
        'Detailed solutions for all questions',
        'Exam pattern analysis',
        'Important topics identification',
        'Time management tips',
        'Common mistakes analysis'
      ],
      pages: 620,
      language: 'English',
      publisher: 'EduTech Publications',
      edition: '2025 Edition'
    },
    {
      id: 'book-6',
      title: 'CBSE Physics Class 12',
      author: 'NCERT Experts',
      category: 'cbse',
      price: 399,
      originalPrice: 599,
      rating: 4.9,
      reviews: 456,
      image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500',
      bestseller: true,
      description: 'NCERT-aligned Physics textbook for Class 12 CBSE board exams with solved examples. Perfect for board exam preparation.',
      features: [
        'NCERT syllabus aligned content',
        'Solved examples from NCERT',
        'Additional practice questions',
        'Board exam pattern questions',
        'Chapter-wise weightage',
        'Sample papers with solutions'
      ],
      pages: 580,
      language: 'English',
      publisher: 'EduTech Publications',
      edition: '2025 Edition'
    },
    {
      id: 'book-7',
      title: 'Foundation Mathematics',
      author: 'Prof. Ramesh Gupta',
      category: 'foundation',
      price: 449,
      originalPrice: 649,
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=500',
      bestseller: false,
      description: 'Building strong mathematical foundations for competitive exams with visual learning. Designed for students of classes 6-10.',
      features: [
        'Visual learning approach',
        'Concept building exercises',
        'Progressive difficulty levels',
        'Real-life applications',
        'Olympiad preparation section',
        'Self-assessment tests'
      ],
      pages: 720,
      language: 'English',
      publisher: 'EduTech Publications',
      edition: '2025 Edition'
    },
    {
      id: 'book-8',
      title: 'Science Explorer Class 10',
      author: 'Dr. Neha Jain',
      category: 'foundation',
      price: 379,
      originalPrice: 549,
      rating: 4.8,
      reviews: 234,
      image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=500',
      bestseller: true,
      description: 'Engaging science textbook for Class 10 students preparing for competitive exams. Covers Physics, Chemistry, and Biology.',
      features: [
        'Integrated Science approach',
        'Activity-based learning',
        'Competitive exam preparation',
        'Illustrated concepts',
        'Case studies and examples',
        'Practice worksheets'
      ],
      pages: 650,
      language: 'English',
      publisher: 'EduTech Publications',
      edition: '2025 Edition'
    }
  ];

  const book = books.find(b => b.id === id);

  if (!book) {
    return (
      <div className="container" style={{ padding: '100px 20px', minHeight: '80vh', textAlign: 'center' }}>
        <h1>Book Not Found</h1>
        <p>The book you're looking for doesn't exist or has been removed.</p>
        <Link to="/books" className="btn btn-primary" style={{ marginTop: '20px' }}>
          Browse All Books
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      id: book.id,
      name: book.title,
      price: book.price,
      image: book.image,
      type: 'book'
    });
    
    // Show confirmation
    alert(`${book.title} added to cart!`);
  };

  return (
    <div className="books-page">
      <div className="book-detail-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/books">Books</Link> / <span>{book.title}</span>
          </div>
          <h1>{book.title}</h1>
          <p>by {book.author}</p>
        </div>
      </div>

      <div className="container">
        <div className="book-detail-layout">
          {/* Left Column - Book Image and Info */}
          <div className="book-detail-info">
            <div className="book-detail-image">
              <img src={book.image} alt={book.title} />
            </div>
            
            <div className="book-meta">
              <div className="meta-item">
                <span className="icon">⭐</span>
                <span>{book.rating} Rating</span>
              </div>
              <div className="meta-item">
                <span className="icon">📄</span>
                <span>{book.pages} Pages</span>
              </div>
              <div className="meta-item">
                <span className="icon">🌐</span>
                <span>{book.language}</span>
              </div>
              <div className="meta-item">
                <span className="icon">📅</span>
                <span>{book.edition}</span>
              </div>
            </div>
            
            <div className="book-description">
              <h3>About This Book</h3>
              <p>{book.description}</p>
              
              <h3 style={{ marginTop: '30px' }}>Key Features</h3>
              <ul style={{ 
                listStyle: 'none', 
                padding: '0', 
                marginTop: '15px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '15px'
              }}>
                {book.features.map((feature, index) => (
                  <li key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'flex-start',
                    gap: '10px',
                    padding: '10px',
                    background: '#f8f9fa',
                    borderRadius: '10px'
                  }}>
                    <span style={{ color: '#667eea', fontWeight: 'bold' }}>✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Right Column - Purchase Options */}
          <div className="purchase-section">
            <div className="price-display">
              <div className="price-original">₹{book.originalPrice}</div>
              <div className="price-current">₹{book.price}</div>
              <div className="discount-percentage">
                {Math.round((1 - book.price / book.originalPrice) * 100)}% OFF
              </div>
            </div>
            
            <button 
              className="btn-add-to-cart"
              onClick={handleAddToCart}
            >
              <FiShoppingCart /> Add to Cart
            </button>
            
            <button className="btn-buy-now">
              Buy Now
            </button>
            
            <div className="guarantee-section">
              <span className="guarantee-icon">🛡️</span>
              <span>30-Day Money Back Guarantee</span>
            </div>
            
            <div style={{ 
              marginTop: '30px', 
              padding: '20px', 
              background: '#f8f9fa', 
              borderRadius: '15px' 
            }}>
              <h4 style={{ marginBottom: '15px', color: '#333' }}>Delivery & Returns</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                <FiTruck style={{ color: '#667eea', fontSize: '1.2rem' }} />
                <span>Free Delivery on orders over ₹499</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                <FiRefreshCw style={{ color: '#667eea', fontSize: '1.2rem' }} />
                <span>7-Day Easy Returns</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FiShield style={{ color: '#667eea', fontSize: '1.2rem' }} />
                <span>Secure Payment Options</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;