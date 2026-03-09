const { projects } = require('../models/project');

const dashboard = (req, res) => {
  res.json({ message: 'Investor Dashboard' });
};

const viewProject = (req, res) => {
  const project = projects.find(p => p.id == req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
};

const backProject = (req, res) => {
  const project = projects.find(p => p.id == req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  project.backers.push(req.body);
  res.json({ message: `Project ${project.id} backed!`, backers: project.backers });
};

module.exports = { dashboard, viewProject, backProject };