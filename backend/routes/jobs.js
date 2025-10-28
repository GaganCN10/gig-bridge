
const express = require('express');
const router = express.Router();
const { createJob, getJobs, reactToJob } = require('../controllers/jobController');

router.post('/', createJob);
router.get('/', getJobs);
router.post('/:id/react', reactToJob);

module.exports = router;
