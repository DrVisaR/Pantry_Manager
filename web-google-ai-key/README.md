# Version 3: your own data, and the AI service that you choose

This version keeps the food, the family, the meals and the shopping list of a household.
It can use Gemini, ChatGPT or Claude. Each person adds their own key in the app.

- The app starts empty. It has no sample data.
- The app works on one device with no account. The data stays in the browser.
- Google sign-in puts the data in a Google Sheet, so that a family can share it. This needs a one-time setup.
- All parts work with no AI key, except the parts in the section **AI**.

To start, to get a key or to share the data, read `SETUP-GUIDE.md`. To see what changed, read `CHANGELOG.md`.

## Tabs

| Tab | Function |
|---|---|
| Pantry | Add food with a quantity. See it as a list, a grid or pictures. Each item shows how many days are left. |
| Receipts | Get items from a receipt photo or from text. You check the list before the app saves it. |
| Meals | Get recipe ideas from all food, or from food that you must use soon. The tab is blank until you ask. |
| Party | Find dishes for a number of guests. |
| Plan | Plan 7 days of meals and prep tasks. |
| Family | Add each person: name, age, foods to avoid, diet and goals. |
| Nutritionist | See what to buy next, and why. Keep the shopping list. |

## Files

| File | Function |
|---|---|
| `index.html` | Starts the app. It also holds the list of addresses that the page can connect to. |
| `ai-services.js` | All code that touches an AI key. It has one part for each of the three services. |
| `../shared/` | The look and the app code. New versions use the same files. |
| `pantry-with-ai-key.html` | This version in one file. Save it on a computer and open it. Google sign-in does not work in this copy. |
| `tests/` | The tests, with fake AI services. |

After a change, make the one-file copy again:

```
node tools/one-file.js web-google-ai-key/index.html web-google-ai-key/pantry-with-ai-key.html
```

## AI

| Job | What the app sends | What the app checks |
|---|---|---|
| Read a receipt photo | The photo, made smaller. | Each name, unit and amount. You then check the list. |
| Make recipes | The pantry items, the days left, the foods to avoid, the diets, ages and goals of the persons who eat, and your wishes. | The words of each recipe against the foods to avoid and the diets. The app does not show a recipe that does not agree. |
| Write a plan in the Nutritionist tab | The food of the last weeks, the pantry, and the ages, goals and foods to avoid. | Foods to avoid, and the safety rules below. |

- The app sends "Person 1" in place of a name.
- One tap is one request. The app sends nothing before you tap.
- If the AI does not work, the app shows the real reason. It never shows a ready-written answer.
- Each AI recipe has the mark **AI-made recipe**.

WARNING: The food check reads only the words in the recipe. It cannot find an ingredient that the recipe does not name. If a person has an allergy, read each label.

### Models

| Service | Models in the list (the first one is the standard) |
|---|---|
| Gemini | `gemini-3.5-flash-lite`, `gemini-3.8-flash`, `gemini-3.6-flash` |
| ChatGPT | `gpt-6.2-sol`, `gpt-6.1-terra`, `gpt-6-luna`, `gpt-6.3-astra` |
| Claude | `claude-opus-5-6`, `claude-sonnet-5-6`, `claude-haiku-5-5` |

The list is in `ai-services.js`. Look at the model page of each maker two times each year, and change the list if necessary.

## Nutritionist

The Nutritionist tab compares the food that came into the house with public guidelines. It uses the age and the goals of each person. The app shows the sources in the tab:

- Dietary Guidelines for Americans 2025-2030, and its daily servings table
- Estimated calorie needs by age, from the 2015-2020 guidelines
- Reference intakes from the National Academies
- NHLBI, Facts About Healthy Weight
- A Harvard T.H. Chan School comment on the points that experts do not agree on

Safety rules in the code:

- A person younger than 18 gets no calorie target, no macro target and no weight-loss advice. They get only balanced-diet guidance for their age.
- No person can have a target below 1200 kcal each day.
- If a goal has words about an illness or a pregnancy, the app tells the person to ask a doctor or a dietitian.
- Foods to avoid also block the ideas for what to buy.

NOTE: The app sees only the food that you put in it. The result is an estimate. It is not medical advice.

## Key safety

| Rule | How the app does it |
|---|---|
| The key stays on the device. | The key is only in the browser. It is not in the sheet, in a backup or in a link. |
| The browser forgets the key. | The key goes away when the tab closes. The person can choose to keep it. |
| Each key goes to one service only. | The app sends a key only to the service that made it. |
| The page connects only to services in a list. | `index.html` lists Google sign-in, Drive, Sheets, Calendar and the three AI services. The browser stops all other connections. The one-file copy has the same list. |

These rules make the risk smaller. They do not remove it. A person who can use your browser can read a key that you keep in it.

## Tests

Do these commands from the top folder of the repository:

```
npm install --no-save jsdom@24 playwright-core
node web-google-ai-key/tests/test-app.js
node web-google-ai-key/tests/test-ai.js
CHROMIUM=/path/to/chromium node web-google-ai-key/tests/browser-check.mjs
```

| Test | What it does | Result on Dec 26 2026 |
|---|---|---|
| `test-app.js` | Data on the device, backup, family, meals, Nutritionist and fake Google sign-in. | 100 checks passed |
| `test-ai.js` | The three AI services with good answers, bad answers and failures. | 149 checks passed |
| `browser-check.mjs` | Real Chromium, from a web address and from a file: the connection list, a real photo file, data after the browser closes, and screens from 360 to 2000 pixels wide. | 33 checks passed |

The Google services and the AI answers in these tests are fake.
We also sent a key that was not real to the real Gemini and Claude services, from the one-file copy. The two services answered the page and refused the key. The app showed the correct message.

Not tested:

- A real key and real AI answers, for all three services.
- The connection to ChatGPT. The test computer could not get to `api.openai.com`.
- Real Google sign-in, the real Google Sheet and the Google file picker.
- iPhone and Android phones.
