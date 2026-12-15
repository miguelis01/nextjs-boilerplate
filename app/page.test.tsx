import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import Page from "./page";

test("renders the page heading", () => {
  expect(renderToStaticMarkup(<Page />)).toContain("<h1>Novo projeto</h1>");
});
