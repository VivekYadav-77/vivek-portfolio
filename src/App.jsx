import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
//import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import Stack from './components/Stack';
import Projects from './components/Projects';
import Certs from './components/Certs';
import DevPipeline from './components/DevPipeline';
import Footer from './components/Footer';
import HelpWidget from './components/HelpWidget';

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary-container selection:text-white overflow-x-hidden transition-colors duration-300">
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
      {/*<Sidebar />*/}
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
