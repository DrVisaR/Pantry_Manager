// Version 3: each person uses their own AI key: Gemini (Google), ChatGPT (OpenAI) or Claude (Anthropic).
// This file holds all code that touches a key.
//
// Rules for the keys:
// - A key stays in this browser. The app never writes it to the Google Sheet, to a backup file or to a web address.
// - By default the browser forgets a key when the person closes the tab.
// - The app sends a key only to the company that made it, in a request header.
{
const TIMEOUT=window.PANTRY_AI_TIMEOUT||150000,WAIT=window.PANTRY_AI_WAIT===undefined?2500:window.PANTRY_AI_WAIT;
const store=k=>{try{return window[k]}catch(e){return null}};
const get=(where,k)=>{try{return store(where).getItem(k)}catch(e){return null}};
const put=(where,k,v)=>{try{v===null?store(where).removeItem(k):store(where).setItem(k,v);return true}catch(e){return false}};
const err=(code,x)=>Object.assign(new Error(code),{code},x);
// A schema for OpenAI and Anthropic: each object lists all its fields and allows no other fields.
const strict=s=>{if(Array.isArray(s))return s.map(strict);if(!s||typeof s!=='object')return s;const o={};for(const k in s)o[k]=k==='properties'?Object.fromEntries(Object.entries(s[k]).map(([n,v])=>[n,strict(v)])):strict(s[k]);if(s.type==='object'){o.additionalProperties=false;o.required=Object.keys(s.properties)}return o};

// ====== the three services ======
// Models and prices (US dollars for 1 million tokens in / out) come from the maker's own pages on Dec 26 2026.
// The first model is the standard. If the maker no longer offers a model, the app uses the next one in the list.
const S={
gemini:{name:'Gemini',maker:'Google',site:'Google AI Studio',keyUrl:'https://aistudio.google.com/apikey',sub:'Free key possible',looks:k=>/^(AIza|AQ\.)/.test(k),
 models:[['gemini-3.5-flash-lite','3.5 Flash-Lite','fast, free tier, or $0.30 / $2.50'],['gemini-3.8-flash','3.8 Flash','stronger, free tier, or $1.50 / $7.50 from January 2027'],['gemini-3.6-flash','3.6 Flash','free tier, or $1.50 / $7.50 from January 2027']],
 url:m=>'https://generativelanguage.googleapis.com/v1beta/models/'+m+':generateContent',headers:k=>({'x-goog-api-key':k}),
 // store:false asks Google not to keep the request in the log of the person's project.
 body:(m,{text,image,schema})=>({contents:[{role:'user',parts:[...(image?[{inlineData:image}]:[]),{text}]}],...(schema?{generationConfig:{responseFormat:{text:{mimeType:'APPLICATION_JSON',schema}}}}:{}),store:false}),
 answer(j){const c=(j.candidates||[])[0];if(!c)throw err((j.promptFeedback||{}).blockReason?'BLOCKED':'BAD_ANSWER',{retryNext:true});
  if(c.finishReason==='MAX_TOKENS')throw err('TOO_LONG',{retryNext:true});if(c.finishReason&&!['STOP','FINISH_REASON_UNSPECIFIED'].includes(c.finishReason))throw err('BLOCKED',{retryNext:true});
  return((c.content||{}).parts||[]).filter(p=>!p.thought&&typeof p.text==='string').map(p=>p.text).join('')},
 failure(status,j){const e=j&&(Array.isArray(j)?j[0]:j).error||{};const m=String(e.message||''),d=Array.isArray(e.details)?e.details:[];const reason=(d.find(x=>x&&x.reason)||{}).reason||'';
  if(reason==='API_KEY_INVALID'||/api key not valid|api key expired/i.test(m))return err('KEY_WRONG');if(/leaked/i.test(m))return err('KEY_LEAKED');
  if(/REFERRER_BLOCKED/.test(reason)||/referer|referrer/i.test(m))return err('KEY_SITE');if(status===401)return err('KEY_WRONG');if(status===402)return err('CREDIT');
  if(status===403)return err(/SERVICE_DISABLED/.test(reason)?'API_OFF':'KEY_REFUSED');if(status===404)return err('NO_MODEL');
  if(status===429){const q=JSON.stringify(d);const wait=Math.ceil(parseFloat((d.find(x=>x&&x.retryDelay)||{}).retryDelay))||0;return/credit|prepa/i.test(m)?err('CREDIT'):err(/PerDay/i.test(q)?'LIMIT_DAY':'LIMIT_MINUTE',{wait})}
  if(status>=500)return err('BUSY');if(/location|region|country/i.test(m))return err('REGION');return err('REFUSED',{detail:m})},
 steps:`<li>Open <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">aistudio.google.com/apikey</a> and sign in with your Google account.</li>
 <li>Read Google's terms. If you agree, accept them.</li><li>Tap <b>Create API key</b>. Use a new project for this app only. For a free key, do not add billing.</li>`,
 facts:`<li><b>Cost:</b> a key in a project with no billing cannot cost you money. It has a daily limit.</li>
 <li><b>Privacy:</b> with a free key, Google can use what you send to improve its products, and people at Google can read it. Google says not to send private data. With a paid key, Google does not use it for that.</li>
 <li><b>Google's rules:</b> you must be 18 or older. Google's terms say that the service is for professional or business use, not for consumer use. In the EU, the UK and Switzerland, apps can offer this only with a paid key.</li>`},
openai:{name:'ChatGPT',maker:'OpenAI',site:'the OpenAI Platform',keyUrl:'https://platform.openai.com/api-keys',sub:'Pay for use',looks:k=>/^sk-(?!ant-)/.test(k),
 models:[['gpt-6.2-sol','GPT-6.2 Sol','for everyday work, $2 / $10'],['gpt-6.1-terra','GPT-6.1 Terra','good with pictures, $1 / $5'],['gpt-6-luna','GPT-6 Luna','lowest price, $0.10 / $0.50'],['gpt-6.3-astra','GPT-6.3 Astra','strongest, $8 / $40']],
 url:()=>'https://api.openai.com/v1/responses',headers:k=>({Authorization:'Bearer '+k}),
 // store:false: OpenAI does not keep the answer for later use.
 body:(m,{text,image,schema,small})=>({model:m,store:false,max_output_tokens:small?200:16000,input:[{role:'user',content:[...(image?[{type:'input_image',image_url:'data:'+image.mimeType+';base64,'+image.data,detail:'high'}]:[]),{type:'input_text',text}]}],
  ...(schema?{text:{format:{type:'json_schema',name:'pantry_answer',schema:strict(schema),strict:true}}}:{})}),
 answer(j){const parts=(j.output||[]).filter(x=>x&&x.type==='message').flatMap(x=>x.content||[]);if(parts.some(p=>p.type==='refusal'))throw err('BLOCKED',{retryNext:true});
  if(j.status==='incomplete')throw err((j.incomplete_details||{}).reason==='content_filter'?'BLOCKED':'TOO_LONG',{retryNext:true});if(j.status&&j.status!=='completed')throw err('BUSY');
  return parts.filter(p=>p.type==='output_text').map(p=>p.text).join('')},
 failure(status,j,wait){const e=j&&j.error||{},c=String(e.code||''),t=String(e.type||''),m=String(e.message||'');
  if(/missing scopes|insufficient permissions/i.test(m))return err('KEY_REFUSED');if(status===401)return err('KEY_WRONG');
  if(status===403)return err(/country|region|territory/i.test(c+m)?'REGION':'KEY_REFUSED');if(status===404||c==='model_not_found')return err('NO_MODEL');
  if(status===402||/insufficient_quota|credit_balance|billing/i.test(c+' '+t))return err('CREDIT');if(/spend_limit|usage_limit/i.test(c))return err('SPEND');
  if(status===429)return err('LIMIT_MINUTE',{wait});if(status>=500)return err('BUSY');return err('REFUSED',{detail:m})},
 steps:`<li>Open <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer">platform.openai.com/api-keys</a> and sign in. This is not the ChatGPT app, but the same account can work.</li>
 <li>Add credit on the Billing page, and set a low monthly limit. A ChatGPT subscription does not pay for a key.</li><li>Tap <b>Create new secret key</b>. Use a new project for this app only.</li>`,
 facts:`<li><b>Cost:</b> each use costs a small amount from your credit. It depends on the model that you choose. OpenAI shows the real cost on its Usage page.</li>
 <li><b>Privacy:</b> OpenAI does not use what you send with a key to train its models, unless you agree to that. It can keep the data for up to 30 days to find abuse.</li>
 <li><b>OpenAI's rules:</b> a person under 18 may use it only if a parent or guardian agrees. OpenAI advises against keys in web pages, because a person who can use your browser can read the key.</li>`},
claude:{name:'Claude',maker:'Anthropic',site:'the Claude Platform',keyUrl:'https://platform.claude.com/settings/keys',sub:'Pay for use',looks:k=>/^sk-ant-/.test(k),
 models:[['claude-opus-5-6','Claude Opus 5.6','strongest here, $4 / $20'],['claude-sonnet-5-6','Claude Sonnet 5.6','half the price, $2 / $10'],['claude-haiku-5-5','Claude Haiku 5.5','lowest price, $0.10 / $0.50']],
 url:()=>'https://api.anthropic.com/v1/messages',
 // Anthropic lets a web page connect only with the "direct browser access" line. "fallbacks": if a safety check stops a request by mistake, a second Claude model answers.
 headers:(k,m)=>({'x-api-key':k,'anthropic-version':'2026-10-21','anthropic-dangerous-direct-browser-access':'true',...(/haiku/.test(m)?{}:{'anthropic-beta':'server-side-fallback-2026-07-01'})}),
 body:(m,{text,image,schema,task,small})=>({model:m,max_tokens:small?200:16000,...(/haiku/.test(m)?{}:{fallbacks:'default'}),output_config:{effort:small||task==='receipt'?'low':'medium',...(schema?{format:{type:'json_schema',schema:strict(schema)}}:{})},
  messages:[{role:'user',content:[...(image?[{type:'image',source:{type:'base64',media_type:image.mimeType,data:image.data}}]:[]),{type:'text',text}]}]}),
 answer(j){const r=j.stop_reason;if(r==='refusal')throw err('BLOCKED',{retryNext:true});if(r==='max_tokens'||r==='model_context_window_exceeded')throw err('TOO_LONG',{retryNext:true});if(r==='schema_enforcement_failed')throw err('BAD_ANSWER',{retryNext:true});
  const t=(j.content||[]).filter(p=>p&&p.type==='text');return t.length?t[t.length-1].text:''},
 failure(status,j,wait){const e=j&&j.error||{},t=String(e.type||''),m=String(e.message||'');
  if(status===401||t==='authentication_error')return err('KEY_WRONG');if(status===402||t==='billing_error'||/credit balance/i.test(m))return err('CREDIT');
  if(status===403||t==='permission_error')return err('KEY_REFUSED');if(status===404||t==='not_found_error')return err('NO_MODEL');
  if(status===429)return/spend|monthly/i.test(m)?err('SPEND'):err('LIMIT_MINUTE',{wait});if(status===413)return err('TOO_BIG');if(status>=500)return err('BUSY');return err('REFUSED',{detail:m})},
 steps:`<li>Open <a href="https://platform.claude.com/settings/keys" target="_blank" rel="noopener noreferrer">platform.claude.com/settings/keys</a> and sign in. This is not the Claude app, but the same email address can work.</li>
 <li>Add credit on the Billing page, and set a low monthly limit. A Claude subscription does not pay for a key.</li><li>Tap <b>Create key</b>. Use it for this app only.</li>`,
 facts:`<li><b>Cost:</b> each use costs a small amount from your credit. It depends on the model that you choose. Anthropic shows the real cost on its Usage page.</li>
 <li><b>Privacy:</b> Anthropic does not use what you send with a key to train its models, unless you agree to that. For Opus and Sonnet it keeps the data for 30 days.</li>
 <li><b>Anthropic's rules:</b> read the terms when you make the account. Anthropic warns about keys in web pages, because a person who can use your browser can read the key.</li>`}
};
const IDS=Object.keys(S);

// ====== where the keys are ======
let A=null,testing=false,formMsg='',mem={};
{const old=get('localStorage','pp-ai-key')||get('sessionStorage','pp-ai-key');if(old){const w=get('localStorage','pp-ai-key')?'localStorage':'sessionStorage';put(w,'pp-ai-key:gemini',old);for(const x of['localStorage','sessionStorage']){put(x,'pp-ai-key',null);put(x,'pp-ai-model',null)}}} // the first version 3 had only a Google key
const K=id=>'pp-ai-key:'+id;
const key=id=>mem[id]||get('sessionStorage',K(id))||get('localStorage',K(id))||'';
const kept=id=>!!get('localStorage',K(id));
const cur=()=>{const x=get('localStorage','pp-ai-service');return IDS.includes(x)?x:IDS.find(key)||'gemini'};
const model=id=>{const m=get('localStorage','pp-ai-model:'+id);return S[id].models.some(x=>x[0]===m)?m:S[id].models[0][0]};
function saveKey(id,k,keep){mem[id]=k;put('sessionStorage',K(id),keep?null:k);put('localStorage',K(id),keep?k:null)}
function removeKey(id){delete mem[id];for(const w of ['sessionStorage','localStorage'])put(w,K(id),null)}

// ====== one request ======
async function call(id,m,req,k){const s=S[id],ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),TIMEOUT);
 try{let r;try{r=await fetch(s.url(m),{method:'POST',headers:{'Content-Type':'application/json',...s.headers(k,m)},body:JSON.stringify(s.body(m,req)),signal:ctl.signal,cache:'no-store',credentials:'omit'})}
  catch(e){throw err(ctl.signal.aborted?'TIMEOUT':'OFFLINE')}
  let j=null;try{j=await r.json()}catch(e){if(ctl.signal.aborted)throw err('TIMEOUT')}
  if(!r.ok){let w=0;try{w=Math.ceil(Number(r.headers.get('retry-after')))||0}catch(e){}throw s.failure(r.status,j,w)}if(!j)throw err('BAD_ANSWER',{retryNext:true});return j}
 finally{clearTimeout(t)}}
