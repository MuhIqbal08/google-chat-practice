const { sequelize: seq } = require("./models");
const DeploymentModel = require("./models/Deployment");

async function seed() {
  await seq.sync({ force: true });
  await DeploymentModel.bulkCreate([
    {
      name: "web-frontend",
      version: "1.2.0",
      status: "success",
      environment: "production",
      startedAt: new Date(Date.now() - 3600 * 1000 * 5),
      finishedAt: new Date(Date.now() - 3600 * 1000 * 4),
      notes: "Deployed via pipeline A",
    },
    {
      name: "api-service",
      version: "2.0.1",
      status: "failed",
      environment: "staging",
      startedAt: new Date(Date.now() - 3600 * 1000 * 2),
      finishedAt: new Date(Date.now() - 3600 * 1000 * 1),
      notes: "Rollback triggered",
    },
    {
      name: "worker",
      version: "0.9.0",
      status: "running",
      environment: "production",
      startedAt: new Date(Date.now() - 3600 * 1000 * 1),
      notes: "Processing jobs",
    },
  ]);
  console.log("Seeded sample deployments");
  process.exit(0);
}

seed();
