const express = require('express');
const router = express.Router();
const Resume = require('../models/Resume');
const Cert = require('../models/Cert');
const Project = require('../models/Project');

router.get('/resume', async (req, res) => {
  try {
    const r = await Resume.findOne().sort({ uploadedAt: -1 });
    res.json(r || {});
  } catch (err) {
    console.error(err); res.status(500).send('Server error');
  }
});

router.get('/certs', async (req, res) => {
  try {
    const c = await Cert.find().sort({ uploadedAt: -1 });
    res.json(c || []);
  } catch (err) {
    console.error(err); res.status(500).send('Server error');
  }
});

// GET latest project
router.get('/projects/latest', async (req, res) => {
  try {
    const project = await Project.findOne().sort({ createdAt: -1 }); // ✅ fixed
    res.json(project || {});
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// GET all projects
router.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 }); // ✅ fixed
    res.json(projects || []);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});


module.exports = router;
