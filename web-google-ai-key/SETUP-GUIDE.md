# Version 3: setup guide

This guide has four parts:

- Part A: use the app on one computer. It takes a few minutes.
- Part B: add an AI key. This is optional.
- Part C: keep your data safe with a backup.
- Part D: use the app on phones and share it with your family. This needs the Google setup.

The facts about the AI services come from their documents on Dec 26 2026. The services can change them.

## Part A: Use the app on one computer

1. Save the file `pantry-with-ai-key.html` in a folder that you keep, for example **Documents**.
2. Open the file in Chrome or Edge.
3. Click **Start my pantry**.
4. Open the **Family** tab. Add each person with their age and foods to avoid.
5. Open the **Pantry** tab. Add your food. Or use the **Receipts** tab.

The app saves each change immediately.

CAUTION: The data is only in this browser. If you clear the browser data, or use a different browser, the data is not there. Safari can delete the data of a page that you do not open for 7 days. Do Part C.

In Chrome, you can move the file or change its name. The data stays. In a different browser, save a backup before you move the file.

## Part B: Add an AI key

An AI key lets the app read receipt photos, make new recipes and write a plan in the Nutritionist tab.

### B1. Choose a service

| | Gemini | ChatGPT | Claude |
|---|---|---|---|
| Cost | A free key is possible. It has a daily limit. | You pay for use. | You pay for use. |
| Does a monthly chat plan pay for it? | No. | No. | No. |
| Privacy | Free key: Google can use your data to improve its products, and people can read it. Paid key: Google does not do that. | OpenAI does not use the data for training, unless you agree to it. It can keep logs for up to 30 days. | Anthropic does not use the data for training, unless you agree to it. It can keep data for 30 days. |
| Special rules | You must be 18 or older. The terms say "for professional or business purposes, not for consumer use". In the EU, the UK and Switzerland, an app needs a paid key. | Read the terms when you make the account. | Read the terms when you make the account. |

Read the terms of the service and decide for yourself.

### B2. Get the key

| Service | Page for the key |
|---|---|
| Gemini | `https://aistudio.google.com/apikey` |
| ChatGPT | `https://platform.openai.com/api-keys` |
| Claude | `https://platform.claude.com/settings/keys` |

1. Open the page of your service. Sign in.
2. ChatGPT or Claude: add a small amount of credit. Set a monthly spending limit. Turn off automatic payment if you do not want it.
3. Gemini: use a new project with no billing if you want a free key.
4. Make a key for this app only.
5. Copy the key.

CAUTION: Do not send a key in an email, a text or a chat. Do not put it in GitHub.

### B3. Put the key in the app

1. Click the gear icon. Click **AI service**.
2. Click **Gemini**, **ChatGPT** or **Claude**.
3. Paste the key.
4. If only you use this device, you can tick **Keep the key on this device**. If you do not tick it, you paste the key again each time.
5. Click **Test and save**.

You can add a key for more than one service. The app uses the service that you select.

CAUTION: In Chrome, all web page files that you open from your computer share one storage area. A bad file can then read a key that you keep. If you open files from persons that you do not know, do not tick **Keep the key on this device**.

### B4. If a person sees your key

1. Open the page for the key (section B2). Delete the key. The key then stops.
2. Make a new key.
3. In the app, click **Remove the key**. Then add the new key.

**Remove the key** deletes the key only from the device. It does not stop the key at the service.

### B5. If the AI does not work

| Message | What to do |
|---|---|
| The service did not accept your key. | Copy the full key again. If the message stays, make a new key. |
| The account has no credit. | Add credit on the page of the service. |
| The key reached a spending limit. | Change the limit, or wait until it starts again. |
| You used all free requests for today. | Wait until midnight Pacific time. |
| Too many requests in a short time. | Wait for the time in the message. |
| The service is busy. | Try again after a few minutes. |
| The service does not offer the model. | Select a different model in **Settings > AI service**. |

## Part C: Backup

1. Click the gear icon. Click **Save a backup**.
2. Click **Download**. Keep the file in a safe folder.
3. Do this one time each week, and before you clear the browser data.

To get the data back, click **Restore a backup** and select the file.

The backup has your family, food, meals and lists. It does not have an AI key. The file is not locked, so do not put it in a public folder.

## Part D: Phones and sharing

For this part, the app needs a web address and the Google setup. The owner of the app does this one time.

1. Do Part A of `../web-google-sheets/SETUP-GUIDE.md`.
2. Put the three Google values in `../shared/config.js`. Do not put them in `index.html`.
3. When GitHub Pages is on, the address of this version is `https://drvisar.github.io/Pantry_Manager/web-google-ai-key/`.

Then move your data:

1. In the copy on your computer, save a backup.
2. Open the web address. Sign in with Google. Make your sheet.
3. Click the gear icon. Click **Restore a backup**. Select the backup file.
4. Share the sheet with your family, as in Part B of the guide of version 2.

Each person adds their own AI key on their own device. The app never puts a key in the sheet.

NOTE: All pages at `drvisar.github.io` share one storage area in the browser. Put only pages that you trust there.
