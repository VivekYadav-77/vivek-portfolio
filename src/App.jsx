import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Stack from './components/Stack/Stacks';
import Projects from './components/Projects/Projects';
import Certs from './components/Certs/Certs';
import DevPipeline from './components/DevPipeline/DevPipeline';
import Footer from './components/Footer/Footer';
import HelpWidget from './components/HelpWidget/HelpWidget';

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary-container selection:text-white overflow-x-hidden transition-colors duration-300">
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
      <Hero />
      <Stack />
      <Projects />
      <Certs />
     <DevPipeline isDark={isDark} />
      <Footer />
      <HelpWidget isDark={isDark} />
    </div>
  );
}
