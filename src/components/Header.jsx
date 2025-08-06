import React from "react";

const Header = ({ toggleDark }) => {
  return (
    <header className="bg-indigo-600 dark:bg-indigo-800 text-white text-center py-6 shadow-md">
      <h1 className="text-4xl font-bold tracking-tight">Loopvia</h1>
      <p className="text-sm mt-2 font-light">Track. Get Feedback. Land the Job.</p>
      <button
        onClick={toggleDark}
        className="mt-4 px-4 py-1 text-xs font-medium bg-white text-indigo-700 rounded-full hover:bg-gray-100 transition"
      >
        Toggle Theme
      </button>
    </header>
  );
};

export default Header;
