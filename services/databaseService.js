const db = require('../db');


async function insertBatch(records) {
  const values = [];
  const queryParams = [];
  let paramIndex = 1;

  for (const record of records) {
    const { name, age, address, ...additional_info } = record;

    const dbRecord = [
      `${name.firstName} ${name.lastName}`,
      age, 
      JSON.stringify(address || {}), 
      JSON.stringify(additional_info || {}),
    ];
    
    const paramGroup = dbRecord.map(() => `$${paramIndex++}`);
    values.push(`(${paramGroup.join(', ')})`);
    queryParams.push(...dbRecord);
  }

  const queryText = `
    INSERT INTO public.users (name, age, address, additional_info)
    VALUES ${values.join(', ')}
  `;

  try {
    await db.query(queryText, queryParams);
    console.log(`Successfully inserted batch of ${records.length} records.`);
  } catch (err) {
    console.error('Error inserting batch:', err.message);
  }
}


async function getAgeReportData() {
  const reportQuery = `
    SELECT
      CASE
        WHEN age < 20 THEN '< 20'
        WHEN age >= 20 AND age <= 40 THEN '20 to 40'
        WHEN age > 40 AND age <= 60 THEN '40 to 60'
        WHEN age > 60 THEN '> 60'
      END AS "Age-Group",
      (COUNT(*) * 100.0 / (SELECT COUNT(*) FROM public.users)) AS "% Distribution"
    FROM
      public.users
    GROUP BY
      "Age-Group"
    ORDER BY
      MIN(age);
  `;

  try {
    const { rows } = await db.query(reportQuery);
    return rows;
  } catch (err) {
    console.error('Error generating age report data:', err.message);
    return [];
  }
}

module.exports = { insertBatch, getAgeReportData };