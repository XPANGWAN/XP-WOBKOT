"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const firmware = require("../assets/firmware.js");

test("execution remains disabled until a separately verified payload is integrated", () => {
  assert.equal(firmware.TARGET.executionReady, false);
  assert.equal(firmware.TARGET.verification, "not-hardware-tested");
  const route = firmware.resolve(4, {major: 14, minor: 2});
  assert.equal(route.canLaunch, false);
  assert.equal(route.reason, "payload-missing-and-hardware-verification-pending");
});

test("dashboard exposes an accessible live payload status", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const app = fs.readFileSync(path.join(__dirname, "..", "assets", "app.js"), "utf8");
  assert.match(html, /id="payloadRuntime"[^>]*aria-live="polite"/);
  assert.doesNotMatch(html, /vendor\/wobkot\/src\/main\.js/, "the upstream runner must not execute before explicit runtime integration");
  assert.match(app, /payloadCheckMissing/);
  assert.match(app, /payloadCheckFailed/);
  assert.match(app, /method:"HEAD"/);
  assert.match(app, /method:"GET"/);
});

test("firmware routing never enables launch for any in-range firmware", () => {
  for (let major = 9; major <= 14; major++) {
    for (let minor = 0; minor <= 15; minor++) {
      const route = firmware.resolve(4, {major, minor});
      if (route.supportedRange) assert.equal(route.canLaunch, false, major + "." + minor);
    }
  }
});
