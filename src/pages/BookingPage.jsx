import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Calendar } from '../components/ui/calendar';
import { toast } from 'sonner';
import { services } from '../mockData';
import { CalendarIcon, Clock } from 'lucide-react';

const BookingPage = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    serviceType: '',
    acType: '',
    timeSlot: '',
    notes: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock booking submission
    const bookingData = {
      ...formData,
      date: selectedDate.toLocaleDateString(),
      bookingId: 'BK' + Math.random().toString(36).substr(2, 6).toUpperCase()
    };
    
    console.log('Booking submitted:', bookingData);
    localStorage.setItem('lastBooking', JSON.stringify(bookingData));
    
    toast.success('Booking Confirmed!', {
      description: `Your booking ID is ${bookingData.bookingId}. We'll contact you shortly.`
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      serviceType: '',
      acType: '',
      timeSlot: '',
      notes: ''
    });
  };

  const timeSlots = [
    '8:00 AM - 10:00 AM',
    '10:00 AM - 12:00 PM',
    '12:00 PM - 2:00 PM',
    '2:00 PM - 4:00 PM',
    '4:00 PM - 6:00 PM',
    '6:00 PM - 8:00 PM'
  ];

  return (
    <div className="booking-page">
      <div className="booking-container">
        <div className="booking-header">
          <h1 className="page-title">Book Your Service</h1>
          <p className="page-subtitle">Schedule an appointment at your convenience</p>
        </div>

        <div className="booking-content">
          <Card className="booking-card">
            <CardHeader>
              <CardTitle>Service Details</CardTitle>
              <CardDescription>Fill in your information and select a service</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-row">
                  <div className="form-group">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 000-0000"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <Label htmlFor="address">Service Address *</Label>
                  <Textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="123 Main Street, City, State 12345"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <Label htmlFor="serviceType">Service Type *</Label>
                    <Select onValueChange={(value) => handleSelectChange('serviceType', value)} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map(service => (
                          <SelectItem key={service.id} value={service.title}>
                            {service.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="form-group">
                    <Label htmlFor="acType">AC Type *</Label>
                    <Select onValueChange={(value) => handleSelectChange('acType', value)} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select AC type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="window">Window AC</SelectItem>
                        <SelectItem value="split">Split AC</SelectItem>
                        <SelectItem value="central">Central AC</SelectItem>
                        <SelectItem value="portable">Portable AC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="form-group">
                  <Label><CalendarIcon size={16} className="inline mr-2" />Select Date *</Label>
                  <div className="calendar-wrapper">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date()}
                      className="booking-calendar"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <Label htmlFor="timeSlot"><Clock size={16} className="inline mr-2" />Preferred Time Slot *</Label>
                  <Select onValueChange={(value) => handleSelectChange('timeSlot', value)} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot, idx) => (
                        <SelectItem key={idx} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-group">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Any specific requirements or issues..."
                    rows={4}
                  />
                </div>

                <Button type="submit" className="btn-primary submit-button">
                  Confirm Booking
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;