// Word check for AI-made recipes: diets, allergies and foods to avoid.
// The app does not trust what the AI says about a recipe. This file reads the words of the recipe itself.
// It is strict: if a word is not clear, the recipe does not show. It cannot find an ingredient that the recipe does not name.
window.FoodCheck=(()=>{
const G={
 meat:'meats?|beef|steaks?|pork|ham|bacon|pancetta|prosciutto|salami|pepperoni|chorizo|sausages?|hot ?dogs?|bratwurst|lamb|mutton|goat(?! cheese)|veal|venison|bison|chicken|turkey|ducks?|goose|poultry|keema|liver|lard|tallow|suet|gelatine?|marshmallows?|meatballs?|minced meat|mincemeat|broth|stock|bouillon',
 fish:'fish|salmon|tuna|cod|tilapia|halibut|trout|sardines?|anchov(?:y|ies)|mackerel|haddock|snapper|sea ?bass|catfish|pollock|swordfish|mahi|herring|caviar|roe|bonito|dashi|surimi|worcestershire|caesar dressing|kimchi|thai curry paste|red curry paste|green curry paste',
 shell:'shellfish|shrimps?|prawns?|crabs?|crab ?meat|lobsters?|crayfish|crawfish|scallops?|clams?|mussels?|oysters?|squid|calamari|octopus|krill|langoustines?|seafood|kimchi|thai curry paste|red curry paste|green curry paste',
 dairy:'milk|buttermilk|butter|ghee|creams?|creamy? cheese|cheeses?|cheesy|cheddar|parmesan|parmigiano|pecorino|mozzarella|feta|ricotta|gouda|brie|gruyere|monterey jack|queso|cotija|halloumi|mascarpone|paneer|yogh?urts?|curd|dahi|raita|lassi|kefir|whey|casein|lactose|half[- ]and[- ]half|creme|crème|custard|ice cream|khoya|mawa|alfredo|bechamel|béchamel|ranch|tzatziki|chocolate|pesto|naan|brioche',
 egg:'eggs?|egg ?whites?|egg ?yolks?|yolks?|mayonnaise|mayo|aioli|meringues?|omelett?e?s?|frittatas?|custard|hollandaise|brioche|quiche|egg noodles|caesar dressing',
 gluten:'wheat|flour|breads?|breadcrumbs?|bread crumbs?|panko|buns?|bagels?|croutons?|crackers?|pasta|spaghetti|penne|macaroni|lasagn[ae]|linguine|fettuccine|fusilli|orzo|gnocchi|noodles?|udon|ramen|couscous|semolina|rava|sooji|suji|bulgur|farro|spelt|barley|rye|malt|seitan|naan|roti|chapati|paratha|atta|maida|puri|pita|tortillas?|wraps?|soy sauce|teriyaki|hoisin|beer|oats?|oatmeal|granola|cereal|muesli|filo|phyllo|pastry|pie crust|pizza|dough|dumplings?|wontons?|cakes?|cookies?|biscuits?|pancakes?|waffles?|roux|vermicelli|sandwich(?:es)?|asafoetida|hing',
 nut:'nuts?|almonds?|cashews?|walnuts?|pecans?|pistachios?|hazelnuts?|macadamias?|pine ?nuts?|brazil nuts?|chestnuts?|peanuts?|groundnuts?|pralines?|marzipan|nutella|satay|frangipane|amaretto|pesto|baklava|korma|granola|muesli|trail mix',
 soy:'soya?|soybeans?|tofu|tempeh|edamame|miso|tamari|natto|teriyaki|hoisin|tvp|textured vegetable protein',
 sesame:'sesame|tahini|hummus|halva|za.?atar|gomasio|benne',
 honey:'honey|beeswax|royal jelly'
};
// Words that contain a food word but are a different food. "@" stands for "any food of the group".
const SAFE={
 meat:'(?:vegan|vegetarian|veggie|plant[- ]based|meatless|soy|tofu|mock|vegetable|mushroom) (?:@)|jackfruit|coconut meat|beefsteak tomato(?:es)?|goat cheese',
 fish:'(?:vegan|vegetarian) (?:fish|worcestershire|caesar dressing)',
 shell:'(?:oyster|king oyster) mushrooms?|crab ?apples?',
 dairy:'(?:almond|coconut|oat|soya?|rice|cashew|hemp|pea|nut|plant|plant[- ]based|vegan|dairy[- ]free|non[- ]dairy) (?:@)|(?:peanut|almond|cashew|nut|seed|sunflower|cocoa|apple|sunflower seed) butter|butter ?beans?|butter lettuce|butternut|cream of tartar|creamed corn|coconut whipping cream|bean curd',
 egg:'(?:vegan|egg[- ]free|eggless) (?:@)|flax eggs?|chia eggs?|egg ?plants?',
 gluten:'(?:gluten|wheat)[- ]free (?:[\\w-]+ )?(?:@)|(?:rice|almond|corn|maize|chickpea|gram|besan|coconut|tapioca|potato|buckwheat|sorghum|jowar|bajra|millet|ragi|cassava|lentil|glass|cellophane|shirataki) (?:flour|noodles?|pasta|vermicelli|tortillas?|crackers?|roti|bread|breadcrumbs|cakes?)|tamari',
 nut:'nut[- ]free|coconuts?|water chestnuts?|nutmeg|butternut|dough ?nuts?',
 soy:'soy[- ]free (?:[\\w-]+ )?(?:@)?',sesame:'',honey:'honey ?dew'
};
const BAD={},OKW={};
for(const g in G){BAD[g]=new RegExp('(^|[^a-zà-ÿ])(?:'+G[g]+')(?![a-zà-ÿ])','i');
 OKW[g]=SAFE[g]?new RegExp('(^|[^a-zà-ÿ])((?:'+SAFE[g].split('@').join(G[g])+'))(?![a-zà-ÿ])','gi'):null}
const DIET={vegetarian:['meat','fish','shell'],vegan:['meat','fish','shell','dairy','egg','honey'],'gluten-free':['gluten'],'dairy-free':['dairy'],'nut-free':['nut'],'egg-free':['egg']};
const SHORT={vegetarian:'veg',vegan:'vegan','gluten-free':'gf','dairy-free':'df','nut-free':'nf','egg-free':'ef'};
const FOOD={meat:'meat',fish:'fish',shell:'shellfish',dairy:'dairy',egg:'egg',gluten:'gluten',nut:'nuts',soy:'soy',sesame:'sesame',honey:'honey'};
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// Which groups an entry in "Allergies or foods to avoid" stands for.
const TERM=[[/shell ?fish|crustacean|mollus|shrimp|prawn|crab|lobster/,['shell']],[/sea ?food/,['fish','shell']],[/^fish|salmon|tuna/,['fish']],[/nut\b|nuts\b|almond|cashew|walnut|pecan|pistachio|hazelnut/,['nut']],
 [/milk|dairy|lactose|casein|whey|cheese/,['dairy']],[/^eggs?\b/,['egg']],[/gluten|wheat|celiac|coeliac/,['gluten']],[/^soya?\b|soybean/,['soy']],[/sesame|tahini/,['sesame']],[/^meats?$/,['meat']],[/^honey/,['honey']]];
function terms(text){return String(text||'').toLowerCase().split(/[,;/\n]+|\band\b/).map(s=>s.replace(/^\s*(?:no|avoid|not|allergic to|allergy to|allergy)\s+/,'').replace(/\s+(?:allergy|allergies|intolerance)\s*$/,'').trim()).filter(s=>s.length>1)}
const groupsOf=t=>{const o=[];if(/coconut|nutmeg/.test(t)||/^butternut/.test(t))return o;for(const [re,g] of TERM)if(re.test(t))o.push(...g);return[...new Set(o)]};
// Finds the exact word also in its singular or plural form.
function wordRe(t){const base=/[a-z]{3}ies$/.test(t)?t.slice(0,-3)+'y':/[a-z]{3}oes$/.test(t)?t.slice(0,-2):/[a-z]{2}[^s]s$/.test(t)?t.slice(0,-1):t;
 const p=/y$/.test(base)?reEsc(base.slice(0,-1))+'(?:y|ies)':reEsc(base)+'(?:s|es)?';return new RegExp('(^|[^a-zà-ÿ])'+p+'(?![a-zà-ÿ])','i')}
// main = title and ingredient lines. rest = steps and prep text.
// A safe food in the ingredients ("almond milk") makes its own words safe in the steps ("pour in the milk").
function has(g,main,rest){const ok=new Set();
 const cut=(s,learn)=>OKW[g]?s.replace(OKW[g],(m,a,b)=>{if(learn)b.toLowerCase().split(/[^a-zà-ÿ]+/).forEach(w=>w.length>2&&ok.add(w));return a+' ~ '}):s;
 for(const s of main.slice(1))if(BAD[g].test(cut(s,true)))return true;
 for(const s of [main[0],...rest]){let t=cut(s,false);if(ok.size)t=t.replace(/[a-zà-ÿ]+/gi,w=>ok.has(w.toLowerCase())?'~':w);if(BAD[g].test(t))return true}
 return false}
// The pantry item can say more than the ingredient ("Chicken broth" for "broth"), so the check reads both.
const own=g=>{const m=g.re&&String(g.re.source||'');return m&&/^\^/.test(m)?m.slice(1).replace(/\$$/,'').replace(/\\/g,''):''};
const parts=r=>({main:[String(r.n||'')].concat((r.ing||[]).map(g=>String(g.l||g)),(r.ing||[]).map(own).filter(Boolean)),rest:(r.st||[]).map(String).concat(r.prep?[String(r.prep)]:[])});
return{
 terms,groupsOf,
 // The entries that the app does not know as a food group. It looks only for that word.
 wordOnly:text=>terms(text).filter(t=>!groupsOf(t).length),
 // r: a recipe {n:title, ing:[{l:name}], st:[steps], prep}. Gives {ok, hits}.
 check(r,diets,allergies){const {main,rest}=parts(r);const hits=[];
  for(const d of diets||[]){const gs=DIET[d];if(!gs){hits.push(d);continue}for(const g of gs)if(has(g,main,rest))hits.push(FOOD[g]+' (not '+d+')')}
  for(const t of terms(allergies)){let bad=false;for(const g of groupsOf(t))if(has(g,main,rest))bad=true;
   if(!bad){const re=wordRe(t);bad=main.concat(rest).some(s=>re.test(s))}
   if(bad)hits.push(t)}
  return{ok:!hits.length,hits}},
 // The diets that the words of the recipe agree with, as short codes for the Recipes tab.
 diets(r){const {main,rest}=parts(r);return Object.keys(DIET).filter(d=>!DIET[d].some(g=>has(g,main,rest))).map(d=>SHORT[d])},
 // The food groups in the recipe, for the Allergens column.
 allergens(r){const {main,rest}=parts(r);return['dairy','egg','gluten','nut','soy','sesame','fish','shell'].filter(g=>has(g,main,rest)).map(g=>FOOD[g])},
 SHORT}
})();
