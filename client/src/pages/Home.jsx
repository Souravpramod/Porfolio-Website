import Hero from '../sections/Hero.jsx';
import Work from '../sections/Work.jsx';
import Expertise from '../sections/Expertise.jsx';
import Experience from '../sections/Experience.jsx';
import Arsenal from '../sections/Arsenal.jsx';
import FullStack from '../sections/FullStack.jsx';
import About from '../sections/About.jsx';
import ResumeSection from '../sections/ResumeSection.jsx';
import Contact from '../sections/Contact.jsx';

export default function Home() {
  return (
    <main>
      <Hero />
      <Work />
      <Expertise />
      <Experience />
      <Arsenal />
      <FullStack />
      <About />
      <ResumeSection />
      <Contact />
    </main>
  );
}
