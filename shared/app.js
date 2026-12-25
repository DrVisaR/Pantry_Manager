// The app code of all versions: data, Google sign-in, pantry, receipts, meals, party and plan.
{
// Starting recipes: one row for each recipe, same columns as the Recipes tab.
const SEED_RECIPES=[["palak","Palak paneer","Indian",35,4,"lunch, dinner","no","yes",9,390,18,14,29,"veg, gf, nf, ef","dairy","","10; oz; spinach; spinach\n14; oz; paneer; paneer\n1; ea; onion; onion\n2; ea; tomatoes; ^(?!.*(can|crushed|diced|sauce|paste|marinara)).*tomato\n4; clove; garlic; garlic\n1; oz; ginger; ginger\n2; ea; green chilies; green chil\n0.25; cup; heavy cream; heavy cream|whipping cream|^cream\n1; jar; garam masala & cumin; spice|masala; optional\n2; tbsp; oil; oil; optional\n4; ea; naan, to serve; naan|roti; optional","Wilt the spinach in boiling water for 1 minute, cool, and blend smooth.\nFry onion, garlic, ginger and chilies in oil until golden, then add tomatoes and spices and cook 5 minutes.\nStir in the spinach purée and cream, simmer 5 minutes, fold in cubed paneer and warm through."],["chana","Chana masala with rice","Indian",30,4,"lunch, dinner","no","yes",8,420,15,62,12,"veg, vegan, gf, df, nf, ef","","","2; can; chickpeas; chickpea|garbanzo|chana\n1; ea; onion; onion\n1; can; canned tomatoes; canned tomato|crushed tomato|diced tomato|tomato puree\n1; oz; ginger; ginger\n4; clove; garlic; garlic\n0.5; bunch; cilantro; cilantro\n0.7; lb; basmati rice; basmati|\\brice\\b\n1; jar; chana masala spices; spice|masala; optional\n1; ea; lemon; lemon; optional\n2; tbsp; oil; oil; optional","Start the rice.\nBrown onion, ginger and garlic, add spices for 30 seconds, then the tomatoes.\nAdd drained chickpeas and a cup of water, simmer 15 minutes, mash a few, finish with lemon and cilantro."],["tikka","Chicken tikka masala","Indian",45,4,"dinner","yes","yes",10,560,42,48,22,"gf, nf, ef","dairy","Marinate the chicken in yogurt and spices for tikka masala","1.5; lb; chicken breast; ^(?!.*rotisserie).*chicken\n8; oz; yogurt; yogurt\n1; ea; onion; onion\n1; can; canned tomatoes; canned tomato|crushed tomato|diced tomato|tomato puree\n0.5; cup; heavy cream; heavy cream|whipping cream|^cream\n5; clove; garlic; garlic\n1; oz; ginger; ginger\n0.7; lb; basmati rice; basmati|\\brice\\b\n1; jar; tikka spices; spice|masala; optional","Marinate chicken pieces in yogurt, garlic, ginger and spices (2 hours or overnight).\nSear or broil the chicken until charred at the edges.\nCook onion and tomatoes into a thick sauce, add cream and the chicken, simmer 10 minutes. Serve with rice."],["dal","Dal tadka with rice","Indian",35,4,"lunch, dinner","yes","no",8,410,17,70,8,"veg, vegan, gf, df, nf, ef","","","1; cup; red lentils; lentil|\\bdal\\b|masoor|toor\n2; ea; tomatoes; ^(?!.*(can|crushed|diced|sauce|paste|marinara)).*tomato\n1; ea; onion; onion\n4; clove; garlic; garlic\n1; ea; green chilies; green chil\n0.7; lb; basmati rice; basmati|\\brice\\b\n0.25; bunch; cilantro; cilantro; optional\n1; jar; cumin & turmeric; spice|masala|cumin|turmeric; optional\n2; tbsp; oil; oil; optional","Rinse lentils and simmer with turmeric and 3 cups water for 20 minutes.\nFry cumin, garlic, onion, chili and tomato in oil for the tadka.\nPour the tadka over the dal, simmer 3 minutes, serve with rice."],["teriyaki","Teriyaki chicken rice bowl","Weeknight bowl",30,4,"lunch, dinner","yes","no",8,520,38,62,12,"df, nf, ef","soy, gluten","","1.5; lb; chicken breast; ^(?!.*rotisserie).*chicken\n0.7; lb; rice; basmati|\\brice\\b\n12; oz; broccoli; broccoli\n0.5; lb; carrots; carrot\n4; tbsp; soy sauce; soy sauce|tamari\n3; tbsp; honey; honey\n3; clove; garlic; garlic\n0.5; oz; ginger; ginger","Cook rice. Whisk soy sauce, honey, garlic and ginger.\nSear sliced chicken, add the sauce and reduce until glossy.\nSteam broccoli and carrots, then build bowls."],["quinoa","Mediterranean chickpea quinoa bowl","Weeknight bowl",25,4,"lunch, dinner","no","yes",7,430,15,55,17,"veg, vegan, gf, df, nf, ef","","","1; cup; quinoa; quinoa\n1; can; chickpeas; chickpea|garbanzo|chana\n1; ea; cucumber; cucumber\n2; ea; tomatoes; ^(?!.*(can|crushed|diced|sauce|paste|marinara)).*tomato\n2; ea; avocados; avocado\n4; oz; spinach; spinach\n1; ea; lemon; lemon\n3; tbsp; olive oil; oil; optional","Simmer quinoa in 2 cups water for 15 minutes.\nChop cucumber, tomatoes and avocado; rinse chickpeas.\nToss everything with spinach, lemon juice, olive oil and salt."],["salmon","Salmon avocado rice bowl","Weeknight bowl",25,3,"lunch, dinner","no","no",9,580,36,52,24,"df, nf, ef","fish, soy, gluten","","1; lb; salmon; salmon\n0.55; lb; rice; basmati|\\brice\\b\n2; ea; avocados; avocado\n1; ea; cucumber; cucumber\n3; tbsp; soy sauce; soy sauce|tamari\n1; ea; lime; \\blimes?\\b; optional","Cook rice.\nRoast salmon at 425°F for 12 minutes, brushed with a little soy sauce.\nFlake over rice with sliced avocado and cucumber; squeeze lime."],["meatballs","Spaghetti and turkey meatballs","Pasta",40,4,"dinner","yes","yes",9,610,38,70,18,"nf","gluten, dairy, egg","","1; lb; ground turkey; turkey\n16; oz; spaghetti; spaghetti|pasta|penne\n24; oz; marinara sauce; marinara|pasta sauce\n2; oz; parmesan; parmesan\n1; ea; egg; \\beggs?\\b\n3; clove; garlic; garlic\n1; ea; breadcrumbs; bread; optional","Mix turkey, egg, garlic, half the parmesan and crumbs; roll 16 meatballs.\nBrown the meatballs, add marinara and simmer 15 minutes.\nBoil spaghetti, toss with sauce, top with parmesan."],["mushpasta","Creamy mushroom and spinach penne","Pasta",25,4,"lunch, dinner","yes","yes",9,590,19,72,25,"veg, nf, ef","gluten, dairy","","12; oz; penne; penne|pasta|spaghetti\n8; oz; mushrooms; mushroom\n5; oz; spinach; spinach\n0.75; cup; heavy cream; heavy cream|whipping cream|^cream\n2; oz; parmesan; parmesan\n4; clove; garlic; garlic\n1; oz; butter; butter; optional","Boil penne.\nBrown mushrooms in butter, add garlic, then cream and simmer 3 minutes.\nStir in spinach, parmesan and the drained pasta."],["tofu","Tofu veggie stir-fry","Stir-fry",25,4,"lunch, dinner","no","no",7,400,20,52,13,"veg, vegan, df, nf, ef","soy, gluten","","14; oz; extra-firm tofu; tofu\n8; oz; broccoli; broccoli\n2; ea; bell peppers; bell pepper|peppers\n0.5; lb; carrots; carrot\n3; tbsp; soy sauce; soy sauce|tamari\n3; clove; garlic; garlic\n0.5; oz; ginger; ginger\n0.55; lb; rice; basmati|\\brice\\b","Press and cube tofu; crisp it in a hot pan.\nStir-fry vegetables with garlic and ginger for 4 minutes.\nAdd tofu and soy sauce, toss, serve over rice."],["shrimp","Garlic shrimp stir-fry","Stir-fry",20,4,"dinner","no","yes",8,380,30,45,9,"df, nf, ef","shellfish, soy, gluten","","1; lb; shrimp; shrimp|prawn\n2; ea; bell peppers; bell pepper|peppers\n8; oz; broccoli; broccoli\n3; tbsp; soy sauce; soy sauce|tamari\n5; clove; garlic; garlic\n0.55; lb; rice; basmati|\\brice\\b\n1; tbsp; honey; honey; optional","Thaw shrimp under cold water.\nStir-fry vegetables 3 minutes, push aside, sear shrimp with garlic 2 minutes.\nAdd soy sauce and honey, toss, serve with rice."],["quesadilla","Cheesy veggie quesadillas","Kid-friendly",15,4,"lunch, dinner","yes","yes",8,450,20,40,23,"veg, nf, ef","gluten, dairy","","8; ea; tortillas; ^(?!.*chip).*tortilla\n8; oz; shredded cheddar; cheddar|shredded|cheese\n1; ea; bell pepper; bell pepper|peppers\n3; oz; spinach; spinach\n1; ea; corn; \\bcorn\\b; optional\n4; oz; sour cream; sour cream; optional","Chop pepper and spinach finely so little ones don't pick them out.\nFill tortillas with cheese and veg, fold, and toast both sides until melty.\nCut into triangles; serve with sour cream."],["pancakes","Banana berry pancakes","Breakfast",20,4,"breakfast","yes","no",9,380,11,58,12,"veg, nf","gluten, dairy, egg","","1.5; cup; flour; flour|atta|maida\n1.25; cup; milk; ^(?!.*(coconut|almond|oat|soy)).*\\bmilk\\b\n2; ea; eggs; \\beggs?\\b\n2; oz; butter; butter\n2; ea; bananas; banana\n6; oz; berries; berr","Whisk flour, milk, eggs and melted butter; fold in mashed banana.\nCook small pancakes on a buttered pan.\nTop with berries."],["parfait","Berry yogurt parfait","Breakfast",5,2,"breakfast","yes","no",7,320,18,42,9,"veg, ef","dairy, nuts","","16; oz; Greek yogurt; yogurt\n6; oz; berries; berr\n0.5; cup; rolled oats; \\boats?\\b\n2; tbsp; honey; honey\n1; oz; almonds; almond|nuts","Layer yogurt, berries and oats in two glasses.\nDrizzle honey and scatter chopped almonds."],["omelette","Masala omelette","Breakfast",15,2,"breakfast, lunch","no","no",8,330,19,22,18,"veg, gf, df, nf","egg","","4; ea; eggs; \\beggs?\\b\n0.5; ea; onion; onion\n1; ea; tomato; ^(?!.*(can|crushed|diced|sauce|paste|marinara)).*tomato\n1; ea; green chili; green chil\n0.25; bunch; cilantro; cilantro; optional\n1; ea; toast; bread; optional","Whisk eggs with chopped onion, tomato, chili, cilantro and salt.\nCook in a hot oiled pan, fold, serve with toast."],["paneertikka","Paneer tikka skewers","Party",30,6,"dinner","no","yes",9,310,17,10,22,"veg, gf, nf, ef","dairy","Marinate paneer and peppers for the tikka skewers","14; oz; paneer; paneer\n2; ea; bell peppers; bell pepper|peppers\n1; ea; onion; onion\n8; oz; yogurt; yogurt\n1; ea; lemon; lemon\n1; jar; tikka spices; spice|masala; optional","Marinate paneer and vegetable chunks in yogurt, lemon and spices for an hour.\nThread onto skewers.\nBroil or grill 8 to 10 minutes, turning once."],["guac","Guacamole and chips","Party",10,6,"lunch","yes","yes",9,290,4,26,20,"veg, vegan, gf, df, nf, ef","","","4; ea; avocados; avocado\n2; ea; limes; \\blimes?\\b\n1; ea; tomato; ^(?!.*(can|crushed|diced|sauce|paste|marinara)).*tomato\n0.5; ea; onion; onion\n0.5; bunch; cilantro; cilantro\n12; oz; tortilla chips; tortilla chip|chips\n1; ea; green chili; green chil; optional","Mash avocados with lime juice and salt.\nFold in finely chopped tomato, onion, cilantro and chili.\nServe right away with chips."],["biryani","Vegetable biryani","Indian",60,6,"dinner","yes","yes",10,470,11,72,15,"veg, gf, nf, ef","dairy","Soak the basmati rice and chop vegetables for biryani","1.1; lb; basmati rice; basmati|\\brice\\b\n0.5; lb; carrots; carrot\n6; oz; green beans; green bean\n1; lb; potatoes; potato\n2; ea; onions; onion\n8; oz; yogurt; yogurt\n2; oz; ghee; ghee; optional\n0.5; bunch; mint; \\bmint\\b; optional\n1; jar; biryani masala; spice|masala; optional","Soak rice 30 minutes, then parboil until 70% cooked.\nFry onions until deep brown; cook vegetables with yogurt and masala.\nLayer vegetables and rice, dot with ghee and mint, cover tightly and steam 20 minutes."]];
// Sample pantry items: [name, category, quantity, unit, days until the use-by date].
const SEED_PANTRY=[["Baby spinach","Produce",10,"oz",1],["Strawberries","Produce",16,"oz",2],["Avocados","Produce",4,"ea",2],["Cilantro","Produce",1,"bunch",3],["Broccoli","Produce",16,"oz",3],["Mushrooms","Produce",8,"oz",1],["Bananas","Produce",5,"ea",4],["Tomatoes","Produce",5,"ea",5],["Bell peppers","Produce",3,"ea",6],["Cucumbers","Produce",2,"ea",6],["Onions","Produce",6,"ea",25],["Garlic","Produce",20,"clove",50],["Ginger","Produce",4,"oz",18],["Green chilies","Produce",8,"ea",9],["Lemons","Produce",4,"ea",18],["Carrots","Produce",2,"lb",19],["Potatoes","Produce",3,"lb",24],["Milk","Dairy & Eggs",1,"gal",5],["Greek yogurt","Dairy & Eggs",32,"oz",9],["Paneer","Dairy & Eggs",14,"oz",6],["Shredded cheddar","Dairy & Eggs",16,"oz",20],["Heavy cream","Dairy & Eggs",2,"cup",7],["Butter","Dairy & Eggs",16,"oz",50],["Parmesan","Dairy & Eggs",6,"oz",40],["Chicken breast","Proteins",1.5,"lb",1],["Salmon fillets","Proteins",1,"lb",2],["Extra-firm tofu","Proteins",14,"oz",15],["Ground turkey","Proteins",1,"lb",3],["Chickpeas (canned)","Pantry Staples",3,"can",700],["Red lentils (masoor dal)","Pantry Staples",4,"cup",300],["Quinoa","Pantry Staples",3,"cup",300],["Spaghetti","Pantry Staples",16,"oz",330],["Penne","Pantry Staples",16,"oz",330],["Marinara sauce","Pantry Staples",24,"oz",300],["Canned crushed tomatoes","Pantry Staples",2,"can",600],["Soy sauce","Pantry Staples",30,"tbsp",600],["Honey","Pantry Staples",20,"tbsp",700],["Rolled oats","Pantry Staples",6,"cup",250],["All-purpose flour","Pantry Staples",8,"cup",150],["Flour tortillas","Pantry Staples",10,"ea",10],["Spices: garam masala, cumin, turmeric","Pantry Staples",1,"jar",300],["Olive oil","Pantry Staples",3,"cup",300],["Coconut milk","Pantry Staples",2,"can",600],["Sandwich bread","Pantry Staples",1,"ea",5],["Tortilla chips","Pantry Staples",12,"oz",40],["Kirkland basmati rice","Costco Bulk",20,"lb",360],["Kirkland eggs","Costco Bulk",24,"ea",21],["Kirkland frozen mixed berries","Costco Bulk",4,"lb",170],["Kirkland frozen chicken breast","Costco Bulk",6,"lb",150],["Kirkland almonds","Costco Bulk",48,"oz",150],["Kirkland ghee","Costco Bulk",32,"oz",170],["Costco rotisserie chicken","Costco Bulk",2.5,"lb",3]];
// ====== the plug-in point for the versions ======
// A version can add an AI part (see shared/README.md). It sets window.PANTRY_AI before this file loads.
// With no AI part, the app works the same as version 2 (web-google-sheets).
const AI=window.PANTRY_AI||null;
// Recipes that an AI made have an id that starts with "ai-". The mark stays with the recipe in the sheet.
const isAI=id=>/^ai-/.test(String(id));
// The sample ideas of the demo start with "ai-sample-". A person wrote them.
const isSample=id=>/^ai-sample-/.test(String(id));
// ====== data engine ======
// The data is in tabs, like a spreadsheet. The same code runs for the demo (tabs in this browser)
// and for Google (tabs in the household's Google Sheet).
// A "store" gives read() and write(changes). The engine turns app changes ("ops") into row changes.
const TABS={
 Pantry:['Id','Name','Category','Qty','Unit','Added','UseBy','Source','UpdatedAt','UpdatedBy'],
 Plan:['Date','Meal','RecipeId','Recipe','Servings','UpdatedAt','UpdatedBy'],
 Prep:['Id','Date','Task','Done','UpdatedAt','UpdatedBy'],
 Recipes:['Id','Name','Cuisine','Minutes','Servings','Meals','KidFriendly','PartyDish','Taste','Calories','Protein','Carbs','Fat','Diets','Allergens','PrepAhead','Ingredients','Steps'],
 Profiles:['Key','Name','Calories','Protein','Carbs','Fat','Diets','Allergies','KidBoost'],
 MealLog:['Id','Date','Profile','RecipeId','Recipe','Calories','Protein','Carbs','Fat','LoggedBy'],
 Settings:['Key','Value','Note']
};
// Columns that keep numbers. All other columns keep text.
const NUM_COLS={Pantry:['Qty'],Plan:['Servings'],Recipes:['Minutes','Servings','Taste','Calories','Protein','Carbs','Fat'],Profiles:['Calories','Protein','Carbs','Fat'],MealLog:['Calories','Protein','Carbs','Fat']};
// Columns with a date. A date that a person types in the sheet comes back as a day number; the engine changes it to yyyy-mm-dd.
const DATE_COLS={Pantry:['Added','UseBy'],Plan:['Date'],Prep:['Date'],MealLog:['Date']};
// Columns that the sheet must keep as plain text (so that Google Sheets does not change ids and dates).
const TEXT_FMT_COLS={Pantry:['Id','Added','UseBy','UpdatedAt'],Plan:['Date','UpdatedAt'],Prep:['Id','Date','UpdatedAt'],Recipes:['Id'],Profiles:['Key'],MealLog:['Id','Date'],Settings:['Key','Value']};
const MEALS={b:'Breakfast',l:'Lunch',d:'Dinner'};
const MEAL_KEYS={Breakfast:'b',Lunch:'l',Dinner:'d'};
const DEFAULT_SETTINGS=[
 ['calendar_name','Meal Plan & Prep','Name of the Google Calendar that the app makes for the meals.'],
 ['breakfast_time','08:00','Start time of breakfast events (24-hour clock).'],
 ['lunch_time','12:30','Start time of lunch events.'],
 ['dinner_time','18:30','Start time of dinner events.'],
 ['prep_time','17:00','Start time of the prep task event.'],
 ['party_guests','12','Party mode: number of guests.'],
 ['party_diets','','Party mode: diets that every dish must fit.'],
 ['party_menu','','Party mode: recipe ids on the menu. Empty = the app picks the top 4.'],
 ['party_checks','{}','Party mode: items on the shopping list that you have.']
];
const READ_ME=[['Pantry & Plate: household pantry and meal planner'],[''],
 ['This spreadsheet keeps all the data of the Pantry & Plate web app. The app reads and writes it from your phone.'],
 ['To share with your partner: in the app, open Settings > Data > Share with your partner. Or click Share here and add them as Editor.'],
 ['Then your partner opens the app, signs in, and picks this sheet one time.'],[''],
 ['Tabs:'],
 ['Pantry - your food. One row for each item. UseBy is the date to use it by (yyyy-mm-dd).'],
 ['Plan - planned meals. Prep - prep tasks. Recipes - the recipes that the app ranks.'],
 ['Profiles - daily targets, diets and allergies. MealLog - cooked meals. Settings - meal times and party settings.'],[''],
 ['You can change values by hand. Do not change the names of the tabs or of the columns in row 1.']];

const E={
 pad:n=>String(n).padStart(2,'0'),
 ymd(d){return d.getFullYear()+'-'+E.pad(d.getMonth()+1)+'-'+E.pad(d.getDate())},
 stamp(d){d=d||new Date();return E.ymd(d)+'T'+E.pad(d.getHours())+':'+E.pad(d.getMinutes())+':'+E.pad(d.getSeconds())},
 serialYmd(n){const d=new Date(Date.UTC(1899,11,30)+Math.round(n)*864e5);return d.getUTCFullYear()+'-'+E.pad(d.getUTCMonth()+1)+'-'+E.pad(d.getUTCDate())},
 textYmd(s){s=String(s).trim();let m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return m[1]+'-'+E.pad(m[2])+'-'+E.pad(m[3]);
  m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);if(m)return m[3]+'-'+E.pad(m[1])+'-'+E.pad(m[2]);return s},
 num(v,d){const n=Number(v);return v!==''&&v!==null&&v!==undefined&&isFinite(n)?n:(d===undefined?0:d)},
 yes(v){return v===true||/^(yes|y|true|1|x)$/i.test(String(v).trim())},
 // Makes one cell value ready for the app: day numbers in date columns become yyyy-mm-dd.
 cell(tab,col,v){if(v===undefined||v===null)return'';if((DATE_COLS[tab]||[]).includes(col)){if(typeof v==='number')return E.serialYmd(v);if(v!=='')return E.textYmd(v)}return v},
 // Makes a row for the sheet from an object. A cell that the app does not know keeps its old value.
 rowFrom(tab,head,obj,old){return head.map((h,i)=>{if(!(h in obj))return old?old[i]:'';const v=obj[h];if(v===undefined||v===null)return'';
  return(NUM_COLS[tab]||[]).includes(h)&&v!==''&&isFinite(Number(v))?Number(v):String(v)})},
 headRow(tab){return TABS[tab].slice()},
 // A snapshot: {version, tabs:{Name:{head:[...], rows:[{i:rowIndex, v:[...]}]}}}. rowIndex counts from 0 (the header is 0).
 snapFromValues(version,valuesByTab){const tabs={},missing=[];
  for(const name of Object.keys(TABS)){const vals=valuesByTab[name];if(!vals){missing.push(name);continue}
   const head=(vals[0]||[]).map(h=>String(h).trim());const useHead=head.length&&TABS[name].every(h=>head.includes(h))?head:TABS[name];
   const rows=[];for(let i=1;i<vals.length;i++){const v=(vals[i]||[]).slice();while(v.length<useHead.length)v.push('');rows.push({i,v})}
   tabs[name]={head:useHead,rows}}
  return{version,tabs,missing}}
};

