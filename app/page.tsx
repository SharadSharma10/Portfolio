import EditorTabs from '@/components/EditorTabs';
import Hero from '@/components/sections/Hero';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Journey from '@/components/sections/Journey';
import Credentials from '@/components/sections/Credentials';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <EditorTabs />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Journey />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
