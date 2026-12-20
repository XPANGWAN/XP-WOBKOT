const translations={
  ar:{
    projectStatus:"مراجعة المصدر",eyebrow:"مشروع مستقل · XPANGWAN",heroLine:"تجربة استغلال",heroAccent:"Wobkot الحقيقية.",intro:"مضيف PS4 مخصص مبني حول استغلال WebKit الأصلي Wobkot، مع واجهة واضحة وتعامل دقيق مع إصدارات النظام ومسار تشغيل موثوق.",
    targetFirmware:"إصدارات النظام المستهدفة",detectedFirmware:"إصدار النظام المكتشف",engine:"المحرك الأساسي",maintainer:"تطوير",systemOverview:"نظرة عامة على النظام",integrationStatus:"حالة الدمج",notReady:"غير جاهز للتشغيل",wobkotCore:"نواة WOBKOT",sourceImported:"المصدر محفوظ",coreDesc:"مصدر Wobkot الأصلي محفوظ داخل المستودع، لكنه غير موصول بواجهة XP حتى الآن.",staged:"مصدر فقط",
    ps4Payload:"ملف PS4 PAYLOAD",payloadMissing:"حالة ملف PAYLOAD",payloadDesc:"تعليمات Wobkot الأصلية تتطلب هذا الملف، لكنه غير موجود في المستودع الأصلي.",blocked:"متوقف",afterglowStage:"مرحلة AFTERGLOW",integratedUpstream:"مضمنة في Wobkot",afterglowDesc:"تم الاحتفاظ بها ضمن مسار PS4 الأصلي في Wobkot؛ ولا يزال التوافق بحاجة إلى اختبار على الجهاز.",review:"مراجعة",
    payloadCheckPending:"جارٍ التحقق من وجود ملف الحمولة…",payloadCheckFound:"تم العثور على الملف؛ التشغيل لا يزال متوقفًا حتى مراجعة التوافق والاختبار على جهاز حقيقي.",payloadCheckMissing:"لم يُعثر على payload.bin في مسار التشغيل المطلوب.",payloadCheckFailed:"تعذر التحقق من الملف (مشكلة شبكة أو استضافة). سيبقى التشغيل متوقفًا.",
    notice:"لم يتم تشغيل الاستغلال من هذه الصفحة بعد. لن نعرض زر تهكير وهمياً أو ندعي اختبار دعم إصدار معين حتى نحل مشكلة ملف PS4 المفقود ونتحقق من سلسلة الاستغلال على جهاز حقيقي.",
    firmwareCoverage:"تغطية إصدارات النظام",targetRange:"النطاق المستهدف",rangeDesc:"يوثق مشروع Wobkot الأصلي دعم PS4 ضمن هذا النطاق. يعتمد التشغيل الفعلي على ملف الحمولة المطابق والتحقق العملي.",upstreamSources:"المصادر الأصلية",wobkotCredit:"مصدر الاستغلال الأساسي · MIT",afterglowCredit:"مرجع منفصل فقط · AGPL-3.0",footer:"مشروع مستقل. نحافظ على نسب الفضل وتراخيص المصادر الأصلية.",
    diagnosticsKicker:"فحص الاستضافة",diagnosticsTitle:"فحص ملفات المحرك",recheck:"إعادة الفحص",diagnosticsIntro:"نتحقق من أن ملفات المصدر الأصلية تُقدَّم من استضافة GitHub Pages. هذا الفحص لا يشغّل الاستغلال ولا يثبت توافقه.",
    diagnosticChecking:"جارٍ فحص الملفات…",diagnosticOk:"متاح",diagnosticMissing:"غير موجود",diagnosticError:"تعذر الوصول",diagnosticSummaryChecking:"جارٍ فحص ملفات الاستضافة…",diagnosticSummaryOk:"ملفات المصدر المطلوبة متاحة عبر الاستضافة. ملف الحمولة منفصل ولا يتم تشغيله.",diagnosticSummaryIssue:"هناك ملفات مصدر لا تُقدَّم بشكل صحيح. راجع الحالات أدناه.",diagnosticSummaryPayload:"ملفات المصدر متاحة، لكن payload.bin غير موجود؛ لذلك يظل التشغيل متوقفًا."
  },
  en:{
    projectStatus:"SOURCE REVIEW",eyebrow:"INDEPENDENT PROJECT · XPANGWAN",heroLine:"The Wobkot",heroAccent:"Exploit Experience.",intro:"A dedicated PS4 host built around the original Wobkot WebKit exploit. Focused on a clean interface, accurate firmware handling and a reliable execution path.",
    targetFirmware:"TARGET FIRMWARE",detectedFirmware:"DETECTED FIRMWARE",engine:"PRIMARY ENGINE",maintainer:"MAINTAINED BY",systemOverview:"SYSTEM OVERVIEW",integrationStatus:"Integration status",notReady:"NOT READY TO RUN",wobkotCore:"WOBKOT CORE",sourceImported:"Source preserved",coreDesc:"Original Wobkot source is preserved in the repository but is not connected to the XP dashboard yet.",staged:"SOURCE ONLY",
    ps4Payload:"PS4 PAYLOAD",payloadMissing:"PAYLOAD FILE STATUS",payloadDesc:"The upstream Wobkot README requires this file, but it is not included in the upstream repository.",blocked:"BLOCKED",afterglowStage:"AFTERGLOW STAGE",integratedUpstream:"Included by Wobkot",afterglowDesc:"Kept as part of the original Wobkot PS4 execution path; compatibility still needs device testing.",review:"REVIEW",
    payloadCheckPending:"Checking whether the payload file exists…",payloadCheckFound:"File found; execution remains blocked pending compatibility review and real-device testing.",payloadCheckMissing:"payload.bin was not found at the required runtime path.",payloadCheckFailed:"Could not verify the file (network or hosting error). Execution remains blocked.",
    notice:"The exploit is not launched from this page yet. We will not show a fake jailbreak button or claim firmware support is tested until the missing PS4 payload is resolved and the chain is verified on hardware.",
    firmwareCoverage:"FIRMWARE COVERAGE",targetRange:"Target range",rangeDesc:"Wobkot upstream documents PS4 support across this range. Actual end-to-end support depends on the matching payload and verification.",upstreamSources:"UPSTREAM SOURCES",wobkotCredit:"Primary exploit source · MIT",afterglowCredit:"Separate reference only · AGPL-3.0",footer:"Independent project. Credits and upstream licenses are preserved.",
    diagnosticsKicker:"HOST DIAGNOSTICS",diagnosticsTitle:"Runtime file availability",recheck:"RECHECK",diagnosticsIntro:"Checks whether original source files are served by this GitHub Pages deployment. This does not execute or validate the exploit.",
    diagnosticChecking:"Checking files…",diagnosticOk:"Available",diagnosticMissing:"Missing",diagnosticError:"Unreachable",diagnosticSummaryChecking:"Checking hosted files…",diagnosticSummaryOk:"Required source files are being served. The payload file remains separate and is not executed.",diagnosticSummaryIssue:"Some source files are not being served correctly. Review the statuses below.",diagnosticSummaryPayload:"Source files are available, but payload.bin is missing; execution remains blocked."
  }
};
let language="ar";
const detectedFirmware=document.getElementById("detectedFirmware");
function detectFirmware(){
  const parsed=window.XPWobkotFirmware.parseUserAgent(navigator.userAgent||"");
  if(!parsed){
    detectedFirmware.textContent=language==="ar"?"افتح الموقع من متصفح PS4":"Open in PS4 browser";
    detectedFirmware.title=language==="ar"?"لم يتم التعرف على متصفح PlayStation":"No PlayStation browser signature found";
    detectedFirmware.style.color="";
    return;
  }
  const route=window.XPWobkotFirmware.resolve(parsed.console,parsed);
  detectedFirmware.textContent=parsed.label+" · PS"+parsed.console;
  if(route.supportedRange){
    detectedFirmware.title=language==="ar"
      ?"ضمن النطاق المستهدف 9.00–14.02؛ التشغيل متوقف حتى توفير payload.bin والتحقق على الجهاز"
      :"Within target range 9.00–14.02; launch remains blocked pending payload.bin and hardware verification";
    detectedFirmware.style.color="#d5ad69";
  }else{
    detectedFirmware.title=language==="ar"
      ?"هذا الإصدار خارج نطاق XP WOBKOT (PS4 9.00–14.02)"
      :"Outside XP WOBKOT target range (PS4 9.00–14.02)";
    detectedFirmware.style.color="#d5ad69";
  }
}
let payloadAvailability="checking";
const payloadRuntime=document.getElementById("payloadRuntime");
function renderPayloadStatus(){
  if(!payloadRuntime) return;
  const key=payloadAvailability==="found"?"payloadCheckFound":
    payloadAvailability==="missing"?"payloadCheckMissing":
    payloadAvailability==="failed"?"payloadCheckFailed":"payloadCheckPending";
  payloadRuntime.textContent=translations[language][key];
}
async function checkPayload(){
  const path=new URL(window.XPWobkotFirmware.TARGET.requiredFiles[0],document.baseURI).toString();
  try{
    let response=await fetch(path,{method:"HEAD",cache:"no-store"});
    if(response.status===405||response.status===501){
      response=await fetch(path,{method:"GET",headers:{Range:"bytes=0-0"},cache:"no-store"});
      if(response.body) await response.body.cancel();
    }
    payloadAvailability=response.ok?"found":response.status===404?"missing":"failed";
  }catch(_error){
    payloadAvailability="failed";
  }
  renderPayloadStatus();
}
const languageButton=document.getElementById("language");
function setLanguage(next){
  language=next;
  document.documentElement.lang=next;
  document.documentElement.dir=next==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const value=translations[next][el.dataset.i18n];
    if(value) el.textContent=value;
  });
  languageButton.textContent=next==="ar"?"EN":"AR";
  detectFirmware();
  renderPayloadStatus();
  renderDiagnostics();
}
languageButton.addEventListener("click",()=>setLanguage(language==="ar"?"en":"ar"));

