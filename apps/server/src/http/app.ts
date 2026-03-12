import { createServer, type IncomingMessage, type ServerResponse } from "node:http";

import { DevotionalCatalogService } from "../services/devotional-catalog-service.js";

const readRequestBody = async (request: IncomingMessage): Promise<string> =>
  new Promise((resolve, reject) => {
    const chunks: Uint8Array[] = [];

    request.on("data", (chunk: Uint8Array) => {
      chunks.push(chunk);
    });
    request.on("end", () => {
      resolve(Buffer.concat(chunks).toString("utf8"));
    });
    request.on("error", reject);
  });

const respondJson = (
  response: ServerResponse,
  statusCode: number,
  body: unknown
): void => {
  response.statusCode = statusCode;
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.end(JSON.stringify(body));
};

const parsePublishRequest = (body: string): { id: string } => {
  const parsed: unknown = JSON.parse(body);

  if (
    typeof parsed !== "object" ||
    parsed === null ||
    typeof (parsed as { id?: unknown }).id !== "string"
  ) {
    throw new Error("Request body must contain an id string.");
  }

  return { id: (parsed as { id: string }).id };
};

export const createHttpServer = (service: DevotionalCatalogService) =>
  createServer((request, response) => {
    void (async () => {
      const method = request.method ?? "GET";
      const url = request.url ?? "/";

      if (method === "OPTIONS") {
        respondJson(response, 204, null);
        return;
      }

      if (method === "GET" && url === "/health") {
        respondJson(response, 200, { status: "ok" });
        return;
      }

      if (method === "GET" && url === "/devotionals/published") {
        const devotionals = await service.listPublishedDevotionals();
        respondJson(response, 200, { devotionals });
        return;
      }

      if (method === "POST" && url === "/admin/seed") {
        await service.ensureSeeded(new Date());
        respondJson(response, 200, { status: "seeded" });
        return;
      }

      if (method === "POST" && url === "/admin/publish") {
        try {
          const body = await readRequestBody(request);
          const { id } = parsePublishRequest(body);
          const record = await service.publishRecord(id, new Date());

          respondJson(response, 200, { record });
        } catch (error) {
          const message = error instanceof Error ? error.message : "Unknown request error.";
          respondJson(response, 400, { error: message });
        }
        return;
      }

      respondJson(response, 404, { error: "Not found." });
    })();
  });
