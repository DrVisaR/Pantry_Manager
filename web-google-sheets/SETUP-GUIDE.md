# Pantry & Plate (web version): setup guide

This guide tells you how to set up Google sign-in for the Pantry & Plate web page.
Do Part A one time. Then each household does Part B or Part C.

## 1. How the app works

- There is one web page. All households open the same link.
- Each person signs in with their Google account.
- On the first sign-in, the app makes a Google Sheet called "Pantry & Plate" in that person's Google Drive. The sheet keeps all the data of that household.
- The phone reads and writes the sheet directly. The page has no server and no database.
- The owner of the web page (you) cannot see the data of other households.
- A partner uses the same sheet. The owner shares the sheet with the partner. Then the partner picks the sheet one time.

The app asks Google for one permission: "See, edit, create, and delete only the specific Google Drive files that you use with this app" (`drive.file`).
The app cannot see other files in the Drive.
Calendar sync asks for a second permission only when a person taps **Sync to Google Calendar**.

## 2. What you need

- A Google account.
- A computer. Do the setup on a computer, not on a phone.
- The web page on GitHub Pages. In the repository, this version is in the folder `web-google-sheets`. When GitHub Pages is on, the address is `https://drvisar.github.io/Pantry_Manager/web-google-sheets/`.
- Approximately 30 minutes.

The Google Cloud project is free. You do not need a credit card for these steps.
If Google asks for billing details, stop and tell Claude.

## 3. Part A: Register the app with Google (app owner, one time)

### 3.1 Make a Google Cloud project

1. Go to `console.cloud.google.com`. Sign in with your Google account.
2. Click the project list at the top of the page. Click **New project**.
3. Type the name `Pantry and Plate`. Click **Create**.
4. Make sure that the new project shows at the top of the page.
5. Open the menu (three lines, top left). Click **Cloud overview > Dashboard**.
6. Find the **Project number** (digits only). Write it down. This is the `projectNumber`.

### 3.2 Turn on the APIs

Do these steps for each API in this list:

- Google Sheets API
- Google Drive API
- Google Picker API
- Google Calendar API (only if you want Calendar sync)

1. Open the menu. Click **APIs & Services > Library**.
2. Type the name of the API in the search box.
3. Click the API in the results. Click **Enable**.

### 3.3 Set up the consent screen

Google shows this screen when a person signs in. In the console, these pages are in **Google Auth Platform**. (Older console pages call it **OAuth consent screen**.)

1. Open the menu. Click **APIs & Services > OAuth consent screen**. If Google shows **Get started**, click it.
2. **App information:** type the app name `Pantry and Plate`. Select your email as the support email.
3. **Audience:** select **External**.
4. **Contact information:** type your email.
5. Accept the Google API Services User Data Policy. This is your step: read it before you agree.
6. Click **Create**.

Then set the audience and the test users:

1. Click **Audience**.
2. Make sure that **Publishing status** is **Testing**.
3. Under **Test users**, click **Add users**.
4. Type the Google email of each person who will use the app: you, your partner, and each friend. Click **Save**.

Note: In testing mode, only test users can sign in. You can add a maximum of 100 test users.

Then add the permissions (scopes):

1. Click **Data Access**. Click **Add or remove scopes**.
2. Find and select `.../auth/drive.file`.
3. If you want Calendar sync, also find and select `.../auth/calendar.app.created`.
4. Click **Update**. Click **Save**.
5. Look at the table. Google puts each scope in a group: non-sensitive, sensitive or restricted. Write down the group of each scope. Section 6 tells you why.

### 3.4 Make the client ID

1. Click **Clients**. Click **Create client**.
2. For **Application type**, select **Web application**.
3. Type the name `Pantry web page`.
4. Under **Authorized JavaScript origins**, click **Add URI**. Type `https://drvisar.github.io`.
   - Type only the origin. Do not add `/Pantry_Manager/web-google-sheets/`. Do not add a slash at the end.
5. Leave **Authorized redirect URIs** empty. The app does not use them.
6. Click **Create**.
7. Copy the **Client ID**. It ends with `.apps.googleusercontent.com`. This is the `clientId`.

Note: Google can take 5 minutes (sometimes more) before a new origin works.

### 3.5 Make the API key (for the sheet picker)

The partner uses the Google Picker to pick the shared sheet. The Picker needs an API key.

1. Open the menu. Click **APIs & Services > Credentials**.
2. Click **Create credentials > API key**. Copy the key. This is the `apiKey`.
3. Click the new key to edit it.
4. Under **Application restrictions**, select **Websites**. Add these two items:
   - `https://drvisar.github.io/*`
   - `https://docs.google.com/*`
5. Under **API restrictions**, select **Restrict key**. Select **Google Picker API** only.
6. Click **Save**.

CAUTION: If you do not add `https://docs.google.com/*`, the Picker shows the error "The API developer key is invalid".

The client ID, the API key and the project number are not secret. Google lets them work only on your web address.

### 3.6 Put the values in the web page

At the top of `index.html`, find this block:

```
window.PANTRY_CONFIG = {
  clientId: '',
  apiKey: '',
  projectNumber: ''
};
```

