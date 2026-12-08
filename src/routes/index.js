const express = require('express');
const loanRoutes = require('./loan.route');

const router = express.Router();

// Register resource routers here
router.use('/loan', loanRoutes);

module.exports = router;
