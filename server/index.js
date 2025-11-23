const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock crime data (in a real app, this would be in a database)
const mockCrimeData = {
  "locations": [
    {
      "lat": 28.6129,
      "lng": 77.2295,
      "riskLevel": "high",
      "reports": 15,
      "description": "Poorly lit area with several reported incidents"
    },
    {
      "lat": 28.6100,
      "lng": 77.2300,
      "riskLevel": "medium",
      "reports": 8,
      "description": "Few street lights, some reported harassment cases"
    },
    {
      "lat": 28.6150,
      "lng": 77.2330,
      "riskLevel": "low",
      "reports": 2,
      "description": "Generally safe, well-lit area"
    }
  ]
};

// Routes
app.get('/api/crime-data', (req, res) => {
  res.json(mockCrimeData);
});

// SOS endpoint (mock implementation)
app.post('/api/sos', (req, res) => {
  const { location, phoneNumber } = req.body;
  
  console.log(`SOS Alert! Location: ${location}, Phone: ${phoneNumber}`);
  
  // In a real implementation, we would:
  // 1. Send SMS via Twilio
  // 2. Notify emergency contacts
  // 3. Possibly alert local authorities
  
  res.json({ 
    success: true, 
    message: 'SOS alert sent to your emergency contacts',
    location: location
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});