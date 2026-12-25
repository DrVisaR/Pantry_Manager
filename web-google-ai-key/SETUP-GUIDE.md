# Version 3: setup guide for the Google AI key

This guide tells each person how to get a Google AI key, add it to the app, and keep it safe.

The facts about Google come from the Google documents on Dec 25 2026. Google can change them.

## 1. Before you start

- Do the Google setup in `../web-google-sheets/SETUP-GUIDE.md` one time for all versions.
- For this version, put the three Google values in `../shared/config.js`. Do not put them in `index.html`.
- When GitHub Pages is on, the address of this version is `https://drvisar.github.io/Pantry_Manager/web-google-ai-key/`.

You can try the AI part before the Google setup is complete:

1. Do `node tools/one-file.js web-google-ai-key/index.html pantry-ai.html` in the top folder of the repository. Or use the file that Claude gave you.
2. Open the file in a browser on a computer.
3. Tap **Try the demo with sample data**.
4. Add your key as in section 4. The AI answers are then real. The pantry is sample data.

## 2. Read this first

| Fact | What it means |
|---|---|
| A free key is not private. | Google can use the photos and the text to improve its products. People at Google can read them. Google says: do not send sensitive, confidential or personal data with a free key. |
| Google has an age rule. | You must be 18 or older to use the key. |
| Google has a use rule. | The terms say that the service is for "professional or business purposes, not for consumer use". The terms do not name home apps. Read the terms and decide for yourself. |
| Some countries need a paid key. | In the European Economic Area, Switzerland and the UK, Google lets an app offer this service only with a paid key. |

The terms are at `https://ai.google.dev/gemini-api/terms`.

## 3. Get a key

1. On a computer or a phone, open `https://aistudio.google.com/apikey`.
2. Sign in with your Google account.
3. Read the terms. This is your decision. If you agree, accept them.
4. Tap **Create API key**.
5. Make a new project for this app. Type the name `Pantry AI`.
6. Make sure that the project has no billing. The page must show the free tier.
7. Copy the key.

CAUTION: Do not send the key in an email, a text or a chat. Do not put it in GitHub.

CAUTION: Do not use a project that has billing. With billing, each request can cost money.

## 4. Add the key to the app

1. Open the app and tap the gear icon.
2. Tap **AI key**.
3. Paste the key.
4. If the phone is only yours, you can tick **Keep the key on this phone**.
5. Tap **Test and save**. The test uses one AI request.

Your partner adds their own key on their own phone. The app never puts a key in the shared sheet.

## 5. Can you lock the key to the web page?

Not with a new key from Google AI Studio.

- Since May 28 2026, Google AI Studio makes keys of a new type ("auth keys").
- Google already limits these keys to the Gemini service. You do not have to do this step.
- Google lets you limit these keys only to internet (IP) addresses. A phone changes its IP address, so this limit does not help.

The older type of key ("standard key") can have a website limit. Google still accepts it if it has limits. But Google moves to the new type, and we did not do a test with an older key.
If you want to try it, do these steps in Google Cloud:

1. Open `https://console.cloud.google.com/apis/credentials`. Select a project with no billing.
2. Click **Create credentials > API key**.
3. For the API restriction, select **Gemini API** (the console can call it **Generative Language API**).
4. Do not select a service account.
5. Click **Create**. Then click the name of the key.
6. Under **Application restrictions**, select **Websites**. Add `https://drvisar.github.io/*`.
7. Click **Save**. Then test the key in the app.

If the console does not let you do step 4 or step 6, use the key from section 3.

## 6. What protects you

| Risk | What helps |
|---|---|
| Another person gets the key. | A free key with no billing cannot cost you money. The person can only use your free requests. Delete the key and make a new one. |
| You lose the phone. | Delete the key in Google AI Studio. |
| Another person uses your browser. | Do not tick **Keep the key on this phone**. Then the key goes away when you close the tab. |
| Bad code gets into the page. | The browser stops connections to addresses that are not in the list of the page. This makes theft more difficult, but not impossible. |
| Another page of the same owner reads the key. | All pages at `drvisar.github.io` share one storage area. Put only pages that you trust there. |

The person who owns the web page can change its code. Add a key only if you trust that person.

## 7. If a person sees your key

1. Open `https://aistudio.google.com/apikey`.
2. Delete the key. The old key then stops.
3. Make a new key.
4. In the app, tap **Remove the key**. Then add the new key.

The button **Remove the key** deletes the key only from the phone. It does not stop the key at Google.

## 8. Limits of a free key

- Google sets a limit for each minute and for each day. The limit is for the project, not for the key.
- Google does not publish one number for all accounts. To see your limits, open `https://aistudio.google.com/rate-limit`.
- A person on the Google forum showed a limit of 500 requests each day for `gemini-3.5-flash-lite` (Nov 2026). Your limit can be different.
- One receipt photo is one request. One tap on **Get recipe ideas** is one request. A failed request can count too.
- The daily limit starts again at midnight Pacific time.

## 9. If you have a problem

| Message | What to do |
|---|---|
| "Google did not accept your AI key." | Copy the full key again. If the message stays, make a new key. |
| "Your AI key is locked to a different web address." | In Google Cloud, add `https://drvisar.github.io/*` to the website list of the key. |
| "You used all free AI requests for today." | Wait until midnight Pacific time. The app uses the standard reader and the recipe list. |
| "You used the AI too many times in one minute." | Wait for the time in the message. |
| "Google AI is busy now." | Try again after a few minutes. |
| "Google no longer offers the AI models that this app uses." | The owner of the app changes the model list in `google-ai.js`. |
| "Google does not offer this AI service with a free key in your location." | Use the app without a key. |
