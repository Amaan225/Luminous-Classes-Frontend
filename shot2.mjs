import { chromium } from 'playwright';
const url='http://127.0.0.1:5173/learn/dashboard-preview';
const b=await chromium.launch();
async function shot(p,name){await p.screenshot({path:`/downloads/${name}.png`});console.log(name);}
// mobile light, closed
let p=await b.newPage({viewport:{width:390,height:844}});
await p.goto(url,{waitUntil:'load'});
await p.waitForTimeout(1500);
await shot(p,'dash-390-closed');
// open one section
const head=p.locator('.ld-fold-head').nth(1);
await head.click();
await p.waitForTimeout(600);
await p.locator('.ld-fold').nth(1).scrollIntoViewIfNeeded();
await p.waitForTimeout(300);
await shot(p,'dash-390-one-open');
// sticky header check: scroll far down
await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
await p.waitForTimeout(500);
const headerTop=await p.evaluate(()=>document.querySelector('.learn-header').getBoundingClientRect().top);
console.log('sticky header top after scroll:',headerTop);
await shot(p,'dash-390-scrolled');
await p.close();
// desktop light
p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto(url,{waitUntil:'load'});
await p.waitForTimeout(1200);
await p.locator('.ld-fold-head').nth(1).click();
await p.waitForTimeout(500);
await shot(p,'dash-1440-open');
await p.close();
// dark theme 390
p=await b.newPage({viewport:{width:390,height:844},colorScheme:'dark'});
await p.goto(url,{waitUntil:'load'});
await p.waitForTimeout(1200);
await p.evaluate(()=>{try{localStorage.setItem('t49-tutor-appearance','dark')}catch{}});
await p.reload({waitUntil:'load'});
await p.waitForTimeout(1200);
await shot(p,'dash-390-dark');
await p.close();
await b.close();
