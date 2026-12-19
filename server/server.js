require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Allow the React dev server to call this API
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));

// Parse JSON request bodies into req.body
app.use(express.json());

// Health check: proves the server is up
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'TaskFlow API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
