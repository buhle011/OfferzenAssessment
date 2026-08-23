import { Before, After } from "@cucumber/cucumber";
import { request, APIRequestContext } from "@playwright/test";
import { createServer, Server } from "http";
import { CustomWorld } from "./world";
import { distributionData } from "../../test-data/distribution-data";
import { DistributionStatusPage } from "../pages/DistributionStatusPage";

Before(async function(this: CustomWorld) {
  // Start a lightweight mock HTTP server to serve the distribution status endpoint
  const port = 3000;
  const server: Server = createServer((req, res) => {
    try {
      const reqUrl = new URL(req.url || "", `http://localhost:${port}`);
      if (req.method === "GET" && reqUrl.pathname === "/distribution/status") {
        const clientId = reqUrl.searchParams.get("clientId");
        const period = reqUrl.searchParams.get("period");

        if (!clientId || !period) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "clientId and period are required" }));
          return;
        }

        const record = distributionData[`${clientId}|${period}`];

        if (!record) {
          res.writeHead(404, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Distribution not found" }));
          return;
        }

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ clientId, period, ...record }));
        return;
      }

      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Not found" }));
    } catch (e) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Server error" }));
    }
  });

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, () => resolve());
  });

  this.server = server;

  this.request = await request.newContext();
  this.distributionStatusPage = new DistributionStatusPage(this.request);
});

After(async function(this: CustomWorld) {
  await this.request?.dispose();
  if (this.server) {
    await new Promise<void>((resolve, reject) => {
      this.server!.close(err => (err ? reject(err) : resolve()));
    });
    this.server = undefined as unknown as Server;
  }
});
