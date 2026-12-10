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