// The model: a snapshot that the engine can change. changes() lists what to write.
class Book{
 constructor(snap){this.snap=snap;this.t={};for(const n in snap.tabs){const T=snap.tabs[n];this.t[n]={head:T.head,rows:T.rows.map(r=>({i:r.i,v:r.v.slice(),dirty:false,del:false}))}}}
 tab(n){const T=this.t[n];if(!T)throw new Error('MISSING_TAB:'+n);return T}
 obj(n,r){const T=this.tab(n);const o={};T.head.forEach((h,k)=>o[h]=E.cell(n,h,r.v[k]));return o}
 rows(n){return this.tab(n).rows.filter(r=>!r.del&&r.v.some(x=>x!==''&&x!==null)).map(r=>Object.assign(this.obj(n,r),{_r:r}))}
 find(n,match){const T=this.tab(n);const keys=Object.keys(match);const idx=keys.map(k=>T.head.indexOf(k));
  return T.rows.find(r=>!r.del&&keys.every((k,j)=>String(E.cell(n,k,r.v[idx[j]]))===String(match[k])))||null}
 upsert(n,match,obj){const T=this.tab(n);const r=this.find(n,match);
  if(r){r.v=E.rowFrom(n,T.head,obj,r.v);r.dirty=true}else T.rows.push({i:null,v:E.rowFrom(n,T.head,obj,null),dirty:true,del:false})}
 set(n,r,col,val){const T=this.tab(n);const k=T.head.indexOf(col);if(k<0)return;r.v[k]=val;r.dirty=true}
 get(n,r,col){const T=this.tab(n);return E.cell(n,col,r.v[T.head.indexOf(col)])}
 del(n,match){const r=this.find(n,match);if(r)r.del=true;return!!r}
 delRow(r){r.del=true}
 changes(){const out={};let n=0;
  for(const name in this.t){const T=this.t[name];const c={updates:[],appends:[],deletes:[]};
   for(const r of T.rows){if(r.i===null){if(!r.del)c.appends.push(r.v)}else if(r.del)c.deletes.push(r.i);else if(r.dirty)c.updates.push({i:r.i,v:r.v})}
   c.deletes.sort((a,b)=>b-a);if(c.updates.length||c.appends.length||c.deletes.length){out[name]=c;n++}}
  return n?out:null}
}

const Engine={
 settings(book){const o={};DEFAULT_SETTINGS.forEach(s=>o[s[0]]=s[1]);try{book.rows('Settings').forEach(r=>{if(r.Key)o[r.Key]=String(r.Value)})}catch(e){}return o},
 setSetting(book,key,value){let note='';DEFAULT_SETTINGS.forEach(s=>{if(s[0]===key)note=s[2]});book.upsert('Settings',{Key:key},{Key:key,Value:String(value),Note:note})},
 // The data that the app shows. Same shape as the Apps Script version.
 getAll(snap,meta){
  if(snap.missing.length)return{needsSetup:true,missing:snap.missing,me:meta.me};
  const b=new Book(snap);const num=E.num,yes=E.yes;
  const pantry=b.rows('Pantry').filter(r=>r.Id&&r.Name).map(r=>({id:String(r.Id),name:String(r.Name),cat:String(r.Category||'Pantry Staples'),qty:num(r.Qty,1),
   unit:String(r.Unit||'ea'),added:String(r.Added||''),exp:String(r.UseBy||''),src:String(r.Source||''),by:String(r.UpdatedBy||'')}));
  const plan={};
  b.rows('Plan').forEach(r=>{const k=MEAL_KEYS[r.Meal];if(!k||!r.Date||!r.Recipe)return;const d=plan[r.Date]=plan[r.Date]||{};
   d[k]={id:String(r.RecipeId||''),name:String(r.Recipe)};if(r.Servings!==''&&r.Servings!==null){const s=num(r.Servings,0);if(s)d[k].servings=s}});
  b.rows('Prep').forEach(r=>{if(!r.Id||!r.Date||!r.Task)return;const d=plan[r.Date]=plan[r.Date]||{};(d.prep=d.prep||[]).push({id:String(r.Id),t:String(r.Task),done:yes(r.Done)})});
  const recipes=b.rows('Recipes').filter(r=>r.Id&&r.Name).map(r=>({id:String(r.Id),n:String(r.Name),cu:String(r.Cuisine||''),t:num(r.Minutes,30),sv:num(r.Servings,4)||4,
   meal:String(r.Meals||'lunch, dinner'),kid:yes(r.KidFriendly),party:yes(r.PartyDish),taste:num(r.Taste,7),kcal:num(r.Calories,400),p:num(r.Protein,15),c:num(r.Carbs,40),f:num(r.Fat,15),
   diets:String(r.Diets||''),al:String(r.Allergens||''),prep:String(r.PrepAhead||''),ing:String(r.Ingredients||''),st:String(r.Steps||'')}));
  const profiles={};
  b.rows('Profiles').forEach(r=>{if(!r.Key)return;profiles[String(r.Key)]={name:String(r.Name||r.Key),kcal:num(r.Calories,2000),p:num(r.Protein,100),c:num(r.Carbs,220),f:num(r.Fat,65),
   diets:String(r.Diets||'').split(',').map(s=>s.trim()).filter(String),allergies:String(r.Allergies||''),kid:yes(r.KidBoost)}});
  const cut=E.ymd(new Date(Date.now()-90*864e5));
  const log=b.rows('MealLog').filter(r=>r.Id&&String(r.Date)>=cut).map(r=>({id:String(r.Id),date:String(r.Date),pk:String(r.Profile),rid:String(r.RecipeId||''),name:String(r.Recipe||''),
   kcal:num(r.Calories),p:num(r.Protein),c:num(r.Carbs),f:num(r.Fat)}));
  const st=Engine.settings(b);let checks={};try{checks=JSON.parse(st.party_checks||'{}')||{}}catch(e){checks={}}
  const party={guests:num(st.party_guests,12)||12,diets:String(st.party_diets||'').split(',').map(s=>s.trim()).filter(String),
   menu:st.party_menu?String(st.party_menu).split(',').map(s=>s.trim()).filter(String):null,checks};
  const my={};for(const k in st)if(meta.me&&k.endsWith(':'+meta.me))my[k.slice(0,-meta.me.length-1)]=st[k];
  return{version:snap.version,me:meta.me,sheetUrl:meta.url||'',sheetName:meta.name||'',owner:meta.owner||'',pantry,plan,recipes,profiles,log,party,imported:{},
   settings:{calendar_name:st.calendar_name,breakfast_time:st.breakfast_time,lunch_time:st.lunch_time,dinner_time:st.dinner_time,prep_time:st.prep_time},my}},
 // Applies the app's changes to a fresh snapshot. Returns the row changes to write.
 apply(snap,ops,who,at){const b=new Book(snap);for(const o of ops||[])Engine.one(b,o,who,at);return b.changes()},
 one(b,o,who,at){const num=E.num;
  switch(o.t){
   case'recipe.put':{const x=o.recipe;b.upsert('Recipes',{Id:x.id},{Id:x.id,Name:x.n,Cuisine:x.cu,Minutes:num(x.t,30),Servings:num(x.sv,4),Meals:x.meal,KidFriendly:x.kid?'yes':'no',PartyDish:'no',
    Taste:num(x.taste,7),Calories:num(x.kcal),Protein:num(x.p),Carbs:num(x.c),Fat:num(x.f),Diets:x.diets,Allergens:x.al,PrepAhead:x.prep,Ingredients:x.ing,Steps:x.st});break}
   case'recipe.del':if(isAI(o.id))b.del('Recipes',{Id:o.id});break;
   case'item.put':{const x=o.item;b.upsert('Pantry',{Id:x.id},{Id:x.id,Name:x.name,Category:x.cat,Qty:num(x.qty,1),Unit:x.unit,Added:x.added,UseBy:x.exp,Source:x.src||'',UpdatedAt:at,UpdatedBy:who});break}
   case'item.del':b.del('Pantry',{Id:o.id});break;
   case'item.adjust':{const r=b.find('Pantry',{Id:o.id});if(!r)break;const q=Math.round((num(b.get('Pantry',r,'Qty'),0)+num(o.delta,0))*100)/100;
    if(q<=0.01&&o.delIfZero){b.delRow(r);break}b.set('Pantry',r,'Qty',Math.max(0,q));b.set('Pantry',r,'UpdatedAt',at);b.set('Pantry',r,'UpdatedBy',who);break}
   case'plan.set':{const meal=MEALS[o.slot];if(!meal)break;
    if(!o.recipeId){while(b.del('Plan',{Date:o.date,Meal:meal}));break}
    b.upsert('Plan',{Date:o.date,Meal:meal},{Date:o.date,Meal:meal,RecipeId:o.recipeId,Recipe:o.recipe,Servings:o.servings||'',UpdatedAt:at,UpdatedBy:who});break}
   case'prep.add':b.upsert('Prep',{Id:o.id},{Id:o.id,Date:o.date,Task:o.task,Done:'no',UpdatedAt:at,UpdatedBy:who});break;
   case'prep.done':{const r=b.find('Prep',{Id:o.id});if(r){b.set('Prep',r,'Done',o.done?'yes':'no');b.set('Prep',r,'UpdatedAt',at);b.set('Prep',r,'UpdatedBy',who)}break}
   case'prep.del':b.del('Prep',{Id:o.id});break;
   case'profiles.set':for(const k of Object.keys(o.profiles||{})){const p=o.profiles[k];
    b.upsert('Profiles',{Key:k},{Key:k,Name:p.name,Calories:num(p.kcal),Protein:num(p.p),Carbs:num(p.c),Fat:num(p.f),Diets:(p.diets||[]).join(', '),Allergies:p.allergies||'',KidBoost:p.kid?'yes':'no'})}break;
   case'log.add':{const e=o.entry;b.upsert('MealLog',{Id:e.id},{Id:e.id,Date:e.date,Profile:e.pk,RecipeId:e.rid,Recipe:e.name,Calories:e.kcal,Protein:e.p,Carbs:e.c,Fat:e.f,LoggedBy:who});break}
   case'log.del':b.del('MealLog',{Id:o.id});break;
   case'log.prune':for(const r of b.rows('MealLog'))if(String(r.Date)<String(o.before))b.delRow(r._r);break;
   case'party.set':{const p=o.party;Engine.setSetting(b,'party_guests',p.guests);Engine.setSetting(b,'party_diets',(p.diets||[]).join(', '));
    Engine.setSetting(b,'party_menu',p.menu?p.menu.join(', '):'');Engine.setSetting(b,'party_checks',JSON.stringify(p.checks||{}));break}
   case'setting.set':Engine.setSetting(b,String(o.key),o.value);break;
   case'pantry.sample':{if(o.replace)for(const r of b.rows('Pantry'))b.delRow(r._r);
    for(const row of Engine.sampleRows(who,at))b.tab('Pantry').rows.push({i:null,v:row,dirty:true,del:false});break}
   default:throw new Error('Unknown change type: '+o.t)}},
 sampleRows(who,at,now){const t=now||new Date();const base=new Date(t.getFullYear(),t.getMonth(),t.getDate());
  return SEED_PANTRY.map((s,i)=>['s'+t.getTime().toString(36)+i,s[0],s[1],s[2],s[3],E.ymd(base),E.ymd(new Date(base.getFullYear(),base.getMonth(),base.getDate()+s[4])),'sample',at,who])},
 // The first rows of each tab for a new pantry (header included).
 startRows(names,sample,who,at){const r={};for(const n of Object.keys(TABS))r[n]=[E.headRow(n)];
  r.Recipes=r.Recipes.concat(SEED_RECIPES.map(x=>x.slice()));
  r.Profiles.push(['A',names[0]||'Partner A',2300,140,260,75,'','','no'],['B',names[1]||'Partner B',1800,100,200,60,'','','no'],['F','Family',2000,110,230,70,'','','yes']);
  r.Settings=r.Settings.concat(DEFAULT_SETTINGS.map(x=>x.slice()));
  if(sample)r.Pantry=r.Pantry.concat(Engine.sampleRows(who,at));return r}
};
// ====== where the tabs are kept ======
// DemoStore: the tabs stay in this browser only (localStorage). Nothing goes to Google.
class DemoStore{
 constructor(){this.key='pp-demo-v1';this.who='demo';this.meta={me:'demo',name:'Demo pantry (this browser only)',url:'',owner:''};
  let d=null;try{d=JSON.parse(localStorage.getItem(this.key)||'null')}catch(e){}
  if(!d||!d.tabs){d={version:1,tabs:Engine.startRows(['You','Partner'],true,'demo',E.stamp())};this.d=d;this.save()}else this.d=d}
 save(){try{localStorage.setItem(this.key,JSON.stringify(this.d))}catch(e){}}
 reset(){try{localStorage.removeItem(this.key)}catch(e){}this.d={version:(this.d.version||1)+1,tabs:Engine.startRows(['You','Partner'],true,'demo',E.stamp())};this.save()}
 async version(){return this.d.version}
 async read(){return E.snapFromValues(this.d.version,JSON.parse(JSON.stringify(this.d.tabs)))}
 async write(ch){for(const n in ch){const rows=this.d.tabs[n];const c=ch[n];
   for(const u of c.updates)rows[u.i]=u.v.slice();for(const a of c.appends)rows.push(a.slice());for(const i of c.deletes)rows.splice(i,1)}
  this.d.version++;this.save();return this.d.version}
 async addTabs(){}
}

