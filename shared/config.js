/* ============ SETUP: put your Google values here (see SETUP-GUIDE.md of the version) ============
   These values are not secret. Google checks the web address (origin) of the page.
   clientId:      OAuth client ID, ends with .apps.googleusercontent.com
   apiKey:        API key, used only by the Google Picker (a family member picks the shared sheet)
   projectNumber: the Google Cloud project number (digits only), used by the Google Picker
   Leave the values empty to use the app only on one device, with no Google sign-in.
   CAUTION: Do not put an AI key here. This file is public. Each person adds the AI key in the app. */
window.PANTRY_CONFIG = {
  clientId: '',
  apiKey: '',
  projectNumber: ''
};
