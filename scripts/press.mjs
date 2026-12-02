import { chromium } from 'playwright';
import { readFile, mkdir } from 'node:fs/promises';
import { Converter } from 'opencc-js';
const output=process.env.PRESS_OUTPUT||'build/press';
await mkdir(output,{recursive:true});
const mark=await readFile('public/mark.svg','utf8');
const font=await readFile('public/fonts/inter-latin-wght.woff2');
const convert=Converter({from:'cn',to:'twp'});
const copy={
 en:{title:'Remember what mattered.<br>Keep the original.',body:'Voice memory on Apple Watch.<br>Apple Intelligence on your iPhone.',steps:['Record','Understand','Follow through'],footer:'$9.90 planned US launch price · Pay once',status:'App Store release in preparation'},
 zh:{title:'记住重要的事。<br>也留住当时的话。',body:'Apple Watch 录音。<br>iPhone 上的 Apple 智能帮你整理。',steps:['记录','理解','行动'],footer:'美国区计划首发价 $9.90 · 一次买断',status:'正在准备 App Store 上架'}
};
copy['zh-Hant']=JSON.parse(convert(JSON.stringify(copy.zh)));
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
try{
 for(const [locale,c] of Object.entries(copy)) for(const [width,height] of [[1200,630],[1080,1350]]){
  const portrait=height>width;
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
  await page.setContent(`<!doctype html><html lang="${locale==='zh'?'zh-Hans':locale}"><meta charset="utf-8"><style>
  @font-face{font-family:Inter;src:url(data:font/woff2;base64,${font.toString('base64')})}*{box-sizing:border-box}body{margin:0;background:#f1eee9;color:#1b2b2c;font-family:Inter,system-ui,sans-serif}main{padding:${portrait?'85px':'56px 70px'};height:${height}px;position:relative;overflow:hidden}.brand{display:flex;align-items:center;gap:14px;font-size:35px;letter-spacing:-2px}.brand svg{width:65px;height:65px}h1{font-size:${portrait?'78':'62'}px;line-height:1.15;letter-spacing:-3px;margin:${portrait?'85px':'38px'} 0 22px;font-weight:550}.body{font-size:${portrait?'30':'24'}px;line-height:1.6;color:#647369}.steps{display:flex;gap:${portrait?'25':'18'}px;margin-top:${portrait?'90':'28'}px}.steps span{padding:17px 25px;border:1px solid #bcc8b4;border-radius:40px;background:#e5eadf;font-size:20px}.footer{position:absolute;bottom:${portrait?'90':'45'}px;font-size:18px;color:#596858;line-height:1.8}.site{position:absolute;right:70px;top:73px;font-size:20px;color:#647369}.art{position:absolute;right:-170px;bottom:60px;opacity:.055;transform:rotate(-16deg)}.art svg{width:650px;height:650px}</style><main><div class="art">${mark}</div><div class="brand">${mark}<span>phemo</span></div><div class="site">phemo.app</div><h1>${c.title}</h1><div class="body">${c.body}</div><div class="steps">${c.steps.map((x,i)=>`<span>0${i+1} / ${x}</span>`).join('')}</div><div class="footer">${c.footer}<br>${c.status}</div></main></html>`);
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:`${output}/phemo-${locale}-${width}x${height}.png`});
  await page.close();
 }
}finally{await browser.close()}
console.log('Rendered six localized promotional graphics; no app UI screenshots were synthesized.');