// SheetStore: the tabs are in a Google Sheet in the owner's Drive. The browser reads and writes it with the Sheets API.
class SheetStore{
 constructor(id,who){this.id=id;this.who=who;this.ids=null;this.meta={me:who,name:'',url:'',owner:''}}
 async props(force){if(this.ids&&!force)return this.ids;
  const r=await G.json(G.SHEETS+this.id+'?fields=properties.title,sheets.properties(sheetId,title)');
  this.ids={};for(const s of r.sheets||[])this.ids[s.properties.title]=s.properties.sheetId;this.meta.name=(r.properties||{}).title||'';return this.ids}
 // The version is the time of the last change to the file. A change by hand in the sheet also changes it.
 async version(){const f=await G.json(G.DRIVE+'files/'+this.id+'?fields=modifiedTime,name,webViewLink,owners(displayName,emailAddress)&supportsAllDrives=true');
  this.meta.name=f.name||this.meta.name;this.meta.url=f.webViewLink||'';const o=(f.owners||[])[0];this.meta.owner=o?(o.displayName||o.emailAddress||''):'';return f.modifiedTime||''}
 async read(){const ids=await this.props();const names=Object.keys(TABS).filter(n=>n in ids);const vals={};
  const [ver,res]=await Promise.all([this.version(),names.length?G.json(G.SHEETS+this.id+'/values:batchGet?'+names.map(n=>'ranges='+encodeURIComponent("'"+n+"'")).join('&')+'&valueRenderOption=UNFORMATTED_VALUE&dateTimeRenderOption=SERIAL_NUMBER&majorDimension=ROWS'):{valueRanges:[]}]);
  (res.valueRanges||[]).forEach((vr,k)=>{vals[names[k]]=vr.values||[]});
  return E.snapFromValues(ver,vals)}
 static cellData(v){if(typeof v==='number')return{userEnteredValue:{numberValue:v}};if(typeof v==='boolean')return{userEnteredValue:{boolValue:v}};return{userEnteredValue:{stringValue:v===null||v===undefined?'':String(v)}}}
 static rowData(v){return{values:v.map(SheetStore.cellData)}}
 // All row changes go to Google in one call. Google applies the requests in order, and all or none.
 // Order: change rows, add rows at the end, then delete rows from the bottom up (so row numbers stay correct).
 async write(ch){const ids=await this.props();const req=[];
  for(const n in ch)for(const u of ch[n].updates)req.push({updateCells:{start:{sheetId:ids[n],rowIndex:u.i,columnIndex:0},rows:[SheetStore.rowData(u.v)],fields:'userEnteredValue'}});
  for(const n in ch)if(ch[n].appends.length)req.push({appendCells:{sheetId:ids[n],rows:ch[n].appends.map(SheetStore.rowData),fields:'userEnteredValue'}});
  for(const n in ch)for(const i of ch[n].deletes)req.push({deleteDimension:{range:{sheetId:ids[n],dimension:'ROWS',startIndex:i,endIndex:i+1}}});
  if(req.length)await G.json(G.SHEETS+this.id+':batchUpdate',{method:'POST',body:{requests:req}});
  return this.version()}
 // Adds the tabs that are missing, with their first rows. Tabs that exist do not change.
 async addTabs(rowsByTab,removeBlank){const ids=await this.props(true);const req=[];let nid=Date.now()%1e6*100;
  const mk=(title,rows,widths,textCols,index)=>{const sid=++nid;const cols=Math.max(...rows.map(r=>r.length),1);
   req.push({addSheet:{properties:{sheetId:sid,title,index,gridProperties:{rowCount:Math.max(200,rows.length+100),columnCount:Math.max(cols,3),frozenRowCount:title==='Read me'?0:1}}}});
   for(const c of textCols||[])req.push({repeatCell:{range:{sheetId:sid,startColumnIndex:c,endColumnIndex:c+1},cell:{userEnteredFormat:{numberFormat:{type:'TEXT'}}},fields:'userEnteredFormat.numberFormat'}});
   req.push({updateCells:{start:{sheetId:sid,rowIndex:0,columnIndex:0},rows:rows.map(SheetStore.rowData),fields:'userEnteredValue'}});
   if(title!=='Read me')req.push({repeatCell:{range:{sheetId:sid,startRowIndex:0,endRowIndex:1},cell:{userEnteredFormat:{textFormat:{bold:true},backgroundColor:{red:.95,green:.7,blue:.13}}},fields:'userEnteredFormat(textFormat,backgroundColor)'}});
   for(const [c,w] of widths||[])req.push({updateDimensionProperties:{range:{sheetId:sid,dimension:'COLUMNS',startIndex:c,endIndex:c+1},properties:{pixelSize:w},fields:'pixelSize'}})};
  let made=[];if(!('Read me' in ids)){mk('Read me',READ_ME,[[0,760]],[],0);made.push('Read me')}
  for(const n of Object.keys(TABS)){if(n in ids||!rowsByTab[n])continue;
   const w=n==='Recipes'?[[16,420],[17,420]]:n==='Settings'?[[1,320],[2,420]]:[];
   mk(n,rowsByTab[n],w,(TEXT_FMT_COLS[n]||[]).map(h=>TABS[n].indexOf(h)),undefined);made.push(n)}
  if(removeBlank)for(const t of ['Sheet1','Sheet 1'])if(t in ids)req.push({deleteSheet:{sheetId:ids[t]}});
  if(req.length)await G.json(G.SHEETS+this.id+':batchUpdate',{method:'POST',body:{requests:req}});
  await this.props(true);return made}
}

// ====== the backend: the functions that the app page calls ======
function makeBackend(store,{google}={}){
 const at=()=>E.stamp();
 return{
  store,
  async getAll(){const snap=await store.read();return Engine.getAll(snap,store.meta)},
  async getVersion(){return store.version()},
  // Reads fresh rows, makes the changes, and writes them. If the file changed between the read and the write
  // (the partner saved at the same moment), it reads again, so that no row number is out of date.
  async applyOps(ops){let snap,ch;for(let k=0;k<3;k++){snap=await store.read();ch=Engine.apply(snap,ops,store.who,at());
    if(!ch)return{before:snap.version,version:snap.version};if(k===2||await store.version()===snap.version)break}
   const version=await store.write(ch);return{before:snap.version,version}},
  async setupFromApp(names,sample){const n=(names||[]).map(s=>String(s||'').trim().slice(0,40));
   return store.addTabs(Engine.startRows([n[0]||'Partner A',n[1]||'Partner B'],!!sample,store.who,at()),true)},
  async loadSamplePantry(replace){return this.applyOps([{t:'pantry.sample',replace:!!replace}])},
  ...(google?{
   ocrReceipt:(b64,mime)=>G.ocr(b64,mime),
   calendarSync:(events,from,to,calId)=>G.calendarSync(events,from,to,calId),
   createMealCalendar:(name)=>G.createCalendar(name)
  }:{})
 }}
// ====== Google: sign-in and the Google APIs ======
// Sign-in uses Google Identity Services (a pop-up). The browser gets a pass (access token) that lasts about 1 hour.
// The app asks only for "drive.file": the files that this app made or that the person picked. It cannot see other Drive files.
const CFG_G=window.PANTRY_CONFIG||{};
const G={
 SHEETS:'https://sheets.googleapis.com/v4/spreadsheets/',
 DRIVE:'https://www.googleapis.com/drive/v3/',
 CALAPI:'https://www.googleapis.com/calendar/v3/',
 SCOPE:'https://www.googleapis.com/auth/drive.file',
 CAL_SCOPE:'https://www.googleapis.com/auth/calendar.app.created',
 token:'',exp:0,scope:'',email:'',name:'',lost:false,
 configured(){return!!(CFG_G.clientId&&/\.apps\.googleusercontent\.com$/.test(CFG_G.clientId))},
 pickerReady(){return!!(CFG_G.apiKey&&CFG_G.projectNumber)},
 load(src,have){return new Promise((res,rej)=>{if(have&&have()){res();return}
  const s=document.createElement('script');s.src=src;s.async=true;s.onload=()=>res();s.onerror=()=>rej(new Error('LOAD_FAILED'));document.head.appendChild(s)})},
 async preload(){if(!G.configured())return;try{await G.load('https://accounts.google.com/gsi/client',()=>window.google&&google.accounts&&google.accounts.oauth2)}catch(e){}},
 save(){try{sessionStorage.setItem('pp-tok',JSON.stringify({t:G.token,e:G.exp,s:G.scope}))}catch(e){}},
 restore(){try{const o=JSON.parse(sessionStorage.getItem('pp-tok')||'null');if(o&&o.t&&o.e>Date.now()+60000){G.token=o.t;G.exp=o.e;G.scope=o.s||'';return true}}catch(e){}return false},
 has(scope){return(' '+G.scope+' ').includes(' '+scope+' ')},
 // Opens Google's sign-in pop-up. Call it only from a tap: phones block pop-ups that a tap did not open.
 signIn(extraScope){return new Promise((res,rej)=>{
  if(!window.google||!google.accounts||!google.accounts.oauth2){rej(new Error('GSI_NOT_LOADED'));return}
  const scope=[G.SCOPE].concat(extraScope?[extraScope]:[]).join(' ');let hint='';try{hint=localStorage.getItem('pp-email')||''}catch(e){}
  const tc=google.accounts.oauth2.initTokenClient({client_id:CFG_G.clientId,scope,include_granted_scopes:true,login_hint:hint,
   callback:r=>{if(r.error){rej(new Error('SIGNIN:'+r.error));return}
    if(!google.accounts.oauth2.hasGrantedAllScopes(r,G.SCOPE)){rej(new Error('NO_DRIVE_SCOPE'));return}
    if(extraScope&&!google.accounts.oauth2.hasGrantedAllScopes(r,extraScope)){rej(new Error('NO_EXTRA_SCOPE'));return}
    G.token=r.access_token;G.exp=Date.now()+(Number(r.expires_in)||3599)*1000;G.scope=r.scope||scope;G.lost=false;G.save();res(r)},
   error_callback:e=>rej(new Error('SIGNIN:'+(e&&e.type||'closed')))});
  tc.requestAccessToken({prompt:''})})},
 signOut(){try{if(G.token&&window.google&&google.accounts)google.accounts.oauth2.revoke(G.token,()=>{})}catch(e){}G.token='';G.exp=0;G.scope='';try{sessionStorage.removeItem('pp-tok')}catch(e){}},
 // One call to a Google API. A 401 means the pass ended: the app asks the person to reconnect.
 async req(url,{method='GET',body,headers={}}={}){
  if(!G.token||Date.now()>G.exp-30000){G.lost=true;throw Object.assign(new Error('AUTH'),{auth:true})}
  const h=Object.assign({Authorization:'Bearer '+G.token},headers);let b=body;
  if(body!==undefined&&!(body instanceof Blob)&&typeof body!=='string'){h['Content-Type']='application/json';b=JSON.stringify(body)}
  let r;try{r=await fetch(url,{method,headers:h,body:b})}catch(e){throw new Error('NETWORK: '+(e&&e.message||e))}
  if(r.status===401){G.lost=true;throw Object.assign(new Error('AUTH'),{auth:true})}
  if(!r.ok){let m='';try{const j=await r.json();m=j.error&&(j.error.message||j.error.status)||''}catch(e){}throw Object.assign(new Error('GOOGLE '+r.status+': '+m),{status:r.status})}
  return r},
 async json(url,o){const r=await G.req(url,o);if(r.status===204)return{};const t=await r.text();return t?JSON.parse(t):{}},
 async me(){const r=await G.json(G.DRIVE+'about?fields=user(emailAddress,displayName)');G.email=(r.user&&r.user.emailAddress)||'';G.name=(r.user&&r.user.displayName)||'';
  try{localStorage.setItem('pp-email',G.email)}catch(e){}return G.email},
 // The spreadsheets that this app can open: the ones it made, and the ones the person picked.
 async listSheets(){const q=encodeURIComponent("mimeType='application/vnd.google-apps.spreadsheet' and trashed=false");
  const r=await G.json(G.DRIVE+'files?q='+q+'&orderBy=modifiedTime%20desc&pageSize=20&fields=files(id,name,modifiedTime,owners(displayName,emailAddress))&supportsAllDrives=true&includeItemsFromAllDrives=true');
  return r.files||[]},
 async createSheet(name){const r=await G.json(G.DRIVE+'files?fields=id',{method:'POST',body:{name,mimeType:'application/vnd.google-apps.spreadsheet',appProperties:{pantryApp:'1'}}});return r.id},
 // Shares the sheet as Editor. Google sends the person an email with the message.
 async share(id,email,message){return G.json(G.DRIVE+'files/'+id+'/permissions?sendNotificationEmail=true&emailMessage='+encodeURIComponent(message)+'&supportsAllDrives=true',
  {method:'POST',body:{type:'user',role:'writer',emailAddress:email}})},
 // Google Picker: the partner picks the shared sheet one time. After that, this app may open it.
 async pick(fileId){if(!G.pickerReady())throw new Error('NO_PICKER');await G.load('https://apis.google.com/js/api.js',()=>window.gapi&&gapi.load);
  await new Promise((res,rej)=>gapi.load('picker',{callback:res,onerror:()=>rej(new Error('LOAD_FAILED'))}));
  return new Promise(res=>{const P_=google.picker;const view=new P_.DocsView(P_.ViewId.SPREADSHEETS).setMode(P_.DocsViewMode.LIST).setIncludeFolders(false);
   if(fileId&&view.setFileIds)view.setFileIds(fileId);
   const pk=new P_.PickerBuilder().addView(view).setOAuthToken(G.token).setDeveloperKey(CFG_G.apiKey).setAppId(String(CFG_G.projectNumber))
    .setTitle('Pick the pantry sheet').setCallback(d=>{const a=d[P_.Response.ACTION];if(a===P_.Action.PICKED){const doc=d[P_.Response.DOCUMENTS][0];res({id:doc[P_.Document.ID],name:doc[P_.Document.NAME]})}else if(a===P_.Action.CANCEL)res(null)}).build();
   pk.setVisible(true)})},
 // Receipt photo: Google Drive reads the text (OCR). The photo is a temporary Google Doc for a few seconds, then the app deletes it.
 async ocr(b64,mime){const bd='pantry'+Date.now();const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
  const meta=JSON.stringify({name:'Pantry receipt (temporary)',mimeType:'application/vnd.google-apps.document'});
  const blob=new Blob(['--'+bd+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+meta+'\r\n--'+bd+'\r\nContent-Type: '+(mime||'image/jpeg')+'\r\n\r\n',bin,'\r\n--'+bd+'--']);
  const up=await G.json('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&ocrLanguage=en&fields=id',{method:'POST',body:blob,headers:{'Content-Type':'multipart/related; boundary='+bd}});
  try{const r=await G.req(G.DRIVE+'files/'+up.id+'/export?mimeType=text/plain');return await r.text()}
  finally{try{await G.req(G.DRIVE+'files/'+up.id,{method:'DELETE'})}catch(e){}}},
 // Google Calendar: the app makes its own calendar and changes only that calendar.
 async createCalendar(name){const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
  const r=await G.json(G.CALAPI+'calendars',{method:'POST',body:{summary:name||'Meal Plan & Prep',description:'Meals and prep tasks from Pantry & Plate',timeZone:tz}});return{id:r.id,name:r.summary}},
 hash(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return(h>>>0).toString(36)},
 async calendarSync(events,from,to,calId){if(!calId)return{needCalendar:true};const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
  const base=G.CALAPI+'calendars/'+encodeURIComponent(calId)+'/events';
  const tMin=new Date(from+'T00:00:00').toISOString(),tMax=new Date(new Date(to+'T00:00:00').getTime()+864e5).toISOString();
  let list;try{list=await G.json(base+'?singleEvents=true&maxResults=250&privateExtendedProperty='+encodeURIComponent('pantryApp=1')+'&timeMin='+encodeURIComponent(tMin)+'&timeMax='+encodeURIComponent(tMax))}
  catch(e){if(e.status===404||e.status===403)return{needCalendar:true,gone:true};throw e}
  const have={};let made=0,changed=0,removed=0;
  for(const ev of list.items||[]){const p=(ev.extendedProperties||{}).private||{};if(p.pantryApp!=='1')continue;
   if(have[p.slot]){await G.req(base+'/'+ev.id,{method:'DELETE'});removed++;continue}have[p.slot]=ev}
  const want={};for(const e of events||[])want[e.key]=e;
  for(const k of Object.keys(want)){const e=want[k];const h=G.hash(e.summary+'|'+e.start+'|'+e.end+'|'+e.desc);
   const body={summary:e.summary,description:e.desc,start:{dateTime:e.start,timeZone:tz},end:{dateTime:e.end,timeZone:tz},reminders:{useDefault:false},extendedProperties:{private:{pantryApp:'1',slot:k,hash:h}}};
   const ev=have[k];if(!ev){await G.json(base,{method:'POST',body});made++}
   else if(((ev.extendedProperties||{}).private||{}).hash!==h){await G.json(base+'/'+ev.id,{method:'PATCH',body});changed++}}
  for(const k of Object.keys(have))if(!want[k]){await G.req(base+'/'+have[k].id,{method:'DELETE'});removed++}
  return{made,changed,removed}}
};
// ====== DATA: shelf-life knowledge ======
// [pattern, canonical name, category, days, unit, default qty]
const KB=[
['olive oil|avocado oil|vegetable oil|canola|cooking oil|\\boil\\b','Cooking oil','Pantry Staples',365,'cup',4],
['coconut milk','Coconut milk','Pantry Staples',730,'can',2],
['almond milk|oat milk|soy milk','Plant milk','Dairy & Eggs',10,'qt',1],
['peanut butter','Peanut butter','Pantry Staples',180,'oz',16],
['sour cream','Sour cream','Dairy & Eggs',14,'oz',16],
['cream cheese','Cream cheese','Dairy & Eggs',21,'oz',8],
['heavy cream|whipping cream|\\bcream\\b','Heavy cream','Dairy & Eggs',10,'cup',2],
['tortilla chip|\\bchips\\b','Tortilla chips','Pantry Staples',60,'oz',16],
['tortilla|\\bwraps?\\b','Tortillas','Pantry Staples',14,'ea',10],
['crushed tomato|diced tomato|canned tomato|tomato puree|tomato sauce|tomato paste','Canned tomatoes','Pantry Staples',730,'can',2],
['marinara|pasta sauce','Marinara sauce','Pantry Staples',365,'oz',24],
['rotisserie','Rotisserie chicken','Proteins',3,'lb',2.5],
['frozen chicken|chicken.*frozen','Frozen chicken breast','Proteins',180,'lb',3],
['chicken|chkn','Chicken breast','Proteins',2,'lb',2],
['ground turkey|turkey','Ground turkey','Proteins',2,'lb',1],
['ground beef|beef|steak','Beef','Proteins',2,'lb',1],
['salmon|\\bfish\\b|cod|tilapia','Salmon','Proteins',2,'lb',1],
['shrimp|prawn','Shrimp (frozen)','Proteins',180,'lb',2],
['tofu','Tofu','Proteins',21,'oz',14],
['bacon','Bacon','Proteins',7,'oz',12],
['frozen berr|berr.*frozen','Frozen berries','Costco Bulk',180,'lb',3],
['spinach|palak','Spinach','Produce',5,'oz',10],
['strawberr','Strawberries','Produce',4,'oz',16],
['blueberr','Blueberries','Produce',6,'oz',12],
['raspberr|blackberr|berr','Berries','Produce',4,'oz',12],
['avocado','Avocados','Produce',4,'ea',4],
['banana','Bananas','Produce',5,'ea',6],
['pineapple','Pineapple','Produce',4,'ea',1],
['apple','Apples','Produce',21,'ea',6],
['tomato','Tomatoes','Produce',5,'ea',4],
['onion','Onions','Produce',30,'ea',4],
['garlic','Garlic','Produce',60,'clove',20],
['ginger','Ginger','Produce',21,'oz',4],
['cilantro|coriander leaves|dhania','Cilantro','Produce',7,'bunch',1],
['\\bmint\\b','Mint','Produce',7,'bunch',1],
['green chil|serrano|jalapeno|thai chil','Green chilies','Produce',10,'ea',8],
['sweet potato','Sweet potatoes','Produce',21,'lb',3],
['potato','Potatoes','Produce',30,'lb',5],
['bell pepper|capsicum|peppers','Bell peppers','Produce',7,'ea',3],
['broccoli|brocc','Broccoli','Produce',5,'oz',16],
['carrot','Carrots','Produce',21,'lb',2],
['cucumber|cuke','Cucumbers','Produce',7,'ea',3],
['lemon','Lemons','Produce',21,'ea',4],
['\\blimes?\\b','Limes','Produce',21,'ea',4],
['mushroom','Mushrooms','Produce',6,'oz',8],
['zucchini','Zucchini','Produce',6,'ea',2],
['green bean','Green beans','Produce',6,'oz',12],
['cauliflower','Cauliflower','Produce',7,'ea',1],
['lettuce|romaine|salad|greens|arugula','Salad greens','Produce',5,'oz',10],
['\\bcorn\\b','Corn','Produce',4,'ea',4],
['grape','Grapes','Produce',7,'oz',16],
['orange|mandarin|clementine|cutie','Mandarins','Produce',14,'ea',8],
['okra|bhindi','Okra','Produce',4,'oz',12],
['eggplant|brinjal','Eggplant','Produce',6,'ea',2],
['\\bmilk\\b','Milk','Dairy & Eggs',7,'gal',1],
['yogurt|yoghurt|dahi|\\bcurd\\b','Yogurt','Dairy & Eggs',14,'oz',32],
['paneer','Paneer','Dairy & Eggs',10,'oz',14],
['cheddar|shredded cheese|mexican blend','Cheddar cheese','Dairy & Eggs',28,'oz',16],
['mozzarella','Mozzarella','Dairy & Eggs',21,'oz',16],
['parmesan|parmigiano','Parmesan','Dairy & Eggs',60,'oz',6],
['feta','Feta','Dairy & Eggs',14,'oz',8],
['cheese','Cheese','Dairy & Eggs',21,'oz',8],
['ghee','Ghee','Pantry Staples',180,'oz',16],
['butter','Butter','Dairy & Eggs',60,'oz',16],
['\\beggs?\\b','Eggs','Dairy & Eggs',28,'ea',12],
['chickpea|garbanzo|chana|chole','Chickpeas (canned)','Pantry Staples',730,'can',2],
['lentil|\\bdal\\b|toor|masoor|moong|urad','Lentils','Pantry Staples',365,'cup',4],
['black bean|kidney bean|rajma|pinto','Beans (canned)','Pantry Staples',730,'can',2],
['basmati|\\brice\\b','Basmati rice','Pantry Staples',365,'lb',5],
['spaghetti|penne|pasta|macaroni|noodle|fusilli','Pasta','Pantry Staples',365,'oz',16],
['quinoa','Quinoa','Pantry Staples',365,'cup',3],
['\\boats?\\b|oatmeal','Rolled oats','Pantry Staples',365,'cup',6],
['flour|atta|maida','Flour','Pantry Staples',180,'cup',10],
['soy sauce|tamari','Soy sauce','Pantry Staples',730,'tbsp',30],
['honey','Honey','Pantry Staples',730,'tbsp',30],
['almond|cashew|walnut|pistachio|\\bnuts\\b','Nuts','Pantry Staples',180,'oz',16],
['naan|roti|chapati','Naan','Pantry Staples',7,'ea',4],
['bread|bagel|bun','Bread','Pantry Staples',7,'ea',1],
['garam masala|turmeric|cumin|chili powder|spice|masala|paprika','Spices','Pantry Staples',365,'jar',1],
['sugar','Sugar','Pantry Staples',730,'cup',4],
['\\bsalt\\b','Salt','Pantry Staples',1825,'cup',2],
['cereal|granola','Cereal','Pantry Staples',180,'oz',16],
['coffee','Coffee','Pantry Staples',180,'oz',16],
['frozen','Frozen food','Pantry Staples',180,'ea',1]
].map(([p,n,c,d,u,q])=>({re:new RegExp(p,'i'),n,c,d,u,q}));
const CATS=['Produce','Dairy & Eggs','Proteins','Pantry Staples','Costco Bulk'];
const UNITS=['ea','oz','lb','g','kg','cup','tbsp','tsp','ml','l','qt','gal','can','bunch','clove','jar','pack'];
const UF={g:['m',1],kg:['m',1000],oz:['m',28.35],lb:['m',453.6],ml:['v',1],l:['v',1000],tsp:['v',4.93],tbsp:['v',14.8],cup:['v',236.6],qt:['v',946],gal:['v',3785]};
const DIETS=[['vegetarian','Vegetarian','veg'],['vegan','Vegan','vegan'],['gluten-free','Gluten-free','gf'],['dairy-free','Dairy-free','df'],['nut-free','Nut-free','nf'],['egg-free','Egg-free','ef']];