// Uses the model that the person chose. Goes to the next model only if the maker does not offer that one.
async function run(id,req,k){const first=model(id);const list=[first].concat(S[id].models.map(x=>x[0]).filter(x=>x!==first));let last;
 for(const m of list)for(let n=0;n<2;n++){try{return await call(id,m,req,k)}
  catch(e){last=e;if(e.code==='BUSY'&&n===0){await new Promise(r=>setTimeout(r,WAIT));continue}if(e.code!=='NO_MODEL')throw e;break}}
 throw last}
async function ask(req){const id=cur(),k=key(id);if(!k)throw err('NO_KEY');const t=S[id].answer(await run(id,req,k)).trim().replace(/^```(?:json)?\s*|\s*```$/g,'');
 try{return JSON.parse(t)}catch(e){throw err('BAD_ANSWER',{retryNext:true})}}

// ====== messages: the real reason, in plain words ======
const TEXT={
 NO_KEY:s=>'There is no '+s.name+' key on this device.',
 KEY_WRONG:s=>s.maker+' did not accept your key. Copy the full key again, or make a new key.',
 KEY_LEAKED:s=>s.maker+' blocked your key because it was seen in public. Delete it and make a new key.',
 KEY_SITE:s=>'Your key is locked to a different web address. Correct the website list of the key in Google Cloud.',
 KEY_REFUSED:s=>s.maker+' did not let this key use '+s.name+'. Check the permissions of the key, or make a new key.',
 API_OFF:s=>'The Gemini API is off in the Google project of this key. Make a new key in Google AI Studio.',
 CREDIT:s=>'Your '+s.maker+' account has no credit left for this key. Add credit on the Billing page of '+s.site+'.',
 SPEND:s=>'The key reached a spending limit of your '+s.maker+' account. Change the limit there, or wait until it starts again.',
 LIMIT_DAY:s=>'You used all free AI requests for today. They start again at midnight Pacific time.',
 NO_MODEL:s=>s.maker+' does not offer the AI models of this app to your key. The app can need an update.',
 REGION:s=>s.maker+' does not offer this service in your location.',
 BUSY:s=>s.name+' is busy now. Try again in a few minutes.',
 TIMEOUT:s=>s.name+' did not answer in time. Try again.',
 OFFLINE:s=>'The app could not connect to '+s.name+'. Check your internet connection. An ad blocker can also stop it.',
 BLOCKED:s=>s.name+' did not want to answer that request.',
 TOO_LONG:s=>'The answer was too long for '+s.name+'. For a receipt, use a photo of a part of it.',
 TOO_BIG:s=>'The photo is too large for '+s.name+'.',
 REFUSED:s=>s.name+' did not accept the request.'};
