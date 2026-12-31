# Learning React

There are several ways to create a React app. Here are two common options:

## 1. Create a React app with Create React App

Create the app:

```bash
npx create-react-app folder_name
```

Start the app:

```bash
npm start
```

Check the `scripts` section in `package.json` to confirm the available command.

## 2. Create a React app with Vite

Create the app:

```bash
npm create vite@latest folder_name
```

Follow the prompts to enter a folder name, choose the React framework, and select a variant.

Install the dependencies from inside the project folder. If the `node_modules` folder is already there, the dependencies are installed.

```bash
cd folder_name
npm install
```

Start the app:

```bash
npm run dev
```

Check the `scripts` section in `package.json` to confirm the available command.

-------------------------------------------------------------------------------------------------------------

## 01 BG Changer PROJECT

The BG Changer project lets users change the page background color by selecting a color. It was built while learning React and Tailwind CSS.

https://github.com/pandey-9267/bg-changer

### Features

- Change the full-page background using color buttons
- Smooth background color transitions
- Responsive layout

### Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript

### Run the Project

From the project folder, install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

-------------------------------------------------------------------------------------------------------------

## 02 Password Generator PROJECT

The Password Generator project lets users create secure passwords by choosing a length and optionally adding numbers or special characters. It was built while learning React and Tailwind CSS.

https://github.com/pandey-9267/password-Generator

### Features

- Generate passwords between 6 and 27 characters
- Optionally include numbers
- Optionally include special characters
- Copy the generated password with one click

### Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript

### Run the Project

From the project folder, install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

-------------------------------------------------------------------------------------------------------------

#  03 Currency Converter

A currency conversion app built with React, Vite, and Tailwind CSS. Select a source and target currency, enter an amount, and convert it using exchange-rate data fetched from a public API.

## Features

- Choose source and target currencies.
- Convert an entered amount between the selected currencies.
- Swap the selected currencies and their amounts.
- Reusable currency input component.
- Fetch rates for the selected source currency.
- Responsive interface for different screen sizes.

## Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository and install its dependencies:

```bash
git clone https://github.com/pandey-9267/currencyConverter.git
cd currencyConverter
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your browser. It is usually `http://localhost:5173`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |

## Exchange-Rate API

