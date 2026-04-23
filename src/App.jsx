import React, { useState, useEffect } from 'react';
import './App.css';
import './portfolio-theme.css';
import Header from './components/header';
import Home from './components/HomeSection';
import About from './components/AboutSection';
import Skills from './components/SkillsSection';
import Projects from './components/ProjectsSection';
import Contact from './components/ContactSection';
import FadeInSection from './components/FadeInSection';
import Loader from './components/Loader';

function App() {
  const [theme, setTheme] = useState('light');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main>
        <FadeInSection delay={0}><Home /></FadeInSection>
        <FadeInSection delay={100}><About /></FadeInSection>
        <FadeInSection delay={100}><Skills /></FadeInSection>
        <FadeInSection delay={100}><Projects /></FadeInSection>
        <FadeInSection delay={100}><Contact /></FadeInSection>
      </main>
    </div>
  );
}

export default App;
