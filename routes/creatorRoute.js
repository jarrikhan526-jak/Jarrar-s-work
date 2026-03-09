const express = require('express');
const router = express.Router();
const { dashboard, startProject, submitProject, uploadMedia, submitForReview } = require('../controllers/creatorController');

router.get('/dashboard', dashboard);
router.get('/start', startProject);
router.post('/projects', submitProject);
router.post('/projects/:id/media', uploadMedia);
router.post('/projects/:id/submit', submitForReview);

module.exports = router;