const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());

app.get('/', (req, res) => {
  res.send('Hello TenantOS - Backend Chal Raha Hai!');
});

app.get('/api/tenants', (req, res) => {
  res.json([
    { name: 'Rahul Sharma', flat: 'A-101', rent: 12000 },
    { name: 'Priya Patel', flat: 'B-202', rent: 15000 }
  ]);
});

app.listen(5000, () => {
  console.log('Backend chal raha hai - http://localhost:5000');
});