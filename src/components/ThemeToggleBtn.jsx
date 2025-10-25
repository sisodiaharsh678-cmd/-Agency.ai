import React, { useEffect } from 'react';
import assets from '../assets/assets';

const ThemeToggleBtn = ({ theme, setTheme }) => {

  // Set initial theme based on system preference or stored theme
  useEffect(() => {
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(theme || (prefersDarkMode ? 'dark' : 'light'));
  }); 


  // Update HTML class when theme changes
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme' ,theme)
  }, [theme]);

  return (
    <button>
      {theme === 'dark' ? (
        <img
          onClick={() => setTheme('light')}
          src={assets.sun_icon}
          className='size-8.5 p-1.5 border border-gray-500 rounded-full'
          alt="Toggle Light Mode"
        />
      ) : (
        <img
          onClick={() => setTheme('dark')}
          src={assets.moon_icon}
          className='size-8.5 p-1.5 border border-gray-500 rounded-full'
          alt="Toggle Dark Mode"
        />
      )}
    </button>
  );
};

export default ThemeToggleBtn;
