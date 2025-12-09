const Deployment = require('../models/Deployment');


async function listDeployments(req, res) {
const items = await Deployment.findAll({ order: [['id', 'ASC']] });
res.json(items);
}


async function getDeployment(req, res) {
const id = req.params.id;
const item = await Deployment.findByPk(id);
if (!item) return res.status(404).json({ error: 'Deployment not found' });
res.json(item);
}


module.exports = { listDeployments, getDeployment };