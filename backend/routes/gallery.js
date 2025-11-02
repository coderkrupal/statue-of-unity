const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// ✅ List images from public/images folder
router.get('/', (req, res) => {
  const dir = path.join(__dirname, '..', 'public', 'images');

  if (!fs.existsSync(dir)) {
    return res.json([]);
  }

  // Filter only image files
  const files = fs.readdirSync(dir).filter(f => /\.(png|jpe?g|gif|webp)$/i.test(f));

  const baseUrl = `${req.protocol}://${req.get('host')}`;
  // ✅ Correct URLs based on static path in server.js
  const urls = files.map(f => `${baseUrl}/public/images/${f}`);

  console.log("✅ Images served:", urls);
  res.json(urls);
});

module.exports = router;
