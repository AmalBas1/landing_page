import { useState } from 'react'; 
import './Header.css';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false); 

  return (
    <header className="navbar">
      <div className='logo'>
        <img src="logo.png" alt="logo" />
      </div>

      <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✕' : '☰'}
      </button>

      <nav className={`nav-links ${isOpen ? 'active' : ''}`}>
        <ul>
          <li><a href="#hero" onClick={() => setIsOpen(false)}>Accueil</a></li>
          <li><a href="#features" onClick={() => setIsOpen(false)}>Fonctionnalités</a></li>
          <li><a href="#about" onClick={() => setIsOpen(false)}>À propos</a></li>
          <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
        </ul>
      </nav>

      <button className="cta-button">S'inscrire</button>
    </header>
  );
};

export default Header;