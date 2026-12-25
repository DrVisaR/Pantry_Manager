# Shared files

This folder holds the parts that all new versions use.
Change a file here one time. All versions that use this folder then show the change.

| File | Contents | Change it for |
|---|---|---|
| `app.css` | Colors, sizes and layout. | The look. |
| `page.js` | The page parts: header, tabs, cards and forms. | Text or the position of a part. |
| `app.js` | The app code: data, Google sign-in, pantry, receipts, meals, party and plan. | How the app works. |
| `config.js` | The three Google values for the setup. | The setup, one time. |
| `food-check.js` | The word check of AI recipes against diets, allergies and foods to avoid. | Food words. |
| `ai.js` | The AI requests, the checks of the AI answers, and the AI boxes on the screens. | All AI versions. |
| `ai-samples.js` | The sample answers of the demo. | The demo. |

CAUTION: Do not put an AI key in these files. The repository is public.

## Which versions use this folder

| Version | Uses this folder |
|---|---|
| 1. Claude artifact (top folder) | No. It is one file. |
| 2. `web-google-sheets/` | Not yet. It is one file. The shared code passes all the tests of version 2. |
| 3. `web-google-ai-key/` | Yes. |

## How to change the look

1. Change the file in this folder.
2. Do the tests of each version that uses this folder.
3. Put the change on GitHub.

There is no build step. The browser loads the files from this folder.

## How to add a new AI version

1. Make a new folder. Copy `web-google-ai-key/index.html` into it.
2. Write one file that sends a request to the new AI. Use `web-google-ai-key/google-ai.js` as the example.
3. Give the file to `makePantryAI`. The comment at the top of `ai.js` lists the functions that it needs.
4. In `index.html`, change the name of the AI file.
5. In `index.html`, change the `connect-src` list to the addresses that the new AI needs.

The receipt screen, the recipe screen and the food check then work with no other change.
