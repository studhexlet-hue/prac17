// src/App.js
import React from 'react';

// Компонент Header
function Header({ title }) {
  return (
    <header>
      <h1>{title}</h1>
    </header>
  );
}

// Компонент Footer
function Footer({ copyrightText }) {
  return (
    <footer>
      <p>{copyrightText}</p>
    </footer>
  );
}

// Главный компонент App
function App() {
  return (
    <div>
      <Header title="Мой первый React-проект" />
      <p>Это основной контент страницы.</p>
      <Footer copyrightText="© 2024 Все права защищены" />
    </div>
  );
}

export default App;