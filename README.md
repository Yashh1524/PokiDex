# Pokedex Lite

A modern, responsive Pokedex application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Browse Pokemon**: View a grid of Pokemon with their official artwork.
- **Search**: Real-time search by name.
- **Filter**: Filter Pokemon by type (Fire, Water, etc.).
- **Favorites**: Mark Pokemon as favorites and persist them across sessions.
- **Details**: View detailed stats, abilities, and types in a beautiful modal.
- **Responsive**: Optimized for mobile, tablet, and desktop.
- **Dark Mode**: Sleek dark-themed UI.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand (with persistence)
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Getting Started

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Run Development Server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

3. **Build for Production**

   ```bash
   npm run build
   npm start
   ```

## Project Structure

- `src/app`: App Router pages and layout.
- `src/components`: Reusable UI components.
- `src/lib`: Utility functions and API client.
- `src/store`: Zustand state management.
- `src/types`: TypeScript definitions.
