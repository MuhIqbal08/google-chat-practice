const express = require('express');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();


const { sequelize } = require('./models');
const Deployment = require('./models/Deployment');
const webhookRouter = require('./routes/webhook');
const { listDeployments, getDeployment } = require('./controllers/deploymentController');


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors())

app.use(morgan('dev'));
app.use(bodyParser.json());


// REST API for deployments
app.get('/deployments', listDeployments);
app.get('/deployments/:id', getDeployment);


// Webhook endpoint for Google Chat events
app.use('/webhook', webhookRouter);


// Health
app.get('/', (req, res) => res.send('OK - local Google Chat bot'));


async function start() {
await sequelize.sync();
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
}


start();