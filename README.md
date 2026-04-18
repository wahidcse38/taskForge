# TaskForge - Todo & Form Builder App

A single-page application built with React 19 featuring a **Todo List** (fetched from a REST API) and a **Form Builder** (create, preview, and submit dynamic forms).

## Tech Stack

- **React 19** with TypeScript
- **Vite** - build tool and dev server
- **React Router v7** - client-side routing
- **Zustand** - lightweight state management (Form Builder state + Todo filters)
- **TanStack React Query** - server state management for API calls
- **CSS Modules** - scoped component styling

## Project Structure

```
src/
├── api/              # API client and query keys
├── components/
│   ├── common/       # Shared components (Loader, Pagination, Badge, ErrorMessage)
│   ├── formBuilder/  # Form Builder components (FieldEditor, FieldList, FormRenderer, OptionEditor)
│   ├── layout/       # Layout and Navbar
│   └── todos/        # Todo components (TodoItem, TodoList, TodoFilters)
├── hooks/            # Custom hooks (useTodos, useUsers, useTodosWithUsers)
├── pages/            # Page components (TodosPage, FormBuilderPage, FormPreviewPage)
├── store/            # Zustand stores (formBuilderStore, todoFilterStore)
└── types/            # TypeScript type definitions
```

## Setup Instructions

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd taskForge

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Features & Approach

### Todo List (`/todos`)

- Fetches todos and users from [JSONPlaceholder API](https://jsonplaceholder.typicode.com) using TanStack React Query
- **Filtering** by user and status (All / Completed / Pending)
- **Pagination** with configurable items per page
- Filter state managed via Zustand store (`todoFilterStore`)
- Dynamic page title updates on route change

### Form Builder (`/form-builder`)

- Create dynamic forms with **8 field types**: Text, Textarea, Number, Email, Date, Select, Radio, Checkbox
- **Reorder fields** using up/down arrow buttons
- Toggle **required** validation per field
- Add/remove **options** for Select and Radio fields
- Form state persisted to **localStorage** via Zustand middleware (`formBuilderStore`)
- Clear all fields with one click

### Form Preview (`/form-preview`)

- Live preview of the built form with all field types rendered
- **Form submission** logs data to console with **camelCase keys** (e.g., "First Name" becomes `firstName`)
- Checkbox and radio inputs styled consistently with the app's color scheme
- Link back to the editor if no form exists

## Approach

1. **State management split**: Server state (todos, users) handled by React Query for caching and refetching; client state (form fields, filters) handled by Zustand for simplicity and persistence.

2. **Component architecture**: Each feature area (todos, formBuilder) has its own component folder with co-located CSS Modules. Shared UI components live in `common/`.

3. **CSS Modules**: Chosen for scoped styling without a CSS-in-JS runtime cost. Each component has a `.module.css` file for encapsulated styles.

4. **localStorage persistence**: The Form Builder store uses Zustand's `persist` middleware so form fields survive page refreshes.

5. **Dynamic page titles**: The Layout component listens to route changes via `useLocation` and updates `document.title` accordingly.
# taskForge
