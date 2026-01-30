import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { pricingFactors } from '../mockData';
import { Calculator, DollarSign } from 'lucide-react';

const CalculatorPage = () => {
  const [selections, setSelections] = useState({
    serviceType: null,
    acType: null,
    tonnage: null
  });
  const [estimatedPrice, setEstimatedPrice] = useState(null);

  const handleSelectionChange = (field, value) => {
    setSelections(prev => ({ ...prev, [field]: value }));
  };

  const calculatePrice = () => {
    if (!selections.serviceType || !selections.acType || !selections.tonnage) {
      return;
    }

    const service = pricingFactors.serviceTypes.find(s => s.value === selections.serviceType);
    const ac = pricingFactors.acTypes.find(a => a.value === selections.acType);
    const ton = pricingFactors.tonnage.find(t => t.value === selections.tonnage);

    const basePrice = service.basePrice;
    const finalPrice = basePrice * ac.multiplier * ton.multiplier;

    setEstimatedPrice(Math.round(finalPrice));
  };

  return (
    <div className="calculator-page">
      <div className="calculator-container">
        <div className="calculator-header">
          <h1 className="page-title">Price Calculator</h1>
          <p className="page-subtitle">Get an instant estimate for your AC service</p>
        </div>

        <div className="calculator-content">
          <Card className="calculator-card">
            <CardHeader>
              <div className="calculator-icon">
                <Calculator size={32} />
              </div>
              <CardTitle>Service Estimate</CardTitle>
              <CardDescription>Select your requirements to calculate the price</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="calculator-form">
                <div className="form-group">
                  <Label>Service Type</Label>
                  <Select onValueChange={(value) => handleSelectionChange('serviceType', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select service type" />
                    </SelectTrigger>
                    <SelectContent>
                      {pricingFactors.serviceTypes.map(service => (
                        <SelectItem key={service.value} value={service.value}>
                          {service.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-group">
                  <Label>AC Type</Label>
                  <Select onValueChange={(value) => handleSelectionChange('acType', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select AC type" />
                    </SelectTrigger>
                    <SelectContent>
                      {pricingFactors.acTypes.map(ac => (
                        <SelectItem key={ac.value} value={ac.value}>
                          {ac.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-group">
                  <Label>Tonnage</Label>
                  <Select onValueChange={(value) => handleSelectionChange('tonnage', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select tonnage" />
                    </SelectTrigger>
                    <SelectContent>
                      {pricingFactors.tonnage.map(ton => (
                        <SelectItem key={ton.value} value={ton.value}>
                          {ton.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  className="btn-primary calculate-button" 
                  onClick={calculatePrice}
                  disabled={!selections.serviceType || !selections.acType || !selections.tonnage}
                >
                  Calculate Price
                </Button>

                {estimatedPrice && (
                  <div className="price-result">
                    <div className="result-icon">
                      <DollarSign size={32} />
                    </div>
                    <div className="result-content">
                      <p className="result-label">Estimated Price</p>
                      <p className="result-price">${estimatedPrice}</p>
                      <p className="result-note">*Final price may vary based on specific requirements</p>
                    </div>
                    <Button 
                      className="btn-secondary" 
                      onClick={() => window.location.href = '/booking'}
                    >
                      Book This Service
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="info-card">
            <CardHeader>
              <CardTitle>What's Included</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="included-list">
                <li>✓ Professional technician visit</li>
                <li>✓ Complete diagnostic check</li>
                <li>✓ All required tools and equipment</li>
                <li>✓ Service warranty</li>
                <li>✓ 24/7 customer support</li>
                <li>✓ Follow-up service if needed</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CalculatorPage;