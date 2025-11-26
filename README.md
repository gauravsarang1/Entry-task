 # Product Manager App

 A small React + TypeScript app (Vite) for managing a simple list of products. It provides an Add Product form, product list, search/filter, and a login screen that uses Reqres for authentication. Product data is kept in-memory (no backend) so it resets on refresh.

 ## Features
 - Add a new product with name and price
 - Search products by name
 - Remove products from the list
 - Login screen that stores a token in localStorage using the Reqres API for demo purposes
 - Accessible, responsive UI with basic form validation

 ## Tech Stack
 - React 19 + TypeScript
 - Vite for dev and build
 - Icons by `lucide-react`
 - No backend for products (demo-only) — authentication is shown via Reqres

 ## Quick Start

 ### Prerequisites
 - Node.js 18+ (or your preferred Node LTS)
 - npm (or you may use yarn / pnpm)

 ### Install dependencies
```powershell
npm install
```

### Run the dev server
```powershell
npm run dev
```

Open the URL shown in the console (Vite defaults to http://localhost:5173).

### Build for production
```powershell
npm run build
```

### Preview a built site locally
```powershell
npm run preview
```

 ## Available Scripts
 - `npm run dev` — Start the Vite dev server (development)
 - `npm run build` — Build the app for production
 - `npm run preview` — Preview the production build locally

 ## Project Structure
 - `index.tsx`, `App.tsx`, `vite.config.ts` — App bootstrap & configuration
 - `components/` — Reusable components
	 - `AddProductForm.tsx` — Form to add products
	 - `ProductList.tsx` — Product list and delete button
	 - `SearchBar.tsx` — Search input component
	 - `Button.tsx`, `Input.tsx` — Small UI primitives
 - `pages/` — Page-level components
	 - `Home.tsx` — Main product management screen
	 - `Login.tsx` — Login screen that calls Reqres API
 - `services/` — Client-side services
	 - `authService.ts` — login/logout helpers using reqres.in
 - `types.ts` — Shared TypeScript types

 ## Notes & Development
 - Products are stored in-memory in `Home.tsx`. To persist data across refreshes, add localStorage persistence or integrate a REST API.
 - The Login form uses https://reqres.in for demo authentication. Example credentials appear in the login screen for convenience:
	 - Email: `eve.holt@reqres.in`
	 - Password: `pistol` (or any password; Reqres will accept this demo login format for examples)
 - Prices are stored as strings (e.g., `$10`) to preserve formatting. For production, you may store currency as a number plus currency code.
 - No tests, linting, or CI config are included yet. Consider adding unit tests and lint rules for a production-ready app.

 ## Contributing
 1. Fork the repository and create a feature branch.
 2. Implement changes and any tests.
 3. Run `npm install` and `npm run dev` to validate locally.
 4. Create a pull request.

 ## License
 Add a license of your choice (e.g. MIT) here or update this file to reflect your preferred license.

 ## Contact
 For questions or feature requests, open an issue or contact the maintainer.
