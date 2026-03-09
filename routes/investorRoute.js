const express = require('express');
const router = express.Router();
const { dashboard, viewProject, backProject } = require('../controllers/investorController');

router.get('/dashboard', dashboard);
router.get('/projects/:id', viewProject);
router.post('/projects/:id/back', backProject);

module.exports = router;