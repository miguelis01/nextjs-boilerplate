import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import next from "next";
import { Client } from "pg";
import { afterAll, beforeAll, expect, test } from "vitest";

// Next does not load .env.development outside `next dev`. CI sets DATABASE_URL.
if (!process.env.DATABASE_URL) process.loadEnvFile(".env.development");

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

async function databaseVersion() {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  const { rows } = await client.query("show server_version");
  await client.end();
  return rows[0].server_version.split(" ")[0];
}

test("status returns the current time and the database info", async () => {
  const before = Date.now();
  const response = await fetch(`${baseUrl}/api/v1/status`);
  expect(response.status).toBe(200);

  const { updated_at, database } = await response.json();
  expect(updated_at).toBe(new Date(updated_at).toISOString());
  expect(Date.parse(updated_at)).toBeGreaterThanOrEqual(before);
  expect(Date.parse(updated_at)).toBeLessThanOrEqual(Date.now());
  expect(database).toEqual({
    version: await databaseVersion(),
    max_connections: 100,
    open_connections: expect.any(Number),
  });
});

test("status counts the open database connections", async () => {
  const openConnections = async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    return (await response.json()).database.open_connections;
  };

  const before = await openConnections();
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    expect(await openConnections()).toBe(before + 1);
  } finally {
    await client.end();
  }
});
