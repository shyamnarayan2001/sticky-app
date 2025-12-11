# 📝 Sticky Notes App

A minimal React application that provides a simple, auto-saving sticky notes experience using localStorage.

## Features

- ✨ **Auto-save**: Content is automatically saved to localStorage as you type
- 🔄 **Auto-restore**: Notes are automatically restored when you reload the page
- 📊 **Character counter**: See how many characters you've written
- 🗑️ **Clear button**: Easily clear all notes with one click
- 📱 **Responsive design**: Works great on desktop and mobile devices
- 🎨 **Beautiful UI**: Styled to look like a physical sticky note

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/shyamnarayan2001/sticky-app.git
   cd sticky-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## How It Works

- The app uses React hooks (`useState` and `useEffect`) to manage the note content
- Content is saved to `localStorage` automatically whenever you type
- On page load, the app checks for saved content and restores it
- The "Clear Notes" button removes all content from both the app and localStorage

## Project Structure

```
sticky-app/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main React component
│   ├── App.css         # Styling
│   └── index.js        # Entry point
├── package.json
└── README.md
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner

## Technologies Used

- **React 18** - UI library
- **localStorage** - Browser storage for persistence
- **CSS3** - Styling with modern features

## Browser Compatibility

Works in all modern browsers that support:
- ES6+ JavaScript
- localStorage API
- CSS Grid & Flexbox

## License

This project is open source and available for personal and educational use.

## Contributing

Feel free to submit issues and enhancement requests!

---

Made with ❤️ using React