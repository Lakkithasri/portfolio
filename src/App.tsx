import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Journey } from './components/Journey';
import { Contact } from './components/Contact';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F6F2] text-[#1A1A1A]">
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <Journey />
        </main>
        <Contact />
      </div>
    </MotionConfig>
  );
}

export default App;
