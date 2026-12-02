import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
const root = process.env.PREVIEW_URL || 'http://127.0.0.1:8876';
const output = process.env.REVIEW_OUTPUT || 'build/browser';
await mkdir(output, {recursive:true});
const browser = await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH}: {})});
try {
 for (const [locale,path] of [['en','/en/'],['zh','/'],['zh-Hant','/zh-Hant/']]) {
  for (const width of [1440,390]) {
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce',locale:locale==='zh'?'zh-CN':locale==='zh-Hant'?'zh-TW':'en-US'});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   const response=await page.goto(root+path,{waitUntil:'networkidle'});
   if (!response.ok()) throw new Error('Page request failed: '+response.status());
   if (await page.locator('html').getAttribute('lang') !== (locale==='zh'?'zh-Hans':locale)) throw new Error('Wrong document language');
   await page.screenshot({path:`${output}/home-${locale}-${width}.png`});
   await page.locator('#intelligence').scrollIntoViewIfNeeded();
   await page.locator('.memory-source summary').click();
   await page.locator('[data-memory-next]').click();
   await page.locator('[data-memory-confirm]').click();
   if (!(await page.locator('[data-memory-status]').innerText()).length) throw new Error('Missing confirmation');
   if (await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) throw new Error(`${locale}/${width}: overflow`);
   await page.locator('#intelligence').screenshot({path:`${output}/site-${locale}-${width}.png`});
   await page.locator('#pricing').screenshot({path:`${output}/price-${locale}-${width}.png`});
   await page.locator('a[href="#privacy-policy"]:visible').first().click();
   if (!(await page.locator('dialog[open]').count())) throw new Error('Privacy dialog did not open');
   await page.keyboard.press('Escape');
   if (await page.locator('dialog[open]').count()) throw new Error('Privacy dialog did not close');
   if(errors.length) throw new Error(errors.join('\n'));
   console.log(`PASS ${locale} ${width}: demo, confirmation, privacy dialog, layout`);
   await page.close();
  }
 }
 for (const path of ['/en/','/','/zh-Hant/']) {
  const page=await browser.newPage({viewport:{width:320,height:800},javaScriptEnabled:false,locale:path==='/'?'zh-CN':path.includes('Hant')?'zh-TW':'en-US'});
  await page.goto(root+path+'#privacy-policy');
  if (!(await page.locator('#privacy-policy').isVisible())) throw new Error('No-JS privacy unavailable');
  if (await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) throw new Error('320px no-JS overflow');
  if (!(await page.locator('#pricing').innerText()).includes('$9.90')) throw new Error('No-JS price unavailable');
  await page.close();
 }
 console.log('PASS all locales: 320px, no-JS privacy and pricing');
} finally { await browser.close(); }
