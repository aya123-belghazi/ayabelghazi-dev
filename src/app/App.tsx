import { useState, useEffect } from "react";
import { Github, Linkedin, Mail } from "lucide-react";

import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import CertificationsSection from "./components/CertificationsSection";
import Footer from "./components/Footer";

export default function App() {
  const [dark, setDark] = useState(false);

  // Applique la classe "dark" sur <html> pour les variantes dark: de Tailwind
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div
      className="min-h-screen bg-background text-foreground transition-colors duration-300"
      style={{ fontFamily: "'Inter', 'Plus Jakarta Sans', sans-serif" }}
    >
      <Header dark={dark} toggleTheme={() => setDark((d) => !d)} />

      <HeroSection dark={dark} />
      <AboutSection dark={dark} />
      <SkillsSection dark={dark} />
      <ProjectsSection dark={dark} />
      <CertificationsSection dark={dark} />
      <ContactSection dark={dark} />

      <Footer dark={dark} />
    </div>
  );
} 
     
 