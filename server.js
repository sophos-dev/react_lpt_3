import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Redirect legacy about.html to propos.html
app.get('/about.html', (req, res) => {
  res.redirect('/propos.html');
});

// Serve static files with .html extension support
app.use(express.static(__dirname, { extensions: ['html', 'htm'] }));

// Serve index.html as fallback for any unhandled GET route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
