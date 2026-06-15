const express = require('express');
const router = express.Router();
const { getAllPlants, addPlant } = require('../controllers/plantController.js');

// Routes mapping
router.get('/', getAllPlants); // GET request to /api/plants
router.post('/', addPlant);  // POST request to /api/plants/add

module.exports = router;