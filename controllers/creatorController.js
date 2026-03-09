const { Project, projects } = require('../models/project');

const dashboard = (req, res) => {
  res.json({ message: 'Creator Dashboard', projects });
};

const startProject = (req, res) => {
  res.json({ message: 'Project Submission Form' });
};

const submitProject = (req, res) => {
  const { title, category, description } = req.body;
  const id = projects.length + 1;
  const project = new Project(id, title, category, description);
  projects.push(project);
  res.json({ message: 'Project submitted!', project });
};

const uploadMedia = (req, res) => {
  res.json({ message: `Media uploaded for project ${req.params.id}` });
};

const submitForReview = (req, res) => {
  res.json({ message: `Project ${req.params.id} submitted for review` });
};

module.exports = { dashboard, startProject, submitProject, uploadMedia, submitForReview };