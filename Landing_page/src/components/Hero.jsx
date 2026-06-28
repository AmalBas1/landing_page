import './Hero.css'
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Transformez vos idées en réalité</h1>
          <p>Découvrez notre solution innovante pour accélérer votre développement web.</p>
          <button className="cta-button">Commencer maintenant</button>
        </div>
        <div className="hero-image">
          <img src="/hero-illustration.jpg" alt="Illustration de développement" />
        </div>
      </div>
    </section>
  );
};

export default Hero;