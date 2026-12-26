# Pantry & Plate (Household Pantry Manager)

Pantry & Plate is a household pantry tracker and meal planner for two partners.
This repository keeps all the versions of the app. Each version is in a folder of its own.

## Versions

| Version | Folder | What it needs | Where the data is | Status |
|---|---|---|---|---|
| 1. Claude artifact | `/` (`index.html` in the top folder) | A Claude account. Open the file as a Claude artifact. | In the Claude account (artifact storage). In a normal browser: in that browser only. | First version (Dec 2026). No changes planned. |
| 2. Web page with Google sign-in | `web-google-sheets/` | A Google account for each person. A Google Cloud project (one time, free). | In a Google Sheet in the Drive of each household. | Working version. Screen changes continue. Read `web-google-sheets/SETUP-GUIDE.md`. |
| 3. Your own data, and an AI service that you choose | `web-google-ai-key/` and `shared/` | Nothing, to use it on one computer. A key for Gemini, ChatGPT or Claude is optional. The Google setup of version 2, to share the data. | In the browser. After Google sign-in: in a Google Sheet, as in version 2. The key stays on the device. | Current work (Dec 2026). Tested with fake AI and Google services. Read `web-google-ai-key/SETUP-GUIDE.md`. |

## How to use the versions

- Each folder has its own `README.md` with the files, the tests and the limits of that version.
- A tag marks each saved state of a version. To see the tags, open **Tags** on the repository page.
- To go back to a saved state, open the tag and download the files.

## Version 1 (top folder)

`index.html` is one file in plain HTML, CSS and JavaScript. It has no build step.

- Inside Claude (as an artifact), the pantry data is stored with the artifact. A partner who is an Editor sees the same pantry. Gmail import and Google Calendar sync use the connections in the Claude account of the person who uses it.
- In another browser, the app works in local mode. The data stays in that browser only. Gmail and Calendar do not work.

## Version 2 (`web-google-sheets/`)

- One web page for all households. Each person signs in with Google.
- The app makes a Google Sheet called "Pantry & Plate" in the Drive of the person who signs in first. The partner picks the shared sheet one time.
- The page has no server and no database. The phone reads and writes the sheet directly.
- A demo mode works with no sign-in. It uses sample data that stays in the browser.
- GitHub Pages is not on for this repository. The setup guide tells how to turn it on.

## Version 3 (`web-google-ai-key/`)

- It starts empty and keeps your own data. It works on one computer with no account: save `web-google-ai-key/pantry-with-ai-key.html` and open it.
- It has a Family tab and a Nutritionist tab.
- Each person can add a key for Gemini, ChatGPT or Claude in the app. The AI reads receipt photos, makes recipes and writes a nutrition plan.
- With Google sign-in, a family can share the data in a Google Sheet.
- The look and the app code are in `shared/`. New versions use the same folder, so one change reaches all of them. Read `shared/README.md`.
- `tools/one-file.js` puts a version in one file.

## Privacy

This repository is public. Do not put names, email addresses, passwords or other private data in the files.
The Google client ID, API key and project number of version 2 are not secret. Google lets them work only on your web address.
An AI key is secret. Never put an AI key in this repository.

## License

This app uses the PolyForm Strict License 1.0.0. The `LICENSE` file has the full terms.

- You can use the app free of charge for noncommercial purposes.
- You cannot use the app for commercial purposes.
- You cannot change the app, or make new work from it, without permission.
- You cannot give copies to other persons without permission.

To get permission, ask the owner of this repository.
