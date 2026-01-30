import React from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { services, testimonials, serviceAreas } from '../mockData';
import { Wrench, Settings, Sparkles, Shield, MapPin, Star, Phone, ArrowRight } from 'lucide-react';

const iconMap = {
  Wrench: Wrench,
  Settings: Settings,
  Sparkles: Sparkles,
  Shield: Shield
};

const HomePage = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Professional AC Services You Can Trust</h1>
          <p className="hero-subtitle">
            Expert installation, repair, and maintenance services for all your cooling needs.
            Available 24/7 for emergencies.
          </p>
          <div className="hero-buttons">
            <Button className="btn-primary" onClick={() => window.location.href = '/booking'}>
              Book Service Now
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button className="btn-secondary" onClick={() => window.location.href = '/calculator'}>
              Get Free Quote
            </Button>
          </div>
          <div className="hero-emergency">
            <Phone size={20} />
            <span>Emergency Hotline: <strong>+1 (555) 911-COOL</strong></span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="section-header">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Comprehensive AC solutions for homes and businesses</p>
        </div>
        <div className="services-grid">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <Card key={service.id} className="service-card">
                <CardHeader>
                  <div className="service-icon">
                    <IconComponent size={32} />
                  </div>
                  <CardTitle className="service-title">{service.title}</CardTitle>
                  <CardDescription className="service-description">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="service-features">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="service-feature-item">
                        <span className="feature-bullet">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="service-price">{service.priceRange}</div>
                  <Button className="service-button" onClick={() => window.location.href = '/booking'}>
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="areas-section">
        <div className="section-header">
          <h2 className="section-title">Service Areas</h2>
          <p className="section-subtitle">We serve multiple locations across the city</p>
        </div>
        <div className="areas-grid">
          {serviceAreas.map((area, idx) => (
            <div key={idx} className="area-card">
              <MapPin size={20} className="area-icon" />
              <span className="area-name">{area}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="section-header">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">Real feedback from satisfied clients</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="testimonial-card">
              <CardHeader>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#00FFD1" stroke="#00FFD1" />
                  ))}
                </div>
                <CardTitle className="testimonial-name">{testimonial.name}</CardTitle>
                <CardDescription className="testimonial-service">
                  {testimonial.service}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="testimonial-comment">"{testimonial.comment}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Experience Cool Comfort?</h2>
          <p className="cta-subtitle">Book your service today and enjoy professional AC care</p>
          <Button className="btn-primary cta-button" onClick={() => window.location.href = '/booking'}>
            Schedule Service Now
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;