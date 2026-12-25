# Version 3: Google sign-in and a Google AI key

This version does all that version 2 does. It also uses Google AI (Gemini) for two jobs:

- It reads a receipt photo and makes a clean list of items.
- It suggests recipes from the food in the pantry.

Each person adds their own AI key in the app. The app has no server. The app also works with no key.

To get a key and add it, read `SETUP-GUIDE.md`.

## Files

| File | Function |
|---|---|
| `index.html` | Starts the app. It also holds the list of addresses that the page can connect to. |
| `google-ai.js` | All code that touches the AI key. |
| `../shared/` | The look and the app code. Other versions use the same files. |
| `pantry-with-ai-key.html` | A copy of this version in one file. Save it on a computer and open it to try the app. Google sign-in does not work in this copy. After a change, make it again with `node tools/one-file.js web-google-ai-key/index.html web-google-ai-key/pantry-with-ai-key.html`. |
| `tests/` | The tests and a fake Google AI. |

## How a receipt photo works

1. The app makes the photo smaller on the phone.
2. The app sends the photo to Google AI with the key of the person.
3. The app checks each line of the answer. It removes text, units and amounts that are not correct.
4. The person checks the list. The app saves only the lines with a tick.

If the AI does not work, Google Drive reads the photo, as in version 2. The screen shows the reason.

## How recipe ideas work

1. The person taps **Get recipe ideas** on the Meals page. One tap is one AI request.
2. The app sends the pantry items, the days that are left, the diets, the foods to avoid, the nutrition targets, and the taste or macros choice.
3. The app does not trust the answer. It reads the words of each recipe and compares them with the diets and the foods to avoid.
4. The app does not show an idea that does not agree. It shows how many ideas it left out.
5. Each idea has the mark **AI-made recipe**. The mark stays after the person keeps the recipe.
6. The app checks a kept AI recipe again each time that it shows.

WARNING: The check reads only the words in the recipe. It cannot find an ingredient that the recipe does not name. If a person has an allergy, read each label.

The calories, protein, carbs and fat are estimates from the AI. If the calories do not agree with the other values, the app calculates them again.

## Key safety

| Rule | How the app does it |
|---|---|
| The key stays on the phone. | The key is only in the browser. It is not in the sheet, in a backup or in a link. |
| The browser forgets the key. | The key goes away when the tab closes. The person can choose to keep it on the phone. |
| Sign out deletes the key. | **Sign out** and **Remove the key** delete it from the phone. |
| The page connects only to services in a list. | `index.html` lists Google sign-in, Drive, Sheets, Calendar and Google AI. The browser stops all other connections. |
| No outside code, except from Google. | The page loads scripts only from its own address, Google sign-in and the Google file picker. |

These rules make the risk smaller. They do not remove it. Code in a web page can always read a key that a person types in that page. So use a free key with no billing.

## Models

The app uses `gemini-3.5-flash-lite`. If Google does not offer it, the app tries `gemini-3.8-flash`, then `gemini-3.6-flash`.
The list is at the top of `google-ai.js`. Look at the Google model page two times each year and change the list if necessary.

## Tests

Do these commands from the top folder of the repository:

```
npm install --no-save jsdom@24 playwright-core
node web-google-ai-key/tests/test-ai.js
node tools/one-file.js web-google-ai-key/index.html /tmp/no-ai.html --no-ai
node web-google-sheets/tests/test-web.js /tmp/no-ai.html
CHROMIUM=/path/to/chromium node web-google-ai-key/tests/browser-check.mjs
```

| Test | What it does | Result on Dec 25 2026 |
|---|---|---|
| `test-ai.js` | The AI part, with 20 types of AI failure, in a simulated browser. | 78 checks passed |
| `test-web.js` with the shared code | All the tests of version 2 on the shared code. | 92 checks passed |
| `browser-check.mjs` | Real Chromium: the connection list, a real photo file, phone width. | 10 checks passed |

The Google services and the AI answers in these tests are fake.
We also did one test with the real Google AI service and a key that was not real. Google accepted the form of the request and refused the key. The app showed the correct message.

Not tested: a real AI key, real AI answers, real Google sign-in, the Google file picker with the connection list, iPhone and Android phones, and GitHub Pages.
