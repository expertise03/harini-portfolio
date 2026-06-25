import ClientShell from '@/components/ClientShell';
import Navbar from '@/components/Navbar/Navbar';
import About from '@/components/About/About';
import Experience from '@/components/Experience/Experience';
import Projects from '@/components/Projects/Projects';
import Skills from '@/components/Skills/Skills';
import Education from '@/components/Education/Education';
import Awards from '@/components/Awards/Awards';
import Certificates from '@/components/Certificates/Certificates';
import Recognitions from '@/components/Recognitions/Recognitions';
import Leadership from '@/components/Leadership/Leadership';
import Contact from '@/components/Contact/Contact';
import Footer from '@/components/Footer/Footer';

export default function HomePage() {
  return (
    <>
      {/* ClientShell handles CinematicLayer + VideoIntro with ssr:false */}
      <ClientShell />

      <Navbar />

      <main>
        <About />

        <section id="experience">
          <Experience />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="education">
          <Education />
        </section>

        <section id="awards">
          <Awards />
        </section>

        <section id="certificates">
          <Certificates />
        </section>

        <section id="recognitions">
          <Recognitions />
        </section>

        <section id="leadership">
          <Leadership />
        </section>

        <Contact />
      </main>

      <Footer />
    </>
  );
}
