const express = require("express");
const router = express.Router();
const Deployment = require("../models/Deployment");

function makeTextResponse(text) {
  return { text };
}

router.post("/", async (req, res) => {
  const event = req.body || {};
  const incoming = (event.message && event.message.text) || event.text || "";

  const text = incoming.toString().trim().toLowerCase();

  const match = text.match(/deployment\s*(?:id)?\s*(\d+)/i);
  if (match) {
    const id = parseInt(match[1], 10);
    const dep = await Deployment.findByPk(id);
    if (!dep)
      return res.json(makeTextResponse(`Deployment with id ${id} not found.`));

    const responseText = `Deployment #${dep.id} — ${dep.name}\nVersion: ${
      dep.version
    }\nStatus: ${dep.status}\nEnv: ${dep.environment}\nStarted: ${
      dep.startedAt || "N/A"
    }\nFinished: ${dep.finishedAt || "N/A"}\nNotes: ${dep.notes || "-"} `;
    return res.json(makeTextResponse(responseText));
  }

  if (text.includes("list deployments") || text.includes("deployments")) {
    const items = await Deployment.findAll({
      limit: 10,
      order: [["id", "ASC"]],
    });
    if (!items.length)
      return res.json(makeTextResponse("No deployments found."));
    const lines = items.map(
      (d) => `#${d.id} ${d.name} (${d.environment}) — ${d.status}`
    );
    return res.json(makeTextResponse(lines.join("\n")));
  }

  return res.json(
    makeTextResponse("I understand: `deployment <id>` or `list deployments`.")
  );
});

module.exports = router;
