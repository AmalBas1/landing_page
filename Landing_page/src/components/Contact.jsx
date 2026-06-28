import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2>Prêt à passer au niveau supérieur ?</h2>
        <p>Laissez-nous un message, nous reviendrons vers vous rapidement.</p>
        
        <form className="contact-form">
          <span>Nom</span>
          <input type="text" placeholder="Votre nom" required />
          <span>Email</span>
          <input type="email" placeholder="Votre email" required />
          <span>Message</span>
          <textarea placeholder="Votre message" rows="5" required></textarea>
          <button type="submit" className="btn-primary">Envoyer</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;