function explain(e,id){const s=S[id||cur()],c=e&&e.code;if(c==='LIMIT_MINUTE')return'You reached the '+s.maker+' limit for now. Wait '+(e.wait>1&&e.wait<600?e.wait+' seconds':'a minute')+' and try again.';
 let t=TEXT[c]?TEXT[c](s):s.name+' did not work this time.';if(c==='REFUSED'&&e.detail)t+=' It said: "'+String(e.detail).replace(/\s+/g,' ').slice(0,160)+'"';return t}

// ====== the "AI service" page in Settings ======
async function save(id){if(testing)return;const {$}=A,s=S[id],k=$('#aiKey').value.trim(),keep=$('#aiKeep').checked;
 if(!/^[\x21-\x7e]{20,300}$/.test(k)){formMsg='That does not look like a full key. Copy it again from '+s.site+'. It has no spaces.';show();return}
 // The app does not send a key of one company to a different company.
 const other=IDS.find(x=>x!==id&&S[x].looks(k));if(other&&!s.looks(k)){formMsg='This looks like a '+S[other].name+' key. Choose '+S[other].name+' above, then paste it there. The app did not send it.';show(k);return}
 testing=true;$('#aiSave').disabled=true;$('#aiSave').textContent='Testing the key…';$('#aiFormMsg').textContent='';
 try{await run(id,{text:'Answer with the word OK.',small:true},k);saveKey(id,k,keep);formMsg='';A.toast('The '+s.name+' key works')}
 catch(e){if(['LIMIT_DAY','LIMIT_MINUTE','BUSY','CREDIT','SPEND'].includes(e.code)){saveKey(id,k,keep);formMsg='The app saved the key, but it cannot use it yet. '+explain(e,id)}
  else formMsg='The app did not save the key. '+explain(e,id)}
 testing=false;A.render();show(k)}