// ====== recipes: read from the Recipes tab of the sheet ======
// One ingredient line: "qty; unit; name; words to find it in the pantry; optional"
let R=[],RAW_R=[];
function compileRecipes(rows){return(rows||[]).map(x=>{const d={};String(x.diets||'').toLowerCase().split(/[,\s]+/).filter(Boolean).forEach(k=>d[k]=1);
 const ing=String(x.ing||'').split(/\n/).map(l=>l.trim()).filter(Boolean).map(l=>{const p=l.split(';').map(s=>s.trim());const lab=p[2]||'',m=p[3]||lab;let re;
  try{re=new RegExp(m,'i')}catch(e){re=new RegExp(m.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i')}
  return{re,l:lab,q:Number(p[0])||1,u:p[1]||'ea',o:/^opt/i.test(p[4]||'')}}).filter(g=>g.l);
 return{id:String(x.id),n:String(x.n),cu:String(x.cu||''),t:Number(x.t)||30,sv:Number(x.sv)||4,meal:String(x.meal||'').toLowerCase().split(/[,\s]+/).filter(Boolean),
  kid:x.kid?1:0,party:x.party?1:0,taste:Number(x.taste)||7,kcal:Number(x.kcal)||0,p:Number(x.p)||0,c:Number(x.c)||0,f:Number(x.f)||0,d,
  al:String(x.al||'').toLowerCase().split(/[,;]+/).map(s=>s.trim()).filter(Boolean),prep:String(x.prep||''),ing,st:String(x.st||'').split(/\n/).map(s=>s.trim()).filter(Boolean)}})}

// ====== helpers ======
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parseY=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const daysLeft=exp=>Math.round((parseY(exp)-today())/864e5);
const fmtDate=s=>parseY(s).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'});
const fq=q=>{q=Number(q)||0;const r=q>=10?Math.round(q):Math.round(q*100)/100;return String(r)};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const conv=(q,from,to,dens=200)=>{if(from===to)return q;const a=UF[from],b=UF[to];if(!a||!b)return null;if(a[0]===b[0])return q*a[1]/b[1];
 // mass <-> volume with a rough density (grams per cup)
 const g=a[0]==='m'?q*a[1]:q*a[1]/236.6*dens;return b[0]==='m'?g/b[1]:g/dens*236.6/b[1]};
function guess(name){const n=String(name||'').trim();if(!n)return null;const k=KB.find(x=>x.re.test(n));const costco=/kirkland|\bks\b|costco/i.test(n);
 if(!k)return{n,c:costco?'Costco Bulk':'Pantry Staples',d:costco?90:30,u:'ea',q:1,known:false};
 return{n:k.n,c:(costco&&k.d>=30)?'Costco Bulk':k.c,d:k.d,u:k.u,q:k.q,known:true}}
function step(u){return({lb:.5,oz:2,cup:.5,gal:.25,qt:.25,tbsp:1,tsp:1,kg:.25,g:50,ml:50,l:.25})[u]||1}

// ====== state ======
const DEF_PROFILES={A:{name:'Partner A',kcal:2300,p:140,c:260,f:75,diets:[],allergies:''},B:{name:'Partner B',kcal:1800,p:100,c:200,f:60,diets:[],allergies:''},F:{name:'Family',kcal:2000,p:110,c:230,f:70,diets:[],allergies:'',kid:true}};
const S={pantry:[],profiles:JSON.parse(JSON.stringify(DEF_PROFILES)),plan:{},log:[],party:{guests:12,diets:[],menu:null,checks:{}},processed:{}};
let P={active:'A',mode:'taste',tab:'pantry',cat:'All',mealF:'any',pview:'grid',showQty:false};
try{Object.assign(P,JSON.parse(localStorage.getItem('pp-prefs')||'{}'))}catch(e){}
const saveP=()=>{try{localStorage.setItem('pp-prefs',JSON.stringify(P))}catch(e){}};
let VER=-1,ME='',SHEET_URL='',SHEET_NAME='',SHEET_OWNER='',MY={},CFG={calendar_name:'Meal Plan & Prep',breakfast_time:'08:00',lunch_time:'12:30',dinner_time:'18:30',prep_time:'17:00'},loaded=false;
// MODE is 'demo' (sample data in this browser) or 'google' (the household's Google Sheet). BE is the backend for the mode.
let MODE='',BE=null,SHEET_ID='';
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsSet=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const JOIN_ID=(()=>{try{const v=new URLSearchParams(location.search).get('join')||'';return/^[\w-]{20,}$/.test(v)?v:''}catch(e){return''}})();
const appLink=()=>{try{return location.origin+location.pathname}catch(e){return''}};

// ====== talking to the data ======
// Every change is a small "op". Ops wait 300 ms, then go to the backend together in one call.
const api=async(fn,...a)=>{if(!BE)throw new Error('NO_BACKEND');if(typeof BE[fn]!=='function')throw new Error('NOT_IN_MODE');return BE[fn](...a)};
const clean=o=>JSON.parse(JSON.stringify(o));
let Q=[],qT=null,flushing=false,needReload=false,saveErr=false;
function op(o){Q.push(o);clearTimeout(qT);qT=setTimeout(flush,300);renderHeader()}
async function flush(){if(flushing||!Q.length||G.lost&&MODE==='google')return;flushing=true;const ops=Q;Q=[];renderHeader();
 try{const r=await api('applyOps',ops,VER);if(r.before!==VER)needReload=true;VER=r.version;saveErr=false}
 catch(e){if(e&&e.auth){Q=ops.concat(Q);flushing=false;authLost();return}
  saveErr=true;needReload=true;toast(googleMsg(e,'the sheet','Could not save that change. Loading the sheet again.'))}
 flushing=false;if(Q.length){flush();return}renderHeader();if(needReload){needReload=false;reload()}}
async function reload(){if(Q.length||flushing){needReload=true;return}
 try{applyData(await api('getAll'))}catch(e){if(e&&e.auth){authLost();return}if(!loaded)bootMsg(e);else toast(googleMsg(e,'the sheet'))}}
function applyData(d){if(d.needsSetup){setupPrompt(d);return}
 VER=d.version;ME=d.me||'';SHEET_URL=d.sheetUrl||'';SHEET_NAME=d.sheetName||'';SHEET_OWNER=d.owner||'';MY=d.my||{};Object.assign(CFG,d.settings||{});
 S.pantry=d.pantry||[];S.plan=d.plan||{};RAW_R=d.recipes||[];R=compileRecipes(RAW_R);
 for(const k of ['A','B','F'])S.profiles[k]=Object.assign({},DEF_PROFILES[k],(d.profiles||{})[k]||{});
 S.log=d.log||[];S.party=Object.assign({guests:12,diets:[],menu:null,checks:{}},d.party||{});S.processed=d.imported||{};
 loaded=true;$('#boot').classList.add('hide');render()}
async function poll(){if(!loaded||document.visibilityState!=='visible'||Q.length||flushing||(MODE==='google'&&G.lost))return;
 try{const v=await api('getVersion');if(v!==VER)reload()}catch(e){if(e&&e.auth)authLost()}}
function googleMsg(e,what,fallback){const m=String(e&&e.message||e||'');
 if(e&&e.auth||/^AUTH/.test(m))return'Your Google sign-in ended. Tap Reconnect at the top.';
 if(/NOT_IN_MODE/.test(m))return'This works only when you sign in with Google. The demo cannot do it.';
 if(/NO_BACKEND/.test(m))return'Sign in or open the demo first.';
 if(/MISSING_TAB/.test(m))return'The sheet is missing a tab. Open Settings > Data > Repair the sheet.';
 if(/GOOGLE (403|404)/.test(m))return'Google did not let me open '+what+'. If this is your partner\'s pantry, ask them to share the sheet with you as an Editor, then pick it again. ('+m.slice(0,140)+')';
 if(/GOOGLE 429/.test(m))return'Google is busy. Wait a minute and try again.';
 if(/GOOGLE 5\d\d/.test(m))return'Google had a problem. Try again in a few seconds.';
 if(/NETWORK|failed to fetch|NetworkError|offline/i.test(m))return'No connection. Check your internet and try again.';
 return fallback||('Something went wrong with '+what+': '+m.slice(0,160))}
function bootMsg(e){const el=$('#boot');el.classList.remove('hide');el.innerHTML=`<h2>Could not open your pantry</h2><p>${esc(googleMsg(e,'the sheet'))}</p><div class="row"><button class="btn" data-act="reloadNow">Try again</button>${MODE==='google'?'<button class="btn alt" data-act="switchSheet">Pick another pantry</button>':''}</div>`}
function setupPrompt(d){const el=$('#boot');el.classList.remove('hide');
 el.innerHTML=`<h2>Repair the sheet</h2><p class="small">The sheet has no tab called ${esc((d.missing||[]).join(', '))}. The app can add the missing tabs. Tabs that are there do not change.</p>
 <div class="grid" style="max-width:420px"><input type="hidden" id="suA" value=""><input type="hidden" id="suB" value=""><input type="checkbox" id="suS" class="hide">
 <button class="btn hot" data-act="doSetup">Add the missing tabs</button><button class="btn alt" data-act="switchSheet">Pick another pantry</button></div>`}

const St={
 putItem(it){const i=S.pantry.findIndex(x=>x.id===it.id);if(i<0)S.pantry.push(it);else S.pantry[i]=it;op({t:'item.put',item:clean(it)})},
 delItem(id){S.pantry=S.pantry.filter(x=>x.id!==id);op({t:'item.del',id})},
 adjust(id,delta,delIfZero){const x=S.pantry.find(i=>i.id===id);if(!x)return;const q=Math.round((x.qty+delta)*100)/100;
  if(q<=0.01&&delIfZero)S.pantry=S.pantry.filter(i=>i.id!==id);else x.qty=Math.max(0,q);op({t:'item.adjust',id,delta,delIfZero:!!delIfZero})},
 profiles(){op({t:'profiles.set',profiles:clean(S.profiles)})},
 planSlot(date,slot){const v=(S.plan[date]||{})[slot];op({t:'plan.set',date,slot,recipeId:v?v.id:'',recipe:v?v.name:'',servings:v&&v.servings||''})},
 prepAdd(date,p){op({t:'prep.add',id:p.id,date,task:p.t})},
 prepDone(p){op({t:'prep.done',id:p.id,done:!!p.done})},
 prepDel(id){op({t:'prep.del',id})},
 log(e){S.log.unshift(e);op({t:'log.add',entry:clean(e)})},
 unlog(id){S.log=S.log.filter(x=>x.id!==id);op({t:'log.del',id})},
 prune(before){S.log=S.log.filter(x=>x.date>=before);op({t:'log.prune',before})},
 party(){op({t:'party.set',party:clean(S.party)})},
 recipePut(raw){if(!RAW_R.some(r=>r.id===raw.id))RAW_R=RAW_R.concat([raw]);if(!R.some(r=>r.id===raw.id))R=R.concat(compileRecipes([raw]));op({t:'recipe.put',recipe:clean(raw)})},
 recipeDel(id){R=R.filter(r=>r.id!==id);op({t:'recipe.del',id})},
 mySetting(key,value){if(!ME)return;MY[key]=value;op({t:'setting.set',key:key+':'+ME,value})}
};

// ====== start screens: welcome, sign-in, pick or make a pantry ======
function bootCard(html){const el=$('#boot');el.classList.remove('hide');el.innerHTML=html;loaded=false;document.querySelectorAll('section.tab').forEach(s=>s.classList.remove('on'))}
function welcome(){MODE='';BE=null;loaded=false;renderHeader();const ok=G.configured();
 bootCard(`<h2>${JOIN_ID?'You are invited to a shared pantry':'Welcome to Pantry &amp; Plate'}</h2>
 <p>${JOIN_ID?'Sign in with Google. Then pick the pantry sheet that your partner shared with you.':'Your pantry, use-by dates, meal ideas and a week plan in one place, for you and your partner. Your data stays in a Google Sheet in your own Google Drive.'}</p>
 <div class="row" style="margin:12px 0"><button class="btn hot" data-act="signIn" ${ok?'':'disabled'}>${ok&&lsGet('pp-email')&&!JOIN_ID?'Continue as '+esc(lsGet('pp-email')):'Sign in with Google'}</button><button class="btn ${ok?'alt':'hot'}" data-act="demo">Try the demo with sample data</button></div>
 ${ok?'':'<p class="small muted">Google sign-in is not set up on this copy of the app yet (no client ID). The demo works now. See SETUP-GUIDE.md.</p>'}
 <details class="small"><summary>What does sign-in let the app do?</summary><p>The app asks Google for one permission: to see and change only the files that this app makes or that you pick. It cannot see your other Drive files, your email or your photos. The app has no server. Your phone talks to Google directly, and the person who runs this web page never gets your data.</p></details>`)}
async function signIn(){try{await G.signIn();await afterSignIn()}catch(e){const m=String(e&&e.message||'');
 toast(/popup|closed|access_denied/i.test(m)?'Sign-in stopped. Tap Sign in with Google to try again.':/NO_DRIVE_SCOPE/.test(m)?'The app needs the Drive permission to keep your pantry. Sign in again and tick the box.':/GSI_NOT_LOADED|LOAD_FAILED/.test(m)?'Google sign-in did not load. Check your connection and refresh the page.':'Sign-in did not work: '+m.slice(0,120))}}
async function afterSignIn(){MODE='google';lsSet('pp-mode','google');$('#boot').classList.remove('hide');$('#boot').innerHTML='<h2>Opening your pantry…</h2>';
 try{await G.me()}catch(e){if(e.auth){welcome();return}bootMsg(e);return}
 renderHeader();if(JOIN_ID){joinCard();return}
 const saved=lsGet('pp-sheet:'+G.email);if(saved){openSheet(saved);return}
 let list=[];try{list=await G.listSheets()}catch(e){bootMsg(e);return}
 if(list.length===1){openSheet(list[0].id);return}chooseCard(list)}
function chooseCard(list){const pick=G.pickerReady();
 bootCard(`<h2>${list.length?'Pick your pantry':'Make your pantry'}</h2>
 ${list.length?`<p class="small">You use the app as <b>${esc(G.email)}</b>. The app can open these sheets:</p><div class="grid">${list.map(f=>`<button class="btn alt" style="text-align:left" data-act="openSheet" data-id="${esc(f.id)}">${esc(f.name)}<br><span class="small muted">${esc(((f.owners||[])[0]||{}).displayName||'')}</span></button>`).join('')}</div><h3 style="margin-top:16px">Or make a new one</h3>`
 :`<p class="small">You use the app as <b>${esc(G.email)}</b>. The app makes a sheet called "Pantry &amp; Plate" in your Google Drive. You own it.</p>`}
 <div class="grid" style="max-width:420px"><label class="f">Your name<input type="text" id="suA" value="${esc((G.name||'').split(' ')[0])}"></label><label class="f">Your partner's name<input type="text" id="suB" placeholder="e.g. your partner"></label>
 <label class="row small"><input type="checkbox" id="suS" style="width:22px;height:22px"> Add 52 sample pantry items so that I can try the app</label>
 <button class="btn hot" data-act="makeSheet">Make my pantry sheet</button></div>
 <h3 style="margin-top:16px">Did your partner share a pantry with you?</h3><p class="small muted">Pick it one time. After that, the app opens it on each phone where you sign in.</p>
 <div class="row"><button class="btn alt" data-act="joinPick" ${pick?'':'disabled'}>Pick a shared pantry</button><button class="btn alt" data-act="signOut">Sign out</button></div>
 ${pick?'':'<p class="small muted">The sheet picker is not set up on this copy (no API key or project number).</p>'}`)}
function joinCard(){bootCard(`<h2>Open the shared pantry</h2><p class="small">You use the app as <b>${esc(G.email)}</b>. Tap the button, then pick the pantry sheet in the Google window. Do this one time.</p>
 <p class="small muted">If you do not see the sheet, ask your partner to share it with ${esc(G.email)} as an Editor.</p>
 <div class="row"><button class="btn hot" data-act="joinPick">Pick the shared sheet</button><button class="btn alt" data-act="chooseOwn">Use my own pantry instead</button></div>`)}
async function joinPick(){try{const f=await G.pick(JOIN_ID);if(!f)return;try{history.replaceState(null,'',appLink())}catch(e){}openSheet(f.id)}catch(e){if(e.auth){authLost();return}toast(googleMsg(e,'the picker','The sheet picker did not open: '+String(e.message||e).slice(0,100)))}}
async function makeSheet(b){b.disabled=true;b.textContent='Making the sheet…';
 try{const id=await G.createSheet('Pantry & Plate');SHEET_ID=id;BE=makeBackend(new SheetStore(id,G.email),{google:true});
  await api('setupFromApp',[$('#suA').value,$('#suB').value],$('#suS').checked);lsSet('pp-sheet:'+G.email,id);await openSheet(id);toast('Your pantry sheet is ready in your Google Drive')}
 catch(e){b.disabled=false;b.textContent='Make my pantry sheet';if(e.auth){authLost();return}toast(googleMsg(e,'Google Drive'))}}
async function openSheet(id){SHEET_ID=id;MODE='google';BE=makeBackend(new SheetStore(id,G.email),{google:true});$('#boot').classList.remove('hide');$('#boot').innerHTML='<h2>Opening your pantry…</h2><p class="small muted">The app reads your Google Sheet. This takes a few seconds.</p>';
 try{const d=await api('getAll');lsSet('pp-sheet:'+G.email,id);loaded=false;setTab(P.tab||'pantry');applyData(d)}
 catch(e){if(e.auth){authLost();return}if(e.status===404||e.status===403){lsSet('pp-sheet:'+G.email,null);let list=[];try{list=await G.listSheets()}catch(x){}chooseCard(list);toast(googleMsg(e,'that sheet'));return}bootMsg(e)}}
function startDemo(){MODE='demo';lsSet('pp-mode','demo');BE=makeBackend(new DemoStore());loaded=false;setTab(P.tab||'pantry');reload()}
function leaveDemo(){lsSet('pp-mode',null);loaded=false;closeSheet();welcome()}
function authLost(){G.lost=true;renderHeader()}
async function reconnect(){try{await G.signIn();renderHeader();if(!loaded){afterSignIn();return}flush();reload()}catch(e){toast('Sign-in did not work. Tap Reconnect to try again.')}}
function signOut(){if(AI&&AI.signedOut)AI.signedOut();G.signOut();lsSet('pp-mode',null);SHEET_ID='';BE=null;MODE='';loaded=false;closeSheet();welcome()}

// ====== matching & ranking ======
function avail(ing){let tot=0,unk=false;const items=S.pantry.filter(x=>ing.re.test(x.name)&&x.qty>0);
 for(const x of items){const c=conv(x.qty,x.unit,ing.u);if(c==null)unk=true;else tot+=c}
 return{has:items.length>0,amt:tot,unk,items}}
function expiringUsed(r){const out=[];for(const g of r.ing){if(g.o)continue;for(const x of S.pantry){if(g.re.test(x.name)&&x.qty>0){const dl=daysLeft(x.exp);if(dl<=3&&!out.find(o=>o.name===x.name))out.push({name:x.name,dl})}}}return out}
function profileRules(pk){const pr=S.profiles[pk];if(pk!=='F')return{diets:pr.diets||[],allergies:pr.allergies||''};
 // Family view must suit everyone
 const all=['A','B','F'].map(k=>S.profiles[k]);return{diets:[...new Set(all.flatMap(x=>x.diets||[]))],allergies:all.map(x=>x.allergies).filter(Boolean).join(',')}}
// An AI-made recipe must also pass the word check in shared/food-check.js each time that it shows.
function fits(r,diets,allergies){if(isAI(r.id)&&!FoodCheck.check(r,diets,allergies).ok)return false;
 for(const dk of diets){const m=DIETS.find(x=>x[0]===dk);if(m&&!r.d[m[2]])return false}
 const al=String(allergies||'').toLowerCase().split(/[,;]+/).map(s=>s.trim()).filter(Boolean);
 for(const a of al){if(r.al.some(x=>x.includes(a)||a.includes(x)))return false;if(r.ing.some(g=>g.l.toLowerCase().includes(a)))return false;if(/peanut|almond|cashew|tree nut|nut/.test(a)&&!r.d.nf)return false;if(/milk|lactose/.test(a)&&!r.d.df)return false;if(/wheat|gluten/.test(a)&&!r.d.gf)return false}
 return true}
function scoreRecipe(r,{scale=1,pk=P.active,md=P.mode,party=false}={}){
 const req=r.ing.filter(g=>!g.o);let have=0;const missing=[];
 for(const g of req){const need=g.q*scale;const a=avail(g);if(a.has&&(a.unk||a.amt>=need*0.98))have+=1;else if(a.has){have+=a.amt/need;missing.push({l:g.l,q:need-a.amt,u:g.u,part:true})}else missing.push({l:g.l,q:need,u:g.u})}
 const match=req.length?have/req.length:1;
 const exp=expiringUsed(r);const expB=Math.min(20,exp.reduce((s,e)=>s+(e.dl<=1?10:6),0));
 const pr=S.profiles[pk];const mealT=pr.kcal/3,pT=pr.p/3;
 const kS=Math.max(0,100-Math.abs(r.kcal-mealT)/mealT*120);const pS=Math.min(100,r.p/pT*100);const dS=Math.min(100,(r.p*4/r.kcal)/(pr.p*4/pr.kcal)*100);const fS=r.f>pr.f/3*1.25?-10:0;
 const fit=Math.max(0,Math.min(100,.35*kS+.25*pS+.4*dS+fS));
 let taste=r.taste*10;if(pk==='F'&&pr.kid&&r.kid)taste+=10;if(party&&r.party)taste+=8;
 const total=md==='taste'?.6*Math.min(100,taste)+.25*match*100+.05*fit+expB:.65*fit+.25*match*100+.05*Math.min(100,taste)+expB;
 return{r,match,missing,exp,fit:Math.round(fit),taste,score:Math.min(100,Math.round(total))}}

// ====== UI basics ======
let toastT;function toast(msg,undo){const t=$('#toast');t.innerHTML='<span></span>'+(undo?'<button type="button">Undo</button>':'');t.firstChild.textContent=msg;t.classList.remove('hide');clearTimeout(toastT);
 if(undo)t.querySelector('button').onclick=()=>{undo();t.classList.add('hide')};toastT=setTimeout(()=>t.classList.add('hide'),undo?7000:4000)}
function sheet(html){$('#sheetIn').innerHTML=html;$('#sheet').classList.remove('hide');const f=$('#sheetIn').querySelector('input,select,button');f&&f.focus()}
function closeSheet(){$('#sheet').classList.add('hide');$('#sheetIn').innerHTML=''}
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet')closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});

function setTab(t){P.tab=t;saveP();document.querySelectorAll('section.tab').forEach(s=>s.classList.toggle('on',s.id==='t-'+t));
 $('#ctxBar').classList.toggle('hide',!['meals','plan','party'].includes(t));$('#ctxBar').classList.toggle('noprof',t==='party');
 document.querySelectorAll('nav.tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===t?'page':'false'));render();window.scrollTo(0,0)}
document.querySelectorAll('nav.tabs button').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.tab)));

function renderHeader(){document.body.classList.toggle('pre',!loaded);
 $('#profBar').innerHTML=['A','B','F'].map(k=>`<button data-act="prof" data-v="${k}" aria-pressed="${P.active===k}">${esc(S.profiles[k].name)}</button>`).join('');
 $('#mTaste').setAttribute('aria-pressed',P.mode==='taste');$('#mMacros').setAttribute('aria-pressed',P.mode==='macros');
 const lost=MODE==='google'&&G.lost;
 $('#syncBadge').textContent=!MODE?'Not signed in':lost?'Not connected':!loaded?'Loading…':(Q.length||flushing)?'Saving…':saveErr?'Not saved':MODE==='demo'?'Demo':'Saved to sheet';
 const mb=$('#modeBar');
 if(MODE==='demo'){mb.className='modebar demo';mb.innerHTML='<span><b>Demo.</b> Sample data, kept only in this browser. '+(AI&&AI.ready()?'Only your AI requests go to Google.':'Nothing goes to Google.')+'</span><button class="btn alt sm" data-act="leaveDemo">Leave demo</button>'}
 else if(lost){mb.className='modebar lost';mb.innerHTML=`<span>Your Google sign-in ended${Q.length?', and '+Q.length+' change'+(Q.length>1?'s wait':' waits')+' to save':''}.</span><button class="btn hot sm" data-act="reconnect">Reconnect</button>`}
 else{mb.className='modebar hide';mb.innerHTML=''}}

// ====== PANTRY ======
const pillFor=dl=>dl<0?`<span class="pill red">Expired ${-dl}d ago</span>`:dl===0?'<span class="pill red">Today</span>':dl<=3?`<span class="pill red">${dl} day${dl>1?'s':''}</span>`:dl<=7?`<span class="pill amb">${dl} days</span>`:dl>365?'<span class="pill">1 yr+</span>':dl>60?`<span class="pill">${Math.round(dl/30)} mo</span>`:`<span class="pill">${dl} days</span>`;
// Pictures: emoji, chosen from the item name. They need no files and no internet, and cost nothing.
// They look a little different on iPhone, Android and Windows. Only older emoji are used, so that old phones show them.
const PIC=[[/peanut butter|almond butter|nut butter/,'🥜'],[/ice cream|gelato/,'🍨'],[/strawberr/,'🍓'],[/blueberr|mixed berr|berries/,'🫐'],[/avocado/,'🥑'],[/banana/,'🍌'],[/apple/,'🍎'],[/orange|clementine|mandarin/,'🍊'],[/lemon|lime/,'🍋'],
 [/grape/,'🍇'],[/mango/,'🥭'],[/pineapple/,'🍍'],[/watermelon|melon/,'🍉'],[/peach|nectarine/,'🍑'],[/pear/,'🍐'],[/cherr/,'🍒'],[/kiwi/,'🥝'],[/coconut/,'🥥'],
 [/spinach|lettuce|kale|cabbage|greens|methi|arugula/,'🥬'],[/broccoli|cauliflower/,'🥦'],[/mushroom/,'🍄'],[/tomato sauce|marinara|crushed|canned|can\b|chickpea|beans|soup/,'🥫'],[/tomato/,'🍅'],
 [/bell pepper|capsicum/,'🫑'],[/chil|jalape|serrano/,'🌶️'],[/cucumber/,'🥒'],[/onion|shallot/,'🧅'],[/garlic/,'🧄'],[/cilantro|coriander|basil|mint|parsley|dill|herb|ginger|curry leaves/,'🌿'],
 [/carrot/,'🥕'],[/sweet potato|yam/,'🍠'],[/potato/,'🥔'],[/corn|tortilla chip/,'🌽'],[/eggplant|brinjal/,'🍆'],[/olive/,'🫒'],
 [/egg/,'🥚'],[/milk|cream|buttermilk/,'🥛'],[/yogurt|yoghurt|curd|dahi/,'🥣'],[/paneer|cheese|cheddar|parmesan|mozzarella|feta/,'🧀'],[/butter|ghee/,'🧈'],[/ice cream/,'🍨'],
 [/chicken|turkey breast|wings/,'🍗'],[/salmon|fish|tuna|cod|tilapia/,'🐟'],[/shrimp|prawn/,'🦐'],[/beef|steak|ground turkey|mince|lamb|mutton|goat/,'🥩'],[/bacon|pork/,'🥓'],[/sausage|hot dog/,'🌭'],[/tofu/,'🥡'],
 [/rice/,'🍚'],[/spaghetti|penne|pasta|macaroni|noodle/,'🍝'],[/bread|bun|bagel/,'🍞'],[/tortilla|roti|naan|chapati|pita/,'🌮'],[/oat|quinoa|flour|atta|cereal|granola|lentil|dal|rava|semolina/,'🌾'],
 [/almond|cashew|peanut|walnut|nut/,'🥜'],[/honey|jam|syrup/,'🍯'],[/spice|masala|turmeric|cumin|salt|pepper\b/,'🧂'],[/soy sauce|sauce|vinegar|oil/,'🍶'],[/chocolate|cocoa/,'🍫'],
 [/cookie|biscuit/,'🍪'],[/juice/,'🧃'],[/coffee/,'☕'],[/tea\b/,'🍵'],[/water/,'💧'],[/frozen|ice/,'🧊']];
const CAT_PIC={'Produce':'🥬','Dairy & Eggs':'🥛','Proteins':'🍗','Pantry Staples':'🥫','Costco Bulk':'📦'};
function pic(x){const n=String(x.name||'').toLowerCase();for(const [re,e] of PIC)if(re.test(n))return e;return CAT_PIC[x.cat]||'🍽️'}
const urgCls=dl=>dl<0?'exp':dl<=3?'soon2':'';
const useWhen=dl=>dl<0?'expired':dl===0?'use today':dl===1?'use by tomorrow':'use within '+dl+' days';
const amt=x=>esc(fq(x.qty))+' '+esc(x.unit);
function renderPantry(){const showQ=!!P.showQty,view=['list','grid','pics'].includes(P.pview)?P.pview:'grid';
 const counts={};S.pantry.forEach(x=>counts[x.cat]=(counts[x.cat]||0)+1);
 $('#catChips').innerHTML=['All',...CATS].map(c=>`<button class="chip" data-act="cat" data-v="${esc(c)}" aria-pressed="${P.cat===c}">${esc(c)}${c==='All'?' '+S.pantry.length:counts[c]?' '+counts[c]:''}</button>`).join('');
 document.querySelectorAll('[data-act=pview]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===view));
 $('#showQty').checked=showQ;$('#qaForm').classList.toggle('noqty',!showQ);
 const q=($('#pSearch').value||'').toLowerCase();
 const list=S.pantry.filter(x=>(P.cat==='All'||x.cat===P.cat)&&(!q||x.name.toLowerCase().includes(q)));
 const byDays=(a,b)=>daysLeft(a.exp)-daysLeft(b.exp);
 const row=x=>{const dl=daysLeft(x.exp);return`<div class="item pitem lrow${showQ?' q':''}"><span class="pic" aria-hidden="true">${pic(x)}</span><button class="nm" data-act="edit" data-id="${esc(x.id)}">${esc(x.name)}<small>${pillFor(dl)} until ${esc(fmtDate(x.exp))}</small></button>
   ${showQ?`<div class="qty"><button aria-label="Less ${esc(x.name)}" data-act="dec" data-id="${esc(x.id)}">−</button><span>${amt(x)}</span><button aria-label="More ${esc(x.name)}" data-act="inc" data-id="${esc(x.id)}">+</button></div>`:''}
   <button class="done" data-act="consume" data-id="${esc(x.id)}">Used</button></div>`};
 const tile=x=>{const dl=daysLeft(x.exp);return`<button class="tile pitem ${urgCls(dl)}" data-act="edit" data-id="${esc(x.id)}" title="${esc(x.name)}"><span class="pic" aria-hidden="true">${pic(x)}</span><span class="tn">${esc(x.name)}</span>${pillFor(dl)}${showQ?`<span class="tq">${amt(x)}</span>`:''}</button>`};
 const ptile=x=>{const dl=daysLeft(x.exp);return`<button class="ptile pitem ${urgCls(dl)}" data-act="edit" data-id="${esc(x.id)}" title="${esc(x.name)}" aria-label="${esc(x.name)}, ${esc(useWhen(dl))}">${pic(x)}${dl<=3?'<span class="dot" aria-hidden="true"></span>':''}${showQ?`<span class="pq">${amt(x)}</span>`:''}</button>`};
 let html='';
 if(view==='pics')html=list.length?`<div class="pics">${list.slice().sort(byDays).map(ptile).join('')}</div><p class="note" style="margin-top:8px">Tap a picture to see the item. A dot means: use it in the next 3 days.</p>`:'';
 else html=CATS.filter(c=>list.some(x=>x.cat===c)).map(c=>{const its=list.filter(x=>x.cat===c).sort(byDays);
  const cols=Math.max(2,Math.ceil(Math.sqrt(its.length)));
  return view==='grid'?`<section class="cat cbox" style="--cols:${cols};flex-grow:${cols}"><h3>${esc(c)} <span class="muted small">${its.length}</span></h3><div class="tiles">${its.map(tile).join('')}</div></section>`
   :`<section class="cat cbox lbox"><h3>${esc(c)} <span class="muted small">${its.length}</span></h3>${its.map(row).join('')}</section>`}).join('');
 if(html)html=`<div class="cboxes">${html}</div>`;
 $('#pantryList').innerHTML=html||'<p class="muted">Nothing here yet. Use + Add an item above, or bring in a receipt.</p>';
 $('#qaList').innerHTML=[...new Set(KB.map(k=>k.n))].map(n=>`<option value="${esc(n)}">`).join('');
}
function qaHint(){const g=guess($('#qaName').value);if(!g){$('#qaHint').textContent='';return}
 if(!qaTouched.cat)$('#qaCat').value=g.c;if(!qaTouched.unit)$('#qaUnit').value=g.u;if(!qaTouched.qty)$('#qaQty').placeholder=fq(g.q);
 $('#qaHint').textContent=(g.known?'':'New to me, so I guessed. ')+$('#qaCat').value+' · keeps about '+(g.d>=365?Math.round(g.d/365)+' year':g.d+' day')+(g.d>1&&g.d<365?'s':g.d>=730?'s':'')+' · until '+fmtDate(ymd(addDays(today(),g.d)))}
const qaTouched={};
$('#qaUnit').innerHTML=UNITS.map(u=>`<option>${u}</option>`).join('');$('#qaCat').innerHTML=CATS.map(c=>`<option>${esc(c)}</option>`).join('');
$('#qaName').addEventListener('input',qaHint);
['cat','unit','qty'].forEach(k=>$('#qa'+k[0].toUpperCase()+k.slice(1)).addEventListener('change',()=>{qaTouched[k]=1;qaHint()}));
$('#qaForm').addEventListener('submit',e=>{e.preventDefault();const name=$('#qaName').value.trim();if(!name)return;const g=guess(name);
 const qty=Number($('#qaQty').value)||g.q;const it={id:uid(),name:name[0].toUpperCase()+name.slice(1),cat:$('#qaCat').value,qty,unit:$('#qaUnit').value,added:ymd(today()),exp:ymd(addDays(today(),g.d)),src:'quick'};
 St.putItem(it);$('#qaName').value='';$('#qaQty').value='';for(const k in qaTouched)delete qaTouched[k];$('#qaHint').textContent='';render();toast('Added '+it.name+', good until '+fmtDate(it.exp),()=>{St.delItem(it.id);render()})});
$('#pSearch').addEventListener('input',renderPantry);
$('#showQty').addEventListener('change',e=>{P.showQty=e.target.checked;saveP();renderPantry()});

function editSheet(id){const x=S.pantry.find(i=>i.id===id);if(!x)return;
 sheet(`<h2><span aria-hidden="true">${pic(x)}</span> ${esc(x.name)}</h2><p class="small muted" style="margin:0 0 8px">${esc(useWhen(daysLeft(x.exp)))} · ${amt(x)} left</p><form id="edForm" class="grid">
 <label class="f">Name<input type="text" id="edName" value="${esc(x.name)}"></label>
 <div class="row" style="flex-wrap:nowrap"><label class="f" style="flex:1">Quantity<input type="number" step="any" id="edQty" value="${esc(x.qty)}"></label><label class="f" style="flex:1">Unit<select id="edUnit">${UNITS.map(u=>`<option ${u===x.unit?'selected':''}>${u}</option>`).join('')}</select></label></div>
 <label class="f">Category<select id="edCat">${CATS.map(c=>`<option ${c===x.cat?'selected':''}>${esc(c)}</option>`).join('')}</select></label>
 <label class="f">Use by<input type="date" id="edExp" value="${esc(x.exp)}"></label>
 <div class="row"><button class="btn" type="submit">Save</button><button class="btn alt" type="button" data-act="close">Cancel</button><button class="btn alt" type="button" data-act="consume" data-id="${esc(x.id)}">Used it up</button><button class="btn alt" type="button" data-act="cookWith" data-id="${esc(x.id)}">Find a recipe</button></div></form>`);
 $('#edForm').addEventListener('submit',e=>{e.preventDefault();St.putItem({...x,name:$('#edName').value.trim()||x.name,qty:Number($('#edQty').value)||0,unit:$('#edUnit').value,cat:$('#edCat').value,exp:$('#edExp').value||x.exp});closeSheet();render()})}

// ====== IMPORT ======
const ABBR=[[/\bKS\b/g,'Kirkland'],[/\bORG\b/g,'organic'],[/\bCHKN\b|\bCHK\b/g,'chicken'],[/\bBRST\b/g,'breast'],[/\bBNLS\b/g,'boneless'],[/\bSKNLS\b/g,'skinless'],[/\bGRND\b/g,'ground'],[/\bTRKY\b/g,'turkey'],[/\bSTRWBRY\b|\bSTRAWB\b/g,'strawberries'],[/\bBLUEBRY\b|\bBLBRY\b/g,'blueberries'],[/\bSPNCH\b/g,'spinach'],[/\bMLK\b/g,'milk'],[/\bYGRT\b|\bYOG\b/g,'yogurt'],[/\bGRK\b/g,'greek'],[/\bCHS\b/g,'cheese'],[/\bMOZZ\b/g,'mozzarella'],[/\bPARM\b/g,'parmesan'],[/\bSHRP\b/g,'shrimp'],[/\bSLMN\b/g,'salmon'],[/\bBSMTI\b|\bBASM\b/g,'basmati'],[/\bEVOO\b/g,'olive oil'],[/\bPB\b/g,'peanut butter'],[/\bBRCLI\b|\bBROC\b/g,'broccoli'],[/\bCRTS\b/g,'carrots'],[/\bMUSHRM\b|\bMSHRM\b/g,'mushrooms'],[/\bHVY CRM\b/g,'heavy cream'],[/\bTORT\b/g,'tortillas'],[/\bAVOC\b|\bAVO\b/g,'avocados'],[/\bBANAN\b/g,'bananas'],[/\bTOM\b|\bTOMS\b/g,'tomatoes'],[/\bPOT\b/g,'potatoes'],[/\bFRZ\b|\bFZN\b/g,'frozen'],[/\bVEG\b/g,'vegetable']];
const SKIP=/sub ?total|\btotal\b|\btax\b|visa|mastercard|amex|debit|credit|change due|balance|member|thank|approved|auth|instant sav|coupon|discount|items sold|\bcash\b|\btip\b|\bfees?\b|\border\b|www\.|http|receipt|cashier|register|terminal|\bdate\b|time|phone|address|whse|warehouse|wholesale|savings|refund|bottle dep|crv/i;
function cleanLine(raw){let s=raw.replace(/\t/g,' ').trim();if(!s||!/[a-z]{3}/i.test(s)||SKIP.test(s))return null;
 let qty=null;let m=s.match(/^(\d+)\s*(?:@|x)\s*\$?\d/i);if(m){qty=+m[1];s=s.replace(/^\d+\s*(?:@|x)\s*\$?[\d.]+\s*/i,'')}
 m=s.match(/\b(?:qty|quantity)[:\s]*(\d+)/i);if(m){qty=+m[1];s=s.replace(m[0],'')}
 s=s.replace(/\$?-?\d+\.\d{2}\s*[A-Z]{0,2}\s*$/,'').replace(/^\s*[A-Z]?\s*\d{4,}\s+/,'').replace(/^\s*\d+\s+(?=[A-Za-z])/,m=>{if(qty==null){const n=+m.trim();if(n<20)qty=n}return''}).replace(/\s{2,}/g,' ').trim();
 for(const [re,v] of ABBR)s=s.replace(re,v);
 if(!/[a-z]{3}/i.test(s)||s.length<3)return null;
 const size=s.match(/(\d+(?:\.\d+)?)\s*(lb|lbs|oz|gal|ct|kg|g)\b/i);
 const nm=s.replace(/\b\d+(?:\.\d+)?\s*(?:lbs?|oz|gal|ct|kg|g|pk|pack|count)\b/gi,'').replace(/\s+/g,' ').trim()||s;
 return{name:nm.toLowerCase().replace(/(^|\s)\S/g,c=>c.toUpperCase()),qty,size}}
function toCandidate(name,qty,unit,cat,costco,src){const g=guess(name);
 let u=unit||g.u,q=qty||g.q;const c=costco&&g.d>=30?'Costco Bulk':(cat&&CATS.includes(cat)&&!g.known?cat:g.c);
 return{name,cat:c,qty:Number(q)||1,unit:UNITS.includes(u)?u:'ea',days:g.d,ok:g.known||!!cat,src}}
function parseLocal(text,costco){const out=[];for(const line of text.split(/\n/)){const c=cleanLine(line);if(!c)continue;
 let q=c.qty,u=null;if(c.size){const n=+c.size[1],uu=c.size[2].toLowerCase();if(uu==='ct'){q=(q||1)*n;u='ea'}else{q=(q||1)*n;u=uu==='lbs'?'lb':uu}}
 const cand=toCandidate(c.name,q,u,null,costco,'paste');out.push(cand)}return out}
let REV=[];
function showReview(list,from,note){REV=list.map(x=>({...x,id:uid()}));const el=$('#review');el.style.display='block';
 if(!REV.length){el.innerHTML=`<h3>Nothing found</h3><p class="small muted">I couldn't find grocery lines in ${esc(from)}. Check the text in "Paste receipt text", or add items with Quick add.</p>`;return}
 el.innerHTML=`<div class="row between"><h3>Check ${REV.length} item${REV.length>1?'s':''} from ${esc(from)}</h3><span class="note">Shelf life is estimated; change any day count</span></div>${note?`<p class="small" id="revNote" style="margin:6px 0 0"><b>${esc(note)}</b></p>`:''}
 <table class="rev"><thead><tr><th></th><th>Item</th><th>Qty</th><th>Unit</th><th>Category</th><th>Keeps (days)</th></tr></thead><tbody>
 ${REV.map(x=>`<tr data-id="${x.id}"><td><input type="checkbox" class="rk" ${x.ok?'checked':''} aria-label="Add ${esc(x.name)}"></td><td><input type="text" class="rn" value="${esc(x.name)}" aria-label="Name"></td><td><input type="number" step="any" class="rq" value="${esc(fq(x.qty))}" aria-label="Quantity"></td><td><select class="ru" aria-label="Unit">${UNITS.map(u=>`<option ${u===x.unit?'selected':''}>${u}</option>`).join('')}</select></td><td class="c"><select class="rc2" aria-label="Category">${CATS.map(c=>`<option ${c===x.cat?'selected':''}>${esc(c)}</option>`).join('')}</select></td><td class="dd"><input type="number" class="rd" value="${esc(x.days)}" aria-label="Days it keeps"> <span class="small muted">days</span></td></tr>`).join('')}
 </tbody></table><p class="small muted">Unticked rows are ones I didn't recognise as food.</p>
 <div class="row"><button class="btn hot" data-act="revAdd">Add ticked items to pantry</button><button class="btn alt" data-act="revClear">Discard</button></div>`;
 el.scrollIntoView({behavior:'smooth',block:'start'})}
function reviewAdd(){const rows=[...document.querySelectorAll('#review tr[data-id]')];let n=0;const added=[];
 for(const tr of rows){if(!tr.querySelector('.rk').checked)continue;const name=tr.querySelector('.rn').value.trim();if(!name)continue;const days=Number(tr.querySelector('.rd').value)||7;
  const it={id:uid(),name,cat:tr.querySelector('.rc2').value,qty:Number(tr.querySelector('.rq').value)||1,unit:tr.querySelector('.ru').value,added:ymd(today()),exp:ymd(addDays(today(),days)),src:'receipt'};St.putItem(it);added.push(it.id);n++}
 $('#review').style.display='none';$('#review').innerHTML='';render();toast(`Added ${n} item${n===1?'':'s'} to the pantry`,()=>{added.forEach(id=>St.delItem(id));render()})}
let REVSRC=null;
// Receipt photos: the photo is made smaller here, then Google Drive reads its text (OCR).
function toJpegB64(file){return new Promise((res,rej)=>{const img=new Image();const url=URL.createObjectURL(file);
 img.onload=()=>{const k=Math.min(1,1800/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
  const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',0.85).split(',')[1])};
 img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('IMG'))};img.src=url})}
// If the version has an AI part that is ready, the AI reads the photo first. If the AI fails, Google Drive reads it, and the app says so.
async function onPhotos(files){if(!files||!files.length)return;const out=$('#phOut');const ai=!!(AI&&AI.ready());
 if(MODE!=='google'&&!ai){out.textContent=AI?'The demo cannot read your own photo. Tap "Try a sample receipt", or paste the receipt text below.':'Photo reading needs Google sign-in. In the demo, paste the receipt text below.';return}
 let all=[],texts=[],byAI=0,why='',tryAI=ai;
 const costcoBox=()=>$('#pasteCostco').checked;
 for(const [i,f] of files.entries()){out.textContent='Reading photo '+(i+1)+' of '+files.length+(tryAI?' with '+AI.name:'')+'…';
  let b64;try{b64=await toJpegB64(f)}catch(e){out.textContent='This phone could not open that photo. Try a screenshot or a JPEG photo.';if(!all.length)return;continue}
  if(tryAI){try{const r=await AI.readReceipt(b64,'image/jpeg');byAI++;all=all.concat(r.items.map(x=>({...toCandidate(x.name,x.qty,x.unit,x.cat,costcoBox()||r.costco,'photo'),ok:x.food})));continue}
   catch(e){why=AI.explain(e);if(!e.retryNext)tryAI=false}}
  if(MODE!=='google'){out.textContent=why+' The demo has no other photo reader. Paste the receipt text below.';if(!all.length)return;break}
  out.textContent='Reading photo '+(i+1)+' of '+files.length+' with the standard reader…';
  try{const text=await api('ocrReceipt',b64,'image/jpeg');texts.push(text);all=all.concat(parseLocal(text,costcoBox()||/costco|kirkland/i.test(text)))}
  catch(e){out.textContent=(why?why+' ':'')+googleMsg(e,'the photo','Google could not read that photo. Try a sharper, flatter shot, or paste the text.');if(!all.length)return}}
 out.textContent=why?why+(texts.length?' The app used the standard reader. It is less exact, so check each item.':''):'';
 if(texts.length)$('#pasteBox').value=texts.join('\n\n');REVSRC=null;
 showReview(all,'your photo'+(files.length>1?'s':''),ai?(texts.length?(byAI?AI.name+' read '+byAI+' photo'+(byAI>1?'s':'')+'. The standard reader read the rest.':'The standard reader read this, not AI.'):'Read by '+AI.name+'. AI can make mistakes, so check each item.'):'')}
$('#camIn').addEventListener('change',e=>{onPhotos([...e.target.files]);e.target.value=''});
$('#picIn').addEventListener('change',e=>{onPhotos([...e.target.files]);e.target.value=''});

// Receipt files: a text file, a saved order email (.eml) or a web page (.html). The text is read on this phone.
function fileText(name,raw){let t=String(raw||'');
 if(/\.eml$/i.test(name)||/^(from|subject|received|mime-version):/im.test(t.slice(0,2000))){t=t.replace(/=\r?\n/g,'').replace(/=([0-9A-F]{2})/g,(m,h)=>String.fromCharCode(parseInt(h,16)))}
 if(/<\/?(html|body|div|td|p|br|table)\b/i.test(t)){t=t.replace(/<(script|style)[\s\S]*?<\/\1>/gi,'').replace(/<br\s*\/?>|<\/(p|div|tr|li|h\d)>/gi,'\n').replace(/<[^>]+>/g,' ')
  .replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&#(\d+);/g,(m,n)=>String.fromCharCode(+n)).replace(/&[a-z]+;/g,' ')}
 return t.split(/\n/).map(l=>l.replace(/\s+/g,' ').trim()).filter(Boolean).join('\n')}
const readText=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result||''));r.onerror=()=>rej(r.error);r.readAsText(f)});
async function onReceiptFiles(files){if(!files||!files.length)return;let texts=[];
 for(const f of files){if(f.size>3e6){toast(f.name+' is too large. Use a file under 3 MB.');continue}try{texts.push(fileText(f.name,await readText(f)))}catch(e){toast('Could not open '+f.name)}}
 if(!texts.length)return;const t=texts.join('\n\n');$('#pasteBox').value=t;showReview(parseLocal(t,$('#pasteCostco').checked||/costco|kirkland/i.test(t)),files.length>1?files.length+' files':'the file')}
