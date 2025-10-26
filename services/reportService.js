const { getAgeReportData } = require('./databaseService');

async function printAgeReport() {
  const rows = await getAgeReportData();

  if (rows.length === 0) {
    console.log('No data to report.');
    return;
  }

  const formattedRows = rows.map(row => ({
    ...row,
    "% Distribution": parseFloat(row['% Distribution']).toFixed(1)
  }));
  
  console.log('\n--- Age Distribution Report ---');
  console.table(formattedRows);
  console.log('-------------------------------\n');
}

module.exports = { printAgeReport };