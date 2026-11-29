const {chromium}=require('playwright');
const {readFileSync,mkdirSync,writeFileSync}=require('node:fs');
const {createHash}=require('node:crypto');
const assert=require('node:assert/strict');
const path=require('node:path');
const source=readFileSync(path.join(__dirname,'index.html'));
const sha256=createHash('sha256').update(source).digest('hex');
assert.equal(createHash('sha1').update(Buffer.concat([Buffer.from('blob '+source.length+'\0'),source])).digest('hex'),'f412a8c5281eea700fcbb3ac545917b04902009e','Expected exact committed study');
(async()=>{
 const out=process.env.QUESTION_GUTTER_EVIDENCE_DIR||'question-gutter-evidence';
 mkdirSync(out,{recursive:true});
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1180,height:900},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',error=>errors.push(String(error)));
 const captures=[];
 async function capture(name){
   await page.mouse.move((page.viewportSize()?.width||1)-1,(page.viewportSize()?.height||1)-1);
   await page.waitForTimeout(250);
   const buffer=await page.screenshot({path:path.join(out,name),animations:'disabled'});
   captures.push({name,width:buffer.readUInt32BE(16),height:buffer.readUInt32BE(20),sha256:createHash('sha256').update(buffer).digest('hex')});
 }
 async function verifyGutter(dark,mobile=false){
   const expected=dark?'rgb(182, 186, 195)':'rgb(96, 100, 108)';
   const values=await page.locator('.q').evaluateAll(nodes=>nodes.map(q=>{
     const h=q.querySelector('h2'),w=h.querySelector('.word'),p=q.querySelector('.stem');
     const hs=getComputedStyle(h),ws=getComputedStyle(w),hr=h.getBoundingClientRect(),pr=p.getBoundingClientRect();
     return {text:h.textContent.trim(),color:hs.color,size:hs.fontSize,weight:hs.fontWeight,wordDisplay:ws.display,wordSize:ws.fontSize,background:hs.backgroundColor,border:hs.borderTopWidth,shadow:hs.boxShadow,left:hr.left,right:hr.right,top:hr.top,bottom:hr.bottom,stemLeft:pr.left,stemTop:pr.top};
   }));
   assert.equal(values.length,2);
   for(const [i,v] of values.entries()){
     assert.equal(v.text,'Questão '+(i+1));
     assert.equal(v.color,expected);
     assert.equal(v.size,mobile?'13px':'23px');
     assert.equal(v.weight,'500');
     assert.equal(v.wordDisplay,mobile?'inline':'block');
     assert.equal(v.wordSize,mobile?'13px':'10px');
     assert.equal(v.background,'rgba(0, 0, 0, 0)');
     assert.equal(v.border,'0px');assert.equal(v.shadow,'none');
     if(mobile){assert(v.bottom<=v.stemTop+1);assert(Math.abs(v.left-v.stemLeft)<1);}
     else{assert(v.right+19<=v.stemLeft);assert(Math.abs(v.top-v.stemTop)<5);}
   }
 }
 try {
   await page.setContent(source.toString('utf8'),{waitUntil:'load'});
   assert.equal(await page.locator('.brand > .brand-logo').count(),2);
   assert.equal(await page.locator('.brand strong').count(),0);
   assert.equal(await page.locator('.nav .brand-logo').getAttribute('aria-label'),'Exam App');
   assert(await page.locator('.nav .brand-logo').isVisible());
   assert.equal(await page.locator('.nav .brand-logo').evaluate(el=>getComputedStyle(el).width),'28px');
   // Seek actual CSS animations to prove gaze and blink, not merely static appearance.
   const logo=page.locator('.nav .brand-logo');
   await page.emulateMedia({reducedMotion:'no-preference'});
   const sample=async time=>logo.evaluate((el,t)=>{
     const animations=el.getAnimations({subtree:true});
     for(const a of animations){a.pause();a.currentTime=t}
     return {names:animations.map(a=>a.animationName).sort(),gaze:getComputedStyle(el.querySelector('.bot-gaze')).transform,eyes:getComputedStyle(el.querySelector('.bot-eyes')).transform};
   },time);
   const neutral=await sample(0),look=await sample(2000),blink=await sample(2800);
   assert.deepEqual(neutral.names,['bot-blink','bot-breathe','bot-gaze']);
   assert.notEqual(neutral.gaze,look.gaze);
   assert.notEqual(neutral.eyes,blink.eyes);
   // Preserve exact browser-rendered SVG at three different points in the cycle.
   for(const [name,time] of [['bot-idle.png',0],['bot-gaze.png',2000],['bot-blink.png',2800]]){
     await sample(time);
     await logo.screenshot({path:path.join(out,name),animations:'allow',scale:'css'});
   }
   await page.emulateMedia({reducedMotion:'reduce'});
   assert.equal(await logo.evaluate(el=>el.getAnimations({subtree:true}).length),0);
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.locator('input[data-id="0"][value="2"]').check();
   await page.locator('[data-answer="0"]').click();
   await page.locator('.result.bad').waitFor();
   assert.equal(await page.locator('.option.correct .cue').textContent(),'Correta');
   assert.equal(await page.locator('.option.wrong .cue').textContent(),'Sua resposta');
   assert(await page.locator('input[data-id="0"][value="2"]').isDisabled());
   await page.locator('input[data-id="1"][value="2"]').check();
   await verifyGutter(false);
   await capture('light.png');
   await page.locator('.theme-toggle').click();
   assert.equal(await page.locator('#app').getAttribute('data-dark'),'true');
   await verifyGutter(true);
   await capture('dark.png');
   await page.locator('.toggle').click();
   await page.mouse.move(1000,850);
   await page.locator('.toggle').evaluate(el=>el.blur());
   assert(await page.locator('.toggle .rail-logo').isVisible());
   assert(!(await page.locator('.nav .brand > .brand-logo').isVisible()));
   await capture('collapsed-dark.png');
   await page.locator('.toggle').hover();
   assert(await page.locator('.toggle .glyph').isVisible());
   await page.locator('.toggle').click();
   assert(await page.locator('.nav .brand-logo').isVisible());
   await page.setViewportSize({width:390,height:844});
   await page.locator('.theme-toggle').click();
   assert.equal(await page.locator('#app').getAttribute('data-dark'),'false');
   await verifyGutter(false,true);
   await capture('mobile.png');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
   await page.locator('.mobiletoggle').click();
   assert(await page.locator('.drawer').evaluate(el=>el.open));
   assert(await page.locator('.drawer .brand-logo').isVisible());
   await capture('drawer-light.png');
   await page.keyboard.press('Escape');
   assert(!(await page.locator('.drawer').evaluate(el=>el.open)));
   await page.locator('#fail').evaluate(el=>el.click());
   await page.locator('[data-answer="1"]').click();
   await page.locator('.result.error').waitFor();
   assert(await page.locator('input[data-id="1"][value="2"]').isChecked());
   await page.locator('[data-answer="1"]').click();
   await page.locator('.result.ok').waitFor();
   assert.deepEqual(errors,[]);
   writeFileSync(path.join(out,'manifest.json'),JSON.stringify({commit:process.env.GITHUB_SHA||null,sourceSha256:sha256,chromium:browser.version(),captures,checks:['incorrect and correct cue','locked answer','theme','mobile width','drawer and Escape','failure preserves choice','successful retry','no page errors','standalone logo in header and drawer','collapsed mark and contextual expand glyph','neutral number colors, typography and alignment in both themes and mobile','animated SVG gaze and blink at sampled times; reduced-motion disables all three animations'],limitations:'Exploratory sample only; no full accessibility or product acceptance.'},null,2)+'\n');
 } finally {await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
