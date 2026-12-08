require('dotenv').config();
const express = require('express');
const cors = require('cors');
const router = require('./src/routes/index');

const app = express();

// Global middleware
app.use(cors());
app.use(express.json());

// All API routes are served under the /api prefix
app.use('/api', router);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
