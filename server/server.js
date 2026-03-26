const express = require('express');
const redis = require('redis');
const { Pool } = require('pg');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Redis client disabled completely since you don't have it installed
// const redisClient = redis.createClient({ url: 'redis://localhost:6379' });
// redisClient.on('error', (err) => console.log('Redis Client Error:', err.message));
// redisClient.connect().catch((err) => {});

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'skillsync',
  password: 'password',
  port: 5432,
});

app.post('/api/analyze', async (req, res) => {
  try {
    const userData = req.body;
    
    // Redis is disabled due to missing local installation
    // const cacheKey = `analysis_${userData.experience}_${userData.currentLevel}_${userData.location}`;
    // let cachedResult = null;
    // try { cachedResult = await redisClient.get(cacheKey); } catch (e) {}

    // if (cachedResult) {
    //   return res.json(JSON.parse(cachedResult));
    // }

    const mlResponse = await axios.post('http://localhost:8000/predict', userData);
    const resultData = mlResponse.data;

    let dbResult = { rows: [] };
    try {
      const dbQuery = `
        SELECT company_name, base_salary, equity_value, perks_score 
        FROM market_data 
        WHERE level = $1 AND location = $2 AND base_salary < $3
        ORDER BY perks_score DESC LIMIT 3
      `;
      dbResult = await pool.query(dbQuery, [userData.currentLevel, userData.location, resultData.predictedMarketSalary]);
    } catch (e) {
      console.log('Postgres Query Error (Proceeding with mock DB data):', e.message);
      // Fallback if Postgres isn't set up either
      dbResult = { rows: [
        { company_name: "StartupX", base_salary: 1700000, equity_value: 500000, perks_score: 9 },
        { company_name: "BenefitCorp", base_salary: 1400000, equity_value: 200000, perks_score: 8 }
      ]};
    }
    
    const finalPayload = {
      ...resultData,
      currentSalary: parseInt(userData.currentSalary),
      highPerkCompanies: dbResult.rows.map(row => ({
        name: row.company_name,
        equity: row.equity_value
      }))
    };

    // try { await redisClient.setEx(cacheKey, 3600, JSON.stringify(finalPayload)); } catch (e) {}
    
    res.json(finalPayload);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error during analysis' });
  }
});

app.listen(3000, () => {
  console.log('Node backend running on port 3000');
});