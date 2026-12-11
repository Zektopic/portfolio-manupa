import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function readRepoFile(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), "utf8");
}

test("all referenced local /images and /logos assets exist under public/", () => {
  const sourceFiles = [
    "app/data/experience.ts",
    "app/data/projects.ts",
    "app/data/education.ts",
    "app/about-me/page.tsx",
  ];

  const missing = [];
  for (const relFile of sourceFiles) {
    const content = readRepoFile(relFile);
    for (const match of content.matchAll(/["`](\/(?:images|logos)\/[^"`]+)["`]/g)) {
      const assetPath = path.join(rootDir, "public", match[1]);
      if (!fs.existsSync(assetPath)) {
        missing.push(`${relFile}: ${match[1]}`);
      }
    }
  }

  assert.deepEqual(missing, [], `Missing local assets: ${missing.join(", ")}`);
});

test("experience slugs are unique and non-empty", () => {
  const content = readRepoFile("app/data/experience.ts");
  const slugs = [...content.matchAll(/^\s+slug:\s*"([^"]+)"/gm)].map((m) => m[1]);

  assert.ok(slugs.length > 0, "Expected at least one experience slug");
  assert.equal(
    new Set(slugs).size,
    slugs.length,
    "Experience slugs must be unique"
  );
});

test("profile social URLs use HTTPS", () => {
  const content = readRepoFile("app/data/profile.ts");
  const urls = [...content.matchAll(/https?:\/\/[^\s"']+/g)].map((m) => m[0]);

  assert.ok(urls.length > 0, "Expected social URLs in profile data");
  for (const url of urls) {
    assert.ok(
      url.startsWith("https://"),
      `Expected HTTPS URL in app/data/profile.ts, found: ${url}`
    );
  }
});

test("next.config.ts does not mark all routes as immutable and includes security headers", () => {
  const config = readRepoFile("next.config.ts");

  assert.ok(
    config.includes("X-Content-Type-Options"),
    "Expected X-Content-Type-Options header"
  );
  assert.ok(
    config.includes("X-Frame-Options"),
    "Expected X-Frame-Options header"
  );
  assert.ok(
    !config.includes("max-age=31536000, immutable"),
    "HTML routes must not be cached as 1-year immutable"
  );
});
