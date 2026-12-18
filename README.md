# MG REALTY — Frontend Client

Frontend web application for **MG REALTY**, a luxury real estate brokerage and property advisory in Gandhinagar and Ahmedabad, Gujarat (*Find Your Space. Build Your Future.*).

## Tech Stack

- **Framework:** React 18 + Vite
- **Routing:** React Router v6
- **Styling:** Tailwind CSS + PostCSS
- **Animations & Icons:** Framer Motion, Lucide React
- **Forms & Validation:** React Hook Form + Zod
- **HTTP & SEO:** Axios, React Helmet Async

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env` and fill in the required values:

   ```bash
   cp .env.example .env
   ```

   Key variables from `.env.example`:
   - `VITE_APP_NAME`
   - `VITE_APP_URL`
   - `VITE_API_BASE_URL`
   - `VITE_GOOGLE_MAPS_API_KEY`
   - `VITE_WHATSAPP_NUMBER`
   - `VITE_BUSINESS_PHONE`
   - `VITE_BUSINESS_EMAIL`
   - `VITE_OFFICE_ADDRESS`
   - `VITE_USE_SAMPLE_DATA`

3. **Start the development server:**

   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across JS/JSX files
- `npm run format` — Format source files with Prettier

## Project Structure

```text
src/
├── components/
├── context/
├── data/
├── hooks/
├── locales/
├── pages/
├── services/
├── styles/
├── utils/
├── validators/
├── App.jsx
└── main.jsx
```
