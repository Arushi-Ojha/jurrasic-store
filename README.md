# InGen Supply Depot (Frontend Capstone)

**Theme:** Jurassic Park / Industrial
**Stack:** React (Vite), Context API, React Router, CSS

## Project Overview
A fully functional e-commerce application designed as an internal supply system for Jurassic Park employees. It fetches real products from FakeStoreAPI but presents them as "Assets" within the park's inventory system.

## Key Features
1.  **Context State Management:**
    * `AuthContext`: Simulates user login (try entering "Nedry" as user).
    * `CartContext`: Manages adding/removing items and calculating totals. Persists data to LocalStorage (so your cart survives a page refresh).
2.  **Routing:** Full navigation between Home, Catalog, Cart, and Checkout using `react-router-dom`.
3.  **Styling:** Custom CSS variables for the "Warning" aesthetic (Yellow/Red/Black theme).

## Installation
1.  `npm install`
2.  `npm run dev`