import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Products } from './components/Products';
import { Process } from './components/Process';
import { Faq } from './components/Faq';
import { Contact } from './components/Contact';
import { Footer, FloatingActions } from './components/Footer';

export default function App() {
  return (
    <>
      <a href="#servicos" className="skip-link">Saltar para o conteúdo</a>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Products />
        <About />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
