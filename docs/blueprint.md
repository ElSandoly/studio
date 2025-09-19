# **App Name**: مخزون سيارتي (My Car Inventory)

## Core Features:

- Car Parts Table (Arabic RTL): Display car parts data (name, brand, origin, price, quantity) in an Arabic right-to-left table, sortable by each column. Low stock parts are highlighted.
- Arabic Fuzzy Search: Fuzzy search functionality that accounts for synonyms and misspellings in Arabic. Display a list of possible matches as a "tool" for disambiguation when results don't match directly, using a library for fuzzy matching.
- Navigation Bar (Arabic): Always-visible top navigation bar with links to 'قائمة القطع' (Parts List), 'رفع ملف CSV' (Upload CSV), and 'الإعدادات' (Settings).
- Add/Edit Parts (Arabic Modals): Functionality to add new parts and edit existing part details via modal forms.
- CSV Upload: Upload CSV file to bulk update the inventory data.
- Dark/Light Mode Switch: Switch between dark and light UI themes.

## Style Guidelines:

- Light Mode: Creamy white background (#FFFAF0), analogous to lime green. Lime green accents (#32CD32). The decision to make light mode analogous, as opposed to dark mode, results from white and green being more calming than gray and green. This will make light mode more of a respite for the user.
- Dark Mode: Medium gray background (#808080). Lime green accents (#32CD32).
- Body and headline font: 'PT Sans', a humanist sans-serif suitable for both headlines and body text.
- Bubble UI: Rounded corners and soft shadows for a modern look. Arabic RTL layout across the app.
- Mobile-Friendly Design: Table transforms into stacked cards on smaller screens for optimal viewing.
- Subtle shadows under the fonts ensure readability in both light and dark themes.