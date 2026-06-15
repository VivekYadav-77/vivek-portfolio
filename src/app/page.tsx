import { connectDB } from "@/lib/db/connection";
import { SiteConfig, Project, TechStack, Certificate, Experience, Education, Achievement } from "@/lib/db/models";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import HelpWidget from "@/components/portfolio/HelpWidget/HelpWidget";
import Stack from "@/components/portfolio/Stack";
import ExperienceSection from "@/components/portfolio/Experience";
import EducationSection from "@/components/portfolio/Education";
import Projects from "@/components/portfolio/Projects";
import AchievementsSection from "@/components/portfolio/Achievements";
import Certs from "@/components/portfolio/Certs";
import DevPipeline from "@/components/portfolio/DevPipeline";
import Footer from "@/components/portfolio/Footer";

export const dynamic = "force-dynamic";

export default async function Home() {
  await connectDB();
  
  // Fetch SiteConfig, Active Projects, TechStack, Certificates, and new sections
  const [siteConfigDoc, activeProjectsDoc, techStacksDoc, certsDoc, experienceDoc, educationDoc, achievementsDoc] = await Promise.all([
    SiteConfig.findOne().lean(),
    Project.find({ isVisible: true }).sort({ order: 1 }).lean(),
    TechStack.find().sort({ order: 1 }).lean(),
    Certificate.find().sort({ order: 1 }).lean(),
    Experience.find({ isVisible: true }).sort({ order: 1 }).lean(),
    Education.find({ isVisible: true }).sort({ order: 1 }).lean(),
    Achievement.find({ isVisible: true }).sort({ order: 1 }).lean(),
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
        { name: "Home", sectionId: "home" },
        { name: "Stack", sectionId: "stack" },
        { name: "Projects", sectionId: "projects" },
        { name: "Certs", sectionId: "certs" },
        { name: "Contact", sectionId: "contact" }
      ],
      socialLinks: [],
      devQuotes: [],
      aiResumeContext: "I am a full stack developer.",
      resumeUrl: "/documents/Vivek_Yadav_Resume.pdf",
      terminalBootLines: [
        "vyp-terminal — version 2.0.0 (arm64) · AI-powered",
        "──────────────────────────────────────────────────",
        "  Welcome to Vivek's Portfolio",
        "  Use /command to navigate  |  Ask me anything about Vivek",
        "  Type /help to see all commands.",
        "──────────────────────────────────────────────────"
      ],
      terminalWelcomeMessage: [
        "[VYP]",
        "  Hi! I'm Vivek's AI Assistant.",
        "  I can answer any questions about his experience, projects, or skills.",
        "  Click a suggestion below or type a question!"
      ],
      heroSubtitle: "Full-Stack Software Engineer building high-performance React applications and robust Node.js microservices.",
      whoamiMission: "Crafting scalable, high-performance web applications that solve complex problems.",
      whoamiPhilosophy: "Code should be clean, architectures robust, and user experiences seamless.",
      whoamiStatus: "Open to creating the next big thing."
    } as any;
  }

  // Parse strings and ObjectIds
  const activeProjects = JSON.parse(JSON.stringify(activeProjectsDoc));
  const activeTechStacks = JSON.parse(JSON.stringify(techStacksDoc));
  const activeCertificates = JSON.parse(JSON.stringify(certsDoc));
  const activeExperiences = JSON.parse(JSON.stringify(experienceDoc));
  const activeEducation = JSON.parse(JSON.stringify(educationDoc));
  const activeAchievements = JSON.parse(JSON.stringify(achievementsDoc));
  const siteConfig = JSON.parse(JSON.stringify(config));

  // Dynamically compute nav links based on visibility flags
  const dynamicNavLinks = [
    { name: "Home", sectionId: "home" },
    { name: "Stack", sectionId: "stack" },
  ];
  if (siteConfig.showExperience !== false) dynamicNavLinks.push({ name: "Experience", sectionId: "experience" });
  if (siteConfig.showEducation !== false) dynamicNavLinks.push({ name: "Education", sectionId: "education" });
  dynamicNavLinks.push({ name: "Projects", sectionId: "projects" });
  if (siteConfig.showAchievements !== false) dynamicNavLinks.push({ name: "Achievements", sectionId: "achievements" });
  dynamicNavLinks.push({ name: "Certs", sectionId: "certs" });
  dynamicNavLinks.push({ name: "Contact", sectionId: "contact" });

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Navbar navLinks={dynamicNavLinks} resumeUrl={siteConfig.resumeUrl} />
      <main>
        <Hero 
          owner={siteConfig.owner} 
          resumeUrl={siteConfig.resumeUrl}
          heroSubtitle={siteConfig.heroSubtitle}
          whoamiMission={siteConfig.whoamiMission}
          whoamiPhilosophy={siteConfig.whoamiPhilosophy}
          whoamiStatus={siteConfig.whoamiStatus}
        />
        <Stack techStacks={activeTechStacks} />
        {siteConfig.showExperience !== false && <ExperienceSection experiences={activeExperiences} />}
        {siteConfig.showEducation !== false && <EducationSection educationList={activeEducation} />}
        <Projects projects={activeProjects} />
        {siteConfig.showAchievements !== false && <AchievementsSection achievements={activeAchievements} />}
        <Certs certificates={activeCertificates} />
        <DevPipeline isDark={true} />
      </main>
      <Footer owner={siteConfig.owner} resumeUrl={siteConfig.resumeUrl} />
      <HelpWidget 
        projects={activeProjects} 
        navLinks={dynamicNavLinks} 
        resumeUrl={siteConfig.resumeUrl} 
        owner={siteConfig.owner}
        showExperience={siteConfig.showExperience !== false}
        showEducation={siteConfig.showEducation !== false}
        showAchievements={siteConfig.showAchievements !== false}
        terminalBootLines={siteConfig.terminalBootLines}
        terminalWelcomeMessage={siteConfig.terminalWelcomeMessage}
      />
    </div>
  );
}
