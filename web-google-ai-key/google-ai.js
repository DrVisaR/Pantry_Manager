// Version 3: each person uses their own Google AI (Gemini) key. This file holds all code that touches the key.
//
// Rules for the key:
// - The key stays in this browser. The app never writes it to the Google Sheet, to a backup file or to a web address.
// - By default the browser forgets the key when the person closes the tab.
// - The app sends the key only to generativelanguage.googleapis.com, in a request header.
{
const HOST='https://generativelanguage.googleapis.com/v1beta/models/';
// The app uses the first model that Google still offers. Change the names here when Google retires a model.
// Names checked on Dec 25 2026: https://ai.google.dev/gemini-api/docs/models
const MODELS=['gemini-3.5-flash-lite','gemini-3.8-flash','gemini-3.6-flash'];
const KEY='pp-ai-key',MODEL='pp-ai-model',TIMEOUT=window.PANTRY_AI_TIMEOUT||60000;
const SAMPLE_ONLY=!!window.PANTRY_SAMPLE_ONLY; // the sample page on claude.ai cannot connect to Google
const store=k=>{try{return window[k]}catch(e){return null}};
const get=(where,k)=>{try{return store(where).getItem(k)}catch(e){return null}};
const put=(where,k,v)=>{try{v===null?store(where).removeItem(k):store(where).setItem(k,v);return true}catch(e){return false}};
let A=null,mem='',testing=false,formMsg='';
const key=()=>SAMPLE_ONLY?'':mem||get('sessionStorage',KEY)||get('localStorage',KEY)||'';
const kept=()=>!!get('localStorage',KEY);
function saveKey(k,keep){mem=k;put('sessionStorage',KEY,keep?null:k);put('localStorage',KEY,keep?k:null)}
function removeKey(){mem='';for(const w of ['sessionStorage','localStorage']){put(w,KEY,null);put(w,MODEL,null)}}
const err=(code,x)=>Object.assign(new Error(code),{code},x);

// ====== one request to Google AI ======
// Reads the error that Google sends and gives it a short code. The key is never in the error.
function failure(status,body){const e=body&&(Array.isArray(body)?body[0]:body).error||{};const m=String(e.message||''),d=Array.isArray(e.details)?e.details:[];
 const reason=(d.find(x=>x&&x.reason)||{}).reason||'';
 if(reason==='API_KEY_INVALID'||/api key not valid|api key expired/i.test(m))return err('KEY_WRONG');
 if(/leaked/i.test(m))return err('KEY_LEAKED');
 if(/REFERRER_BLOCKED/.test(reason)||/referer|referrer/i.test(m))return err('KEY_SITE');
 if(status===401)return err('KEY_WRONG');
 if(status===402)return err('CREDIT');
 if(status===403)return err(/SERVICE_DISABLED/.test(reason)?'API_OFF':'KEY_REFUSED');
 if(status===404)return err('NO_MODEL');
 if(status===429){const q=JSON.stringify(d);const wait=Math.ceil(parseFloat((d.find(x=>x&&x.retryDelay)||{}).retryDelay))||0;
  return/credit|prepa/i.test(m)?err('CREDIT'):err(/PerDay/i.test(q)?'LIMIT_DAY':'LIMIT_MINUTE',{wait})}
 if(status>=500)return err('BUSY');
 if(/location|region|country/i.test(m))return err('REGION');
 return err('REFUSED')}
async function call(model,body,k){const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),TIMEOUT);
 try{let r;try{r=await fetch(HOST+model+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':k},body:JSON.stringify(body),signal:ctl.signal,cache:'no-store',credentials:'omit'})}
  catch(e){throw err(ctl.signal.aborted?'TIMEOUT':'OFFLINE')}
  let j=null;try{j=await r.json()}catch(e){if(ctl.signal.aborted)throw err('TIMEOUT')}
  if(!r.ok)throw failure(r.status,j);if(!j)throw err('BAD_ANSWER',{retryNext:true});return j}
 finally{clearTimeout(t)}}
// Tries the models in order. Goes to the next model only if Google does not offer the first one.
async function run(body,k){const first=get('sessionStorage',MODEL);const list=MODELS.includes(first)?[first].concat(MODELS.filter(m=>m!==first)):MODELS;let last;
 for(const m of list)for(let n=0;n<2;n++){try{const j=await call(m,body,k);put('sessionStorage',MODEL,m);return j}
  catch(e){last=e;if(e.code==='BUSY'&&n===0){await new Promise(r=>setTimeout(r,window.PANTRY_AI_WAIT===undefined?2500:window.PANTRY_AI_WAIT));continue}if(e.code!=='NO_MODEL')throw e;break}}
 throw last}
function answer(j){const c=(j.candidates||[])[0];
 if(!c)throw err((j.promptFeedback||{}).blockReason?'BLOCKED':'BAD_ANSWER',{retryNext:true});
 if(c.finishReason==='MAX_TOKENS')throw err('TOO_LONG',{retryNext:true});
 if(c.finishReason&&!['STOP','FINISH_REASON_UNSPECIFIED'].includes(c.finishReason))throw err('BLOCKED',{retryNext:true});
 return((c.content||{}).parts||[]).filter(p=>!p.thought&&typeof p.text==='string').map(p=>p.text).join('')}
async function ask({text,image,schema}){const k=key();if(!k)throw err('NO_KEY');
 const parts=[];if(image)parts.push({inlineData:image});parts.push({text});
 // store:false asks Google not to keep the request in the log of the person's project.
 const j=await run({contents:[{role:'user',parts}],generationConfig:{responseFormat:{text:{mimeType:'APPLICATION_JSON',schema}}},store:false},k);
 const t=answer(j).trim().replace(/^```(?:json)?\s*|\s*```$/g,'');
 try{return JSON.parse(t)}catch(e){throw err('BAD_ANSWER',{retryNext:true})}}

const TEXT={
 NO_KEY:'There is no AI key on this phone.',
 KEY_WRONG:'Google did not accept your AI key. Copy the full key again, or make a new key.',
 KEY_LEAKED:'Google blocked your AI key because it was seen in public. Delete it in Google AI Studio and make a new key.',
 KEY_SITE:'Your AI key is locked to a different web address. Correct the website list of the key in Google Cloud.',
 KEY_REFUSED:'Google did not let this AI key use Gemini. Make a new key in Google AI Studio.',
 API_OFF:'The Gemini API is off in the Google project of this key. Make a new key in Google AI Studio.',
 CREDIT:'The Google project of this key has no prepaid credit left.',
 LIMIT_DAY:'You used all free AI requests for today. They start again at midnight Pacific time.',
 NO_MODEL:'Google no longer offers the AI models that this app uses. The app needs an update.',
 REGION:'Google does not offer this AI service with a free key in your location.',
 BUSY:'Google AI is busy now. Try again in a few minutes.',
 TIMEOUT:'Google AI did not answer in time.',
 OFFLINE:'The app could not connect to Google AI. Check your internet connection.',
 BLOCKED:'Google AI did not want to answer that request.',
 TOO_LONG:'The answer was too long for Google AI. Use a photo of a part of the receipt.',
 REFUSED:'Google AI did not accept the request.'};
function explain(e){if(e&&e.code==='LIMIT_MINUTE')return'You used the AI too many times in one minute. Wait '+(e.wait>1&&e.wait<600?e.wait+' seconds':'a minute')+' and try again.';
 return TEXT[e&&e.code]||'Google AI did not work this time.'}

// ====== the "AI key" page in Settings ======
async function testKey(k){await run({contents:[{role:'user',parts:[{text:'Answer with the word OK.'}]}],store:false},k)}
async function save(){if(testing)return;const {$}=A;const k=$('#aiKey').value.trim(),keep=$('#aiKeep').checked;
 if(!/^[\x21-\x7e]{20,300}$/.test(k)){formMsg='That does not look like a full key. Copy it again from Google AI Studio. It has no spaces.';show();return}
 testing=true;$('#aiSave').disabled=true;$('#aiSave').textContent='Testing the key…';$('#aiFormMsg').textContent='';
 try{await testKey(k);saveKey(k,keep);formMsg='';A.toast('The key works')}
 catch(e){if(['LIMIT_DAY','LIMIT_MINUTE','BUSY'].includes(e.code)){saveKey(k,keep);formMsg='The app saved the key, but could not finish the test. '+explain(e)}
  else formMsg='The app did not save the key. '+explain(e)}
 testing=false;A.render();show(k)}
async function again(b){b.disabled=true;b.textContent='Testing…';try{await testKey(key());formMsg='The key works.'}catch(e){formMsg=explain(e)}show()}
function show(typed){const el=A.$('#aiKeyPage');if(!el)return;page(el.parentNode);const i=A.$('#aiKey');if(i&&typed)i.value=typed}
const STEPS=`<ol class="small" style="padding-left:18px">
 <li>Open <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">aistudio.google.com/apikey</a> and sign in with your Google account.</li>
 <li>Read Google's terms. If you agree, accept them.</li>
 <li>Tap <b>Create API key</b>. Use a new project for this app only. Do not add billing.</li>
 <li>Copy the key.</li>
 <li>Come back here, paste the key, and tap <b>Test and save</b>.</li></ol>`;
const FACTS=`<h3 style="margin-top:16px">Before you add a key</h3><ul class="small" style="padding-left:18px">
 <li><b>A key is like a password.</b> Do not send it to anyone, and do not type it on a phone that is not yours.</li>
 <li><b>Free keys are not private.</b> With a free key, Google can use what you send to improve its products, and people at Google can read it. Google says not to send private data.</li>
 <li><b>What the app sends:</b> your receipt photos, and for recipe ideas your pantry items, diets, foods to avoid and nutrition targets. It does not send your name, your email address or your sheet. A photo shows all that is on the paper, so cover your name, member number and card digits first.</li>
 <li><b>Cost:</b> a key in a project with no billing cannot cost you money. It has a daily limit.</li>
 <li><b>Google's rules:</b> you must be 18 or older. Google's terms say that the service is for professional or business use, not for consumer use. In the EU, the UK and Switzerland, Google lets apps offer this only with a paid key. Read the terms and decide for yourself.</li>
 <li><b>If someone sees your key:</b> delete it in Google AI Studio and make a new one. Then the old key stops.</li></ul>`;
function page(el){const {esc}=A;const k=key(),demo=A.mode()==='demo';
 let h='<div id="aiKeyPage"><h3>Your Google AI key</h3><p class="small">With a key, Google AI (Gemini) reads your receipt photos and suggests recipes from your pantry. The app works without a key too.</p>';
 if(SAMPLE_ONLY)h+=`<p class="small" id="aiSampleOnly"><b>This is a sample page. It cannot connect to Google, so do not type a key here.</b> The box below shows how it looks in the real app.</p>
  <div class="grid" style="max-width:460px"><label class="f">AI key<input type="text" disabled placeholder="Off on this sample page"></label><button class="btn hot" disabled>Test and save</button></div><details class="small" open><summary>How to get a key</summary>${STEPS}</details>`;
 else if(k)h+=`<p><span class="live">Key added</span> <span class="small muted">It ends with <b>${esc(k.slice(-4))}</b>.</span></p>
  <p class="small">${kept()?'This phone keeps the key until you remove it or sign out. All pages on the same web address could read it.':'The browser forgets the key when you close this tab.'} The key is only on this phone. It is not in your Google Sheet, and your partner cannot see it.</p>
  <div class="row"><button class="btn alt" data-act="aiTest">Test the key</button><button class="btn alt" data-act="aiRemove">Remove the key</button></div>
  <p class="small muted">A test uses one AI request.</p>`;
 else h+=`${demo?'<p class="small">You can add a key in the demo too. Then the AI answers are real, but the pantry is still sample data.</p>':''}
  <details class="small" open><summary>How to get a key</summary>${STEPS}</details>
  <form id="aiForm" class="grid" style="max-width:460px" autocomplete="off"><label class="f">AI key<input type="password" id="aiKey" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Paste your key" style="background:var(--chip);border:1px solid var(--line);border-radius:12px;padding:10px 12px;min-height:44px;font-size:16px;width:100%"></label>
  <label class="row small" style="flex-wrap:nowrap"><input type="checkbox" id="aiKeep" style="width:22px;height:22px;flex:none"> Keep the key on this phone. If you do not tick this, you paste it again after you close the tab.</label>
  <button class="btn hot" type="submit" id="aiSave">Test and save</button></form>`;
 h+=`<p class="miss" id="aiFormMsg" role="status">${esc(formMsg)}</p>${FACTS}</div>`;
 el.innerHTML=h;const f=A.$('#aiForm');if(f)f.addEventListener('submit',e=>{e.preventDefault();save()})}

window.PANTRY_AI=window.makePantryAI({
 name:'Google AI',tab:'AI key',setupLabel:'Add a Google AI key',need:'You need your own free key from Google.',
 photoText:'Google AI reads the photo, and you check the items before the app saves them. Cover your name, member number and card digits first. If the AI does not work, the app uses the standard Google reader.',
 ready:()=>!!key(),ask,explain,
 init(app){A=app},
 renderSettings(el){formMsg='';page(el)},
 signedOut(){removeKey()},
 about:()=>`<p><b>Receipt photos</b> <span class="live">Live</span>. ${key()?'Google AI (Gemini) reads the photo with your own key. If it does not work, Google Drive reads the text.':'Google Drive reads the text in the photo. The photo stays in your Drive for a few seconds, then the app deletes it. If you add an AI key, Google AI reads the photo first and gives a cleaner list.'} You check the list before the app saves it.</p>
<p><b>Recipe ideas</b> <span class="${key()?'live">Live':'prev">Needs an AI key'}</span>. Google AI suggests recipes from your pantry. The app compares the words in each idea with your diets and foods to avoid before it shows the idea.</p>
<p><b>Your AI key</b>. The key stays on this phone. It is never in the sheet, in a backup or in a link. The page can connect only to Google sign-in, Drive, Sheets, Calendar and Google AI.</p>`,
 actions:{aiTest:again,aiRemove(){removeKey();formMsg='';A.toast('Key removed from this phone. To stop the key fully, delete it in Google AI Studio.');A.render();A.openSettings('ai')}}
});
}
