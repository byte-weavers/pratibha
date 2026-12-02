// Pure backend validation tests; Google account and APIs are not invoked.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync('scripts/website-form-backend.gs','utf8');
const schema=JSON.parse(fs.readFileSync('scripts/website-form-fields.json','utf8'));
const ctx=vm.createContext({Date,console});
vm.runInContext(code,ctx);
assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(WEBSITE_FORMS)',ctx)),schema);
const id='12345678-1234-4123-8123-123456789abc';
function payload(fields){
 const p={form_kind:'contact',reply_origin:'https://byte-weavers.github.io',request_id:id,consent:'yes',company_website:'',full_name:'CI fixture',email:'test@example.org',message:'Test only',...fields};
 return {parameter:p,parameters:Object.fromEntries(Object.entries(p).map(([k,v])=>[k,Array.isArray(v)?v:[v]])),postData:{length:1000}};
}
const validate=e=>ctx.validateWebsiteSubmission_(e);
assert.equal(validate(payload({})).kind,'contact');
assert.throws(()=>validate(payload({form_kind:'__proto__'})));
assert.throws(()=>validate(payload({reply_origin:'https://untrusted.example'})));
assert.throws(()=>validate(payload({consent:''})));
assert.throws(()=>validate(payload({email:'invalid'})));
assert.throws(()=>validate(payload({company_website:'spam'})));
assert.throws(()=>validate(payload({message:'a'.repeat(2001)})));
assert.throws(()=>validate(payload({sheet_id:'unauthorized'})));
assert.equal(ctx.safeCell_('=SUM(1,2)'),"'=SUM(1,2)");
assert.equal(ctx.safeCell_('+919426233488'),"'+919426233488");
const volunteer=payload({form_kind:'volunteer',qualification:'Graduate',phone:'9426233488',skills:'Teaching',days:['Monday','Wednesday']});
delete volunteer.parameter.email;delete volunteer.parameters.email;delete volunteer.parameter.message;delete volunteer.parameters.message;
assert.equal(validate(volunteer).values[5],'Monday, Wednesday');
volunteer.parameters.days=['Not a day'];assert.throws(()=>validate(volunteer));
console.log('PASS: native form/backend schema parity, routing allow-list, validation, consent, spam trap and formula protection');
