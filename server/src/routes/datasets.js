'use strict';

const express = require('express');

const router = express.Router();

const {
    getDatasets,
    getDataset,
    getDatasetStats
} = require('../controllers/datasetController');

router.get('/', getDatasets);

router.get('/:id', getDataset);

router.get('/:id/stats', getDatasetStats);

module.exports = router;