const fs = require('fs');
const readline = require('readline');
const { setNestedProperty } = require('../utils/parser');
const { insertBatch } = require('./databaseService');
const { printAgeReport } = require('./reportService');


async function processCSV(filePath) {
  const fileStream = fs.createReadStream(filePath);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  });

  let headers = [];
  let isFirstLine = true;
  let batch = [];
  const batchSize = 1000; 

  console.log('Starting CSV processing...');

  for await (const line of rl) {
    if (isFirstLine) {
      headers = line.split(',');
      isFirstLine = false;
      continue;
    }

    const values = line.split(',');
    if (values.length !== headers.length) {
      continue;
    }

    const record = {};
    for (let i = 0; i < headers.length; i++) {
      setNestedProperty(record, headers[i], values[i]);
    }
    
    batch.push(record);

    if (batch.length >= batchSize) {
      await insertBatch(batch);
      batch = [];
    }
  }

  
  if (batch.length > 0) {
    await insertBatch(batch);
  }

  console.log('CSV processing finished.');

  
  await printAgeReport();
}

module.exports = { processCSV };