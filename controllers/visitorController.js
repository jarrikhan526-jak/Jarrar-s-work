const { projects } = require('../models/project');

const homepage = (req, res) => {
  res.json({ message: 'Homepage - Featured Projects', projects });
};

const discoverProjects = (req, res) => {
  res.json({ message: 'Discover Projects', projects });
};

const viewProject = (req, res) => {
  const project = projects.find(p => p.id == req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
};

module.exports = { homepage, discoverProjects, viewProject };