import TestimonialsCard from "./TestimonialsCard";
import "./Testimonials.css";

const Testimonials = () => {
  return (
    <section id="testimonial" className="testimonial-section">
      <h2>Témoignages</h2>
      <div className="testimonials-grid">
        <TestimonialsCard
          name="Ahmed.A"
          text="Service très professionnel, le site se charge à une vitesse impressionnante !"  
          job="développeur web"    
        />

        <TestimonialsCard 
          name="Fatima Z." 
          text="Un design moderne et un excellent support client, je recommande vivement." 
          job="Entrepreneure" 
        /> 

        <TestimonialsCard 
          name="Thomas D." 
          text="Leur expertise a vraiment propulsé notre visibilité en ligne. Une équipe à l'écoute et très efficace." 
          job="Directeur Marketing" 
        />
      </div>
    </section>
  );
};

export default Testimonials;
