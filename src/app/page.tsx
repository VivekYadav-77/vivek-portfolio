import { connectDB } from "@/lib/db/connection";
import { SiteConfig, Project, TechStack, Certificate } from "@/lib/db/models";
import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import HelpWidget from "@/components/HelpWidget/HelpWidget";
import Stack from "@/components/Stack/Stack";
import Projects from "@/components/Projects/Projects";
import Certs from "@/components/Certs/Certs";
import DevPipeline from "@/components/DevPipeline/DevPipeline";
import Footer from "@/components/Footer/Footer";

export const dynamic = "force-dynamic";

export default async function Home() {
  await connectDB();
  
  // Fetch SiteConfig, Active Projects, TechStack, and Certificates
  const [siteConfigDoc, activeProjectsDoc, techStacksDoc, certsDoc] = await Promise.all([
    SiteConfig.findOne().lean(),
    Project.find({ isVisible: true }).sort({ order: 1 }).lean(),
    TechStack.find().sort({ order: 1 }).lean(),
    Certificate.find().sort({ order: 1 }).lean(),
  ]);
  
  let config = siteConfigDoc;
  
  // Fallback defaults if DB is empty
  if (!config) {
    config = {
      owner: {
        name: "Vivek Yadav",
        role: "Full Stack Developer",
        email: "shivamyadav9462@gmail.com",
        linkedin: "https://linkedin.com/in/vivek-yadav",
        github: "https://github.com/VivekYadav-77",
        location: "India",
        avatarUrl: "/images/VYimage.jpeg"
      },
      navLinks: [
        { name: "Terminal", sectionId: "terminal" },
        { name: "Stack", sectionId: "stack" },
        { name: "Projects", sectionId: "projects" },
        { name: "Certs", sectionId: "certs" },
        { name: "Contact", sectionId: "contact" }
      ],
      socialLinks: [],
      devQuotes: [],
      aiResumeContext: "I am a full stack developer.",
      resumeUrl: "/Vivek_Yadav_Resume.pdf"
    } as any;
  }

  // Parse strings and ObjectIds
  const activeProjects = JSON.parse(JSON.stringify(activeProjectsDoc));
  const activeTechStacks = JSON.parse(JSON.stringify(techStacksDoc));
  const activeCertificates = JSON.parse(JSON.stringify(certsDoc));
  const siteConfig = JSON.parse(JSON.stringify(config));

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Navbar navLinks={siteConfig.navLinks} />
      <main>
        <Hero owner={siteConfig.owner} />
        <Stack techStacks={activeTechStacks} />
        <Projects projects={activeProjects} />
        <Certs certificates={activeCertificates} />
        <DevPipeline isDark={true} />
      </main>
      <Footer owner={siteConfig.owner} resumeUrl={siteConfig.resumeUrl} />
      <HelpWidget projects={activeProjects} navLinks={siteConfig.navLinks} />
    </div>
  );
}
