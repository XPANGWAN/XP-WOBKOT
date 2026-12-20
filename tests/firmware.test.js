"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const firmware = require("../assets/firmware.js");

test("parses PS4 firmware from browser user agent", () => {
  assert.deepEqual(firmware.parseUserAgent("Mozilla/5.0 (PlayStation 4/9.00) AppleWebKit/605.1.15"),
    { console: 4, major: 9, minor: 0, label: "9.00" });
  assert.equal(firmware.parseUserAgent("PlayStation 4/14.02").label, "14.02");
});
test("routes documented endpoints to Wobkot but never enables launch", () => {
  for (const version of [{major:9,minor:0},{major:11,minor:52},{major:12,minor:0},{major:13,minor:52},{major:14,minor:0},{major:14,minor:2}]) {
    const result = firmware.resolve(4, version);
    assert.equal(result.supportedRange, true);
    assert.equal(result.canLaunch, false);
    assert.equal(result.engine, "wobkot-ps4");
  }
});
test("rejects out-of-range versions and non-PS4 consoles", () => {
  assert.equal(firmware.resolve(4, {major:8,minor:3}).supportedRange, false);
  assert.equal(firmware.resolve(4, {major:14,minor:4}).supportedRange, false);
  assert.equal(firmware.resolve(5, {major:9,minor:0}).supportedRange, false);
  assert.equal(firmware.resolve(4, null).supportedRange, false);
});
test("rejects malformed browser signatures", () => {
  assert.equal(firmware.parseUserAgent("PlayStation 4/14.xx"), null);
  assert.equal(firmware.parseUserAgent("Desktop browser"), null);
});
