// Food and nutrition facts for the Nutritionist tab: food groups, daily amounts, goals, and what to buy.
// All numbers come from the sources in SOURCES. No AI is necessary for this file. Checked on Dec 26 2026.
//
// Safety rules in this file:
// - A person under 18 never gets a calorie, protein, carb, fat or weight goal. They get food-group amounts for their age.
// - A daily calorie target is never below 1,200, for any person.
// - The app does not treat a medical condition. It tells the person to ask a doctor or a dietitian.
window.Nutrition=(()=>{
const SOURCES=[
 ['dga','Dietary Guidelines for Americans, 2025-2030 (USDA and HHS)','https://realfood.gov/documents/DGA.pdf','added sugar, salt, protein and advice by age'],
 ['serv','Daily Servings by Calorie Level, 2025-2030 (USDA and HHS)','https://cdn.realfood.gov/Daily%20Serving%20Sizes.pdf','servings for each food group'],
 ['cal','Estimated Calorie Needs by Age (Dietary Guidelines 2015-2020, Appendix 2)','https://www.apa.org/obesity-guideline/estimated-calorie-needs.pdf','which amounts to use for each age'],
 ['dri','Dietary Reference Intakes (National Academies)','https://www.nationalacademies.org/cdn/materials/9fb9fae1-63a0-4048-88ad-3f972639149a','fiber and protein for each age'],
 ['nih','Facts About Healthy Weight (National Heart, Lung, and Blood Institute)','https://www.nhlbi.nih.gov/sites/default/files/publications/06-5830.pdf','why the app has a lowest calorie target'],
 ['harv','Harvard T.H. Chan School of Public Health on the 2025-2030 guidelines','https://nutritionsource.hsph.harvard.edu/2026/01/09/dietary-guidelines-for-americans-2025-2030/','which protein foods to choose more often']
];
const MIN_KCAL=1200;
// ====== daily servings (source: serv) ======
const LEVELS=[1000,1200,1400,1600,1800,2000,2200,2400,2600,2800,3000,3200];
const DAY={
 veg:['1¼','1¾','1¾','2½','3','3','3½','3½','4¼','4¼','4¾','4¾'],
 fruit:['1','1','1½','1½','1½','2','2','2','2','2½','2½','2½'],
 protein:['1 to 1½','1½ to 2','2 to 2½','2½ to 3½','2½ to 3½','3 to 4','3½ to 4½','3½ to 4½','3½ to 4½','4 to 5','4 to 5','4 to 5'],
 dairy:['2','2½','2½','3','3','3','3','3','3','3','3','3'],
 grain:['1 to 2','1½ to 2¾','1¾ to 3¼','1¾ to 3¼','2 to 4','2 to 4','2¼ to 4½','2¾ to 5¼','3 to 6','3¼ to 6½','3¼ to 6½','3¼ to 6½'],
 fat:['2½','2½','2½','3½','4','4½','4½','5','5½','6','7','8']
};
const FR={'¼':.25,'½':.5,'¾':.75};
const n1=s=>{const m=String(s).match(/^(\d*)([¼½¾]?)$/);return(Number(m[1])||0)+(FR[m[2]]||0)};
const mid=s=>{const p=s.split(' to ').map(n1);return p.reduce((a,b)=>a+b,0)/p.length};
const GROUPS=[
 ['veg','Vegetables','1 cup, or 2 cups of leafy greens'],
 ['fruit','Fruit','1 cup, or ½ cup dried'],
 ['protein','Protein foods','3 oz cooked meat, poultry or fish, 1 egg, ½ cup beans or lentils, or 1 oz nuts'],
 ['dairy','Dairy','1 cup milk, ¾ cup yogurt, or 1 oz cheese'],
 ['grain','Whole grains','½ cup cooked oats, brown rice or quinoa, or 1 slice of bread'],
 ['fat','Healthy fats','1 teaspoon of oil']
];
// ====== people ======
const isAdult=m=>m&&m.age!==null&&m.age!==undefined&&m.age>=18;
// The app does not show or use targets for a person who writes about an eating disorder.
const ED=/eating disorder|anorexi|bulimi|purg(?:e|ing)|\bbing(?:e|ing)\b/i;
const CARE=/diabet|kidney|renal|pregnan|breast ?feed|nursing|heart (?:disease|failure|attack)|blood pressure|hypertens|cholesterol|thyroid|co?eliac|crohn|colitis|\bibs\b|cancer|liver|gout|an(?:a)?emi|medicat|insulin|underweight|failure to thrive/i;
const DIETING=/weight|\bslim|\bcalorie|\bkcal|\bmacros?\b|\bketo|\bfast(?:ing)?\b|\blean\b|\bcut(?:ting)?\b|\bdiet(?:ing)?\b|\bbulk|\bthin|\bfat\b|\bskinny|\bbmi\b/i;
const wantsNoNumbers=m=>ED.test(m.goalText||'');
const target=m=>isAdult(m)&&!wantsNoNumbers(m)&&m.kcal>=MIN_KCAL?{kcal:m.kcal,p:m.p,c:m.c,f:m.f}:null;
// For a child, words about weight or dieting are left out of all requests and advice.
const goalText=m=>{const t=String(m.goalText||'').trim();return!t||wantsNoNumbers(m)||(!isAdult(m)&&DIETING.test(t))?'':t};
// The calorie level that sets the food-group amounts. For children it is a middle value for the age, and the app does not show it.
function level(m){const a=m.age;if(a===null||a===undefined)return 2000;if(a<2)return null;if(a<4)return 1200;if(a<6)return 1400;if(a<9)return 1600;if(a<12)return 1800;if(a<14)return 2000;if(a<18)return 2200;
 const t=target(m);return t?LEVELS.reduce((b,x)=>Math.abs(x-t.kcal)<Math.abs(b-t.kcal)?x:b,2000):2000}
const amounts=m=>{const l=level(m);if(!l)return null;const i=LEVELS.indexOf(l);return Object.fromEntries(GROUPS.map(([g])=>[g,DAY[g][i]]))};
const saltMax=a=>a<1?null:a<4?1200:a<9?1500:a<14?1800:2300;
const fiberMin=a=>a<1?null:a<4?'19 g':a<9?'25 g':a<14?'26 to 31 g':a<18?'26 to 38 g':a<51?'25 to 38 g':'21 to 30 g';

// [key, label, adults only, food tags, the note on the person's card]
const GOALS=[
 ['veg','More vegetables',0,['veg'],'Put a vegetable in each lunch and dinner. Frozen vegetables count too.'],
 ['fruit','More fruit',0,['fruit'],'Keep washed fruit where it is easy to see.'],
 ['fiber','More fiber',0,['fiber'],'Choose beans, lentils, oats, berries and whole grains more often.'],
 ['sugar','Less added sugar',0,['fruit','plain'],'Choose plain yogurt, fruit and water in place of sweet drinks and snacks.'],
 ['salt','Less salt',0,['fresh'],'Choose fresh or frozen food, and rinse canned beans.'],
 ['bones','Strong bones',0,['calcium'],'Choose milk, plain yogurt, tofu made with calcium, and leafy greens.'],
 ['iron','More iron',0,['iron'],'Eat lentils, beans or spinach together with fruit or tomatoes. That helps the body use the iron.'],
 ['new','Try new foods',0,['new'],'A young child can need 8 to 10 tries before they accept a new food. Offer a small amount with a food that they like.'],
 ['protein','More protein',1,['protein'],'Put a protein food in each meal. Choose fish, poultry, beans and nuts more often.'],
 ['heart','Heart-healthy eating',1,['fiber','omega3','nuts'],'Choose fish, beans, nuts and olive oil more often than red meat and butter.'],
 ['muscle','Build muscle',1,['protein'],'Share your protein foods over the day, and do strength exercise.'],
 ['weight','Lose weight slowly',1,['veg','fiber'],'Fill half of the plate with vegetables and fruit, and have fewer sweet drinks and snacks. For a weight-loss plan, ask a doctor or a dietitian.']
];
const goalsFor=age=>GOALS.filter(g=>!g[2]||(age!==null&&age!==undefined&&age>=18));
const goalLabels=m=>goalsFor(m.age).filter(g=>(m.goals||[]).includes(g[0])).map(g=>g[1]);

// What the guidelines say for the age of a person: [text, source key]
function ageNotes(m){const a=m.age,o=[];if(a===null||a===undefined)return[['Add an age to see the advice for this person.','']];
 if(a<1)o.push(['Milk is the main food in the first year. Solid foods start at about 6 months. Ask your pediatrician about amounts.','dga'],['Do not give honey before 12 months.','dga']);
 else if(a<2)o.push(['Offer many different foods, with no added sugar. Ask your pediatrician about amounts.','dga']);
 else if(a<5)o.push(['Offer many different foods, with no added sugar. A new food can need 8 to 10 tries.','dga'],['Cut round foods such as grapes. Do not give whole nuts or popcorn before age 4.','']);
 else if(a<11)o.push(['The guidelines recommend no added sugar at this age.','dga']);
 else if(a<18)o.push(['Keep sweet drinks and energy drinks low. Offer foods with calcium and iron.','dga']);
 else o.push(['Keep added sugar below 10 g in a meal.','dga'],['Protein: 0.8 g for each kg of body weight is the basic need. The 2025-2030 guidelines aim for 1.2 to 1.6 g. Ask a doctor first if you have a kidney problem.','dri, dga']);
 const s=saltMax(a);if(s)o.push(['Sodium: less than '+s.toLocaleString('en-US')+' mg in a day.','dga']);
 const f=fiberMin(a);if(f)o.push(['Fiber: about '+f+' in a day.','dri']);return o}

// ====== foods: which group, and how many servings ======
// g: grams for one serving as you buy it. cup: grams in one cup. The other numbers are servings in one piece, can, bunch, jar or pack.
const UNIT_G={g:1,kg:1000,oz:28.35,lb:453.6},UNIT_CUP={ml:1/236.6,l:4.227,tsp:1/48,tbsp:1/16,cup:1,qt:4,gal:16};
const K={
 veg:{g:125,cup:125,ea:1,can:1.75,bunch:3,jar:2,pack:3},leaf:{g:60,cup:30,ea:4,can:1.75,bunch:4,jar:2,pack:4},
 fruit:{g:150,cup:150,ea:1,can:1.75,bunch:4,jar:3,pack:4},dried:{g:75,cup:150,ea:.2,can:2,bunch:1,jar:4,pack:4},
 meat:{g:113,cup:140,ea:2,can:1.5,bunch:1,jar:2,pack:4},egg:{g:50,cup:243,ea:1,can:1,bunch:1,jar:6,pack:12},
 beans:{g:35,cup:190,ea:3,can:3,bunch:1,jar:3,pack:12},soy:{g:85,cup:250,ea:4,can:2,bunch:1,jar:3,pack:4},
 nut:{g:28,cup:140,ea:1,can:8,bunch:1,jar:14,pack:12},
 milk:{g:245,cup:245,ea:4,can:1.5,bunch:1,jar:4,pack:8},yogurt:{g:180,cup:245,ea:1,can:1,bunch:1,jar:4,pack:4},cheese:{g:28,cup:113,ea:1,can:4,bunch:1,jar:8,pack:8},
 grain:{g:35,cup:130,ea:1,can:3,bunch:1,jar:10,pack:12},loaf:{g:32,cup:45,ea:16,can:1,bunch:1,jar:1,pack:16},
 oil:{g:4.5,cup:216,ea:100,can:100,bunch:1,jar:100,pack:100},avo:{g:150,cup:150,ea:1,can:1,bunch:1,jar:2,pack:4}
};
// [words, food group, serving size, marks]. The first match counts. Group '' = the app does not count it.
const FOODS=[
 [/ice ?cream|gelato|cookies?|cand(?:y|ies)|chocolate|cakes?\b|brownie|do(?:ugh)?nut|soda\b|\bcola\b|lemonade|energy drink|juice|chips\b|crisps|pastr|syrup|\bjam\b|gummies|popsicle/,'treat','',''],
 [/bacon|sausage|\bham\b|salami|pepperoni|hot ?dog|chorizo|deli meat|jerky/,'protein','meat','processed'],
 [/broth|stock\b|sauce|vinegar|ketchup|mustard|spice|masala\b(?! omel)|turmeric|cumin|\bsalt\b|sugar|honey|yeast|baking|vanilla|coffee|\btea\b|water\b(?!mel| chest)|coconut|cream\b|garlic|ginger|cilantro|coriander|parsley|basil|\bmint\b|\bdill\b|green chil|chili pepper|jalape|serrano|lemon|\blimes?\b|curry lea/,'','',''],
 [/(?:peanut|almond|cashew|nut) butter|tahini/,'protein','nut','plant'],
 [/almond milk|oat milk|rice milk|cashew milk/,'','',''],[/soy ?milk/,'dairy','milk',''],
 [/almond|cashew|walnut|pecan|pistachio|peanut|hazelnut|\bnuts?\b|chia|flax|pumpkin seed|sunflower seed/,'protein','nut','plant'],
 [/olive oil|avocado oil|canola|vegetable oil|cooking oil|sunflower oil|\boil\b/,'fat','oil','oil'],[/butter\b(?!nut|milk|bean| bean)|ghee|lard|tallow/,'fat','oil','butter'],
 [/green beans?|snap pea|snow pea|green peas|frozen peas/,'veg','veg',''],
 [/tofu|tempeh|edamame|soy chunk/,'protein','soy','plant'],[/lentil|\bdals?\b|chickpea|garbanzo|chana|chole|beans?\b|rajma|toor|moong|urad|masoor|hummus|split pea/,'protein','beans','plant'],
 [/salmon|tuna|sardine|\bfish\b|\bcod\b|tilapia|trout|mackerel|halibut|shrimp|prawn|crab|scallop/,'protein','meat','fish'],
 [/beef|steak|pork|lamb|mutton|\bgoat\b(?! cheese)|veal/,'protein','meat','red'],[/chicken|turkey|duck/,'protein','meat',''],[/eggplant|brinjal/,'veg','veg',''],[/\beggs?\b/,'protein','egg',''],
 [/yogh?urt|\bcurd\b|\bdahi\b|kefir|raita/,'dairy','yogurt',''],[/paneer|cheese|cheddar|mozzarella|parmesan|feta|ricotta/,'dairy','cheese',''],[/\bmilk\b|buttermilk/,'dairy','milk',''],
 [/popcorn|brown rice|wild rice|\boats?\b|oatmeal|quinoa|millet|ragi|jowar|bajra|barley|bulgur|farro|buckwheat|whole[- ]?(?:wheat|grain) (?:pasta|penne|spaghetti|flour)|\batta\b/,'grain','grain','whole'],
 [/whole[- ]?(?:wheat|grain) (?:bread|loaf)/,'grain','loaf','whole'],[/whole[- ]?(?:wheat|grain)|roti|chapati|corn tortilla/,'grain','grain','whole'],
 [/bread|bagel|\bbuns?\b/,'refined','loaf',''],[/rice\b|pasta|spaghetti|penne|macaroni|noodle|naan|tortilla|flour|maida|cereal|cracker|pita|couscous|semolina|rava/,'refined','grain',''],
 [/avocado/,'veg','avo',''],[/spinach|palak|kale|lettuce|romaine|arugula|salad|greens|chard|methi|bok choy/,'veg','leaf','leafy'],
 [/raisin|dried (?:fruit|apricot|cranberr)|\bdates?\b|prune/,'fruit','dried',''],
 [/apple|banana|orange|mandarin|clementine|berr(?:y|ies)|grape|mango|melon|peach|nectarine|pear\b|pears|plum|cherr|kiwi|papaya|pomegranate|apricot|\bfigs?\b|guava/,'fruit','fruit',''],
 [/carrot|broccoli|cauliflower|pepper|capsicum|tomato|cucumber|onion|potato|\byams?\b|mushroom|zucchini|cabbage|okra|bhindi|corn\b|beet|radish|asparagus|squash|pumpkin|celery|brussels|leek|turnip|gourd|vegetable/,'veg','veg','']
];
function food(name,cat){const n=String(name||'').toLowerCase();for(const [re,g,k,mark] of FOODS)if(re.test(n))return{g,k,mark};return cat==='Produce'?{g:'veg',k:'veg',mark:''}:{g:'',k:'',mark:''}}
function servings(x){const f=food(x.name,x.cat);if(!f.k)return{...f,n:0};const k=K[f.k],q=Math.max(0,Number(x.qty)||0),u=x.unit||'ea';
 const n=UNIT_G[u]?q*UNIT_G[u]/k.g:UNIT_CUP[u]?(f.k==='leaf'?q/2:q*UNIT_CUP[u]*k.cup/k.g):q*(k[u]===undefined?k.ea:k[u]);
 return{...f,n:f.k==='leaf'&&UNIT_CUP[u]?q*UNIT_CUP[u]/2:n}}

// ====== what came in, compared with the guidelines ======
// members: the people. bought: [{date,name,cat,qty,unit}]. today: yyyy-mm-dd. A person under 2 does not count, because the amounts start at age 2.
const dayNum=s=>{const [y,m,d]=String(s).split('-').map(Number);return Date.UTC(y,m-1,d)/864e5};
function compare(members,bought,today){const eaters=members.filter(m=>level(m));const now=dayNum(today);
 const list=bought.filter(x=>now-dayNum(x.date)<28&&now>=dayNum(x.date));const first=list.reduce((a,x)=>Math.min(a,dayNum(x.date)),now);
 const days=Math.max(7,Math.min(28,now-first+1));const have={},marks={};let known=0;
 for(const x of list){const s=servings(x);if(!s.g)continue;known++;if(s.mark)marks[s.mark]=(marks[s.mark]||0)+1;if(s.mark!=='butter')have[s.g]=(have[s.g]||0)+s.n;if(s.g==='treat')marks.treat=(marks.treat||0)+1;if(s.g==='refined')marks.refined=(marks.refined||0)+1}
 const groups=GROUPS.map(([g,label,size])=>{const need=eaters.reduce((a,m)=>a+mid(DAY[g][LEVELS.indexOf(level(m))]),0)*days;const h=have[g]||0;const pct=need?Math.round(h/need*100):0;
  return{g,label,size,have:h,need,pct,word:pct<40?'Low':pct<80?'Some':'Good'}});
 return{groups,marks,days,known,count:list.length,eaters:eaters.length}}

// ====== what to buy ======
// [name, group, quantity, unit, category, marks for the goals]
const BUY=[
 ['Spinach','veg',10,'oz','Produce','veg fiber iron calcium fresh new'],['Broccoli','veg',16,'oz','Produce','veg fiber calcium fresh'],['Carrots','veg',2,'lb','Produce','veg fiber fresh'],['Sweet potatoes','veg',3,'lb','Produce','veg fiber fresh'],
 ['Bell peppers','veg',3,'ea','Produce','veg fresh new'],['Tomatoes','veg',4,'ea','Produce','veg fresh'],['Kale','veg',1,'bunch','Produce','veg fiber calcium fresh new'],['Cauliflower','veg',1,'ea','Produce','veg fiber fresh'],['Green beans','veg',12,'oz','Produce','veg fiber fresh'],
 ['Frozen mixed vegetables','veg',2,'lb','Pantry Staples','veg fiber fresh'],['Okra','veg',12,'oz','Produce','veg fiber fresh new'],['Cabbage','veg',1,'ea','Produce','veg fiber fresh'],
 ['Apples','fruit',6,'ea','Produce','fruit fiber plain'],['Bananas','fruit',6,'ea','Produce','fruit plain'],['Mandarins','fruit',8,'ea','Produce','fruit plain'],['Frozen berries','fruit',3,'lb','Costco Bulk','fruit fiber plain'],['Pears','fruit',4,'ea','Produce','fruit fiber plain new'],['Kiwis','fruit',6,'ea','Produce','fruit fiber plain new'],['Mango','fruit',2,'ea','Produce','fruit plain new'],
 ['Lentils','protein',2,'lb','Pantry Staples','fiber iron protein fresh'],['Chickpeas (canned)','protein',3,'can','Pantry Staples','fiber iron protein'],['Black beans (canned)','protein',3,'can','Pantry Staples','fiber iron protein'],['Eggs','protein',12,'ea','Dairy & Eggs','protein fresh'],
 ['Chicken breast','protein',2,'lb','Proteins','protein fresh'],['Salmon','protein',1,'lb','Proteins','protein omega3 fresh new'],['Tuna (canned)','protein',3,'can','Pantry Staples','protein omega3'],['Firm tofu','protein',14,'oz','Proteins','protein calcium iron'],['Almonds','protein',16,'oz','Pantry Staples','nuts fiber'],['Walnuts','protein',16,'oz','Pantry Staples','nuts omega3'],
 ['Plain yogurt','dairy',32,'oz','Dairy & Eggs','calcium protein plain'],['Milk','dairy',1,'gal','Dairy & Eggs','calcium plain'],['Soy milk with calcium','dairy',2,'qt','Dairy & Eggs','calcium'],['Paneer','dairy',14,'oz','Dairy & Eggs','calcium protein'],
 ['Rolled oats','grain',6,'cup','Pantry Staples','fiber iron plain'],['Brown rice','grain',5,'lb','Pantry Staples','fiber'],['Quinoa','grain',3,'cup','Pantry Staples','fiber iron new'],['Whole wheat bread','grain',1,'ea','Pantry Staples','fiber'],['Whole wheat flour (atta)','grain',5,'lb','Pantry Staples','fiber'],['Corn tortillas','grain',12,'ea','Pantry Staples',''],['Millet','grain',2,'lb','Pantry Staples','fiber new'],
 ['Olive oil','fat',3,'cup','Pantry Staples','']
].map(([name,g,qty,unit,cat,t])=>({name,g,qty,unit,cat,tags:t.split(' ')}));
// Finds the same food under a longer or a plural name: "Organic baby spinach" is "Spinach". "Coconut milk" is not "Milk", and "eggplant" is not "Eggs".
const stem=n=>n.toLowerCase().replace(/\(.*?\)| with .*/g,'').replace(/^(plain|firm|frozen mixed|frozen|rolled) /,'').replace(/ breast/,'').trim().replace(/ies$/,'(?:y|ies)').replace(/(potato|tomato|mango)(?:es)?$/,'$1(?:e?s)?').replace(/([^)?])s$/,'$1');
for(const x of BUY)x.re=new RegExp('\\b'+stem(x.name)+'s?\\b');
const clean=n=>n.toLowerCase().replace(/\b(?:coconut|almond|oat|rice|cashew|butter) ?milk/g,'');
// ok(name): false if a person must avoid the food. stock: names of the food at home. Gives a maximum of 12 items, with the reason.
// planned: the foods on the shopping list. They count too, so that the ideas stop when the list is good.
function suggest({members,cmp,stock,recent,ok,planned=[],max=12}){const listTags=BUY.filter(x=>planned.some(n=>n.toLowerCase()===x.name.toLowerCase())).flatMap(x=>x.tags);const home=stock.map(clean),seen=recent.map(clean);
 const has=(l,x)=>l.some(n=>x.re.test(n));const pool=BUY.filter(x=>ok(x.name)&&!has(home,x));
 const goals=[];for(const m of members)for(const g of goalsFor(m.age))if((m.goals||[]).includes(g[0]))goals.push({who:m.name,label:g[1],tags:g[3]});
 const score=x=>goals.filter(g=>g.tags.some(t=>x.tags.includes(t))).length*2+(has(seen,x)?0:1);const out=[],add=(x,why)=>{if(x&&out.length<max&&!out.some(o=>o.name===x.name))out.push({...x,why})};
 const best=f=>pool.filter(x=>f(x)&&!out.some(o=>o.name===x.name)).sort((a,b)=>score(b)-score(a));
 const reason=x=>{const g=goals.find(g=>g.tags.some(t=>x.tags.includes(t)));return g?' It also fits the goal "'+g.label+'" of '+g.who+'.':''};
 for(const r of cmp.groups.filter(r=>r.word!=='Good').sort((a,b)=>a.pct-b.pct))for(const x of best(x=>x.g===r.g).slice(0,r.g==='fat'?1:r.word==='Low'?(r.g==='veg'||r.g==='fruit'?3:2):1))
  add(x,r.label+(r.pct?': about '+r.pct+'% of the guide amount.':': none yet.')+reason(x));
 if(!cmp.marks.fish)add(best(x=>x.tags.includes('omega3')&&x.g==='protein'&&/salmon|tuna/i.test(x.name))[0],'No fish in this period. Fish and plant proteins go with better health than a lot of red meat.');
 for(const g of goals)if(!g.tags.some(t=>listTags.includes(t))&&!out.some(x=>g.tags.some(t=>x.tags.includes(t))))add(best(x=>g.tags.some(t=>x.tags.includes(t)))[0],'For the goal "'+g.label+'" of '+g.who+'.');
 return out}
// Short remarks on the pattern of the food: [text, source key]
function remarks(cmp){const m=cmp.marks,o=[];
 if((m.refined||0)>(m.whole||0))o.push(['Most of your grains are refined, such as white rice, pasta or white bread. Try to change about half to whole grains.','dga']);
 if((m.treat||0)>=3)o.push([m.treat+' sweet or salty snacks or sweet drinks came in. The guidelines say to keep added sugar low, and to avoid it for children under 11.','dga']);
 if(m.processed)o.push(['Bacon, sausage and deli meat have a lot of salt. Use them less often.','dga']);
 if((m.red||0)>=3)o.push(['Red meat came in '+m.red+' times. Harvard suggests more fish, poultry, beans and nuts.','harv']);
 if((m.butter||0)>(m.oil||0))o.push(['Saturated fat, as in butter and ghee, should stay below 10% of the calories in a day. Use olive oil more often.','dga']);
 if(cmp.known&&!m.plant)o.push(['No beans, lentils, tofu or nuts came in. They give protein and fiber at a low price.','harv']);
 return o}
return{SOURCES,GROUPS,GOALS,MIN_KCAL,isAdult,target,goalText,level,amounts,goalsFor,goalLabels,ageNotes,food,servings,compare,suggest,remarks,wantsNoNumbers,
 needsCare:m=>CARE.test((m.goalText||''))||ED.test(m.goalText||''),dietingWords:t=>DIETING.test(String(t||''))}
})();
