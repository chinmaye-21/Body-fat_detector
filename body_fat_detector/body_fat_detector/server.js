const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve all static files from current directory
app.use(express.static(__dirname));

// Redirect root path to index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Optional API route
app.get('/api/status', (req, res) => {
  res.json({ message: 'Backend is up and serving static files!', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
