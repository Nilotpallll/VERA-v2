'use strict';

const datasetRepository = require('../repositories/datasetRepository');

async function getDatasets(req, res, next) {
    try {
        const datasets = await datasetRepository.getDatasets();

        res.json({
            status: 'ok',
            count: datasets.length,
            datasets
        });
    } catch (error) {
        next(error);
    }
}

async function getDataset(req, res, next) {
    try {
        const dataset = await datasetRepository.getDatasetById(
            req.params.id
        );

        if (!dataset) {
            return res.status(404).json({
                status: 'error',
                message: 'Dataset not found'
            });
        }

        res.json({
            status: 'ok',
            dataset
        });
    } catch (error) {
        next(error);
    }
}

async function getDatasetStats(req, res, next) {
    try {
        const dataset = await datasetRepository.getDatasetById(
            req.params.id
        );

        if (!dataset) {
            return res.status(404).json({
                status: 'error',
                message: 'Dataset not found'
            });
        }

        const stats = await datasetRepository.getDatasetStats(
            req.params.id
        );

        res.json({
            status: 'ok',
            dataset: dataset.name,
            stats
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getDatasets,
    getDataset,
    getDatasetStats
};