(function (root) {
"use strict";
const AFTERGLOW_WEB_REFERENCE_VERSIONS=Object.freeze(["12.00","12.02","12.50","12.52","13.00","13.02","13.04","13.50","13.52","14.00","14.02"]);
const TARGET=Object.freeze({console:4,min:Object.freeze({major:9,minor:0}),max:Object.freeze({major:14,minor:2}),separateFirmware:"14.04",engineId:"wobkot-ps4",engineName:"Wobkot PS4",kernelStage:"Wobkot-integrated PS4 Afterglow",requiredFiles:Object.freeze(["vendor/wobkot/src/ps4/payload.bin"]),executionReady:false,verification:"not-hardware-tested"});
function compare(a,b){return a.major!==b.major?a.major-b.major:a.minor-b.minor;}
function parseUserAgent(userAgent){const m=/PlayStation\s+(\d+)[/ ](\d+)\.([0-9a-f]{1,2})/i.exec(userAgent||"");if(!m)return null;const major=Number(m[2]),minor=Number.parseInt(m[3],10);if(!Number.isInteger(major)||!Number.isInteger(minor))return null;return{console:Number(m[1]),major,minor,label:major+"."+String(minor).padStart(2,"0")};}
function isAfterglowWebReferenceVersion(v){return!!v&&AFTERGLOW_WEB_REFERENCE_VERSIONS.includes(v.label);}
function resolve(consoleId,v){
if(consoleId!==TARGET.console||!v)return{supportedRange:false,canLaunch:false,engine:null,reason:"unsupported-console-or-version"};
if(v.major===14&&v.minor===4)return{supportedRange:true,canLaunch:false,engine:"1404hen-separate",engineName:"1404hen (separate route)",kernelStage:"SaudiDos and upstream contributors",requiredFiles:[],verification:"separate-upstream-project; XP integration pending",reason:"separate-upstream-host-required",source:"https://github.com/saudid0s/1404hen"};
if(compare(v,TARGET.min)<0||compare(v,TARGET.max)>0)return{supportedRange:false,canLaunch:false,engine:null,reason:"outside-documented-range"};
return{supportedRange:true,canLaunch:false,engine:TARGET.engineId,engineName:TARGET.engineName,kernelStage:TARGET.kernelStage,requiredFiles:TARGET.requiredFiles.slice(),referenceVersionListed:isAfterglowWebReferenceVersion(v),verification:TARGET.verification,reason:"payload-missing-and-hardware-verification-pending"};
}
const api=Object.freeze({TARGET,AFTERGLOW_WEB_REFERENCE_VERSIONS,parseUserAgent,isAfterglowWebReferenceVersion,resolve});
if(typeof module!=="undefined"&&module.exports)module.exports=api;if(root)root.XPWobkotFirmware=api;
})(typeof window!=="undefined"?window:null);
