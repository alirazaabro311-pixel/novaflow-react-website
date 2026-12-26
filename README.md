# NovaFlow — Advanced React Website

A modern, responsive multi-page digital studio website built with React + Vite.

## Features
- Reusable React components (Navbar, Footer, PageHeader, ServiceCard, ProjectCard)
- Client-side routing with React Router
- API integration using JSONPlaceholder (`/users` and `/posts`)
- Contact form with validation and success/error states
- Responsive mobile navigation and layouts
- Projects page with live API data and loading/error states
- Services, About, Contact and Home pages
- Lucide icons and polished modern UI

## Run in VS Code
1. Extract the ZIP.
2. Open the `novaflow_react_website` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## API integration
The Projects page fetches posts from `https://jsonplaceholder.typicode.com/posts` and user data from `https://jsonplaceholder.typicode.com/users`.
This is a public demo API. The contact form validates fields in the browser and shows a confirmation message; it does not send or store data on a server. Connect a backend or form service for production.

## Customize
- Change brand name and content in `src/components/`.
- Change theme colors and layout in `src/styles.css`.
- Replace demo API endpoints in `src/services/api.js`.
- Add your real contact details and social links before publishing.

## Build for deployment
```bash
npm run build
npm run preview
```