async function again(b){const id=cur();b.disabled=true;b.textContent='Testing…';try{await run(id,{text:'Answer with the word OK.',small:true},key(id));formMsg='The key works.'}catch(e){formMsg=explain(e,id)}show()}
function show(typed){const el=A.$('#aiKeyPage');if(!el)return;page(el.parentNode);const i=A.$('#aiKey');if(i&&typed)i.value=typed}
function page(el){const {esc}=A,id=cur(),s=S[id],k=key(id);
 let h=`<div id="aiKeyPage"><h3>Your AI service</h3><p class="small">An AI service reads your receipt photos, makes recipes from your pantry, and writes a plan in the Nutritionist tab. Choose one and add your own key. All other parts of the app work without it.</p>
 <div class="svc" role="group" aria-label="AI service">${IDS.map(x=>`<button data-act="aiPick" data-v="${x}" aria-pressed="${x===id}">${S[x].name}<small>${key(x)?'Key added':S[x].sub}</small></button>`).join('')}</div>`;
 if(k)h+=`<p><span class="live">${s.name} key added</span> <span class="small muted">It ends with <b>${esc(k.slice(-4))}</b>.</span></p>
  <p class="small">${kept(id)?'This browser keeps the key until you remove it.':'The browser forgets the key when you close this tab.'} The key is only on this device. It is not in a backup or in the Google Sheet.</p>
  <div class="row"><button class="btn alt" data-act="aiTest">Test the key</button><button class="btn alt" data-act="aiRemove">Remove the key</button></div>`;
 else h+=`<details class="small" open><summary>How to get a ${s.name} key</summary><ol class="small" style="padding-left:18px">${s.steps}<li>Copy the key. Come back here, paste it, and tap <b>Test and save</b>.</li></ol></details>
  <form id="aiForm" class="grid" style="max-width:460px" autocomplete="off"><label class="f">${s.name} key<input type="password" id="aiKey" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Paste your key" style="background:var(--chip);border:1px solid var(--line);border-radius:12px;padding:10px 12px;min-height:44px;font-size:16px;width:100%"></label>
  <label class="row small" style="flex-wrap:nowrap"><input type="checkbox" id="aiKeep" style="width:22px;height:22px;flex:none"> Keep the key on this device. If you do not tick this, you paste it again after you close the tab.</label>
  <button class="btn hot" type="submit" id="aiSave">Test and save</button></form>`;
 h+=`<p class="miss" id="aiFormMsg" role="status">${esc(formMsg)}</p>
 <label class="f" style="max-width:460px">Model (price in US dollars for 1 million tokens, in / out)<select id="aiModel">${s.models.map(([m,l,n])=>`<option value="${m}" ${m===model(id)?'selected':''}>${esc(l)}: ${esc(n)}</option>`).join('')}</select></label>
 <h3 style="margin-top:16px">What the app sends to ${s.name}</h3><ul class="small" style="padding-left:18px">
 <li><b>Receipts:</b> your receipt photo. It shows all that is on the paper, so cover names, member numbers and card digits first.</li>
 <li><b>Recipes:</b> your pantry items, foods to avoid, diets, what you typed, and the ages, goals and daily targets of the persons who eat.</li>
 <li><b>Nutritionist plan:</b> the same, plus what you bought, used and cooked in the last 4 weeks.</li>
 <li>It sends "Person 1" in place of a name. It does not send your email address or your sheet. Do not type private medical details in a goal.</li></ul>
 <h3 style="margin-top:16px">Before you add a key</h3><ul class="small" style="padding-left:18px"><li><b>A key is like a password.</b> Do not send it to anyone, and do not type it on a device that is not yours.</li>${s.facts}
 <li><b>If someone sees your key:</b> delete it on <a href="${s.keyUrl}" target="_blank" rel="noopener noreferrer">the key page of ${s.maker}</a> and make a new one. Then the old key stops.</li></ul></div>`;
 el.innerHTML=h;const f=A.$('#aiForm');if(f)f.addEventListener('submit',e=>{e.preventDefault();save(id)});
 A.$('#aiModel').addEventListener('change',e=>put('localStorage','pp-ai-model:'+id,e.target.value))}

