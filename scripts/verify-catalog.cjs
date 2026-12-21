const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.CATALOG_BASE_URL || 'http://127.0.0.1:8765/';
const pages = ['index.html','brand/index.html','brand/worker-host/index.html','icons/hr/index.html','product-logos/index.html','footer/index.html'];
(async () => {
 const browser = await chromium.launch({headless:true,executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH,args:['--no-sandbox']});
 const context = await browser.newContext({permissions:['clipboard-read','clipboard-write']});
 const page = await context.newPage(); const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const width of [1440,768,375,320]) {
  await page.setViewportSize({width,height:900});
  for(const path of pages) {
   await page.goto(base+path); await page.waitForLoadState('networkidle');
   assert.equal(await page.locator('.top-nav a').count(),6,path);
   assert.equal(await page.locator('.top-nav a[aria-current="page"]').count(),1,path);
   assert.equal(await page.locator('h1').count(),1);
   assert.equal(await page.locator('main').count(),1);
   assert.equal(await page.locator('.site-footer').count(),1);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),`overflow ${width} ${path}`);
   assert.equal(await page.locator('.error-card').count(),0);
   for(const link of await page.locator('.top-nav a,.site-footer a').evaluateAll(as=>as.map(a=>a.href))) assert.equal((await context.request.get(link)).status(),200,link);
   if(path.includes('icons/hr')) assert.equal(await page.locator('.hr-card').count(),32);
   if(process.env.SCREENSHOT_DIR && (width===1440 || (width===375 && path.includes('icons/hr')))) await page.screenshot({path:process.env.SCREENSHOT_DIR+'/catalog-'+width+'-'+path.replaceAll('/','-')+'.png',fullPage:false});
  }
 }
 await page.goto(base+'icons/hr/');
 await page.waitForSelector('.hr-card');
 await page.selectOption('#style','');assert.equal(await page.locator('.hr-card').count(),96);
 await page.selectOption('#group','Worker');assert.equal(await page.locator('.hr-card').count(),24);
 await page.selectOption('#style','B');assert.equal(await page.locator('.hr-card').count(),8);
 await page.fill('#query','no-such-icon-zz');assert.equal(await page.locator('.hr-card').count(),0);
 await page.locator('.notice button').click();assert.equal(await page.locator('.hr-card').count(),32);
 await page.locator('.hr-card button').first().click();assert((await page.evaluate(()=>navigator.clipboard.readText())).startsWith('https://assets.dreamlabs.co.kr/icons/hr/'));
 const downloadEvent=page.waitForEvent('download');await page.locator('.hr-card a[download]').first().click();const download=await downloadEvent;assert(download.suggestedFilename().endsWith('.png'));
 await page.keyboard.press('Control+Home');await page.reload();await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').textContent(),'본문으로 건너뛰기');
 await page.route('**/icons/hr/v1.0.0/manifest.json',r=>r.fulfill({status:503,body:'unavailable'}));await page.reload();await page.waitForSelector('#cards button');assert((await page.locator('#status').textContent()).includes('불러오지 못했습니다'));await page.unrouteAll();
 const nojs = await browser.newContext({javaScriptEnabled:false});const plain=await nojs.newPage();for(const path of pages){await plain.goto(base+path);assert.equal(await plain.locator('.top-nav a').count(),6);}
 assert.deepEqual(errors,[]);
 console.log('PASS: 6 pages × 4 widths; navigation URLs, no overflow, HR filters/reset/empty/error/copy/download, keyboard skip link, JS-disabled menus.');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
