const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert'),{pathToFileURL}=require('url')

async function run(){
const browser=await chromium.launch(process.env.CHROME ? {channel:'chrome'} : {})
try{
const uri=pathToFileURL(path.resolve(__dirname,'demo.html')).href
const page=await browser.newPage({viewport:{width:1280,height:850}}),errors=[]
page.setDefaultTimeout(18000)
page.on('pageerror',e=>errors.push(e.message))
const click=text=>page.getByRole('button',{name:text,exact:true}).first().click()
const has=async t=>assert((await page.locator('body').innerText()).includes(t),'Missing '+t)

const width=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'horizontal overflow')

await page.goto(uri);await page.locator('main').waitFor()
await click('Load example expenses')
await width()
await page.getByLabel('Expense',{exact:true}).fill('Tea');await page.getByLabel('Amount').fill('1.25');await click('Add expense');await has('Tea');await click('Delete');assert(!(await page.locator('body').innerText()).includes('Tea'))

await page.reload()
await page.setViewportSize({width:390,height:844})
await page.locator('main').waitFor()
await width()
assert.deepEqual(errors,[])
console.log('Browser checks passed')
}finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
