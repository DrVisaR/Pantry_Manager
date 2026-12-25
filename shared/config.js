/* ============ SETUP: put your Google values here (see web-google-sheets/SETUP-GUIDE.md) ============
   These values are not secret. Google checks the web address (origin) of the page.
   clientId:      OAuth client ID, ends with .apps.googleusercontent.com
   apiKey:        API key, used only by the Google Picker (the partner picks the shared sheet)
   projectNumber: the Google Cloud project number (digits only), used by the Google Picker
   Leave the values empty to run only the demo.
   CAUTION: Do not put a Gemini (AI) key here. This file is public. Each person adds the AI key in the app. */
window.PANTRY_CONFIG = {
  clientId: '',
  apiKey: '',
  projectNumber: ''
};
