"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("upstream runner keeps its own relative entrypoint and script chain", () => {
  const html = read("vendor/wobkot/index.html");
  const main = read("vendor/wobkot/src/main.js");
  const ps4 = read("vendor/wobkot/src/ps4/impl.js");

  assert.match(html, /src="src\/main\.js"/);
  assert.match(main, /load_script\('src\/misc\.js'\)/);
  assert.match(main, /load_script\('src\/ps4\/impl\.js'\)/);
  assert.match(main, /load_script\('src\/userland\.js'\)/);
  assert.match(main, /load_script\('src\/kernel\.js'\)/);
  assert.match(ps4, /load_script\('src\/ps4\/afterglow\.js'\)/);
  assert.match(ps4, /load_file\('src\/ps4\/payload\.bin'\)/);
});

test("dashboard does not expose or load the upstream runner", () => {
  const html = read("index.html");
  const app = read("assets/app.js");

  assert.doesNotMatch(html, /vendor\/wobkot\/index\.html/);
  assert.doesNotMatch(html, /vendor\/wobkot\/src\/main\.js/);
  assert.doesNotMatch(app, /createElement\(["']script["']\)/, "the XP dashboard must not inject the upstream runner");
  assert.equal(fs.existsSync(path.join(root, "vendor/wobkot/src/ps4/payload.bin")), false);
});

test("GitHub Pages project path is not bypassed by root-absolute runner assets", () => {
  const html = read("vendor/wobkot/index.html");
  const main = read("vendor/wobkot/src/main.js");
  assert.doesNotMatch(html, /(?:src|href)="\/(?:src|assets)\//);
  assert.doesNotMatch(main, /load_(?:script|file)\('\/(?:src|assets)\//);
});


test("vendored worker keeps its PS4-relative import contract", () => {
  const worker = read("vendor/wobkot/src/worker.js");
  const ps4 = read("vendor/wobkot/src/ps4/impl.js");
  const afterglow = read("vendor/wobkot/src/ps4/afterglow.js");

  assert.ok(worker.includes("importScripts('misc.js')"));
  assert.ok(worker.includes("importScripts('ps4/impl.js')"));
  assert.ok(worker.includes("importScripts('userland.js')"));
  assert.equal(/importScripts\('\/(?:src|assets)\//.test(worker), false);
  assert.match(ps4, /load_script\('src\/ps4\/afterglow\.js'\)/);
  assert.match(ps4, /load_file\('src\/ps4\/payload\.bin'\)/);
  assert.match(afterglow, /async function exploit_main\(/);
});
