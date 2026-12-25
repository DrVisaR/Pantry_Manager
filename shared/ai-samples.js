// Sample AI answers for the demo. A person wrote them in advance; no AI runs in the demo without a key.
// They have the same form as a real answer, so the app checks them in the same way.
window.PANTRY_AI_SAMPLES={
receiptText:`COSTCO WHOLESALE  (sample)
E  1112223  KS ORG SPNCH 1LB     4.99
E  2223334  STRWBRY 2LB          6.49
E  3334445  GRK YGRT 48OZ        6.99
E  4445556  CHKN THGH BNLS 5LB  19.99
E  5556667  BSMTI RICE 15LB     17.99
   6667778  PPR TOWEL 12PK      22.99
   INSTANT SAVINGS              -4.00
   TOTAL                        75.44`,
receipt:{is_receipt:true,store:'Costco Wholesale',items:[
 {name:'Organic spinach',quantity:1,unit:'lb',category:'Produce',is_food:true},
 {name:'Strawberries',quantity:2,unit:'lb',category:'Produce',is_food:true},
 {name:'Greek yogurt',quantity:48,unit:'oz',category:'Dairy & Eggs',is_food:true},
 {name:'Boneless chicken thighs',quantity:5,unit:'lb',category:'Proteins',is_food:true},
 {name:'Basmati rice',quantity:15,unit:'lb',category:'Costco Bulk',is_food:true},
 {name:'Paper towels',quantity:12,unit:'pack',category:'Costco Bulk',is_food:false}]},
recipes:{recipes:[
 {name:'Lemon salmon with garlicky spinach rice',cuisine:'Mediterranean',minutes:25,servings:2,meals:['lunch','dinner'],kid_friendly:true,
  ingredients:[{quantity:12,unit:'oz',name:'salmon fillets',pantry_item:'Salmon fillets',optional:false},{quantity:5,unit:'oz',name:'baby spinach',pantry_item:'Baby spinach',optional:false},{quantity:0.4,unit:'lb',name:'basmati rice',pantry_item:'Kirkland basmati rice',optional:false},{quantity:1,unit:'ea',name:'lemon',pantry_item:'Lemons',optional:false},{quantity:3,unit:'clove',name:'garlic',pantry_item:'Garlic',optional:false},{quantity:1,unit:'tbsp',name:'olive oil',pantry_item:'Olive oil',optional:false}],
  steps:['Cook the basmati rice.','Rub the salmon with half of the olive oil, salt and lemon zest. Cook it in a hot pan for 4 minutes on each side, until it flakes easily.','Cook the garlic in the other half of the oil for 30 seconds. Add the spinach until it wilts.','Stir the spinach into the rice with the lemon juice. Put the salmon on top.'],
  calories:640,protein_g:41,carbs_g:72,fat_g:21,prep_ahead:''},
 {name:'Turkey and mushroom rice skillet',cuisine:'American',minutes:30,servings:4,meals:['lunch','dinner'],kid_friendly:true,
  ingredients:[{quantity:1,unit:'lb',name:'ground turkey',pantry_item:'Ground turkey',optional:false},{quantity:8,unit:'oz',name:'mushrooms',pantry_item:'Mushrooms',optional:false},{quantity:0.6,unit:'lb',name:'basmati rice',pantry_item:'Kirkland basmati rice',optional:false},{quantity:1,unit:'ea',name:'onion',pantry_item:'Onions',optional:false},{quantity:2,unit:'ea',name:'bell peppers',pantry_item:'Bell peppers',optional:false},{quantity:2,unit:'oz',name:'shredded cheddar',pantry_item:'Shredded cheddar',optional:true}],
  steps:['Cook the rice.','Brown the turkey with the onion until no pink remains, approximately 8 minutes.','Add the mushrooms and bell peppers. Cook for 6 minutes.','Stir in the rice. If you want, melt the cheddar on top.'],
  calories:480,protein_g:32,carbs_g:58,fat_g:13,prep_ahead:''},
 {name:'Coconut red lentil soup with carrots',cuisine:'Indian',minutes:35,servings:4,meals:['lunch','dinner'],kid_friendly:true,
  ingredients:[{quantity:1.5,unit:'cup',name:'red lentils',pantry_item:'Red lentils (masoor dal)',optional:false},{quantity:1,unit:'can',name:'coconut milk',pantry_item:'Coconut milk',optional:false},{quantity:0.5,unit:'lb',name:'carrots',pantry_item:'Carrots',optional:false},{quantity:1,unit:'ea',name:'onion',pantry_item:'Onions',optional:false},{quantity:2,unit:'oz',name:'ginger',pantry_item:'Ginger',optional:false},{quantity:4,unit:'clove',name:'garlic',pantry_item:'Garlic',optional:false},{quantity:0.5,unit:'bunch',name:'cilantro',pantry_item:'Cilantro',optional:true}],
  steps:['Cook the onion, ginger and garlic in a little oil for 5 minutes.','Add the carrots, the lentils and 4 cups of water. Simmer for 20 minutes.','Stir in the coconut milk and salt. Blend a half of the soup if you want it smooth.','Put the cilantro on top.'],
  calories:430,protein_g:20,carbs_g:50,fat_g:18,prep_ahead:''},
 {name:'Strawberry spinach salad with almonds',cuisine:'American',minutes:12,servings:2,meals:['lunch'],kid_friendly:false,
  ingredients:[{quantity:5,unit:'oz',name:'baby spinach',pantry_item:'Baby spinach',optional:false},{quantity:8,unit:'oz',name:'strawberries',pantry_item:'Strawberries',optional:false},{quantity:2,unit:'oz',name:'almonds',pantry_item:'Kirkland almonds',optional:false},{quantity:1,unit:'ea',name:'avocado',pantry_item:'Avocados',optional:false},{quantity:1,unit:'can',name:'chickpeas',pantry_item:'Chickpeas (canned)',optional:false},{quantity:1,unit:'ea',name:'lemon',pantry_item:'Lemons',optional:false},{quantity:1,unit:'tbsp',name:'olive oil',pantry_item:'Olive oil',optional:false}],
  steps:['Rinse and drain the chickpeas.','Slice the strawberries and the avocado.','Mix the lemon juice and olive oil with a little salt.','Toss everything together. Put the almonds on top.'],
  calories:560,protein_g:18,carbs_g:47,fat_g:35,prep_ahead:''},
 {name:'Banana berry overnight oats',cuisine:'American',minutes:10,servings:2,meals:['breakfast'],kid_friendly:true,
  ingredients:[{quantity:1,unit:'cup',name:'rolled oats',pantry_item:'Rolled oats',optional:false},{quantity:8,unit:'oz',name:'Greek yogurt',pantry_item:'Greek yogurt',optional:false},{quantity:0.5,unit:'cup',name:'milk',pantry_item:'Milk',optional:false},{quantity:2,unit:'ea',name:'bananas',pantry_item:'Bananas',optional:false},{quantity:0.25,unit:'lb',name:'mixed berries',pantry_item:'Kirkland frozen mixed berries',optional:false},{quantity:1,unit:'tbsp',name:'honey',pantry_item:'Honey',optional:true}],
  steps:['Mix the oats, yogurt and milk in a jar.','Put the berries on top. Keep the jar in the refrigerator for the night.','In the morning, add sliced banana and, if you want, honey.'],
  calories:400,protein_g:20,carbs_g:70,fat_g:6,prep_ahead:'Mix the overnight oats and put them in the refrigerator.'}]}
};
