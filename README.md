# Campus Lost & Found Portal

**Project Title:** Lost and Found Portal for Campus  
**Group Number:** 15  

A modern, responsive, and fully functional frontend web application built with **HTML5**, **CSS3**, **Vanilla JavaScript (ES6+)**, and **Browser LocalStorage**. Designed for college campuses to help students report lost items, post found belongings, search and filter reports, contact reporters, and mark items as returned.

---

## Group Members and Module Distribution

1. **Ganesh – 24SCSE1010229**  
   - **Module:** Forms & Validation  
   - **Responsibility:** Lost/Found reporting forms and input validation (`js/form.js`).

2. **Prashant Singh – 24SCSE1010927**  
   - **Module:** Components, Props & Lists  
   - **Responsibility:** Reusable item cards via HTML `<template>` and JS factories, dynamic item lists, and rendering (`js/items.js`).

3. **Harshit Kumar – 24SCSE1010440**  
   - **Module:** State & Event Logic  
   - **Responsibility:** Search, category/status/location filtering, event handling, and returned status updates (`js/filters.js`, `js/app.js`).

4. **Dipanshu – 24SCSE1011376**  
   - **Module:** Layout, Styling & Summary  
   - **Responsibility:** Navbar, responsive layout, CSS styling, statistics summary, and confirmation popups (`index.html`, `css/style.css`).

> **Note:** Since this project uses Vanilla JavaScript instead of React, reusable components are implemented using JavaScript card-factory functions and `<template id="item-card-template">` in `index.html`.

---

## Features

- **Responsive Navigation Bar:** Active link highlighting and mobile hamburger menu.
- **Hero & Dynamic Statistics:** Live counters for Total Lost Items, Total Found Items, and Successfully Returned Items.
- **Reusable Report Form:** Supports both Lost and Found reports with required field validation, email & phone validation, optional image upload (type/size checked + preview), and instant LocalStorage persistence.
- **Browse, Search & Filter:** Tabbed views (`All Items`, `Lost Items`, `Found Items`, `Returned Items`), keyword search across name and description, category dropdown, status dropdown, campus location filter, and Clear Filters button.
- **Item Details & Return Workflow:** Accessible modal popups (close button, backdrop click, and `Escape` key) with direct email/phone links and a confirmation dialog to mark active items as **Returned**.
- **Pre-seeded Sample Data:** Loads 8 realistic campus items on first launch if LocalStorage is empty.

---

## Project Architecture

```text
lost-found-portal/
│
├── index.html
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   ├── storage.js
│   ├── form.js
│   ├── items.js
│   └── filters.js
│
├── assets/
│   └── images/
│
└── README.md
```

---

## How to Run Locally

Because the project uses ES6 modules (`<script type="module" src="js/app.js">`), serve the `lost-found-portal` folder over a local HTTP server (for example, VS Code Live Server or Python):

```bash
cd lost-found-portal
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
