const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const auth = require('../middleware/auth');
const Resume = require('../models/Resume');
const Project = require("../models/Project");
const Cert = require('../models/Cert');
const fs = require('fs');

// ------------------- MULTER STORAGE -------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = 'uploads/others';
    if (file.fieldname === 'resume') folder = 'uploads/resume';
    if (file.fieldname === 'certs') folder = 'uploads/certs';
    cb(null, path.join(__dirname, '..', folder));
  },
  filename: (req, file, cb) => {
    const name = Date.now() + '-' + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, name);
  }
});
const upload = multer({ storage });

// 📌 Multer storage for project images
const projectStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads/projects'));
  },
  filename: (req, file, cb) => {
    const name = Date.now() + '-' + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, name);
  }
});
const uploadProjectImg = multer({ storage: projectStorage });


// ------------------- UPLOAD RESUME -------------------
router.post('/resume', auth, upload.single('resume'), async (req, res) => {
  if (!req.file) return res.status(400).json({ msg: 'No file uploaded' });

  try {
    // Delete old resumes from DB + filesystem
    const old = await Resume.find();
    for (const o of old) {
      try { fs.unlinkSync(path.join(__dirname, '..', o.filename)); } catch (e) {}
    }
    await Resume.deleteMany({});

    // Save new resume
    const r = new Resume({
      filename: '/uploads/resume/' + req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype
    });
    await r.save();

    res.json({ msg: 'Resume uploaded successfully', resume: r });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});


// ------------------- PROJECTS -------------------

// 📌 Add new project (Admin only)
router.post("/projects", auth, uploadProjectImg.single("img"), async (req, res) => {
  try {
    const { title, desc, tech, github, demo } = req.body;

    // If file uploaded, set image path
    const imgPath = req.file ? "/uploads/projects/" + req.file.filename : "";

    const project = new Project({
      title,
      desc,
      tech,
      github,
      demo,
      img: imgPath,
    });

    await project.save();
    res.json({ msg: "Project added successfully", project });
  } catch (err) {
    console.error("Error while adding project:", err);
    res.status(500).send("Server error while adding project");
  }
});

// 📌 Delete project (Admin only)
router.delete("/projects/:id", auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ msg: "Project not found" });

    // delete project image file if exists
    if(project.img){
    const filePath = path.join(__dirname, '..',"projects", project.img);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await Project.findByIdAndDelete(req.params.id);
    res.json({ msg: "Project deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error while deleting project");
  }
});

// 📌 Get all projects (Public)
router.get("/projects", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});


// ------------------- CERTIFICATES -------------------
router.post('/certs', auth, upload.array('certs', 20), async (req, res) => {
  if (!req.files || req.files.length === 0) return res.status(400).json({ msg: 'No files uploaded' });

  try {
    const docs = req.files.map(f => ({
      title: f.originalname,
      filename: '/uploads/certs/' + f.filename,
      originalName: f.originalname,
      mimeType: f.mimetype
    }));
    const saved = await Cert.insertMany(docs);
    res.json({ msg: 'Certificates uploaded successfully', certs: saved });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});


// ------------------- DELETE RESUME -------------------
router.delete('/resume', auth, async (req, res) => {
  try {
    const resume = await Resume.findOne();
    if (!resume) return res.status(404).json({ msg: 'No resume found' });

    const filePath = path.join(__dirname, '..', resume.filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await Resume.deleteOne({ _id: resume._id });
    res.json({ msg: 'Resume deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});


// ------------------- DELETE CERTIFICATE -------------------
router.delete('/certs/:id', auth, async (req, res) => {
  try {
    const cert = await Cert.findById(req.params.id);
    if (!cert) return res.status(404).json({ msg: 'Certificate not found' });

    const filePath = path.join(__dirname, '..', cert.filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await Cert.deleteOne({ _id: cert._id });
    res.json({ msg: 'Certificate deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
