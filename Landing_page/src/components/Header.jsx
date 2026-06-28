import './Header.css'
const Header = () => {
  return (
    <header className="navbar">
      <div className='logo'>
      <img src="logo.png" alt="logo" />
      </div>
      <nav>
        <ul className="nav-links">
          <li><a href="#hero">Accueil</a></li>
          <li><a href="#features">Fonctionnalités</a></li>
          <li><a href="#about">À propos</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <button className="cta-button">S'inscrire</button>
    </header>
  );
};

export default Header;