import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiStar, FiSearch, FiHeart, FiShare2, FiEye } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import './Books.css';

const Books = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [animatedCounts, setAnimatedCounts] = useState({});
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
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300',
      bestseller: true,
      description: 'Comprehensive guide covering all topics for JEE Main Physics with solved examples and practice problems.'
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
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300',
      bestseller: true,
      description: 'Master NEET Biology with this complete package featuring diagrams, flowcharts, and practice questions.'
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
      image: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=300',
      bestseller: false,
      description: 'Advanced problem-solving techniques for JEE Mathematics with step-by-step solutions.'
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
      image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=300',
      bestseller: false,
      description: 'Complete Chemistry reference for JEE with theory, examples, and practice exercises.'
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
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300',
      bestseller: false,
      description: 'Previous years solved papers for NEET Chemistry with detailed explanations.'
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
      image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300',
      bestseller: true,
      description: 'NCERT-aligned Physics textbook for Class 12 CBSE board exams with solved examples.'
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
      image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=300',
      bestseller: false,
      description: 'Building strong mathematical foundations for competitive exams with visual learning.'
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
      image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=300',
      bestseller: true,
      description: 'Engaging science textbook for Class 10 students preparing for competitive exams.'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Books' },
    { id: 'jee', name: 'JEE' },
    { id: 'neet', name: 'NEET' },
    { id: 'cbse', name: 'CBSE' },
    { id: 'foundation', name: 'Foundation' }
  ];

  // Animate review counts on load
  useEffect(() => {
    const timers = {};
    books.forEach(book => {
      let currentCount = 0;
      const finalCount = book.reviews;
      timers[book.id] = setInterval(() => {
        if (currentCount < finalCount) {
          currentCount += Math.ceil(finalCount / 30);
          if (currentCount > finalCount) currentCount = finalCount;
          setAnimatedCounts(prev => ({
            ...prev,
            [book.id]: currentCount
          }));
        } else {
          clearInterval(timers[book.id]);
        }
      }, 50);
    });
    
    return () => {
      Object.values(timers).forEach(timer => clearInterval(timer));
    };
  }, []);

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (book) => {
    addToCart({
      id: book.id,
      name: book.title,
      price: book.price,
      image: book.image,
      type: 'book'
    });
    
    // Show visual feedback
    const button = event.currentTarget;
    const originalText = button.innerHTML;
    button.innerHTML = '<span>✓ Added!</span>';
    button.classList.add('added');
    
    setTimeout(() => {
      button.innerHTML = originalText;
      button.classList.remove('added');
    }, 2000);
  };

  // Calculate stats
  const totalBooks = books.length;
  const bestsellers = books.filter(book => book.bestseller).length;
  const avgRating = (books.reduce((sum, book) => sum + book.rating, 0) / books.length).toFixed(1);

  return (
    <div className="books-page">
      <div className="books-hero">
        <div className="container">
          <h1>Edu Tech Store - Books & Materials</h1>
          <p>Get the best quality educational books at affordable prices</p>
          
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">{totalBooks}+</span>
              <span className="stat-label">Books Available</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{bestsellers}</span>
              <span className="stat-label">Bestsellers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{avgRating}</span>
              <span className="stat-label">Average Rating</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container books-content">
        {/* Search and Filter */}
        <div className="books-toolbar">
          <div className="search-box">
            <FiSearch />
            <input
              type="text"
              placeholder="Search books, authors, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Books Grid */}
        <div className="books-grid">
          {filteredBooks.map(book => (
            <div key={book.id} className="book-card">
              {book.bestseller && <span className="bestseller-badge">Bestseller</span>}
              
              <Link to={`/books/${book.id}`} className="book-image">
                <img src={book.image} alt={book.title} />
              </Link>
              
              <div className="book-info">
                <Link to={`/books/${book.id}`}>
                  <h3>{book.title}</h3>
                </Link>
                <p className="book-author">by {book.author}</p>
                
                <div className="book-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className={i < Math.floor(book.rating) ? 'filled' : ''} />
                    ))}
                    <span>{book.rating}</span>
                  </div>
                  <span className="reviews">({animatedCounts[book.id] || book.reviews} reviews)</span>
                </div>
                
                <div className="book-price">
                  <span className="original">₹{book.originalPrice}</span>
                  <span className="current">₹{book.price}</span>
                  <span className="discount">
                    {Math.round((1 - book.price / book.originalPrice) * 100)}% OFF
                  </span>
                </div>
                
                <div className="book-actions">
                  <button 
                    className="btn btn-cart"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(book);
                    }}
                  >
                    <FiShoppingCart /> Add to Cart
                  </button>
                  <Link 
                    to={`/books/${book.id}`}
                    className="btn btn-buy"
                  >
                    <FiEye /> View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredBooks.length === 0 && (
          <div className="no-results">
            <h3>No books found</h3>
            <p>Try adjusting your search or filter criteria</p>
            <button 
              className="btn-refresh"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Books;