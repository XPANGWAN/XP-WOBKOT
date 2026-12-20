const translations={
  ar:{
    projectStatus:"دمج النواة",eyebrow:"مشروع مستقل · XPANGWAN",heroLine:"تجربة استغلال",heroAccent:"Wobkot الحقيقية.",intro:"مضيف PS4 مخصص مبني حول استغلال WebKit الأصلي Wobkot، مع واجهة واضحة وتعامل دقيق مع إصدارات النظام ومسار تشغيل موثوق.",
    targetFirmware:"إصدارات النظام المستهدفة",detectedFirmware:"إصدار النظام المكتشف",engine:"المحرك الأساسي",maintainer:"تطوير",systemOverview:"نظرة عامة على النظام",integrationStatus:"حالة الدمج",notReady:"غير جاهز للتشغيل",wobkotCore:"نواة WOBKOT",sourceImported:"تم إدراج المصدر",coreDesc:"تم وضع كود Wobkot الأصلي لمرحلة WebKit ومرحلة النواة داخل المستودع.",staged:"مُدرج",
    ps4Payload:"ملف PS4 PAYLOAD",payloadMissing:"ملف payload.bin غير موجود",payloadDesc:"تعليمات Wobkot الأصلية تتطلب هذا الملف، لكنه غير موجود في المستودع الأصلي.",blocked:"متوقف",afterglowStage:"مرحلة AFTERGLOW",integratedUpstream:"مضمنة في Wobkot",afterglowDesc:"تم الاحتفاظ بها ضمن مسار PS4 الأصلي في Wobkot؛ ولا يزال التوافق بحاجة إلى اختبار على الجهاز.",review:"مراجعة",
    notice:"لم يتم تشغيل الاستغلال من هذه الصفحة بعد. لن نعرض زر تهكير وهمياً أو ندعي اختبار دعم إصدار معين حتى نحل مشكلة ملف PS4 المفقود ونتحقق من سلسلة الاستغلال على جهاز حقيقي.",
    firmwareCoverage:"تغطية إصدارات النظام",targetRange:"النطاق المستهدف",rangeDesc:"يوثق مشروع Wobkot الأصلي دعم PS4 ضمن هذا النطاق. يعتمد التشغيل الفعلي على ملف الحمولة المطابق والتحقق العملي.",upstreamSources:"المصادر الأصلية",wobkotCredit:"مصدر الاستغلال الأساسي · MIT",afterglowCredit:"مرجع مرحلة النواة · AGPL-3.0",footer:"مشروع مستقل. نحافظ على نسب الفضل وتراخيص المصادر الأصلية."
  },
  en:{
    projectStatus:"CORE INTEGRATION",eyebrow:"INDEPENDENT PROJECT · XPANGWAN",heroLine:"The Wobkot",heroAccent:"Exploit Experience.",intro:"A dedicated PS4 host built around the original Wobkot WebKit exploit. Focused on a clean interface, accurate firmware handling and a reliable execution path.",
    targetFirmware:"TARGET FIRMWARE",detectedFirmware:"DETECTED FIRMWARE",engine:"PRIMARY ENGINE",maintainer:"MAINTAINED BY",systemOverview:"SYSTEM OVERVIEW",integrationStatus:"Integration status",notReady:"NOT READY TO RUN",wobkotCore:"WOBKOT CORE",sourceImported:"Source imported",coreDesc:"Original PS4 userland and kernel-stage code is staged in the repository.",staged:"STAGED",
    ps4Payload:"PS4 PAYLOAD",payloadMissing:"payload.bin missing",payloadDesc:"The upstream Wobkot README requires this file, but it is not included in the upstream repository.",blocked:"BLOCKED",afterglowStage:"AFTERGLOW STAGE",integratedUpstream:"Included by Wobkot",afterglowDesc:"Kept as part of the original Wobkot PS4 execution path; compatibility still needs device testing.",review:"REVIEW",
    notice:"The exploit is not launched from this page yet. We will not show a fake jailbreak button or claim firmware support is tested until the missing PS4 payload is resolved and the chain is verified on hardware.",
    firmwareCoverage:"FIRMWARE COVERAGE",targetRange:"Target range",rangeDesc:"Wobkot upstream documents PS4 support across this range. Actual end-to-end support depends on the matching payload and verification.",upstreamSources:"UPSTREAM SOURCES",wobkotCredit:"Primary exploit source · MIT",afterglowCredit:"Kernel-stage reference · AGPL-3.0",footer:"Independent project. Credits and upstream licenses are preserved."
  }
};
let language="ar";
const detectedFirmware=document.getElementById("detectedFirmware");
function detectFirmware(){
  const ua=navigator.userAgent||"";
  const match=/PlayStation\\s+(\\d+)[/ ](\\d+)\\.(\\d+)/.exec(ua);
  if(!match){
    detectedFirmware.textContent=language==="ar"?"افتح الموقع من متصفح PS4":"Open in PS4 browser";
    detectedFirmware.title=language==="ar"?"لم يتم التعرف على متصفح PlayStation":"No PlayStation browser signature found";
    return;
  }
  const consoleId=Number.parseInt(match[1],10);
  const major=Number.parseInt(match[2],10);
  const minor=Number.parseInt(match[3],16);
  const version=major+"."+minor.toString(16).padStart(2,"0");
  if(consoleId!==4){
    detectedFirmware.textContent="PS"+consoleId+" · "+version;
    detectedFirmware.title=language==="ar"?"هذا المشروع مخصص لـ PS4":"This project targets PS4 only";
    return;
  }
  const supported=(major>9||major===9&&minor>=0)&&(major<14||major===14&&minor<=2);
  detectedFirmware.textContent=version+(supported?" · PS4":" · PS4");
  detectedFirmware.title=supported
    ?(language==="ar"?"إصدار ضمن النطاق الموثق من Wobkot؛ لم يتم اختبار التنفيذ هنا":"Within Wobkot's documented range; execution is not verified here")
    :(language==="ar"?"خارج النطاق الموثق 9.00–14.02":"Outside documented 9.00–14.02 range");
  detectedFirmware.style.color=supported?"#a7c7b2":"#d5ad69";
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
}
languageButton.addEventListener("click",()=>setLanguage(language==="ar"?"en":"ar"));
setLanguage("ar");