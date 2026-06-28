import Header from './components/Header';
import Hero from './components/Hero';
import Features  from './components/Features';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Features />
      <About />
      <Testimonials />
      <Contact />
      <Footer />

      <button className='back-to-top' onClick={() =>  window.scrollTo({top:0, behavior: "smooth"})}>
        ↑
      </button>


    </div>
  );
}
export default App;