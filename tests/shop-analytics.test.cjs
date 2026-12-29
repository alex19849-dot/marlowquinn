const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

function loadEvents(choice) {
  const module = { exports: {} };
  const values = new Map([['marlow-analytics-v1', choice]]);
  const calls = [];
  const loc = 'https://www.marlowquinn.com/shop/thank-you?session_id=cs_live_SYNTHETIC';
  const window = {mqAnalyticsReady: true, location: { href: loc }, gtag: (...args) => calls.push(args)};
  const localStorage = {getItem: k => values.get(k), setItem: (k,v) => values.set(k,v)};
  const document = {referrer:loc};
  const product = {slug:'plot-thickened-shirt', name:'The Plot Thickened', kind:'shirt',pricePence:2499};
  const js = ts.transpileModule(fs.readFileSync('src/components/ShopEvents.tsx','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText;
  vm.runInNewContext(js,{module,exports:module.exports,URL,window,document,localStorage,
    require: name => name === '@/lib/shop' ? {getToteProduct:()=>product} : {}});
  return {...module.exports,calls,values,window};
}
test('shop analytics only emits after consent and readiness', () => {
  const e=loadEvents('decline');
  assert.equal(e.trackShop('add_to_cart',[]), false);
  assert.equal(e.calls.length,0);
  e.values.set('marlow-analytics-v1','allow');
  e.window.mqAnalyticsReady=false;
  assert.equal(e.trackShop('add_to_cart',[]),false);
  e.window.mqAnalyticsReady=true;
  assert.equal(e.trackShop('add_to_cart',[{slug:'plot-thickened-shirt',colour:'black',size:'M',quantity:2}]),true);
  assert.equal(e.calls[0][2].value,49.98);
});
test('purchase is deduplicated and receipt URL/referrer are clean', () => {
  const e=loadEvents('allow');
  const rows=[{slug:'plot-thickened-shirt',colour:'black',size:'M',quantity:1}];
  const receipt={transaction_id:'hashed-receipt-id',value:24.99,shipping:0};
  assert.equal(e.trackShop('purchase',rows,receipt),true);
  assert.equal(e.trackShop('purchase',rows,receipt),true);
  assert.equal(e.calls.length,1);
  assert.equal(e.calls[0][2].page_location,'https://www.marlowquinn.com/shop/thank-you');
  assert.equal(e.calls[0][2].page_referrer,'https://www.marlowquinn.com/shop/thank-you');
  assert.doesNotMatch(JSON.stringify(e.calls),/cs_live_|session_id/);
  assert.equal(e.cleanAnalyticsUrl('https://www.marlowquinn.com/shop?size=M'),'https://www.marlowquinn.com/shop?size=M');
});