$('#fileIn').addEventListener('change',e=>{onReceiptFiles([...e.target.files]);e.target.value=''});
// ====== MEALS ======
function todayTotals(pk){const d=ymd(today());const L=S.log.filter(x=>x.date===d&&x.pk===pk);return L.reduce((a,x)=>({kcal:a.kcal+x.kcal,p:a.p+x.p,c:a.c+x.c,f:a.f+x.f,n:a.n+1}),{kcal:0,p:0,c:0,f:0,n:0})}
function renderMeals(){
 const pk=P.active,pr=S.profiles[pk];
 const people=pk==='F'?['A','B']:[pk];
 $('#todayCard').innerHTML=`<div class="row between"><h3>Today${pk==='F'?' for the family':' for '+esc(pr.name)}</h3><span class="note">${P.mode==='taste'?'Ranking: taste first':'Ranking: macros first'}</span></div>
 <div class="grid" style="margin-top:8px">${people.map(k=>{const t=todayTotals(k),p=S.profiles[k];const b=(v,m,l,u)=>`<div class="m"><span>${l} <b>${Math.round(v)}</b> / ${m}${u}</span><div class="bar ${v>m?'over':''}"><i style="width:${Math.min(100,v/m*100)}%"></i></div></div>`;
  return`<div>${people.length>1?`<b class="small">${esc(p.name)}</b>`:''}<div class="tdy">${b(t.kcal,p.kcal,'Calories','')}${b(t.p,p.p,'Protein','g')}${b(t.c,p.c,'Carbs','g')}${b(t.f,p.f,'Fat','g')}</div></div>`}).join('')}</div>
 ${S.log.filter(x=>x.date===ymd(today())&&people.includes(x.pk)).length?`<p class="small muted" style="margin:8px 0 0">Logged today: ${S.log.filter(x=>x.date===ymd(today())&&people.includes(x.pk)).map(x=>esc(x.name)+' ('+esc(S.profiles[x.pk].name)+')').join(', ')}</p>`:''}`;
 $('#mealsTitle').textContent='Suggested for '+pr.name;
 const F=[['any','All meals'],['breakfast','Breakfast'],['dinner','Lunch & dinner'],['kid','Kid-friendly'],['exp','Uses expiring food'],['ready','Ready now']];
 $('#mealChips').innerHTML=F.map(([k,l])=>`<button class="chip" data-act="mealF" data-v="${k}" aria-pressed="${P.mealF===k}">${l}</button>`).join('')+(withItem?`<button class="chip" data-act="clearWith" aria-pressed="true">Using ${esc(withItem)} ✕</button>`:'');
 const rules=profileRules(pk);const q=($('#rSearch').value||'').toLowerCase();
 let hidden=0;let list=R.filter(r=>{if(!fits(r,rules.diets,rules.allergies)){hidden++;return false}return true}).map(r=>scoreRecipe(r));
 list=list.filter(s=>{const r=s.r;if(q&&!(r.n+' '+r.cu).toLowerCase().includes(q))return false;
  if(P.mealF==='breakfast'&&!r.meal.includes('breakfast'))return false;if(P.mealF==='dinner'&&!r.meal.some(m=>m==='lunch'||m==='dinner'))return false;
  if(P.mealF==='kid'&&!r.kid)return false;if(P.mealF==='exp'&&!s.exp.length)return false;if(P.mealF==='ready'&&s.missing.length)return false;
  if(withItem&&!r.ing.some(g=>g.re.test(withItem)))return false;return true}).sort((a,b)=>b.score-a.score);
 $('#hiddenNote').textContent=hidden?`${hidden} recipe${hidden>1?'s are':' is'} hidden because ${hidden>1?'they don\'t':'it doesn\'t'} fit ${pk==='F'?'everyone\'s':esc(pr.name)+'\'s'} dietary settings.`:'';
 if(AI)AI.renderMeals($('#aiMeals'));
 $('#recipeList').innerHTML=list.map(s=>recipeCard(s)).join('')||'<p class="muted">No recipes match these filters.</p>'}
