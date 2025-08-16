# React Component Development Assignment

Build two reusable components (`InputField` and `DataTable`) with **React + TypeScript + TailwindCSS**, and document them in **Storybook**.

## ✨ Tech
- React 18 + Vite
- TypeScript
- TailwindCSS
- Storybook 8 (React + Vite)

## 🧱 Folder Structure
```
.
├─ src/
│  ├─ components/
│  │  ├─ InputField.tsx
│  │  └─ DataTable.tsx
│  ├─ stories/
│  │  ├─ InputField.stories.tsx
│  │  └─ DataTable.stories.tsx
│  ├─ styles/
│  │  └─ index.css
│  ├─ App.tsx
│  └─ main.tsx
├─ .storybook/
│  ├─ main.ts
│  └─ preview.ts
├─ index.html
├─ package.json
├─ tailwind.config.ts
├─ postcss.config.js
├─ tsconfig.json
└─ vite.config.ts
```

## 🔧 Setup
```bash
npm install
npm run dev           # Start app
npm run storybook     # Start Storybook
```

## 🧪 What’s Implemented
### InputField
- Label, placeholder, helper text, error text
- States: disabled, invalid, loading
- Variants: `filled | outlined | ghost`
- Sizes: `sm | md | lg`
- Optional: **clear button**, **password toggle**, **dark mode ready**
- Accessible (`aria-invalid`, `aria-describedby`, focus ring)

### DataTable
- Display arbitrary tabular data (generic `T`)
- Column sorting
- Row selection (single/multi via checkboxes) + callback
- Loading & empty states
- Keyboard and screen reader friendly

## 📗 Storybook Docs
- Props and controls exposed in **Docs** tab
- Stories: Playground / Error / Password / Loading (Input), Basic / Selectable / Loading / Empty (Table)

## 🚀 Deploy Storybook
- **Chromatic**: `npx chromatic --project-token=<token>`
- **Vercel**: `npm run build-storybook` and deploy `storybook-static/`

## ✅ Notes
- Tailwind is wired via `@tailwind` in `src/styles/index.css`
- Content scanning includes `src`, `.storybook`, and `index.html`
- Change theme using Storybook **Backgrounds** toolbar (light/dark)
