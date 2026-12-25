# Pantry & Plate (web version)

Pantry & Plate is a household pantry and meal planner.
This version is one web page. All households open the same link.
Each household keeps its data in a Google Sheet in its own Google Drive.

For the Google setup, read `SETUP-GUIDE.md`.

## Files

| File | Function |
|---|---|
| `index.html` | The full app: page, styles and script in one file. No build step. |
| `SETUP-GUIDE.md` | Google Cloud setup, partner and friend steps, limits. |
| `tests/fake-google.js` | Fake Google services (Sheets, Drive, Calendar, sign-in, Picker) for the local tests. |
| `tests/test-web.js` | Local tests. They run `index.html` in a simulated browser with two partners. |

## Modes

| Mode | Where the data is | How to open |
|---|---|---|
| Demo | In this browser only (localStorage). Sample data. Nothing goes to Google. | Tap **Try the demo**, or open the page with `?demo` at the end of the address. |
| Google | In the household's Google Sheet. | Tap **Sign in with Google**. |

## Pantry views

| View | What it shows |
|---|---|
| List | One short row for each item: picture, name, use-by date and a **Used** button, in one box for each category. |
| Grid | Tiles with a picture, the name and the use-by date, in one box for each category. The boxes sit next to each other and fill the width of the screen. The app sets the width of each box from its number of items, so that each box is near square. This is the default view. |
| Pictures | Pictures only. A dot shows an item to use in the next 3 days. Tap a picture to see the name. |

- The app does not show amounts. To see the amount of one item, tap the item. To show all amounts and the + and - buttons, tick **Show amounts**.
- The app remembers the view and the **Show amounts** choice on each phone.
- A colored edge (and a dot in the Pictures view) shows an item to use in the next 3 days. Tap the item, then tap **Find a recipe** to see recipes that use it.
- The person switch (You, Partner, Family) and the taste or macros switch show only on the Meals, Party and Plan pages. The Party page shows only the taste or macros switch.
- The pictures are emoji. The app selects an emoji from the item name, or from the category if the name is not known. Emoji need no files and no internet, and they cost nothing.
- Emoji look a little different on iPhone, Android and Windows. Some items get a general picture (for example, a can for canned food). You cannot select your own picture yet.

## Colors

| Name | Color | Use |
|---|---|---|
| White | `#FFFFFF` | Page background in light mode |
| Cream | `#FFF0D3` | Text in dark mode |
| Sky | `#95C2E2` | Selected buttons, accent in dark mode |
| Peach | `#FAC290` | Selected names, "use soon" marks |
| Teal | `#226484` | Header, main buttons, accent in light mode |
| Navy | `#122435` | Text in light mode |

## How the data moves

1. The page signs in with Google Identity Services. It gets an access token that lasts approximately 1 hour. The token stays in the browser tab (sessionStorage).
2. The app asks only for `drive.file`. Calendar sync asks for `calendar.app.created` the first time that a person syncs.
3. Each change makes a small change record ("op"). The page sends the records together after 300 ms.
4. To save, the page reads the tabs again, finds the rows by their Id, and sends one Sheets `batchUpdate`. Google applies all the row changes in one step, or none.
5. If the file changed between the read and the write, the page reads again before it writes (maximum 3 times).
6. The version is the "last changed" time of the file in Drive. A change by hand in the sheet also changes it.
7. The page asks for the version every 20 seconds and when the app opens again. If the version changed, the page loads the data again.
8. A quantity change (+ or -) is sent as a difference. If two people change the same item at the same second, one change can be lost. There is no lock.

## Tabs in the sheet

| Tab | Key | Contents |
|---|---|---|
| Read me | - | Short help text. |
| Pantry | Id | One row for each item. UseBy is the use-by date (yyyy-mm-dd). |
| Plan | Date + Meal | One row for each planned meal. |
| Prep | Id | One row for each prep task. |
| Recipes | Id | One row for each recipe. Ingredients: one line each, `qty; unit; name; match words; optional`. |
| Profiles | Key (A, B, F) | Daily targets, diets and allergies. F is the Family view. |
| MealLog | Id | One row for each person for each cooked meal. |
| Settings | Key | Meal times, party settings, and the calendar of each person (`calendar_id:email`). |

The tab layout is the same as in the Apps Script version (`pantry-sheets`), without the Imported tab.

## Changes from the Apps Script version

- Gmail import is removed. Google requires a paid yearly security review for an app that reads the Gmail of other people. Use paste, or upload a saved email file (.eml, .html, .txt).
- Receipt photos: Google Drive reads the text (OCR). The photo is a temporary Google Doc for a few seconds. The app then deletes it.
- Calendar sync: the app makes its own calendar "Meal Plan & Prep" and changes only calendars that it made.
- Partner: the owner shares the sheet. The partner picks it one time with the Google Picker.

## Tests

The tests use fake Google services and a simulated browser (jsdom). They do not prove that the real Google services work the same way.

```
npm install jsdom@24
NODE_PATH=./node_modules node tests/test-web.js index.html
```

Result on Dec 24 2026: 92 checks passed, no script errors.

Not tested: real Google sign-in, the real Sheets, Drive, Picker and Calendar APIs, real phone browsers, and the page on GitHub Pages.