const diagnosticPaths = [
  "vendor/wobkot/index.html",
  "vendor/wobkot/src/main.js",
  "vendor/wobkot/src/misc.js",
  "vendor/wobkot/src/worker.js",
  "vendor/wobkot/src/userland.js",
  "vendor/wobkot/src/kernel.js",
  "vendor/wobkot/src/lapse.js",
  "vendor/wobkot/src/thread.js",
  "vendor/wobkot/src/ps4/impl.js",
  "vendor/wobkot/src/ps4/afterglow.js",
  "vendor/wobkot/src/ps4/payload.bin"
];
let diagnosticResults = {};
const diagnosticsList = document.getElementById("diagnosticsList");
const diagnosticsSummary = document.getElementById("diagnosticsSummary");
async function checkStaticPath(relativePath) {
  const url = new URL(relativePath, document.baseURI).toString();
  try {
    let response = await fetch(url, {method:"HEAD", cache:"no-store"});
    if (response.status === 405 || response.status === 501) {
      response = await fetch(url, {method:"GET", headers:{Range:"bytes=0-0"}, cache:"no-store"});
      if (response.body) await response.body.cancel();
    }
    return response.ok ? "ok" : response.status === 404 ? "missing" : "error";
  } catch (_error) {
    return "error";
  }
}
function renderDiagnostics() {
  if (!diagnosticsList || !diagnosticsSummary) return;
  diagnosticsList.replaceChildren();
  const labels = translations[language];
  for (const path of diagnosticPaths) {
    const status = diagnosticResults[path] || "checking";
    const item = document.createElement("li");
    const name = document.createElement("code");
    const state = document.createElement("span");
    name.textContent = path;
    state.textContent = labels[status === "ok" ? "diagnosticOk" : status === "missing" ? "diagnosticMissing" : status === "error" ? "diagnosticError" : "diagnosticChecking"];
    state.className = "diagnostic-state diagnostic-" + status;
    item.append(name, state);
    diagnosticsList.append(item);
  }
  const sourcePaths = diagnosticPaths.filter(path => !path.endsWith("payload.bin"));
  const sourceIssues = sourcePaths.some(path => diagnosticResults[path] && diagnosticResults[path] !== "ok");
  const payloadMissing = diagnosticResults["vendor/wobkot/src/ps4/payload.bin"] === "missing";
  const payloadError = diagnosticResults["vendor/wobkot/src/ps4/payload.bin"] === "error";
  const allChecked = diagnosticPaths.every(path => diagnosticResults[path]);
  diagnosticsSummary.textContent = !allChecked ? labels.diagnosticSummaryChecking :
    sourceIssues ? labels.diagnosticSummaryIssue :
    payloadError ? labels.diagnosticSummaryIssue :
    payloadMissing ? labels.diagnosticSummaryPayload : labels.diagnosticSummaryOk;
  diagnosticsSummary.className = "diagnostics-summary " + (!allChecked ? "is-checking" : sourceIssues || payloadError ? "has-issues" : payloadMissing ? "is-blocked" : "is-ok");
}
async function runDiagnostics() {
  if (!diagnosticsList || !diagnosticsSummary) return;
  diagnosticResults = {};
  renderDiagnostics();
  await Promise.all(diagnosticPaths.map(async path => {
    diagnosticResults[path] = await checkStaticPath(path);
    renderDiagnostics();
  }));
}
const recheckButton = document.getElementById("recheckDiagnostics");
if (recheckButton) recheckButton.addEventListener("click", runDiagnostics);

setLanguage("ar");
checkPayload();
runDiagnostics();