// Smoke test for the project manifest, run by the built-in Node.js test runner.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const pkg = require("../package.json");

test("package.json defines the CI scripts", () => {
  assert.equal(typeof pkg.scripts.lint, "string");
  assert.equal(pkg.scripts.test, "node --test");
});

test("package.json is private", () => {
  assert.equal(pkg.private, true);
});
