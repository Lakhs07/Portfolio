import bgimage from './assets/bg4.mp4';
import './index.css';

import Home from './Components/Home';
import Profile from './Components/Profile';
import Skills from './Components/Skills';
import Project from './Components/Project';
import Connect from './Components/Connect';
import Footer from './Components/Footer';

import ScrollReveal from './Components/ScrollReveal';

function App() {
  return (
    <div className="relative scroll-smooth">

      {/* 🔒 FIXED BACKGROUND VIDEO */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover -z-20"
      >
        <source src={bgimage} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="fixed inset-0 bg-black/50 -z-10"></div>

      {/* 🌐 SCROLLABLE CONTENT */}
      <main className="relative z-10">

        <section id="Home" className="min-h-screen flex items-center justify-center">
          <ScrollReveal>
            <Home />
          </ScrollReveal>
        </section>

        <section id="Profile" className="min-h-screen flex items-center justify-center">
          <ScrollReveal>
            <Profile />
          </ScrollReveal>
        </section>

        <section id="Skills" className="min-h-screen flex items-center justify-center">
          <ScrollReveal>
            <Skills />
          </ScrollReveal>
        </section>

        <section id="Project" className="min-h-screen flex items-center justify-center">
          <ScrollReveal>
            <Project />
          </ScrollReveal>
        </section>

        <section id="Connect" className="min-h-screen flex items-center justify-center">
          <ScrollReveal>
            <Connect />
          </ScrollReveal>
        </section>

        <section id="Footer">
          <ScrollReveal>
            <Footer />
          </ScrollReveal>
        </section>

      </main>
    </div>
  );
}

export default App;
