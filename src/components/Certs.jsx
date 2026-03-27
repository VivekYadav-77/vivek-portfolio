import { useState } from "react";
import GenAi from "../certificates/VI_GenAi.png"
import DataAnalysis from "../certificates/DataAnalysis.png"
import WebDesign from "../certificates/WebDesign.png"
export default function Certs() {
  // State to handle the modal visibility and the currently selected image
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  // Helper function to open the modal
  const openCertificate = (imagePath) => {
    setSelectedImage(imagePath);
    setModalOpen(true);
  };

  return (
    <>
      <section className="py-24 bg-surface-container-low border-y border-white/5 relative overflow-hidden" id="certs">
        {/* Watermark Background */}
       <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none -rotate-12">
  <div className="text-[20vw] text-black dark:text-white font-headline">
    CERTIFIED CERTIFIED CERTIFIED
  </div>
</div>
        
        <div className="max-w-7xl mx-auto px-8 md:px-24 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <h2 className="font-headline font-black text-6xl tracking-tighter uppercase text-on-surface">VALIDATED<br />EXPERTISE</h2>
            <div className="font-label text-[10px] text-outline tracking-[0.4em] uppercase">Credential Registry 2024</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 auto-rows-[160px]">
            
            {/* AWS Cert */}
            <div 
              onClick={() => openCertificate(GenAi)}
              className="md:col-span-3 lg:col-span-4 row-span-2 bg-surface-container border-l-4 border-primary p-8 hover:bg-white/5 transition-all group rounded-lg overflow-hidden relative cursor-pointer"
            >
              <div className="absolute inset-0 shimmer-bg opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <img alt="GenerativeAi" className="w-12 h-12 mb-8 grayscale group-hover:grayscale-0 transition-all" src={GenAi} />
              <h4 className="font-headline font-black text-2xl mb-1 tracking-tight leading-none uppercase">Virtual Internship<br />Generative AI</h4>
              <p className="font-label text-[10px] text-primary uppercase tracking-[0.2em] mb-4">IBM SkillsBuild</p>
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center">
                <span className="text-[10px] text-outline uppercase font-label">5Feb - 5March 26</span>
                
                {/* Conditional Verify Link - Replace 'https://...' with your link, or set to null if you don't have one */}
                {"https://courses.ibmmooc.skillsnetwork.site/certificates/1e2daf42870b418e83c637d18458523b" && (
                  <a 
                    className="text-xs font-bold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform" 
                    href="https://courses.ibmmooc.skillsnetwork.site/certificates/1e2daf42870b418e83c637d18458523b"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()} // Prevents the modal from opening when clicking the link
                  >
                    Verify →
                  </a>
                )}
              </div>
            </div>

            {/* Java Cert */}
            <div 
              onClick={() => openCertificate(WebDesign)}
              className="md:col-span-3 lg:col-span-5 row-span-1 bg-surface-container border-l-4 border-secondary p-6 hover:bg-white/5 transition-all group rounded-lg relative overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 shimmer-bg opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex items-start gap-6">
                <img alt="Oracle Logo" className="w-10 h-10 grayscale group-hover:grayscale-0 transition-all invert" src={WebDesign} />
                <div>
                  <h4 className="font-headline font-bold text-lg leading-tight uppercase">Responsive Web Design</h4>
                  <p className="font-label text-[8px] text-secondary uppercase tracking-widest">freeCodeCamp • 26Nov 2023</p>
                </div>
              </div>
              
              <div className="absolute top-6 right-6">
                {/* Example of a missing link: evaluating to null means it won't render */}
                {"https://www.freecodecamp.org/certification/fcc43f7e194-6ce0-444f-a014-ddcd2c7a721c/responsive-web-design"&& (
                  <a 
                    className="text-[10px] font-bold text-secondary uppercase tracking-widest hover:underline" 
                    href="https://www.freecodecamp.org/certification/fcc43f7e194-6ce0-444f-a014-ddcd2c7a721c/responsive-web-design"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Verify →
                  </a>
                )}
              </div>
            </div>
            

            {/* K8S Cert */}
            <div 
              onClick={() => openCertificate(DataAnalysis)}
              className="md:col-span-3 lg:col-span-3 row-span-2 bg-surface-container border-l-4 border-tertiary p-8 hover:bg-white/5 transition-all group rounded-lg relative overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 shimmer-bg opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <img alt="CKAD Logo" className="w-12 h-12 mb-8 grayscale group-hover:grayscale-0 transition-all" src={DataAnalysis} />
              <h4 className="font-headline font-black text-xl mb-1 tracking-tight leading-none uppercase">Data Analysis<br />with Python</h4>
              <p className="font-label text-[10px] text-tertiary uppercase tracking-[0.2em] mb-4">IBM SkillsBuild</p>
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center">
                <span className="text-[10px] text-outline uppercase font-label">19May 2024</span>
                {"https://courses.cognitiveclass.ai/certificates/af73fe25ac224a1f8ed4e078866c6ea3" && (
                  <a 
                    className="text-xs font-bold text-tertiary flex items-center gap-1 group-hover:translate-x-1 transition-transform" 
                    href="https://courses.cognitiveclass.ai/certificates/af73fe25ac224a1f8ed4e078866c6ea3"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Verify →
                  </a>
                )}
              </div>
            </div>

            {/* MongoDB Cert */}
            <div 
              onClick={() => openCertificate({DataAnalysis})}
              className="md:col-span-3 lg:col-span-5 row-span-1 bg-surface-container border-l-4 border-outline p-6 hover:bg-white/5 transition-all group rounded-lg relative overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 shimmer-bg opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex items-start gap-6">
                <img alt="MongoDB Logo" className="w-10 h-10 grayscale group-hover:grayscale-0 transition-all" src={DataAnalysis} />
                <div>
                  <h4 className="font-headline font-bold text-lg leading-tight uppercase">ASSOCIATE DBA</h4>
                  <p className="font-label text-[8px] text-outline uppercase tracking-widest">MongoDB Inc. • Aug 2023</p>
                </div>
              </div>
              
              <div className="absolute top-6 right-6">
                {"https://mongodb.com/verify" && (
                  <a 
                    className="text-[10px] font-bold text-on-surface uppercase tracking-widest hover:underline" 
                    href="https://mongodb.com/verify"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Verify →
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal Overlay */}
      {modalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-12 cursor-pointer transition-opacity"
          onClick={() => setModalOpen(false)}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center">
            {/* Close Button */}
            <button 
              className="absolute -top-12 right-0 text-white hover:text-gray-300 font-bold tracking-widest uppercase text-sm"
              onClick={() => setModalOpen(false)}
            >
              Close ✕
            </button>
            
            {/* Certificate Image */}
            <img 
              src={selectedImage} 
              alt="Full Certificate" 
              className="w-full h-auto max-h-[85vh] object-contain rounded-lg shadow-2xl cursor-default"
              onClick={(e) => e.stopPropagation()} // Prevents clicking the image from closing the modal
            />
          </div>
        </div>
      )}
    </>
  );
}