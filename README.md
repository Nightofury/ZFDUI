# Finance Dashboard UI

A modern, clean, and interactive --Finance Dashboard-- built to demonstrate frontend skills — from UI design to state management and user experience.

This project is a frontend-only application that simulates how a real-world finance tool might look and behave. Everything runs on mock data, but the experience is designed to feel realistic and smooth.

---

# What this project is about

I built this dashboard to focus on:

- Designing clean and intuitive interfaces
- Structuring components in a scalable way
- Managing state effectively
- Creating a smooth and usable experience

Instead of overcomplicating things, the goal was to keep it --simple, thoughtful, and polished--.

---

##  Features

### Dashboard Overview

- Quick summary of:

  - Total Balance
  - Income
  - Expenses
- Line chart to show trends over time
- Pie chart for category-wise spending

---

### Transactions

- View all transactions with:

  - Date
  - Amount
  - Category
  - Type (Income / Expense)

- Includes:

  - Search
  - Filters (type, category, date)
  - Sorting (amount, date)

---

### Role-Based UI (Simulated)

- Switch between:

  - Viewer for Can only view data
  - Admin for Can add/edit/delete transactions

This is handled entirely on the frontend to demonstrate conditional UI behavior.

---

### Insights

- Highest spending category
- Month-to-month comparison
- Simple observations based on data


## Extra Touches

These weren’t required, but I added them to make the app feel more complete:

- Dark mode (with persistence)
- Data saved in LocalStorage
- Mock API (with simulated delay)
- Smooth animations & transitions
- Export data (CSV / JSON)
- Advanced filtering

---

## UI / UX

- Clean and minimal design
- Fully responsive (works on mobile, tablet, desktop)
- Handles edge cases:

  - Empty data
  - No search results
  - Loading states

A lot of focus went into making the UI feel --simple, fast, and easy to understand--.

---

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Recharts
- Vite
- shadcn/ui
- LocalStorage

---

## Project Structure

```bash
src/
    components/
            dashboard/   # Main dashboard components
              ui/          # Reusable UI components

    context/         # Global state (finance + theme)
    services/        # Mock API layer
    data/            # Mock data
    hooks/           # Custom hooks
    pages/           # Pages




# State Management

State is handled using --React Context + useReducer--, which manages:

- Transactions (add, edit, delete)
- Filters & search
- Role switching
- UI states (dark mode, loading, etc.)

Kept it simple and scalable without overengineering.

---

## Mock API

There’s a small mock API layer to simulate real backend behavior:

- Fetch transactions
- Add / update / delete
- Simulated delays for realism

This makes it easy to plug in a real backend later if needed.

---

##  How to run locally

bash
# Clone the repo
git clone <your-repo-link>

# Install dependencies
npm install

# Start development server
npm run dev


Then open:
http://localhost:8080 or by crlt+click on the terminal link



## Key Decisions

- Used Context instead of Redux for simpler and enough for this scale
- Added mock API for keeps logic clean and realistic
- Used LocalStorage for gives persistence without backend
- Focused on modular components for easier to scale

---

##  What this project shows

This project reflects how I approach frontend problems:

- Keeping things clean and intuitive
- Focusing and prioritizing user experience
- Writing structured, maintainable code
- Adding small touches that improve usability

---

