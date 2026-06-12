import { connectDB } from "@/lib/db/connection";
import { SiteConfig, Project, TechStack, Certificate, Experience, Education, Achievement } from "@/lib/db/models";
import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import HelpWidget from "@/components/HelpWidget/HelpWidget";
import Stack from "@/components/Stack/Stack";
import ExperienceSection from "@/components/Experience/Experience";
import EducationSection from "@/components/Education/Education";
import Projects from "@/components/Projects/Projects";
import AchievementsSection from "@/components/Achievements/Achievements";
import Certs from "@/components/Certs/Certs";
import DevPipeline from "@/components/DevPipeline/DevPipeline";
import Footer from "@/components/Footer/Footer";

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
  const activeExperiences = JSON.parse(JSON.stringify(experienceDoc));
  const activeEducation = JSON.parse(JSON.stringify(educationDoc));
  const activeAchievements = JSON.parse(JSON.stringify(achievementsDoc));
  const siteConfig = JSON.parse(JSON.stringify(config));

  // Dynamically compute nav links based on visibility flags
  const dynamicNavLinks = [
    { name: "Terminal", sectionId: "terminal" },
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
        <Hero owner={siteConfig.owner} />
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
      />
    </div>
  );
}
