import { readFileSync, readdirSync } from "node:fs";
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

  it("generates the expected files", () => {
    expect(Object.keys(files).sort()).toEqual([
      ".claude-plugin/marketplace.json",
      "plugin/.claude-plugin/plugin.json",
      "plugin/LICENSE",
      "plugin/examples/profile.example.yaml",
      "plugin/skills/job-application-workflow/SKILL.md",
      "plugin/skills/job-discovery/SKILL.md",
      "plugin/skills/job-search/SKILL.md",
      "plugin/skills/referral-first/SKILL.md",
    ]);
  });

  // The plugin directory refuses commands, package managers and variables in a plugin's text.
  it("keeps commands out of the plugin's text", () => {
    const texts = Object.entries(files).filter(([path]) => path.endsWith("SKILL.md"));
    texts.push(["plugin/README.md", readFileSync("plugin/README.md", "utf8")]);
    for (const [path, body] of texts) expect(body, path).not.toMatch(/\bnp[mx]\b|\$\{|```(bash|sh)/);
  });

  it("gives every skill the tracker rules", () => {
    for (const [path, body] of Object.entries(files)) {
      if (path.endsWith("SKILL.md")) expect(body, path).toContain("TRACKER RULES");
    }
  });

  it("has no stale skill files", () => {
    const committed = readdirSync("plugin/skills", { recursive: true, withFileTypes: true })
      .filter((e) => e.isFile())
      .map((e) => `${e.parentPath}/${e.name}`.replace(/\\/g, "/"));
    const generated = Object.keys(files).filter((p) => p.startsWith("plugin/skills/"));
    expect(committed.sort()).toEqual(generated.sort());
  });

  it("matches the committed files (run `npm run plugin` after editing templates)", () => {
    for (const [path, body] of Object.entries(files)) {
      expect(readFileSync(path, "utf8").replace(/\r\n/g, "\n"), path).toBe(body);
    }
  });
});
