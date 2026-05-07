# Task App

A modern task management dashboard built with React, Vite, and Tailwind CSS.

## Features

- Task creation, editing, and deletion
- Task filtering and status management
- Responsive dashboard layout
- Dark/light theme support
- Clean UI with charts and productivity overview

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React
- React Icons

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the URL shown in the terminal to view the app in your browser.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Project Structure

- `src/`
  - `App.jsx` - main application component
  - `main.jsx` - entry point
  - `index.css` - global styles
  - `components/` - reusable UI components and page layout
    - `Layouts/` - dashboard layout, navbar, sidebar
    - `dashboard/` - cards and chart components
    - `tasks/` - task list, task item, filters, form
    - `hooks/` - custom hooks for authentication, tasks, theme

## Notes

This repository is set up with Vite for fast local development and Tailwind CSS for utility-first styling. Customize components and add features such as authentication, persistent storage, or API integration as needed.


