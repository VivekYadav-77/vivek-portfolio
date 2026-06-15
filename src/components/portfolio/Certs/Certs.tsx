"use client";

import { useState } from "react";
import { ICertificateDoc } from "@/types";

interface CertsProps {
  certificates: ICertificateDoc[];
}

export default function Certs({ certificates }: CertsProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  const openCertificate = (imagePath: string) => {
    setSelectedImage(imagePath);
    setModalOpen(true);
  };

  const gridStyles = [
    "md:col-span-3 lg:col-span-4 row-span-2 border-primary",
    "md:col-span-3 lg:col-span-5 row-span-1 border-secondary",
    "md:col-span-3 lg:col-span-3 row-span-2 border-tertiary",
    "md:col-span-3 lg:col-span-5 row-span-1 border-outline",
  ];

  if (!certificates || certificates.length === 0) return null;

  return (
    <>
      <section className="py-24 bg-surface-container-low border-y border-outline/10 relative overflow-hidden" id="certs">
        {/* Watermark Background */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none -rotate-12 overflow-hidden w-full h-full">
          <div className="flex animate-marquee [animation-direction:reverse] whitespace-nowrap min-w-max">
            <span className="text-[20vw] text-on-surface font-headline px-8">CERTIFIED CERTIFIED CERTIFIED CERTIFIED</span>
            <span className="text-[20vw] text-on-surface font-headline px-8">CERTIFIED CERTIFIED CERTIFIED CERTIFIED</span>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-8 md:px-24 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <h2 className="font-headline font-black text-6xl tracking-tighter uppercase text-on-surface">VALIDATED<br />EXPERTISE</h2>
            <div className="font-label text-[10px] text-outline tracking-[0.4em] uppercase">Credential Registry</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 auto-rows-[160px]">
            {certificates.map((cert, index) => {
              const gridStyle = gridStyles[index % gridStyles.length];
              
              return (
                <div 
                  key={cert._id as string}
                  onClick={() => openCertificate(cert.imageUrl)}
                  className={`${gridStyle} bg-surface-container border-l-4 p-8 hover:bg-white/5 transition-all group rounded-lg overflow-hidden relative cursor-pointer`}
                >
                  <div className="absolute inset-0 shimmer-bg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  {/* Since image sizing might vary based on row-span, we adapt slightly */}
                  {gridStyle.includes('row-span-2') ? (
                    <>
                      <img alt={cert.title} className="w-12 h-12 mb-8 grayscale group-hover:grayscale-0 transition-all object-cover rounded" src={cert.imageUrl || undefined} />
                      <h4 className="font-headline font-black text-xl mb-1 tracking-tight leading-none uppercase text-on-surface">{cert.title}</h4>
                      <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-[0.2em] mb-4">{cert.issuer}</p>
                      
                      <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center">
                        <span className="text-[10px] text-outline uppercase font-label">{cert.date}</span>
                        
                        {cert.verifyUrl && (
                          <a 
                            className="text-xs font-bold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform" 
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()} 
                          >
                            Verify →
                          </a>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-start gap-6">
                        <img alt={cert.title} className="w-10 h-10 grayscale group-hover:grayscale-0 transition-all object-cover rounded" src={cert.imageUrl || undefined} />
                        <div>
                          <h4 className="font-headline font-bold text-lg leading-tight uppercase text-on-surface">{cert.title}</h4>
                          <p className="font-label text-[8px] text-on-surface-variant uppercase tracking-widest">{cert.issuer} • {cert.date}</p>
                        </div>
                      </div>
                      
                      <div className="absolute top-6 right-6">
                        {cert.verifyUrl && (
                          <a 
                            className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline" 
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Verify →
                          </a>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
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
              onClick={(e) => e.stopPropagation()} 
            />
          </div>
        </div>
      )}
    </>
  );
}
