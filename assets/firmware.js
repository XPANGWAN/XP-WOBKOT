(function (root) {
  "use strict";
  const AFTERGLOW_WEB_REFERENCE_VERSIONS = Object.freeze([
    "12.00", "12.02", "12.50", "12.52",
    "13.00", "13.02", "13.04", "13.50", "13.52",
    "14.00", "14.02"
  ]);
  const TARGET = Object.freeze({
    console: 4,
    min: Object.freeze({ major: 9, minor: 0 }),
    max: Object.freeze({ major: 14, minor: 2 }),
    engineId: "wobkot-ps4",
    engineName: "Wobkot PS4",
    kernelStage: "Wobkot-integrated PS4 Afterglow",
    requiredFiles: Object.freeze(["vendor/wobkot/src/ps4/payload.bin"]),
    executionReady: false,
    verification: "not-hardware-tested"
  });
  function compare(a, b) {
    return a.major !== b.major ? a.major - b.major : a.minor - b.minor;
  }
  function parseUserAgent(userAgent) {
    const match = /PlayStation\s+(\d+)[/ ](\d+)\.([0-9a-f]{1,2})/i.exec(userAgent || "");
    if (!match) return null;
    const major = Number(match[2]);
    const minor = Number.parseInt(match[3], 16);
    if (!Number.isInteger(major) || !Number.isInteger(minor)) return null;
    return {
      console: Number(match[1]), major, minor,
      label: major + "." + minor.toString(16).padStart(2, "0")
    };
  }
  function isAfterglowWebReferenceVersion(version) {
    return !!version && AFTERGLOW_WEB_REFERENCE_VERSIONS.includes(version.label);
  }
  function resolve(consoleId, version) {
    if (consoleId !== TARGET.console || !version ||
        compare(version, TARGET.min) < 0 || compare(version, TARGET.max) > 0) {
      return {
        supportedRange: false, canLaunch: false, engine: null,
        reason: "outside-documented-range"
      };
    }
    return {
      supportedRange: true,
      canLaunch: false,
      engine: TARGET.engineId,
      engineName: TARGET.engineName,
      kernelStage: TARGET.kernelStage,
      requiredFiles: TARGET.requiredFiles.slice(),
      referenceVersionListed: isAfterglowWebReferenceVersion(version),
      verification: TARGET.verification,
      reason: "payload-missing-and-hardware-verification-pending"
    };
  }
  const api = Object.freeze({
    TARGET,
    AFTERGLOW_WEB_REFERENCE_VERSIONS,
    parseUserAgent,
    isAfterglowWebReferenceVersion,
    resolve
  });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.XPWobkotFirmware = api;
})(typeof window !== "undefined" ? window : null);
