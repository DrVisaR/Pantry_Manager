# Shared files

This folder holds the parts that all new versions use.
Change a file here one time. All versions that use this folder then show the change.

| File | Contents | Change it for |
|---|---|---|
| `app.css` | Colors, sizes and layout. | The look. |
| `page.js` | The page parts: header, tabs and forms. | Text or the position of a part. |
| `app.js` | The app code: data on the device, Google sign-in, pantry, receipts, meals, party, plan, family, Nutritionist, backup and settings. | How the app works. |
| `nutrition.js` | The food groups, the amounts for each age, the goals and the sources of the Nutritionist. | Nutrition facts. |
| `config.js` | The three Google values for the setup. | The setup, one time. |
| `food-check.js` | The word check against diets, allergies and foods to avoid. | Food words. |
| `ai.js` | The AI requests, the checks of the AI answers, and the AI boxes on the screens. | All AI versions. |

CAUTION: Do not put an AI key in these files. The repository is public.

## Which versions use this folder

| Version | Uses this folder |
|---|---|
| 1. Claude artifact (top folder) | No. It is one file. |
| 2. `web-google-sheets/` | No. It is one file. The shared code now has more functions than version 2. |
| 3. `web-google-ai-key/` | Yes. |

## How to change the look

1. Change the file in this folder.
2. Do the tests of each version that uses this folder.
3. Put the change on GitHub.

There is no build step. The browser loads the files from this folder.

## How to add a new AI version

1. Make a new folder. Copy `web-google-ai-key/index.html` into it.
2. Write one file that sends a request to the new AI. Use `web-google-ai-key/ai-services.js` as the example.
3. Give the file to `makePantryAI`. The comment at the top of `ai.js` lists the functions that it needs.
4. In `index.html`, change the name of the AI file.
5. In `index.html`, change the `connect-src` list to the addresses that the new AI needs.

The receipt screen, the recipe screen and the food check then work with no other change.
