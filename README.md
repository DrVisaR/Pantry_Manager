# Household Pantry Manager

A mobile-first pantry tracker and meal planner for a two-person household. It is one self-contained file, `index.html`, written in plain HTML, CSS and JavaScript, with no build step and no install.

## Features

- **Pantry and expiry tracker:** add items by hand or paste a receipt (Costco abbreviations understood), mark things used, and see what expires soon.
- **Order import:** scan Gmail for grocery order emails, including costco.com orders.
- **Diet profiles:** one profile per person plus a Family view, each with calorie and macro targets, diets and allergies. Profile targets in the sample data are placeholders to change.
- **Recipe ranking:** recipes ranked from what's in the pantry, with a toggle between taste and macros.
- **Party mode:** scales party dishes to a guest count and builds a shopping list.
- **7-day meal plan:** plan meals and prep tasks for the week, sync them to a Google Calendar called "Meal Plan & Prep", or download an `.ics` file.
- **Backup:** export and import all data as JSON from Settings > Data.

## Where it runs best

**Inside Claude (as an artifact):** this is the full version. The pantry is stored with the app in your Claude account, so a partner added as an Editor sees the same pantry live. Gmail import and Google Calendar sync use the Gmail and Calendar connections in the viewer's Claude account.

**Anywhere else (any browser):** the app still works, but in local mode. Data is saved in that browser's localStorage only, so it does not sync between devices or people, and the Gmail and Calendar features are not available. Use the JSON export and import in Settings to move data between browsers.

## How to open it

- Download `index.html` and open it in any modern browser, on a phone or a computer.
- Or publish it as an artifact in Claude to get shared storage and the Gmail and Calendar features.

## License

This app uses the PolyForm Strict License 1.0.0. The `LICENSE` file has the full terms.

- You can use the app free of charge for noncommercial purposes.
- You cannot use the app for commercial purposes.
- You cannot change the app, or make new work from it, without permission.
- You cannot give copies to other persons without permission.

To get permission, ask the owner of this repository.
