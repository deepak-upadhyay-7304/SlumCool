import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { mockBookings, mockUser } from '../mockData';
import { User, Calendar, History, Settings } from 'lucide-react';

const DashboardPage = () => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Mock login check
    const loggedIn = localStorage.getItem('isLoggedIn');
    if (loggedIn) {
      setUser(mockUser);
      setBookings(mockBookings);
    }
  }, []);

  const handleLogin = () => {
    // Mock login
    localStorage.setItem('isLoggedIn', 'true');
    setUser(mockUser);
    setBookings(mockBookings);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setUser(null);
    setBookings([]);
  };

  if (!user) {
    return (
      <div className="dashboard-page">
        <div className="login-container">
          <Card className="login-card">
            <CardHeader>
              <div className="login-icon">
                <User size={48} />
              </div>
              <CardTitle>Customer Dashboard</CardTitle>
              <CardDescription>Login to view your bookings and service history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="login-content">
                <p className="login-text">Access your personalized dashboard to:</p>
                <ul className="login-features">
                  <li>✓ View all your bookings</li>
                  <li>✓ Track service history</li>
                  <li>✓ Manage your profile</li>
                  <li>✓ Get priority support</li>
                </ul>
                <Button className="btn-primary" onClick={handleLogin}>
                  Login to Dashboard
                </Button>
                <p className="demo-note">*This is a demo. Click login to see dashboard features</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h1 className="page-title">Welcome back, {user.name}!</h1>
            <p className="page-subtitle">Manage your AC services and bookings</p>
          </div>
          <Button className="btn-secondary" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        <Tabs defaultValue="bookings" className="dashboard-tabs">
          <TabsList className="tabs-list">
            <TabsTrigger value="bookings">
              <Calendar size={16} className="mr-2" />
              My Bookings
            </TabsTrigger>
            <TabsTrigger value="history">
              <History size={16} className="mr-2" />
              Service History
            </TabsTrigger>
            <TabsTrigger value="profile">
              <Settings size={16} className="mr-2" />
              Profile
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="tab-content">
            <Card>
              <CardHeader>
                <CardTitle>Active Bookings</CardTitle>
                <CardDescription>Your upcoming and ongoing services</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bookings-list">
                  {bookings.filter(b => b.status !== 'Completed').map(booking => (
                    <Card key={booking.id} className="booking-item">
                      <CardContent className="booking-content">
                        <div className="booking-info">
                          <div className="booking-id">Booking #{booking.id}</div>
                          <div className="booking-service">{booking.serviceType}</div>
                          <div className="booking-details">
                            <span>{booking.date} at {booking.time}</span>
                            <span>Technician: {booking.technician}</span>
                          </div>
                        </div>
                        <div className="booking-status">
                          <Badge className="status-badge status-scheduled">{booking.status}</Badge>
                          <div className="booking-cost">${booking.cost}</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="tab-content">
            <Card>
              <CardHeader>
                <CardTitle>Service History</CardTitle>
                <CardDescription>All your past services</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bookings-list">
                  {bookings.filter(b => b.status === 'Completed').map(booking => (
                    <Card key={booking.id} className="booking-item">
                      <CardContent className="booking-content">
                        <div className="booking-info">
                          <div className="booking-id">Booking #{booking.id}</div>
                          <div className="booking-service">{booking.serviceType}</div>
                          <div className="booking-details">
                            <span>{booking.date} at {booking.time}</span>
                            <span>Technician: {booking.technician}</span>
                          </div>
                        </div>
                        <div className="booking-status">
                          <Badge className="status-badge status-completed">{booking.status}</Badge>
                          <div className="booking-cost">${booking.cost}</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="tab-content">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Your account details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="profile-info">
                  <div className="profile-field">
                    <label>Name</label>
                    <div className="profile-value">{user.name}</div>
                  </div>
                  <div className="profile-field">
                    <label>Email</label>
                    <div className="profile-value">{user.email}</div>
                  </div>
                  <div className="profile-field">
                    <label>Phone</label>
                    <div className="profile-value">{user.phone}</div>
                  </div>
                  <div className="profile-field">
                    <label>Address</label>
                    <div className="profile-value">{user.address}</div>
                  </div>
                  <Button className="btn-secondary">Edit Profile</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DashboardPage;