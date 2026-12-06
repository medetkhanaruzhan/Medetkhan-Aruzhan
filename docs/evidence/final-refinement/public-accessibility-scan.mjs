// Run from frontend with axe-core installed in a temporary QA tools directory.
// Set AXE_SCRIPT to its axe.min.js; this is not a production dependency.
import {createRequire} from 'node:module';
const require=createRequire(process.cwd()+'/package.json');
const {chromium}=require('@playwright/test');
import {writeFileSync} from 'node:fs';
const browser=await chromium.launch({channel:'chrome'});const page=await browser.newPage({viewport:{width:1440,height:1000}});const results=[];await page.emulateMedia({reducedMotion:'reduce'});
for(const locale of ['en','kk','ru','nl']) for(const theme of ['light','dark']) {
 await page.goto('http://127.0.0.1:5173/'+locale);await page.locator('h1').waitFor();await page.evaluate(theme=>localStorage.setItem('portfolio-theme',theme),theme);
 for(const route of ['', '/about','/education','/projects','/projects/scrawl','/skills','/university-life','/future-plans','/contact','/privacy','/unknown-page']) {
  await page.goto('http://127.0.0.1:5173/'+locale+route);await page.locator('h1').waitFor();await page.evaluate(()=>document.fonts.ready);
  await page.addScriptTag({path:process.env.AXE_SCRIPT});
  const data=await page.evaluate(async()=>await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}}));
  results.push({locale,theme,route,violations:data.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:data.incomplete.map(v=>v.id)});
 }
}
writeFileSync(process.env.AXE_OUTPUT || '/tmp/portfolio-public-axe-results.json',JSON.stringify(results,null,2));console.log(JSON.stringify({surfaces:results.length,violations:results.filter(r=>r.violations.length).map(r=>({locale:r.locale,theme:r.theme,route:r.route,violations:r.violations.map(v=>({id:v.id,nodes:v.nodes}))}))}));await browser.close();
