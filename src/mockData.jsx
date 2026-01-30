// Mock data for AC Services Application

export const services = [
  {
    id: 1,
    title: "AC Installation",
    description: "Professional installation of new air conditioning units for homes and offices",
    icon: "Wrench",
    features: ["Expert technicians", "Same day service", "1 year warranty", "Free consultation"],
    priceRange: "$299 - $1,499"
  },
  {
    id: 2,
    title: "AC Repair & Maintenance",
    description: "Quick and reliable repair services for all AC brands and models",
    icon: "Settings",
    features: ["24/7 emergency service", "All brands covered", "Genuine parts", "90 days guarantee"],
    priceRange: "$79 - $599"
  },
  {
    id: 3,
    title: "AC Cleaning Services",
    description: "Deep cleaning to improve efficiency and air quality",
    icon: "Sparkles",
    features: ["Deep coil cleaning", "Filter replacement", "Sanitization", "Performance check"],
    priceRange: "$49 - $149"
  },
  {
    id: 4,
    title: "Annual Maintenance Contract",
    description: "Comprehensive yearly maintenance plans for worry-free cooling",
    icon: "Shield",
    features: ["4 free services/year", "Priority support", "20% off repairs", "Extended warranty"],
    priceRange: "$299 - $799/year"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    comment: "Excellent service! They fixed my AC within hours. Very professional and affordable.",
    service: "AC Repair",
    date: "2024-07-15"
  },
  {
    id: 2,
    name: "Michael Chen",
    rating: 5,
    comment: "Best AC installation service in the city. The team was courteous and efficient.",
    service: "AC Installation",
    date: "2024-06-22"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    rating: 5,
    comment: "AMC plan is totally worth it. Regular maintenance keeps my AC running perfectly.",
    service: "AMC",
    date: "2024-05-10"
  },
  {
    id: 4,
    name: "David Thompson",
    rating: 5,
    comment: "Professional cleaning service. My AC is cooling much better now and the air feels fresher.",
    service: "AC Cleaning",
    date: "2024-08-02"
  }
];

export const serviceAreas = [
  "Downtown District",
  "North Valley",
  "South Beach",
  "West End",
  "East Side",
  "Suburban Areas",
  "Business District",
  "Industrial Zone"
];

export const businessInfo = {
  phone: "+1 (555) 123-4567",
  emergencyPhone: "+1 (555) 911-COOL",
  email: "info@coolacservices.com",
  address: "123 Cool Street, Climate City, CC 12345",
  hours: {
    weekdays: "8:00 AM - 8:00 PM",
    weekends: "9:00 AM - 6:00 PM",
    emergency: "24/7 Available"
  }
};

export const pricingFactors = {
  serviceTypes: [
    { value: "installation", label: "AC Installation", basePrice: 500 },
    { value: "repair", label: "AC Repair", basePrice: 150 },
    { value: "cleaning", label: "AC Cleaning", basePrice: 80 },
    { value: "amc", label: "Annual Maintenance Contract", basePrice: 400 }
  ],
  acTypes: [
    { value: "window", label: "Window AC", multiplier: 1 },
    { value: "split", label: "Split AC", multiplier: 1.3 },
    { value: "central", label: "Central AC", multiplier: 2 },
    { value: "portable", label: "Portable AC", multiplier: 0.8 }
  ],
  tonnage: [
    { value: "1", label: "1 Ton", multiplier: 1 },
    { value: "1.5", label: "1.5 Ton", multiplier: 1.2 },
    { value: "2", label: "2 Ton", multiplier: 1.5 },
    { value: "3", label: "3+ Ton", multiplier: 2 }
  ]
};

export const mockBookings = [
  {
    id: "BK001",
    serviceType: "AC Repair",
    date: "2024-08-15",
    time: "10:00 AM",
    status: "Completed",
    technician: "John Smith",
    cost: 150
  },
  {
    id: "BK002",
    serviceType: "AC Cleaning",
    date: "2024-09-01",
    time: "2:00 PM",
    status: "Scheduled",
    technician: "Mike Johnson",
    cost: 80
  }
];

export const mockUser = {
  name: "Guest User",
  email: "guest@example.com",
  phone: "+1 (555) 000-0000",
  address: "123 Main Street, City, State 12345"
};