const express = require('express');
const router = express.Router();
const { homepage, discoverProjects, viewProject } = require('../controllers/visitorController');

router.get('/', homepage);
router.get('/discover', discoverProjects);
router.get('/projects/:id', viewProject);

module.exports = router;