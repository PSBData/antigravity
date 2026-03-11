const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// API: Get all history
app.get('/api/history', (req, res) => {
  try {
    const scripts = db.prepare('SELECT * FROM scripts ORDER BY createdAt DESC').all();
    
    // Parse the JSON blocks back into objects for the frontend
    const formattedScripts = scripts.map(row => ({
      id: row.id,
      script: JSON.parse(row.scriptData),
      params: JSON.parse(row.paramsData),
      date: row.createdAt
    }));
    
    res.json(formattedScripts);
  } catch (err) {
    console.error("Database read error:", err);
    res.status(500).json({ error: "Failed to fetch history" });
  }
});

// API: Save new script
app.post('/api/history', (req, res) => {
  try {
    const { script, params } = req.body;
    
    if (!script || !params) {
      return res.status(400).json({ error: 'Missing script or params data' });
    }

    const stmt = db.prepare('INSERT INTO scripts (scriptData, paramsData, createdAt) VALUES (?, ?, ?)');
    
    // Create a localized timestamp format similar to the old frontend behavior
    const now = new Date();
    const dateStr = now.toLocaleDateString('fr-FR', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric',
      hour: '2-digit', 
      minute: '2-digit' 
    });

    const info = stmt.run(JSON.stringify(script), JSON.stringify(params), dateStr);
    
    res.status(201).json({ 
      id: info.lastInsertRowid,
      script,
      params,
      date: dateStr
    });
  } catch (err) {
    console.error("Database insert error:", err);
    res.status(500).json({ error: "Failed to save script" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ SQLite History API running on http://localhost:${PORT}`);
});
