import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import next from "next";
import { afterAll, beforeAll, expect, test } from "vitest";

// Serves the production build, so run `next build` first (`npm run check` does).
const app = next({ dev: false });
let server: Server;
let baseUrl: string;

beforeAll(async () => {
  await app.prepare();
  const handler = app.getRequestHandler();
  server = createServer((req, res) => handler(req, res));
  await new Promise<void>((resolve) => server.listen(0, resolve));
  baseUrl = `http://localhost:${(server.address() as AddressInfo).port}`;
});

afterAll(async () => {
  server?.closeAllConnections();
  server?.close();
  await app.close();
});

test("home returns 200", async () => {
  const response = await fetch(baseUrl);
  expect(response.status).toBe(200);
  expect(await response.text()).toContain("<h1>Novo projeto</h1>");
});

test("unknown address returns 404", async () => {
  const response = await fetch(`${baseUrl}/nao-existe`);
  expect(response.status).toBe(404);
});
