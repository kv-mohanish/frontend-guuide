# Cosmic Quest Board

Cosmic Quest Board is a beginner-friendly but polished HTML, CSS, and JavaScript project. You build an interactive mission-control dashboard where users can add quests, choose a difficulty, mark quests complete, delete quests, filter the list, switch themes, and keep their data after refreshing the browser.

## What you will practice

- Semantic HTML structure with accessible labels, buttons, lists, and landmarks.
- Modern CSS with custom properties, gradients, glassmorphism, flexbox, grid, media queries, and responsive typography.
- JavaScript state management with arrays, objects, functions, events, DOM rendering, template strings, data attributes, and localStorage.
- User experience details such as form validation, empty states, progress statistics, filters, and theme preferences.

## Project files

```text
.
├── index.html   # Page structure and guide content
├── styles.css   # Responsive visual design
└── script.js    # App state, events, rendering, and persistence
```

## How to run it

Open `index.html` directly in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Step-by-step build guide

### 1. Define the project idea and data model

Start by describing what the app should do before writing code. This project needs to create, read, update, delete, and filter quests. Each quest is represented by an object with an `id`, `title`, `difficulty`, and `completed` value. The difficulty maps to XP, which lets the dashboard calculate score and rank.

Important concepts:

- **CRUD**: create, read, update, and delete data.
- **State**: the current JavaScript data that drives the UI.
- **Derived values**: progress, XP, and rank are calculated from quests instead of typed manually.

### 2. Build the HTML skeleton

Create the basic document in `index.html` with `<!DOCTYPE html>`, language, character set, viewport meta tag, title, stylesheet link, and script link. The app uses a `header` for the hero area and a `main` element for the interactive dashboard and tutorial guide.

Important concepts:

- **Semantic HTML** makes the page easier for browsers, screen readers, search engines, and developers to understand.
- **Landmarks** like `header`, `nav`, `main`, and `section` organize the document.
- **IDs** connect navigation links, labels, and JavaScript selectors to specific elements.

### 3. Create the form

The quest form includes a text input for the title, a select menu for difficulty, and a submit button. The label `for` attributes match input IDs, which improves accessibility and lets users click the label to focus the field.

Important concepts:

- **Form validation** starts in HTML with `required` and `minlength`.
- **Name attributes** describe form fields and make the form easier to extend.
- **ARIA live regions** can announce changing hint text to assistive technology.

### 4. Add dashboard statistics

Create cards for total quests, completed quests, XP, and rank. These values begin at zero in the HTML and are updated by JavaScript after the app loads. This separation keeps HTML responsible for structure and JavaScript responsible for live data.

Important concepts:

- **DOM placeholders** are elements that JavaScript updates later.
- **Single source of truth** means the quest array is the real data source; the stat cards only display calculations from it.

### 5. Style with CSS variables

In `styles.css`, define reusable custom properties such as colors, border radii, shadows, and panel backgrounds in `:root`. The light theme overrides the same variables on `body.light-theme`, so the whole design changes without rewriting every selector.

Important concepts:

- **CSS custom properties** keep repeated values consistent.
- **Theme switching** becomes simpler when components use variables instead of hard-coded colors.
- **Color scheme** tells the browser whether the page is mainly dark or light.

### 6. Create a responsive layout

Use flexbox for one-dimensional alignment, grid for card layouts, and media queries to adapt the dashboard on smaller screens. The hero uses `clamp()` so headings scale smoothly between mobile and desktop sizes.

Important concepts:

- **Flexbox** is great for rows, columns, and alignment.
- **CSS Grid** is great for repeated cards and two-dimensional layouts.
- **Media queries** change layout rules at specific viewport widths.
- **Responsive units** like `%`, `rem`, `vw`, and `clamp()` avoid fixed desktop-only designs.

### 7. Select DOM elements in JavaScript

In `script.js`, collect the elements the app needs inside an `elements` object. This makes the code easier to scan and avoids repeating query selectors throughout the file.

Important concepts:

- **`document.querySelector`** finds one element.
- **`document.querySelectorAll`** finds multiple elements.
- **Object grouping** keeps related references organized.

### 8. Load initial state

The `loadQuests()` function checks localStorage for saved quests. If no saved data exists, it returns starter quests so the dashboard does not feel empty on the first visit.

Important concepts:

- **localStorage** stores strings in the browser.
- **JSON.stringify** converts arrays and objects into strings for storage.
- **JSON.parse** converts stored strings back into JavaScript data.

### 9. Render the UI from state

The render flow updates stats, builds the quest list, and saves the current quest array. Rendering from state means you do not manually patch every piece of the page after every action; you update data first, then redraw the affected UI.

Important concepts:

- **Pure calculations** are easier to test and reason about.
- **Template strings** generate HTML from data.
- **Conditional classes** show completed quests differently.

### 10. Handle form submissions

The `addQuest()` function prevents the default page refresh, reads and trims the title, validates the value, creates a new quest object, adds it to the beginning of the array, resets the form, and re-renders the page.

Important concepts:

- **`event.preventDefault()`** stops the browser from submitting and refreshing.
- **`trim()`** removes accidental whitespace.
- **Immutable-style updates** with a new array make state changes clear.

### 11. Use event delegation for quest buttons

The quest list has one click listener. When a user clicks inside the list, JavaScript checks whether the click came from a button with a `data-action` attribute. This works even for quests added after the page first loads.

Important concepts:

- **Event delegation** listens on a parent instead of attaching listeners to every child.
- **`closest()`** finds the nearest matching ancestor.
- **Data attributes** store useful IDs and actions in HTML.

### 12. Add filters

Filter buttons update `activeFilter`, visually mark the selected button, and re-render the quest list. The source array still contains every quest; filtering only changes which quests are displayed.

Important concepts:

- **Array filtering** creates a displayed subset without destroying data.
- **UI state** can include view preferences such as the active filter.
- **Class toggling** updates visual state without duplicating CSS.

### 13. Save user preferences

The theme button toggles `body.light-theme` and saves the choice to localStorage. On the next page load, `applySavedTheme()` checks the saved value and restores it.

Important concepts:

- **Persistent preferences** make small projects feel professional.
- **Class-based styling** keeps JavaScript simple and lets CSS own the visuals.

### 14. Polish accessibility and UX

Add descriptive button labels, focusable controls, empty states, useful hint text, and responsive tap targets. Good frontend projects are not only about visual design; they should also be understandable, keyboard-friendly, and forgiving.

Important concepts:

- **Accessible names** explain icon-only buttons.
- **Empty states** tell users what happened and what to do next.
- **Progress feedback** helps users understand the result of their actions.

## Stretch challenges

After finishing the base version, try these upgrades:

1. Add due dates and sort quests by date.
2. Add categories such as Study, Fitness, Design, and Coding.
3. Create a search input for live filtering.
4. Add confetti when all quests are complete.
5. Export quests as a JSON file.
6. Add drag-and-drop reordering.
7. Convert the app into a multi-page learning guide.

## Key takeaway

This project combines the core skills used in many frontend apps: semantic structure, responsive styling, state-driven rendering, event handling, validation, persistence, and accessibility. Once you understand this pattern, you can reuse it to build habit trackers, shopping lists, study planners, budget dashboards, and portfolio widgets.

## Regression tests
Run `node --test test.cjs` (Node 20+) to check browser-storage resilience and quest validation. The static site itself requires no install or build.
