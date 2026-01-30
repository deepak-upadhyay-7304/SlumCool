import React from 'react';
import { Link } from 'react-router-dom';
import { businessInfo } from '../mockData';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="dark-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-title">CoolAC Services</h3>
          <p className="footer-description">
            Your trusted partner for all AC services. Professional, reliable, and available 24/7.
          </p>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/booking">Book Service</Link></li>
            <li><Link to="/calculator">Price Calculator</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Our Services</h4>
          <ul className="footer-links">
            <li>AC Installation</li>
            <li>AC Repair & Maintenance</li>
            <li>AC Cleaning</li>
            <li>Annual Maintenance Contract</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Contact Info</h4>
          <ul className="footer-contact">
            <li>
              <Phone size={16} />
              <a href={`tel:${businessInfo.phone}`}>{businessInfo.phone}</a>
            </li>
            <li>
              <Mail size={16} />
              <a href={`mailto:${businessInfo.email}`}>{businessInfo.email}</a>
            </li>
            <li>
              <MapPin size={16} />
              <span>{businessInfo.address}</span>
            </li>
            <li>
              <Clock size={16} />
              <span>{businessInfo.hours.emergency}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 CoolAC Services. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;