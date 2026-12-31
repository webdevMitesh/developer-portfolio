
import { lazy, Suspense } from "react";

import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";

// Lazy-loaded sections
const About = lazy(() => import("./sections/About"));
const Skills = lazy(() => import("./sections/Skills"));
const Projects = lazy(() => import("./sections/Projects"));
const Contact = lazy(() => import("./sections/Contact"));

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />

        <Suspense fallback={null}>
          <About />
          <Skills />
          <Projects />
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;
