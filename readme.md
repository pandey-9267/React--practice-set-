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

# Currency Converter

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

