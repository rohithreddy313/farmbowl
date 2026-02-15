import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../public/navbar.css';
import logo from '../assets/farmbowl_logo.jpg';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll to toggle the background style
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/70 backdrop-blur-md shadow-sm py-3' // "Glass" look when scrolled
        : 'bg-transparent py-4' // Transparent when at top
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <img src={logo} alt="FarmBowl Logo" className="h-24 w-auto object-contain" />
        </div>

        {/* Links */}
        <div className="space-x-8 font-medium text-700">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <Link to="/contact" className="hover:text-black transition-colors">Contact</Link>
          <Link to="/mystery" className="hover:text-black transition-colors">Coming Soon</Link>
        </div>
        
        {/* CTA Button */}
        <button className="bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition-transform hover:scale-105 active:scale-95">
            Order Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;