Put your three values between the quotes. You can do this in two ways:

- Send the three values to Claude. Claude changes the file and puts it on GitHub.
- Or, on github.com, open `index.html`, click the pencil icon, change the block, and click **Commit changes**.

GitHub Pages shows the new version after 1 to 10 minutes.

### 3.7 Do a test

1. Open `https://drvisar.github.io/Pantry_Manager/web-google-sheets/` on your phone.
2. Tap **Sign in with Google**. Select your account.
3. Google shows "Google hasn't verified this app". This is correct for an app in testing mode. Tap **Continue**.
4. Tick the box for Google Drive access. Tap **Continue**.
5. Type your name and your partner's name. Tap **Make my pantry sheet**.
6. Make sure that the pantry opens.
7. Open Google Drive on a computer. Make sure that the sheet "Pantry & Plate" is in **My Drive**.

Tip: On the phone, add the page to the home screen. In Safari: **Share > Add to Home Screen**. In Chrome: **Menu > Add to Home screen**.

## 4. Part B: Add your partner

Do these steps after Part A.

1. Make sure that your partner's Google email is a test user (section 3.3).
2. In the app, tap the gear icon. Tap **Data**.
3. Under **Share with your partner**, type your partner's Google email. Tap **Share as Editor**.
4. Google sends your partner an email. The email has the app link with `?join=` at the end.
5. Your partner opens that link on their phone and taps **Sign in with Google**.
6. Your partner taps **Pick the shared sheet**. The Google window shows the sheet. Your partner selects it.
7. The pantry opens. Your partner does step 6 one time only. On the next visits, the app opens the sheet.

You both see the same pantry. A change shows on the other phone in approximately 20 seconds.

## 5. Part C: A friend's household

1. Add the friend's Google email as a test user (section 3.3). Add their partner too.
2. Send the friend the app link: `https://drvisar.github.io/Pantry_Manager/web-google-sheets/`.
3. The friend signs in and taps **Make my pantry sheet**. The sheet goes into the friend's own Drive.
4. The friend adds their partner with Part B.

You cannot see the friend's data. The friend cannot see your data.

## 6. Limits that you must know

| Limit | What it means | What to do |
|---|---|---|
| Testing mode | Only test users can sign in. Maximum 100 test users. Each person sees the "unverified app" screen. | Add each person in section 3.3. |
| Testing mode and the 7-day rule | Google can ask a test user to give access again after 7 days. | Tap **Sign in with Google** again. |
| Sign-in pass | The pass from Google lasts approximately 1 hour. After that, a **Reconnect** bar shows. | Tap **Reconnect**. Changes that wait are saved after you reconnect. |
| New visit | The app asks you to tap **Continue** each time that you open it in a new tab. | Tap **Continue as (your email)**. |
| Calendar scope | If section 3.3 step 5 shows `calendar.app.created` as sensitive, people outside your test users cannot use Calendar sync until Google verifies the app. | Keep testing mode, or ask Google for verification. The **Export .ics** button always works. |
| Gmail | The app does not read Gmail. Google requires a paid yearly security review for an app that reads the Gmail of other people. | Copy the item lines from the order email and paste them. Or save the email as a file and upload it. |
| Two changes at the same second | If both partners change the same item in the same second, one change can be lost. | Look at the quantity after a quick change on both phones. |

To leave testing mode: on the **Audience** page, click **Publish app**.
If the app asks only for `drive.file` (non-sensitive), Google can let all Google users sign in without a review. Google can still ask you to verify the app name and logo.
Do this step only after you read the Google page about verification.

## 7. If you have a problem

| Problem | Possible cause | What to do |
|---|---|---|
| "Sign-in is not set up on this copy" | The `clientId` value in `index.html` is empty. | Do section 3.6. |
| Error 400: `redirect_uri_mismatch` or "origin not allowed" | The origin in section 3.4 is wrong, or it is not active yet. | Make sure that the origin is `https://drvisar.github.io`, with no path. Wait 5 minutes. |
| Error 403: `access_denied` | The person is not a test user. | Add the person in section 3.3. |
| The sign-in window does not open | The phone blocked the pop-up window. | Tap the sign-in button again. Allow pop-ups for the page. |
| "The API developer key is invalid" | The API key restrictions are wrong. | Do section 3.5 again. Add `https://docs.google.com/*`. |
| The partner cannot find the sheet in the picker | The owner did not share the sheet, or shared it with a different email. | Do Part B again with the correct email. |
| "Google did not let me open the sheet" | The owner removed the sharing, or the sheet is in the trash. | Ask the owner to share the sheet again. Then tap **Pick another pantry**. |

## 8. Where the data is and how to keep it safe

- All data is in the sheet "Pantry & Plate" in the owner's Google Drive.
- Google keeps old versions of the sheet. In the sheet, click **File > Version history**.
- You can also save a backup file: in the app, tap the gear icon, then **Data > Export backup**.
- Do not change the tab names or the column names in row 1. The app uses them.
- To stop the app's access: go to `myaccount.google.com/connections`, select "Pantry and Plate", and remove access. The sheet stays in your Drive.
