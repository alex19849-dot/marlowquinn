const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const ts=require('typescript');const path=require('node:path');
function load(file,mocks={}){const module={exports:{}};vm.runInNewContext(ts.transpileModule(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{module,exports:module.exports,Response,process,require:n=>{if(n in mocks)return mocks[n];throw Error(n);}});return module.exports;}
test('Google feed covers all products and sizes in GBP, with unique IDs, no made-up GTINs and server availability',async()=>{
 const shop=load('src/lib/shop.ts');
 const {GET}=load('src/app/shop/google-products.xml/route.ts',{'@/lib/shop':{...shop,checkoutReady:slug=>slug!==shop.ORD_MUG_PRODUCT.slug}});
 const response=await GET();const xml=await response.text();
 assert.match(response.headers.get('Content-Type'),/application\/xml/);
 const items=[...xml.matchAll(/<item>(.*?)<\/item>/g)].map(m=>m[1]);
 assert.equal(items.length,shop.SHOP_PRODUCTS.reduce((n,p)=>n+(shop.productSizes(p.slug).length||1),0));
 const ids=items.map(i=>i.match(/<g:id>(.*?)<\/g:id>/)[1]);assert.equal(new Set(ids).size,ids.length);
 for(const p of shop.SHOP_PRODUCTS){const group=items.filter(i=>(shop.productSizes(p.slug).length ? shop.productSizes(p.slug).map(size=>p.slug+'-'+size) : [p.slug]).includes(i.match(/<g:id>(.*?)<\/g:id>/)[1]));assert.equal(group.length,shop.productSizes(p.slug).length||1);for(const item of group){assert.ok(item.includes('<g:price>'+(p.pricePence/100).toFixed(2)+' GBP</g:price>'));assert.match(item,/<g:availability>(in_stock|out_of_stock)<\/g:availability>/);assert.match(item,/<g:shipping><g:country>GB<\/g:country><g:price>0.00 GBP/);assert.doesNotMatch(item,/<g:gtin>/);}}
 assert.match(items.find(i=>i.includes(shop.ORD_MUG_PRODUCT.slug)),/<g:availability>out_of_stock/);
 assert.match(items.find(i=>i.includes(shop.MUG_PRODUCT.slug)),/sweet-romance-mug-model.webp/);
});