The app retrieves currency data from the [Fawaz Ahmed Currency API](https://github.com/fawazahmed0/exchange-api), using its jsDelivr-hosted JSON endpoint. No API key is required by the current implementation. An internet connection is needed to retrieve the rates.

## Project Structure

```text
currencyConverter/
├── src/
│   ├── components/
│   │   ├── InputBox.jsx
│   │   └── index.js
│   ├── hooks/
│   │   └── useCurrencyInfo.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── README-CurrencyConverter.md
```

## Learning Goals

This project was created as a React and Tailwind CSS learning exercise. It demonstrates React state and effects, reusable components, a custom hook for fetching data, and styling an interactive interface with Tailwind CSS.

-------------------------------------------------------------------------------------------------------------

# React Router Project

A React and Tailwind CSS learning project that demonstrates client-side routing, nested layouts, active navigation links, dynamic URL parameters, and route data loaders.

## Features

- Navigation between Home, About, Contact, and GitHub pages
- Shared header and footer layout
- Nested routes rendered through `Outlet`
- Active navigation styling with `NavLink`
- Dynamic user routes using URL parameters
- GitHub data loading with a React Router loader
- Responsive Tailwind CSS interface

## Tech Stack

- React 19
- React Router
- Vite
- Tailwind CSS
- JavaScript

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
cd "07reactRouter"
npm install
```

### Run the Project

```bash
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Routes

| URL | Component | Purpose |
| --- | --- | --- |
| `/` | `Home` | Home page |
| `/about` | `About` | About page |
| `/contact` | `Contact` | Contact page |
| `/user/:userid` | `User` | Displays a dynamic user ID |
| `/github` | `Github` | Displays GitHub profile data |

Example dynamic URL:

```text
/user/abhishek
```

## React Router Concepts Learned

### 1. Browser Router

`createBrowserRouter` creates a router that uses browser URL paths.

```jsx
import { createBrowserRouter, RouterProvider } from 'react-router'

const router = createBrowserRouter(
  // Routes
)

<RouterProvider router={router} />
```

### 2. Defining Routes with JSX

`createRoutesFromElements` and `Route` let routes be declared using JSX.

```jsx
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider
} from 'react-router'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route path="" element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
    </Route>
  )
)
```

### 3. Nested Routes and Layout

The `Layout` route contains the shared `Header` and `Footer`. The `Outlet` component renders the page component belonging to the current child route.

```jsx
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import { Outlet } from 'react-router'

function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}
```

### 4. Link Navigation

`Link` changes routes without performing a full page reload.

```jsx
import { Link } from 'react-router'

<Link to="/about">About</Link>
```

### 5. Active Navigation with NavLink

`NavLink` provides an `isActive` value that can be used to apply styles to the selected navigation item.

```jsx
import { NavLink } from 'react-router'

<NavLink
  to="/about"
  className={({ isActive }) =>
    isActive ? 'text-orange-700' : 'text-gray-700'
  }
>
  About
</NavLink>
```

### 6. Dynamic Route Parameters

A route parameter is declared with a colon. `useParams` reads its value inside the component.

```jsx
<Route path="user/:userid" element={<User />} />
```

```jsx
import { useParams } from 'react-router'

function User() {
  const { userid } = useParams()

  return <h1>User {userid}</h1>
}
```

### 7. Data Loaders

A route loader fetches data before the route component renders. `useLoaderData` makes the loaded data available to the component.

```jsx
<Route
  path="github"
  loader={githubInfoLoader}
  element={<Github />}
/>
```

```jsx
import { useLoaderData } from 'react-router'

export const githubInfoLoader = async () => {
  const response = await fetch(
    'https://api.github.com/users/pandey-9267'
  )
  return response.json()
}

function Github() {
  const data = useLoaderData()
  return <p>GitHub Followers: {data.followers}</p>
}
```

The GitHub loader replaces the need for `useEffect` and local loading state for this route's initial API data.

## Project Structure

```text
07reactRouter/
├── src/
│   ├── components/
│   │   ├── About/
│   │   ├── Contact/
│   │   ├── Footer/
│   │   ├── Github/
│   │   ├── Header/
│   │   ├── Home/
│   │   ├── User/
│   │   └── index.js
│   ├── App.jsx
│   ├── Layout.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Summary

This project demonstrates how React Router creates a complete single-page application experience: routes control which component is visible, layouts keep shared UI consistent, navigation changes the URL without reloading the page, URL parameters provide dynamic content, and loaders fetch route data before rendering.

----------------------------------------------------------------------------------------------------------------------------------------

# 08 Mini Context API Project

A React learning project that demonstrates how to share data between components using the React Context API and navigate between separate pages using React Router.

## Features

- Share user data between components without prop drilling.
- Manage shared user information using Context API.
- Create a Login page with username, password, and user ID inputs.
- Navigate from the Login page to the Profile page after submitting details.
- Display user information on the Profile page using shared Context data.
- Handle direct access to the Profile page when no user is logged in.
- Navigate between Login and Profile pages without reloading the application.

## Tech Stack

- React
- React Router
- Vite
- JavaScript

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
cd "08miniContext"
npm install
```

### Run the Project

```bash
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

## React Concepts Learned

### 1. Context API

The Context API allows components to share data without passing props through every intermediate component.

```jsx
import React from 'react'

const UserContext = React.createContext()

export default UserContext
```

### 2. Context Provider

A Provider makes shared data available to all its child components through the `value` prop.

```jsx
const [user, setUser] = React.useState(null)

<UserContext.Provider value={{ user, setUser }}>
  {children}
</UserContext.Provider>
```

### 3. useContext Hook

The `useContext` hook allows a component to access data provided by the nearest matching Context Provider.

```jsx
const { user, setUser } = useContext(UserContext)
```

### 4. Updating Shared State

The Login component updates shared user information using the `setUser` function.

```jsx
setUser({ username, password, userID })
```

The Profile component can then access the updated information through Context.

### 5. React Router Navigation

`BrowserRouter` enables client-side routing, while `Routes` and `Route` define which component should render for a particular URL.

```jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/profile" element={<Profile />} />
  </Routes>
</BrowserRouter>
```

### 6. Programmatic Navigation with useNavigate

The `useNavigate` hook allows navigation to another route using JavaScript.

```jsx
const navigate = useNavigate()

navigate('/profile')
```

## Project Structure

```text
08miniContext/
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   └── Profile.jsx
│   ├── context/
│   │   ├── UserContext.js
│   │   └── UserContextProvider.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Summary

This project demonstrates how the React Context API and React Router work together. Context API manages and shares user data across components, while React Router handles navigation between separate pages. It provides practical experience with `createContext`, Context Provider, `useContext`, shared state management, `BrowserRouter`, `Routes`, `Route`, and `useNavigate`.

**Note:** This is a learning project demonstrating client-side state sharing and navigation, not a production authentication system.