let withItem='';
function recipeCard(s,opt={}){const r=s.r,sc=opt.scale||1;
 const ingHtml=r.ing.map(g=>{const a=avail(g);const need=g.q*sc;const ok=a.has&&(a.unk||a.amt>=need*0.98);return`<li class="${g.o?'':ok?'have':'no'}">${esc(fq(need))} ${esc(g.u)} ${esc(g.l)}${g.o?' (optional)':''}${!g.o&&!ok?(a.has?' · short':' · missing'):''}</li>`}).join('');
 return`<article class="rc"><div class="top"><div><h3>${esc(r.n)}</h3>${isAI(r.id)?'<span class="flag">'+(isSample(r.id)?'Sample idea':'AI-made recipe')+'</span>':''}<div class="small muted">${esc(r.cu)} · ${r.t} min · ${opt.servings?esc(opt.servings)+' servings (scaled ×'+fq(sc)+')':r.sv+' servings'}${r.kid?' · kid-friendly':''}</div></div>
 <div class="score" title="Ranking score"><b>${s.score}</b><span>${P.mode==='taste'?'taste':'macros'}</span></div></div>
 <div class="row"><span class="pill ${s.match>=.999?'grn':s.match>=.7?'amb':''}">${Math.round(s.match*100)}% in pantry</span>${s.exp.slice(0,2).map(e=>`<span class="pill red">Uses ${esc(e.name)} (${e.dl<=0?'today':e.dl+'d'})</span>`).join('')}</div>
 <div class="macros"><div><b>${r.kcal}</b>kcal</div><div><b>${r.p}g</b>protein</div><div><b>${r.c}g</b>carbs</div><div><b>${r.f}g</b>fat</div></div>
 <div class="small muted">Per serving${isAI(r.id)?(isSample(r.id)?', estimate':', AI estimate')+' · taste not rated':` · taste ${r.taste}/10`} · macro fit ${s.fit}/100</div>
 ${s.missing.length?`<div class="miss">Missing: ${s.missing.map(m=>esc(m.l)+(m.part?' (need '+fq(m.q)+' '+esc(m.u)+' more)':'')).join(', ')}</div>`:'<div class="small" style="color:var(--basil)">You have everything.</div>'}
 <details><summary>Ingredients &amp; steps</summary><ul class="ing">${ingHtml}</ul><ol class="small" style="padding-left:18px">${r.st.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${isAI(r.id)?'<p class="small muted">The app compares the words in this recipe with your diets and foods to avoid. It cannot find hidden ingredients. Read the labels, and cook meat, fish and eggs fully.</p>':''}${r.prep?`<p class="small"><b>Prep ahead:</b> ${esc(r.prep)}</p>`:''}</details>
 <div class="row">${opt.party?`<label class="row small"><input type="checkbox" data-act="menu" data-id="${esc(r.id)}" ${opt.onMenu?'checked':''} style="width:22px;height:22px"> On the menu</label>`:`<button class="btn hot sm" data-act="cooked" data-id="${esc(r.id)}">Cooked this</button>`}<button class="btn alt sm" data-act="planIt" data-id="${esc(r.id)}" ${opt.party?'data-party="1"':''}>Add to plan</button>${isAI(r.id)&&!opt.party?(opt.idea?`<button class="btn alt sm" data-act="keepRecipe" data-id="${esc(r.id)}">Keep recipe</button>`:`<button class="btn alt sm" data-act="dropRecipe" data-id="${esc(r.id)}">Remove recipe</button>`):''}</div></article>`}