window.PANTRY_AI=window.makePantryAI({
 get name(){return S[cur()].name},tab:'AI service',
 photoText:()=>S[cur()].name+' reads the photo, and you check the items before the app saves them. Cover names, member numbers and card digits first.',
 ready:()=>!!key(cur()),ask,explain,
 init(app){A=app},
 renderSettings(el){formMsg='';page(el)},
 signedOut(){IDS.forEach(removeKey)},
 about:()=>`<p><b>AI service</b> <span class="${key(cur())?'live">'+S[cur()].name:'prev">Not chosen'}</span>. With your own key for Gemini, ChatGPT or Claude, the AI reads receipt photos, makes recipes and writes a nutrition plan. The browser sends the request directly to that company. The app checks each answer in code before you see it: foods to avoid, diets, units and amounts. If the AI fails, you see the reason.</p>
<p><b>Receipt photos with no AI</b>. After you sign in with Google, Google Drive can read the text in a photo. With no sign-in and no AI, paste the receipt text.</p>
<p><b>Your AI keys</b>. A key stays in this browser. It is never in the sheet, in a backup or in a link.</p>`,
 actions:{aiPick:b=>{put('localStorage','pp-ai-service',b.dataset.v);formMsg='';A.render();show()},aiTest:again,aiRemove(){const id=cur();removeKey(id);formMsg='';A.toast('Key removed from this device. To stop the key fully, delete it on the page of '+S[id].maker+'.');A.render();A.openSettings('ai')}},
 // For the tests only.
 services:S
});
}
