const express = require('express');
const {
  addStock,
  removeStock,
  getPortfolio,
  getDashboard
} = require('../controllers/portfolioController');
const protect = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/', getPortfolio);
router.post('/', addStock);
router.delete('/:id', removeStock);
router.get('/dashboard', getDashboard);

module.exports = router;