// A recipe idea is not in the sheet yet. When a person keeps, plans or cooks it, the app saves it in the Recipes tab.
const findR=id=>R.find(x=>x.id===id)||(AI&&AI.idea(id)||{}).r;
function keepIdea(id){if(!R.some(x=>x.id===id)){const x=AI&&AI.idea(id);if(x)St.recipePut(x.raw)}}
$('#rSearch').addEventListener('input',renderMeals);

function cooked(id,scale=1){keepIdea(id);const r=R.find(x=>x.id===id);if(!r)return;const before=[];const used=[];
 for(const g of r.ing){if(g.o)continue;let need=g.q*scale;const items=S.pantry.filter(x=>g.re.test(x.name)&&x.qty>0).sort((a,b)=>daysLeft(a.exp)-daysLeft(b.exp));
  for(const x of items){if(need<=1e-6)break;const have=conv(x.qty,x.unit,g.u);if(have==null)continue;before.push({...x});const take=Math.min(have,need);const left=conv(have-take,g.u,x.unit);need-=take;used.push(fq(take)+' '+g.u+' '+g.l);
   St.adjust(x.id,left<=0.01?-x.qty:Math.round(left*100)/100-x.qty,true)}}
 const pk=P.active;const who=pk==='F'?['A','B']:[pk];const logs=who.map(k=>({id:uid(),date:ymd(today()),pk:k,rid:r.id,name:r.n,kcal:r.kcal,p:r.p,c:r.c,f:r.f}));logs.forEach(l=>St.log(l));
 render();toast(`Logged ${r.n} for ${who.map(k=>S.profiles[k].name).join(' & ')}. Took ${used.length} ingredient${used.length===1?'':'s'} out of the pantry.`,()=>{before.forEach(x=>St.putItem(x));logs.forEach(l=>St.unlog(l.id));render()})}

// ====== PARTY ======
function renderParty(){const pa=S.party;$('#guestN').value=pa.guests;$('#guestOut').textContent=pa.guests;
 $('#partyDiets').innerHTML=DIETS.map(([k,l])=>`<button class="chip" data-act="pdiet" data-v="${k}" aria-pressed="${pa.diets.includes(k)}">${l}</button>`).join('');
 const ranked=R.filter(r=>r.party&&fits(r,pa.diets,'')).map(r=>{const scale=pa.guests/r.sv;return Object.assign(scoreRecipe(r,{scale,pk:'F',party:true}),{scale})}).sort((a,b)=>b.score-a.score);
 const menu=pa.menu||ranked.slice(0,4).map(s=>s.r.id);
 const now=ranked.filter(s=>!s.missing.length),need=ranked.filter(s=>s.missing.length);
 $('#nowCount').textContent=now.length?now.length+' dish'+(now.length>1?'es':'')+' for '+pa.guests+' guests':'';
 const card=s=>recipeCard(s,{scale:s.scale,servings:pa.guests,party:true,onMenu:menu.includes(s.r.id)});
 $('#partyNow').innerHTML=now.map(card).join('')||`<p class="muted">Nothing can be made for ${pa.guests} from the pantry alone. The dishes below need a shop.</p>`;
 $('#partyShopDishes').innerHTML=need.map(card).join('')||'<p class="muted">Everything fits your pantry.</p>';
 // consolidated shopping list for dishes on the menu
 const need2={};for(const s of ranked.filter(s=>menu.includes(s.r.id))){for(const g of s.r.ing){if(g.o)continue;const key=g.l.toLowerCase().replace(/^(fresh |canned )/,'');const k2=key+'|'+(UF[g.u]?UF[g.u][0]:g.u);
   const base=UF[g.u]?(UF[g.u][0]==='m'?'oz':'cup'):g.u;const amt=conv(g.q*s.scale,g.u,base);(need2[k2]=need2[k2]||{l:g.l,u:base,ou:g.u,q:0,re:g.re,dishes:[]}).q+=amt;need2[k2].dishes.push(s.r.n)}}
 const shop=[];for(const k in need2){const n=need2[k];const a=avail({re:n.re,u:n.u});const short=a.unk?0:n.q-a.amt;if(short>0.01){let q=short,u=n.u;if(u==='oz'&&n.ou==='lb'){q=q/16;u='lb'}if(u==='cup'&&q>=16){q=q/16;u='gal'}shop.push({k,t:`${fq(Math.ceil(q*4)/4)} ${u} ${n.l}`,d:[...new Set(n.dishes)]})}}
 SHOP=shop;$('#shopList').innerHTML=shop.length?shop.map(x=>`<li class="${pa.checks[x.k]?'got':''}"><input type="checkbox" data-act="shopChk" data-k="${esc(x.k)}" ${pa.checks[x.k]?'checked':''} aria-label="Got ${esc(x.t)}"><span><b>${esc(x.t)}</b> <span class="small muted">for ${esc(x.d.join(', '))}</span></span></li>`).join(''):'<li class="muted">Nothing to buy for the dishes on the menu.</li>'}
let SHOP=[];
$('#guestN').addEventListener('input',e=>{S.party.guests=+e.target.value;$('#guestOut').textContent=S.party.guests;clearTimeout(gT);gT=setTimeout(()=>{St.party();renderParty()},250)});let gT;

// ====== PLAN ======
const SLOTS=[['b','Breakfast','08:00','08:30'],['l','Lunch','12:30','13:00'],['d','Dinner','18:30','19:15']];
const weekDates=()=>Array.from({length:7},(_,i)=>ymd(addDays(today(),i)));
function renderPlan(){const t=ymd(today());
 $('#week').innerHTML=weekDates().map(dt=>{const d=S.plan[dt]||{};return`<div class="day ${dt===t?'today':''}"><h3>${esc(dt===t?'Today · '+fmtDate(dt):fmtDate(dt))}</h3>
  ${SLOTS.map(([k,l])=>{const v=d[k];return`<div class="slot"><span class="lab">${l}</span>${v?`<span class="rn">${esc(v.name)}${v.servings?' <span class="small muted">· '+esc(v.servings)+' servings</span>':''}</span><div class="acts"><button class="btn alt sm" data-act="planCook" data-d="${dt}" data-s="${k}">Cooked</button><button class="btn alt sm" data-act="planDel" data-d="${dt}" data-s="${k}" aria-label="Remove ${esc(v.name)}">Remove</button></div>`:`<button class="add" data-act="planPick" data-d="${dt}" data-s="${k}">+ Add ${l.toLowerCase()}</button>`}</div>`}).join('')}
  <div class="slot"><span class="lab">Prep tasks</span><ul class="prep">${(d.prep||[]).map(p=>`<li><input type="checkbox" data-act="prepChk" data-d="${dt}" data-id="${esc(p.id)}" ${p.done?'checked':''} aria-label="Done: ${esc(p.t)}"><span style="${p.done?'text-decoration:line-through;color:var(--mut)':''}">${esc(p.t)}</span><button class="btn alt sm" style="margin-left:auto;min-height:32px" data-act="prepDel" data-d="${dt}" data-id="${esc(p.id)}" aria-label="Delete task">✕</button></li>`).join('')}</ul>
  <form class="row" data-prepform="${dt}" style="flex-wrap:nowrap"><input type="text" placeholder="Add a prep task" aria-label="New prep task for ${esc(fmtDate(dt))}" style="min-height:40px"><button class="btn alt sm" type="submit">Add</button></form></div></div>`}).join('');
 calStatus()}
function calStatus(){const has=MODE==='google'&&MY.calendar_id;
 $('#calSyncBtn').disabled=MODE!=='google';
 $('#calStatus').innerHTML=(MODE!=='google'?'Calendar sync works after you sign in with Google. In the demo, use Export .ics. ':
  has?'Sync puts this week\'s meals and prep tasks in your calendar <b>'+esc(CFG.calendar_name)+'</b>. It changes only that calendar. ':
  'Sync asks Google for one more permission, then makes a separate calendar called <b>'+esc(CFG.calendar_name)+'</b> for you. The app can change only calendars that it made. ')+
  'Times: breakfast '+esc(CFG.breakfast_time)+', lunch '+esc(CFG.lunch_time)+', dinner '+esc(CFG.dinner_time)+', prep '+esc(CFG.prep_time)+' (you can change them in the Settings tab of the sheet).'}
async function calSync(){if(MODE!=='google'){toast('Sign in with Google to sync. In the demo, use Export .ics.');return}
 const btn=$('#calSyncBtn');btn.disabled=true;btn.textContent='Syncing…';
 try{if(!G.has(G.CAL_SCOPE)){try{await G.signIn(G.CAL_SCOPE)}catch(e){toast('Calendar sync needs the calendar permission. Nothing changed.');return}}
  const dates=weekDates();const events=[];
  for(const dt of dates)for(const k of ['b','l','d','prep']){const e=evFor(dt,k);if(e)events.push({key:dt+'|'+k,...e})}
  let r=await api('calendarSync',events,dates[0],dates[6],MY.calendar_id||'');
  if(r.needCalendar){const c=await api('createMealCalendar',CFG.calendar_name);St.mySetting('calendar_id',c.id);toast('Made the calendar "'+c.name+'" in your Google Calendar.');
   r=await api('calendarSync',events,dates[0],dates[6],c.id)}
  toast(r.made+r.changed+r.removed?`Calendar updated: ${r.made} added, ${r.changed} changed, ${r.removed} removed.`:'Calendar already matches this week.')}
 catch(e){if(e.auth){authLost();toast(googleMsg(e,''));return}toast(googleMsg(e,'Google Calendar'))}
 finally{btn.disabled=false;btn.textContent='Sync to Google Calendar'}}
function planPick(dt,slot,presetId,party){const pk=P.active;const rules=profileRules(pk);
 const opts=R.filter(r=>fits(r,rules.diets,rules.allergies)).map(r=>scoreRecipe(r)).sort((a,b)=>{const ma=(slot==='b')===a.r.meal.includes('breakfast'),mb=(slot==='b')===b.r.meal.includes('breakfast');return(mb-ma)||(b.score-a.score)});
 if(presetId){sheet(`<h2>Add to plan</h2><p class="muted">${esc(findR(presetId).n)}</p><form id="ppForm" class="grid">
  <label class="f">Day<select id="ppDay">${weekDates().map(d=>`<option value="${d}">${esc(fmtDate(d))}</option>`).join('')}</select></label>
  <label class="f">Meal<select id="ppSlot">${SLOTS.map(([k,l])=>`<option value="${k}" ${(findR(presetId).meal.includes('breakfast')?'b':'d')===k?'selected':''}>${l}</option>`).join('')}</select></label>
  ${party?`<label class="f">Servings<input type="number" id="ppServ" value="${S.party.guests}"></label>`:''}
  <div class="row"><button class="btn" type="submit">Add</button><button class="btn alt" type="button" data-act="close">Cancel</button></div></form>`);
  $('#ppForm').addEventListener('submit',e=>{e.preventDefault();assign($('#ppDay').value,$('#ppSlot').value,presetId,party?Number($('#ppServ').value):null);closeSheet()});return}
 sheet(`<h2>Pick a ${SLOTS.find(s=>s[0]===slot)[1].toLowerCase()}</h2><p class="muted small">${esc(fmtDate(dt))} · best first for ${esc(S.profiles[pk].name)}</p><div class="grid">${opts.map(s=>`<button class="btn alt" style="text-align:left;display:flex;justify-content:space-between;gap:8px" data-act="assign" data-d="${dt}" data-s="${slot}" data-id="${s.r.id}"><span>${esc(s.r.n)}<br><span class="small muted">${Math.round(s.match*100)}% in pantry${s.exp.length?' · uses expiring food':''} · ${s.r.kcal} kcal</span></span><b>${s.score}</b></button>`).join('')}</div>`)}
function assign(dt,slot,id,servings){keepIdea(id);const r=R.find(x=>x.id===id);const d=S.plan[dt]=S.plan[dt]||{};d[slot]={id,name:r.n,...(servings?{servings}:{})};
 let msg='Added '+r.n+' to '+fmtDate(dt);
 if(r.prep){const pd=ymd(addDays(parseY(dt),-1))>=ymd(today())?ymd(addDays(parseY(dt),-1)):dt;const pdd=S.plan[pd]=S.plan[pd]||{};pdd.prep=pdd.prep||[];if(!pdd.prep.some(p=>p.t===r.prep)){const p={id:uid(),t:r.prep,done:false};pdd.prep.push(p);St.prepAdd(pd,p);msg+=', with a prep task on '+fmtDate(pd)}}
 St.planSlot(dt,slot);render();toast(msg)}

// Google Calendar sync: runs in Google as the person who uses the app.
const SLOT_LEN={b:30,l:30,d:45,prep:30};
const hm=(t,add)=>{const [h,m]=String(t||'08:00').split(':').map(Number);const x=(h||0)*60+(m||0)+(add||0);return pad(Math.floor(x/60)%24)+':'+pad(x%60)};
function slotTime(k){return{b:CFG.breakfast_time,l:CFG.lunch_time,d:CFG.dinner_time,prep:CFG.prep_time}[k]||'08:00'}
function evFor(dt,k){const d=S.plan[dt]||{};const st=slotTime(k);const start=dt+'T'+hm(st)+':00',end=dt+'T'+hm(st,SLOT_LEN[k])+':00';
 if(k==='prep'){const open=(d.prep||[]).filter(p=>!p.done).map(p=>p.t);if(!open.length)return null;return{summary:'Prep: '+open.join('; '),start,end,desc:open.map(t=>'- '+t).join('\n')}}
 const v=d[k];if(!v)return null;const s=SLOTS.find(x=>x[0]===k);const r=R.find(x=>x.id===v.id);
 return{summary:s[1]+': '+v.name,start,end,desc:r?('Ingredients: '+r.ing.map(g=>fq(g.q*((v.servings||r.sv)/r.sv))+' '+g.u+' '+g.l).join(', ')+'\n\nFrom Pantry & Plate'):'From Pantry & Plate'}}

function icsText(){const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Pantry and Plate//EN','CALSCALE:GREGORIAN','X-WR-CALNAME:'+CFG.calendar_name];
 const ie=s=>String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');const st=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';let n=0;
 for(const dt of weekDates())for(const k of ['b','l','d','prep']){const e=evFor(dt,k);if(!e)continue;n++;const f=s=>s.replace(/[-:]/g,'');
  L.push('BEGIN:VEVENT','UID:'+dt+'-'+k+'@pantry-and-plate','DTSTAMP:'+st,'DTSTART:'+f(e.start),'DTEND:'+f(e.end),'SUMMARY:'+ie(e.summary),'DESCRIPTION:'+ie(e.desc),'END:VEVENT')}
 L.push('END:VCALENDAR');return{txt:L.join('\r\n'),n}}
let FILE=null;
function saveFile(filename,data,label,type){FILE={filename,data,type:type||'text/plain'};
 sheet(`<h2>${esc(label)}</h2><p class="small muted">Tap Download to save <b>${esc(filename)}</b>. If nothing happens, tap Copy and paste the text into a file.</p><textarea id="fileTxt" readonly style="min-height:200px;font-size:13px"></textarea><div class="row" style="margin-top:10px"><button class="btn" data-act="dlFile">Download</button><button class="btn alt" data-act="copyFile">Copy</button><button class="btn alt" data-act="close">Close</button></div>`);$('#fileTxt').value=data}
function dlFile(){if(!FILE)return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([FILE.data],{type:FILE.type}));a.download=FILE.filename;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}

// ====== SETTINGS ======
let setTabK='A';
function settings(){const pk=setTabK;const pr=S.profiles[pk];
 sheet(`<div class="row between"><h2>Settings</h2><button class="btn alt sm" data-act="close">Done</button></div>
 <div class="chips" style="margin:6px 0 12px">${['A','B','F'].map(k=>`<button class="chip" data-act="setTab" data-v="${k}" aria-pressed="${pk===k}">${esc(S.profiles[k].name)}</button>`).join('')}<button class="chip" data-act="setTab" data-v="data" aria-pressed="${pk==='data'}">Data</button>${AI?`<button class="chip" data-act="setTab" data-v="ai" aria-pressed="${pk==='ai'}">${esc(AI.tab)}</button>`:''}<button class="chip" data-act="setTab" data-v="arch" aria-pressed="${pk==='arch'}">How it connects</button></div>
 <div id="setBody"></div>`);setBody()}
