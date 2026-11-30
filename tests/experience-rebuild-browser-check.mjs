import {chromium} from "playwright";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
const URL="http://127.0.0.1:8077/";
const browser=await chromium.launch({headless:true});
await mkdir("artifacts/browser",{recursive:true});
try{
 for(const width of [320,360,390,700,960,1100,1440]){
  const p=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
  await p.goto(URL,{waitUntil:"networkidle"});
  await p.waitForFunction(()=>document.getElementById("learning-progress-status")?.textContent?.includes("CORE:"));
  await p.screenshot({path:"artifacts/browser/experience-firstload-"+width+".png",fullPage:false});
  assert.equal(await p.locator(".experience-intro").count(),1,"real redesigned landing");
  assert.equal(await p.locator(".study-area-nav button").count(),3,"three canonical workspaces");
  assert.equal(await p.locator("#monitor .readout").count(),7,"seven monitoring examples");
  assert.equal(await p.locator("#settings .setting").count(),7,"seven setting controls");
  for(const name of ["pressure","flow","volume"])assert.equal(await p.locator("#graph-"+name).count(),1,"single waveform "+name);
  assert.equal(await p.locator("#learning-panel #core-labs").count(),1,"LAB remains");
  assert.equal(await p.locator("#learning-panel #panel-case").count(),1,"CASE remains");
  assert.equal(await p.locator(".learning-room-entry").getAttribute("href"),"./learn.html","Boyacto separate route unchanged");
  assert.equal(await p.locator("#experience-intro-title").isVisible(),true,"first use hero");
  const overflow=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  assert.ok(overflow.scroll<=overflow.client+4,"horizontal overflow "+width+": "+JSON.stringify(overflow));
  const anim=await p.locator(".experience-trace-line").first().evaluate(el=>getComputedStyle(el).animationName);
  assert.equal(anim,"none","reduced motion decorative animation disabled");
  await p.locator('[data-study-target="simulator"]').click();
  assert.equal(await p.locator("body").getAttribute("data-study-area"),"simulator");
  const device=await p.locator("#device-panel").boundingBox();
  assert.ok(device && device.width>Math.min(width*0.65,900),"equipment must fill single grid track at "+width+": "+JSON.stringify(device));
  // Regression: 320–390px Android showed an 85px-wide settings column
  // even though #device-panel itself occupied the full viewport grid track.
  if(width<=700){
   const geometry=await p.evaluate(()=>{
    const bounds=(query)=>document.querySelector(query).getBoundingClientRect();
    const bottom=bounds("#device-panel .vent-bottom");
    const settings=bounds("#device-panel .settings-area");
    const patient=bounds("#device-panel .setup-panel");
    const shortcuts=bounds("#device-panel .access-icons");
    const tiles=[...document.querySelectorAll("#settings .setting")].map(el=>el.getBoundingClientRect());
    return {bottomWidth:bottom.width,settingsWidth:settings.width,patientTop:patient.top,
     settingsTop:settings.top,shortcutsTop:shortcuts.top,minTileWidth:Math.min(...tiles.map(r=>r.width)),
     allTilesContained:tiles.every(r=>r.left>=bottom.left-1&&r.right<=bottom.right+1),
     tileCount:tiles.length};
   });
   assert.equal(geometry.tileCount,7,"all seven settings render on "+width);
   assert.ok(geometry.settingsWidth>=geometry.bottomWidth*.94,
    "mobile settings must use full console width at "+width+": "+JSON.stringify(geometry));
   assert.ok(geometry.patientTop<geometry.settingsTop&&geometry.settingsTop<geometry.shortcutsTop,
    "mobile patient/settings/shortcuts stacked in DOM order at "+width+": "+JSON.stringify(geometry));
   assert.ok(geometry.minTileWidth>=110&&geometry.allTilesContained,
    "mobile settings must remain readable and contained at "+width+": "+JSON.stringify(geometry));
   await p.locator("#settings .setting-select").first().click();
   assert.equal(await p.locator("#setting-editor").evaluate(el=>el.open),true,
    "mobile settings editor must remain operable "+width);
   await p.locator("#editor-cancel").click();
   assert.equal(await p.locator("#setting-editor").evaluate(el=>el.open),false,
    "cancel closes mobile settings editor "+width);
   await p.locator("#mode-quick").click();
   assert.equal(await p.locator("#mode-quick").getAttribute("aria-pressed"),"true");
   await p.locator("#mode-device").click();
   assert.equal(await p.locator("#mode-device").getAttribute("aria-pressed"),"true");
  }
  if(width>=960){
   await p.locator("#waveform-inspect").click();
   assert.equal(await p.locator("#inspection-panel").isVisible(),true,"waveform inspection must remain clickable");
   await p.locator("#waveform-inspect").click();
  }
  await p.evaluate(()=>window.scrollTo(0,Math.min(1100,document.documentElement.scrollHeight-900)));
  const header=await p.locator(".site-header").boundingBox();
  assert.ok(header && header.y>=-2 && header.y+header.height<=900,"sticky header tools stay reachable "+width);
  // Original B1 mobile contract keeps secondary tools inside a deliberate disclosure.
  if(width<=700 && await p.locator("#mobile-tools").getAttribute("open")===null){
    await p.locator("#mobile-tools > summary").click();
  }
  const toolsBounds=await p.locator(".header-actions").boundingBox();
  assert.ok(toolsBounds && toolsBounds.x>=-1 && toolsBounds.x+toolsBounds.width<=width+1,
    "tools panel must be fully within viewport "+width+": "+JSON.stringify(toolsBounds));
  await p.locator("#open-manual").click();
  assert.equal(await p.locator("#manual-dialog").evaluate(el=>el.open),true,"manual opens after deep scrolling "+width);
  await p.locator("#manual-dialog").getByRole("button",{name:"설명서 닫기"}).click();
  await p.locator('[data-study-target="clinical"]').click();
  assert.equal(await p.locator("#panel-case").isVisible(),true);
  await p.locator('[data-study-target="learning"]').click();
  assert.equal(await p.locator("#panel-core").isVisible(),true);
  await p.screenshot({path:"artifacts/browser/experience-overview-"+width+".png",fullPage:false});
  await p.close();
 }
 // Normal motion must have a real, finite entrance, without touching waveform play state.
 const normal=await browser.newPage({viewport:{width:1440,height:900}});
 await normal.goto(URL,{waitUntil:"networkidle"});
 assert.match(await normal.locator(".experience-trace-line").first().evaluate(el=>getComputedStyle(el).animationName),/ex-trace-draw/);
 await normal.close();
 console.log("Student experience rebuild: 7 responsive widths, all canonical workspaces, reduced motion, preserved device/data hooks PASS");
} finally { await browser.close(); }
