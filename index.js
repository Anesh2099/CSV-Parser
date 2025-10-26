const express = require('express');
const { processCSV } = require('./services/csvProcessorService');
require('dotenv').config();

const app = express();
const port = 3000;

app.use(express.json());

app.post('/upload', (req, res) => {
  const filePath = process.env.CSV_FILE_PATH;

  if (!filePath) {
    return res.status(500).json({ error: 'CSV_FILE_PATH not set in .env' });
  }

  res.status(202).json({
    message: 'CSV processing started. Check the console for the report.',
  });

  processCSV(filePath).catch(err => {
    console.error('An error occurred during CSV processing:', err);
  });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
  console.log('Send a POST request to /upload to start the process.');
});