function setBody(){const pk=setTabK,el=$('#setBody');
 if(S.profiles[pk]){const pr=S.profiles[pk];el.innerHTML=`<form id="prForm" class="grid">
  <label class="f">Name<input type="text" id="prName" value="${esc(pr.name)}"></label>
  <p class="small muted" style="margin:0">Starting numbers are placeholders. Set your own daily targets.</p>
  <div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))"><label class="f">Calories / day<input type="number" id="prK" value="${esc(pr.kcal)}"></label><label class="f">Protein g<input type="number" id="prP" value="${esc(pr.p)}"></label><label class="f">Carbs g<input type="number" id="prC" value="${esc(pr.c)}"></label><label class="f">Fat g<input type="number" id="prF" value="${esc(pr.f)}"></label></div>
  <div><span class="small muted">Dietary restrictions</span><div class="chips" style="margin-top:4px">${DIETS.map(([k,l])=>`<label class="chip"><input type="checkbox" value="${k}" class="prD" ${pr.diets.includes(k)?'checked':''}> ${l}</label>`).join('')}</div></div>
  <label class="f">Allergies or foods to avoid (comma separated)<input type="text" id="prA" value="${esc(pr.allergies)}" placeholder="e.g. peanuts, shellfish"></label>
  ${pk==='F'?`<label class="row small"><input type="checkbox" id="prKid" ${pr.kid?'checked':''} style="width:22px;height:22px"> Boost kid-friendly dishes in the Family view</label><p class="small muted" style="margin:0">The Family view also respects both partners' restrictions and allergies.</p>`:''}
  <button class="btn" type="submit">Save ${esc(pr.name)}</button></form>`;
  $('#prForm').addEventListener('submit',e=>{e.preventDefault();Object.assign(pr,{name:$('#prName').value.trim()||pr.name,kcal:+$('#prK').value||pr.kcal,p:+$('#prP').value||0,c:+$('#prC').value||0,f:+$('#prF').value||0,diets:[...document.querySelectorAll('.prD:checked')].map(i=>i.value),allergies:$('#prA').value.trim()});if(pk==='F')pr.kid=$('#prKid').checked;St.profiles();render();settings();toast('Saved '+pr.name)});return}
 if(pk==='ai'&&AI){AI.renderSettings(el);return}
 if(pk==='data'&&MODE==='demo'){el.innerHTML=`<h3>Where the demo data lives</h3><p class="small">The demo keeps its sample data only in this browser, on this device. Nothing goes to Google, and nobody else sees it. Your changes stay until you reset the demo or clear the browser data.</p>
  <div class="row"><button class="btn alt" data-act="demoReset">Reset the demo data</button><button class="btn alt" data-act="leaveDemo">Leave the demo</button></div>
  <h3 style="margin-top:16px">Backup</h3><div class="row"><button class="btn alt" data-act="exportJson">Export backup (.json)</button><button class="btn alt" data-act="importJsonOpen">Import backup</button></div>
  <p class="small muted" style="margin-top:12px">To keep real data and share it with your partner, leave the demo and sign in with Google.</p>`;return}
 if(pk==='data'){const link=SHEET_ID?appLink()+'?join='+SHEET_ID:'';el.innerHTML=`<h3>Where your data lives</h3><p class="small">Everything is in the Google Sheet <b>${esc(SHEET_NAME||'Pantry & Plate')}</b>${SHEET_OWNER?' (owner: '+esc(SHEET_OWNER)+')':''}. Each change saves to the sheet, and the other phone shows it within about 20 seconds. You can also change the sheet by hand.${ME?' You use the app as <b>'+esc(ME)+'</b>.':''}</p>
  <div class="row">${SHEET_URL?`<a class="btn alt" href="${esc(SHEET_URL)}" target="_blank" rel="noopener">Open the sheet</a>`:''}<button class="btn alt" data-act="reloadNow">Load from the sheet now</button></div>
  <h3 style="margin-top:16px">Share with your partner</h3><p class="small muted">Google shares the sheet with your partner as an Editor and sends them an email with the app link. Then they sign in and pick the sheet one time.</p>
  <form id="shareForm" class="row"><input type="email" id="shareEmail" placeholder="partner@gmail.com" aria-label="Partner's Google email" style="max-width:280px" required><button class="btn" type="submit">Share as Editor</button></form>
  <p class="small muted">Or share the sheet yourself (Share button in the sheet), and send your partner this link:</p>
  <div class="row"><input type="text" readonly value="${esc(link)}" aria-label="Join link" style="max-width:420px"><button class="btn alt sm" data-act="copyJoin">Copy link</button></div>
  <h3 style="margin-top:16px">Backup</h3><p class="small muted">Google keeps old versions of the sheet (File > Version history). You can also save a backup file.</p>
  <div class="row"><button class="btn alt" data-act="exportJson">Export backup (.json)</button><button class="btn alt" data-act="importJsonOpen">Import backup</button></div>
  <h3 style="margin-top:16px">Start over</h3><p class="small muted">Replaces all pantry items with the sample items, for both of you. Plans and profiles stay.</p><button class="btn alt" data-act="resetAsk">Replace with sample pantry</button>
  <h3 style="margin-top:16px">Meal log</h3><p class="small muted">${S.log.length} meals logged in the last 90 days.</p><button class="btn alt" data-act="clearOldLog">Remove entries older than 30 days</button>
  <h3 style="margin-top:16px">Account</h3><div class="row"><button class="btn alt" data-act="switchSheet">Pick another pantry</button><button class="btn alt" data-act="signOut">Sign out</button></div>`;
  $('#shareForm').addEventListener('submit',async e=>{e.preventDefault();const em=$('#shareEmail').value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){toast('Type a Google email address');return}
   const btn=e.target.querySelector('button');btn.disabled=true;
   try{await G.share(SHEET_ID,em,'I shared our pantry with you. Open '+link+' , sign in with Google, and pick this sheet one time.');toast('Shared with '+em+'. Google sent them an email.');$('#shareEmail').value=''}
   catch(err){if(err.auth){authLost();return}toast(googleMsg(err,'sharing','Google did not share the sheet: '+String(err.message||err).slice(0,120)))}finally{btn.disabled=false}});return}
 el.innerHTML=ARCH()}
const ARCH=()=>`<div class="arch"><h3>How this app connects</h3>
<p><b>One web page for everyone</b> <span class="live">Live</span>. Each household opens the same link. The page has no server and no database. Your phone talks to Google directly. The person who runs the page never gets your data.</p>
<p><b>Your Google Sheet</b> <span class="live">Live</span>. All data is in a Google Sheet in your own Google Drive. The app may open only the files that it made or that you picked. Share the sheet with your partner as an <b>Editor</b>. Your partner signs in and picks the sheet one time. A change shows on the other phone within about 20 seconds.</p>
<p><b>Order emails</b> <span class="prev">Paste or upload</span>. The app does not read Gmail. Google requires a paid yearly security review before an app can read other people's Gmail. Copy the item lines from the order email and paste them, or save the email as a file and upload it.</p>
${AI?AI.about():`<p><b>Receipt photos</b> <span class="live">Live</span>. Google Drive reads the text in the photo. The photo stays in your Drive for a few seconds, then the app deletes it. Then you check the list. This is not as smart as an AI reader, so check the items.</p>`}
<p><b>Google Photos</b> <span class="prev">Not connected</span>. Google limited outside access to photo libraries in 2025. Use Choose photos: the phone's photo picker can open your receipts album.</p>
<p><b>Google Calendar</b> <span class="live">Optional</span>. Sync asks for one more permission the first time. It makes a separate calendar called "${esc(CFG.calendar_name)}" and changes only calendars that the app made. Share that calendar with your partner in Google Calendar. The .ics export works with any calendar app.</p>
<p><b>Costco</b> <span class="prev">No API</span>. Costco has no public receipt API. For warehouse receipts, take a screenshot in the Costco app and use Choose photos. For costco.com orders, paste the order email.</p>
<p class="small muted">Shelf lives are general estimates for refrigerated or pantry storage. When in doubt, check the package and trust your nose.</p></div>`;
// ====== events ======
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
 const H={
  prof:()=>{P.active=b.dataset.v;saveP();render()},
  mode:()=>{P.mode=b.dataset.v;saveP();render()},
  settings:()=>{if(!loaded)return;setTabK='A';settings()},setTab:()=>{setTabK=b.dataset.v;settings()},close:closeSheet,
  cat:()=>{P.cat=b.dataset.v;saveP();renderPantry()},
  pview:()=>{P.pview=b.dataset.v;saveP();renderPantry()},
  inc:()=>{const x=S.pantry.find(i=>i.id===id);if(x){St.adjust(id,step(x.unit));renderPantry()}},
  dec:()=>{const x=S.pantry.find(i=>i.id===id);if(!x)return;const q=Math.round((x.qty-step(x.unit))*100)/100;if(q<=0){consume(x)}else{St.adjust(id,-step(x.unit));renderPantry()}},
  consume:()=>{const x=S.pantry.find(i=>i.id===id);if(x){consume(x);closeSheet()}},
  edit:()=>editSheet(id),
  cookWith:()=>{const x=S.pantry.find(i=>i.id===id);if(!x)return;closeSheet();withItem=x.name;P.mealF='any';setTab('meals')},
  clearWith:()=>{withItem='';renderMeals()},
  mealF:()=>{P.mealF=b.dataset.v;saveP();renderMeals()},
  cooked:()=>cooked(id),
  keepRecipe:()=>{keepIdea(id);render();toast('Kept in your recipes')},
  dropRecipe:()=>{const r=R.find(x=>x.id===id);const raw=RAW_R.find(x=>x.id===id);if(!r)return;St.recipeDel(id);render();toast('Removed '+r.n,raw?()=>{St.recipePut(raw);render()}:null)},
  planIt:()=>planPick(null,null,id,!!b.dataset.party),
  planPick:()=>planPick(b.dataset.d,b.dataset.s),
  assign:()=>{assign(b.dataset.d,b.dataset.s,id);closeSheet()},
  planDel:()=>{const d=S.plan[b.dataset.d];if(d){delete d[b.dataset.s];St.planSlot(b.dataset.d,b.dataset.s);renderPlan()}},
  planCook:()=>{const v=(S.plan[b.dataset.d]||{})[b.dataset.s];if(v){const r=R.find(x=>x.id===v.id);cooked(v.id,v.servings&&r?v.servings/r.sv:1)}},
  prepChk:()=>{const d=S.plan[b.dataset.d];const p=d&&(d.prep||[]).find(x=>x.id===id);if(p){p.done=b.checked;St.prepDone(p);renderPlan()}},
  prepDel:()=>{const d=S.plan[b.dataset.d];if(d&&d.prep){d.prep=d.prep.filter(x=>x.id!==id);St.prepDel(id);renderPlan()}},
  pdiet:()=>{const v=b.dataset.v,ds=S.party.diets;S.party.diets=ds.includes(v)?ds.filter(x=>x!==v):[...ds,v];S.party.menu=null;St.party();renderParty()},
  menu:()=>{const ranked=R.filter(r=>r.party&&fits(r,S.party.diets,'')).map(r=>Object.assign(scoreRecipe(r,{scale:S.party.guests/r.sv,pk:'F',party:true}))).sort((a,c)=>c.score-a.score);let m=S.party.menu||ranked.slice(0,4).map(s=>s.r.id);m=b.checked?[...new Set([...m,id])]:m.filter(x=>x!==id);S.party.menu=m;St.party();renderParty()},
  shopChk:()=>{S.party.checks[b.dataset.k]=b.checked;St.party();renderParty()},
  copyShop:()=>copy(SHOP.length?'Party shopping list ('+S.party.guests+' guests)\n'+SHOP.map(x=>(S.party.checks[x.k]?'[x] ':'[ ] ')+x.t).join('\n'):'Nothing to buy.','Shopping list copied'),
  signIn:signIn,demo:startDemo,leaveDemo:leaveDemo,reconnect:reconnect,signOut:signOut,joinPick:joinPick,makeSheet:()=>makeSheet(b),openSheet:()=>openSheet(id),
  demoReset:()=>{if(BE&&BE.store.reset){BE.store.reset();closeSheet();reload();toast('Demo data reset')}},
  chooseOwn:async()=>{let l=[];try{l=await G.listSheets()}catch(e){}chooseCard(l)},
  switchSheet:async()=>{closeSheet();if(G.email)lsSet('pp-sheet:'+G.email,null);let l=[];try{l=await G.listSheets()}catch(e){if(e.auth){authLost();return}}chooseCard(l)},
  copyJoin:()=>copy(appLink()+'?join='+SHEET_ID,'Link copied'),
  parseLocal:()=>{const t=$('#pasteBox').value;if(!t.trim()){toast('Paste a receipt first');return}REVSRC=null;showReview(parseLocal(t,$('#pasteCostco').checked),'the pasted receipt')},
  revAdd:reviewAdd,revClear:()=>{$('#review').style.display='none';REVSRC=null},
  copyBm:()=>copy($('#bmCode').textContent,'Helper copied. Make a new bookmark and paste it as the address.'),
  calSync:calSync,
  ics:()=>{const {txt,n}=icsText();if(!n){toast('Plan a meal first');return}saveFile('meal-plan-and-prep.ics',txt,'Calendar file','text/calendar')},
  copyFile:()=>copy($('#fileTxt').value,'Copied'),dlFile:dlFile,
  exportJson:()=>saveFile('pantry-backup-'+ymd(today())+'.json',JSON.stringify({v:2,pantry:S.pantry,profiles:S.profiles,plan:S.plan,log:S.log,party:S.party},null,1),'Backup','application/json'),
  importJsonOpen:()=>sheet(`<h2>Import backup</h2><p class="small muted">Pick a backup file or paste its text. Pantry items, profiles and plans are added to what's here.</p><input type="file" id="impFile" accept=".json,application/json"><textarea id="impTxt" placeholder="Or paste backup text"></textarea><div class="row" style="margin-top:10px"><button class="btn" data-act="importJson">Import</button><button class="btn alt" data-act="close">Cancel</button></div>`),
  importJson:async()=>{let t=$('#impTxt').value;const f=$('#impFile').files[0];if(f)t=await readText(f);try{const o=JSON.parse(t);let n=0;
    (o.pantry||[]).forEach(x=>{if(x&&x.name){St.putItem({id:uid(),name:String(x.name),cat:CATS.includes(x.cat)?x.cat:'Pantry Staples',qty:Number(x.qty)||1,unit:UNITS.includes(x.unit)?x.unit:'ea',added:String(x.added||ymd(today())),exp:/^\d{4}-\d\d-\d\d$/.test(x.exp)?x.exp:ymd(addDays(today(),7)),src:'import'});n++}});
    if(o.profiles){for(const k of ['A','B','F'])if(o.profiles[k])Object.assign(S.profiles[k],o.profiles[k]);St.profiles()}
    if(o.plan)for(const d in o.plan)if(/^\d{4}-\d\d-\d\d$/.test(d)){const src=o.plan[d]||{};const day=S.plan[d]=S.plan[d]||{};
     for(const k of ['b','l','d'])if(src[k]&&src[k].name){day[k]={id:String(src[k].id||''),name:String(src[k].name),...(src[k].servings?{servings:Number(src[k].servings)}:{})};St.planSlot(d,k)}
     for(const p of src.prep||[])if(p&&p.t){const np={id:uid(),t:String(p.t),done:!!p.done};(day.prep=day.prep||[]).push(np);St.prepAdd(d,np);if(np.done)St.prepDone(np)}}
    closeSheet();render();toast('Imported '+n+' pantry items')}catch(err){toast('That backup could not be read')}},
  resetAsk:()=>sheet(`<h2>Replace the pantry?</h2><p>This deletes all pantry items in the sheet, for both of you, and adds the 52 sample items. To get your items back later, use File > Version history in the sheet.</p><div class="row"><button class="btn hot" data-act="resetSample">Replace with sample items</button><button class="btn alt" data-act="close">Cancel</button></div>`),
  resetSample:async()=>{closeSheet();try{await api('loadSamplePantry',true);await reload();toast('Sample pantry loaded')}catch(err){toast(googleMsg(err,'the sheet'))}},
  clearOldLog:()=>{St.prune(ymd(addDays(today(),-30)));setBody();toast('Old entries removed')},
  reloadNow:()=>{if(!BE){welcome();return}if(!loaded&&MODE==='google'&&SHEET_ID){openSheet(SHEET_ID);return}reload();toast(MODE==='demo'?'Loading…':'Loading from the sheet…')},
  doSetup:async()=>{b.disabled=true;b.textContent='Setting up…';try{await api('setupFromApp',[$('#suA').value,$('#suB').value],$('#suS').checked);await reload()}catch(err){b.disabled=false;b.textContent='Set up the sheet';toast(googleMsg(err,'the sheet'))}}
 };
 if(!H[a]&&AI&&AI.actions[a]){e.preventDefault();AI.actions[a](b);return}
 if(H[a]){if(b.tagName==='BUTTON'&&b.type!=='submit')e.preventDefault();H[a]()}});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-prepform]');if(!f)return;e.preventDefault();const dt=f.dataset.prepform,inp=f.querySelector('input');const t=inp.value.trim();if(!t)return;
 const d=S.plan[dt]=S.plan[dt]||{};d.prep=d.prep||[];const p={id:uid(),t,done:false};d.prep.push(p);St.prepAdd(dt,p);renderPlan()});
function consume(x){St.delItem(x.id);render();toast(x.name+' marked as used',()=>{St.putItem(x);render()})}
async function copy(t,msg){try{await navigator.clipboard.writeText(t);toast(msg)}catch(e){sheet(`<h2>Copy this</h2><textarea id="fileTxt" readonly style="min-height:180px"></textarea><div class="row" style="margin-top:10px"><button class="btn alt" data-act="close">Close</button></div>`);$('#fileTxt').value=t;$('#fileTxt').select()}}

function render(){renderHeader();if(!loaded)return;if(AI)AI.renderReceipt($('#aiReceipt'));if(P.tab==='pantry')renderPantry();if(P.tab==='meals')renderMeals();if(P.tab==='party')renderParty();if(P.tab==='plan')renderPlan()}

// ====== boot ======
function start(){if(!['pantry','import','meals','party','plan'].includes(P.tab))P.tab='pantry';
 setInterval(poll,20000);document.addEventListener('visibilitychange',poll);addEventListener('focus',poll);
 // refresh day-based labels after midnight
 setInterval(()=>{const d=ymd(today());if(d!==lastDay){lastDay=d;render()}},60000);
 G.preload();
 let wantDemo=false;try{wantDemo=!!window.PANTRY_SAMPLE_ONLY||new URLSearchParams(location.search).has('demo')}catch(e){}
 if(!JOIN_ID&&(wantDemo||lsGet('pp-mode')==='demo')){startDemo();return}
 if(G.configured()&&G.restore()){afterSignIn();return}
 welcome()}
let lastDay=ymd(today());
// For the local tests only.
window.__pantry={Engine,E,Book,DemoStore,SheetStore,makeBackend,G,S,get MODE(){return MODE},get VER(){return VER},flush};
// The AI part gets the app functions that it needs. It never writes to the sheet itself.
if(AI)AI.init({$,esc,S,P,CATS,UNITS,DIETS,G,toast,sheet,closeSheet,render,settings,setTab,openSettings:k=>{setTabK=k;settings()},profileRules,fits,scoreRecipe,recipeCard,compileRecipes,daysLeft,uid,guess,toCandidate,showReview,
 mode:()=>MODE,recipes:()=>R,using:()=>withItem});
start();
}
