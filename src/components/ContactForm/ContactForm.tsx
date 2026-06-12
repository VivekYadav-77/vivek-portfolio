"use client";
import { useState } from 'react';

export default function ContactForm({ email: myEmail }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [regard, setRegard] = useState(''); 
  const [status, setStatus] = useState('READY');
  const [statusColor, setStatusColor] = useState('text-outline');

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (!name || !email || !subject || !message || !regard) {
      alert("Please fill in all details before sending.");
      return;
    }

    setStatus('TRANSMITTING...');
    setStatusColor('text-primary');
    
    // Fallback email if prop is not passed
    const targetEmail = myEmail || "shivamyadav9462@gmail.com";
    const encodedSubject = encodeURIComponent(subject);
    
    // Injects the custom regard input right before the user's name
    const encodedBody = encodeURIComponent(
      `From: ${name}\nUser Email: ${email}\n\nMessage:\n${message}\n\n${regard}\n${name}`
    );
    
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${targetEmail}&su=${encodedSubject}&body=${encodedBody}`;

    window.open(gmailUrl, "_blank");

    setTimeout(() => {
      setStatus('SIGNAL RECEIVED ✓');
      setStatusColor('text-green-500');
      
      // Reset all fields, including the new regard field
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setRegard(''); 
      
      setTimeout(() => {
        setStatus('READY');
        setStatusColor('text-outline');
      }, 3000);
    }, 1000);
  };

  return (
    <div className="bg-surface-container-lowest rounded-2xl border border-black/10 dark:border-white/10 p-10 shadow-inner relative overflow-hidden group">
      <div className="scanline absolute inset-0 pointer-events-none opacity-[0.03]"></div>
      <form className="space-y-8 relative z-10" id="contact-form" onSubmit={handleSubmit}>
        
        <div>
          <label className="font-label font-black text-sm tracking-[0.15em] uppercase text-stone-800 dark:text-stone-200 block mb-3">INPUT_SENDER_NAME</label>
          <input
            className="w-full bg-transparent border-0 border-b-2 border-black/30 dark:border-white/30 pb-3 focus:ring-0 focus:border-primary transition-colors font-mono font-bold text-base md:text-lg text-stone-900 dark:text-white placeholder:text-stone-500 dark:placeholder:text-stone-400 outline-none"
            placeholder="Recruiter_Name"
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label className="font-label font-black text-sm tracking-[0.15em] uppercase text-stone-800 dark:text-stone-200 block mb-3">INPUT_EMAIL_ADDRESS</label>
          <input
            className="w-full bg-transparent border-0 border-b-2 border-black/30 dark:border-white/30 pb-3 focus:ring-0 focus:border-primary transition-colors font-mono font-bold text-base md:text-lg text-stone-900 dark:text-white placeholder:text-stone-500 dark:placeholder:text-stone-400 outline-none"
            placeholder="hello@company.com"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label className="font-label font-black text-sm tracking-[0.15em] uppercase text-stone-800 dark:text-stone-200 block mb-3">INPUT_SUBJECT_LINE</label>
          <input
            className="w-full bg-transparent border-0 border-b-2 border-black/30 dark:border-white/30 pb-3 focus:ring-0 focus:border-primary transition-colors font-mono font-bold text-base md:text-lg text-stone-900 dark:text-white placeholder:text-stone-500 dark:placeholder:text-stone-400 outline-none"
            placeholder="Opportunity_Type"
            required
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>

        <div>
          <label className="font-label font-black text-sm tracking-[0.15em] uppercase text-stone-800 dark:text-stone-200 block mb-3">INPUT_MESSAGE_STRING</label>
          <textarea
            className="w-full bg-transparent border-0 border-b-2 border-black/30 dark:border-white/30 pb-3 focus:ring-0 focus:border-primary transition-colors font-mono font-bold text-base md:text-lg text-stone-900 dark:text-white placeholder:text-stone-500 dark:placeholder:text-stone-400 outline-none"
            placeholder="Describe_the_role_or_project..."
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
        </div>

        {/* --- NEW REGARD INPUT FIELD --- */}
        <div>
          <label className="font-label font-black text-sm tracking-[0.15em] uppercase text-stone-800 dark:text-stone-200 block mb-3">INPUT_SIGN_OFF</label>
          <input
            className="w-full bg-transparent border-0 border-b-2 border-black/30 dark:border-white/30 pb-3 focus:ring-0 focus:border-primary transition-colors font-mono font-bold text-base md:text-lg text-stone-900 dark:text-white placeholder:text-stone-500 dark:placeholder:text-stone-400 outline-none"
            placeholder="Best regards,"
            required
            type="text"
            value={regard}
            onChange={(e) => setRegard(e.target.value)}
          />
        </div>

        <button className="w-full bg-primary/10 border border-primary/20 text-primary font-mono font-bold py-4 uppercase tracking-widest hover:bg-primary/20 transition-all rounded" type="submit">
          &gt; EXECUTE_SEND.sh
        </button>

        <p className={`font-mono text-[10px] ${statusColor} uppercase tracking-widest text-center mt-3`} id="form-status">
          STATUS: {status}
        </p>

      </form>
    </div>
  );
}
