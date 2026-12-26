import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { pluginFiles, referProfile } from "../src/plugin.js";

const files = pluginFiles(".");

describe("plugin", () => {
  it("turns template tokens into profile references", () => {
    expect(referProfile("Hi {{ candidate.name }}")).toBe("Hi `profile.candidate.name`");
  });

  it("leaves no template tokens behind", () => {
    for (const body of Object.values(files)) expect(body).not.toMatch(/\{\{/);
  });

  it("matches the committed files (run `npm run plugin` after editing templates)", () => {
    for (const [path, body] of Object.entries(files)) {
      expect(readFileSync(path, "utf8").replace(/\r\n/g, "\n"), path).toBe(body);
    }
  });
});
