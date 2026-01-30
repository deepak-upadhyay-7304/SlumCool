import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Phone, Menu, X } from 'lucide-react';
import { businessInfo } from '../mockData';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/booking', label: 'Book Service' },
    { path: '/calculator', label: 'Price Calculator' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <header className="dark-header">
      <Link to="/" className="header-logo">
        <div className="logo-text">CoolAC Services</div>
      </Link>

      <nav className="dark-nav desktop-nav">
        {navLinks.map(link => (
          <Link
            key={link.path}
            to={link.path}
            className={`dark-nav-link ${location.pathname === link.path ? 'active' : ''}`}
          >
            {link.label}
          </Link>
        ))}
        <a href={`tel:${businessInfo.emergencyPhone}`} className="emergency-btn">
          <Phone size={16} />
          <span>Emergency</span>
        </a>
      </nav>

      <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {mobileMenuOpen && (
        <nav className="mobile-nav">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a href={`tel:${businessInfo.emergencyPhone}`} className="mobile-emergency-btn">
            <Phone size={16} />
            <span>Emergency Call</span>
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;