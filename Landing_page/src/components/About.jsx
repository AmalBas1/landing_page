import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-content">
        <div className="about-text">
          <h2>À propos de nous</h2>
          <p>
            Nous sommes une équipe passionnée par le développement web et l'innovation numérique. 
            Notre objectif est de transformer vos idées complexes en solutions digitales performantes, 
            intuitives et évolutives.
          </p>
          <p>
            Avec une expertise technique solide et une approche orientée utilisateur, nous accompagnons 
            les entreprises dans leur transformation digitale pour assurer leur croissance.
          </p>
        </div>
        <div className="about-image">
          <img src="/equipe.jpg" alt="Notre équipe" />
        </div>
      </div>
    </section>
  );
};

export default About;