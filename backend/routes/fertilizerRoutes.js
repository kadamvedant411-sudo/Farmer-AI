const express = require('express');
const { recommendFertilizer } = require('../controllers/fertilizerController');
const router = express.Router();

router.post('/recommend', recommendFertilizer);

module.exports = router;
