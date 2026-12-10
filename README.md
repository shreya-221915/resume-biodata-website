# Personal Resume and Bio-data Website

A modern, responsive, multi-page personal Resume and Bio-data website built for the **Web Programming Assignment-1 (5 Marks)** practical submission.

## Assignment Objective

Construct a multi-page personal website for **Resume** and **Bio-data** using semantic HTML5 elements, external CSS3 styling, JavaScript, and jQuery, and prepare it for cloud hosting as a Static Site on Render.

## Features

- **Home Page (`index.html`)**: Personal introduction, initials-based profile card, career objective, technical interests, and quick navigation buttons to Resume and Bio-data.
- **Resume Page (`resume.html`)**: Career objective, education table, technical skills badges, AgriCycle project overview, internships, certifications and hackathon achievements with jQuery category filtering, and a **Print Resume** button (`window.print()` + dedicated `css/print.css`).
- **Bio-data Page (`biodata.html`)**: Structured table of personal details, address, contact information with one-click email copy, languages known, hobbies, and educational summary.
- **Responsive Design**: Navy blue, white, and subtle light-blue theme with a responsive navigation bar that switches between inline links on desktop and an accessible popover menu on mobile.

## Technologies Used

- **HTML5**: Semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<table>`)
- **CSS3**: Custom properties, Flexbox, Grid, responsive layout, and dedicated `@media print` stylesheet (`css/print.css`)
- **JavaScript (ES6+)**: Responsive navigation measurement and Popover API support
- **jQuery 3.7.1**: Dynamic footer year, smooth scrolling, print trigger, certification/hackathon filter, and clipboard copy feedback

## Project Folder Structure

```text
resume-biodata-website/
├── index.html
├── resume.html
├── biodata.html
├── css/
│   ├── style.css
│   └── print.css
├── js/
│   └── script.js
├── assets/
│   └── favicon.svg
└── README.md
```

## Instructions to Run Locally

1. Open the `resume-biodata-website` folder in **VS Code**.
2. Run using either method:
   - **VS Code Live Server**: Right-click `index.html` and click **Open with Live Server**.
   - **Python HTTP Server**:
     ```bash
     python -m http.server 8080
     ```
     Then visit `http://localhost:8080` in your browser.

## Deployment Instructions (Render Static Site)

1. Push the `resume-biodata-website` folder to a GitHub repository named `resume-biodata-website`.
2. Log in to **Render** and click **New +** &rarr; **Static Site**.
3. Connect your `resume-biodata-website` GitHub repository.
4. Configure the deployment settings:
   - **Branch**: `main`
   - **Build Command**: *(leave empty)*
   - **Publish Directory**: `.`
5. Click **Create Static Site** and wait for the deploy to finish.

## Live Website URL

- `https://<your-render-service-name>.onrender.com` *(Replace with your actual Render URL after deployment)*
