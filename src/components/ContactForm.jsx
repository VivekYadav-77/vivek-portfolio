import { useState } from 'react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('READY');
  const [statusColor, setStatusColor] = useState('text-outline');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('TRANSMITTING...');
    setStatusColor('text-cyan-400');

    setTimeout(() => {
      setStatus('SIGNAL RECEIVED ✓');
      setStatusColor('text-green-500');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 1500);
  };

  return (
    <div className="bg-surface-container-lowest rounded-2xl border border-white/10 p-10 shadow-inner relative overflow-hidden group">
      <div className="scanline absolute inset-0 pointer-events-none opacity-[0.03]"></div>
      <form className="space-y-8 relative z-10" id="contact-form" onSubmit={handleSubmit}>
        <div>
          <label className="font-label text-[10px] tracking-[0.2em] uppercase text-on-surface-variant block mb-2">INPUT_SENDER_NAME</label>
          <input
            className="w-full bg-transparent border-0 border-b border-white/10 pb-2 focus:ring-0 focus:border-cyan-400 transition-colors font-mono text-on-surface placeholder:text-white/10 outline-none"
            placeholder="Recruiter_Name"
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label className="font-label text-[10px] tracking-[0.2em] uppercase text-on-surface-variant block mb-2">INPUT_EMAIL_ADDRESS</label>
          <input
            className="w-full bg-transparent border-0 border-b border-white/10 pb-2 focus:ring-0 focus:border-cyan-400 transition-colors font-mono text-on-surface placeholder:text-white/10 outline-none"
            placeholder="hello@company.com"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="font-label text-[10px] tracking-[0.2em] uppercase text-on-surface-variant block mb-2">INPUT_SUBJECT_LINE</label>
          <input
            className="w-full bg-transparent border-0 border-b border-white/10 pb-2 focus:ring-0 focus:border-cyan-400 transition-colors font-mono text-on-surface placeholder:text-white/10 outline-none"
            placeholder="Opportunity_Type"
            required
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>
        <div>
          <label className="font-label text-[10px] tracking-[0.2em] uppercase text-on-surface-variant block mb-2">INPUT_MESSAGE_STRING</label>
          <textarea
            className="w-full bg-transparent border-0 border-b border-white/10 pb-2 focus:ring-0 focus:border-cyan-400 transition-colors font-mono text-on-surface placeholder:text-white/10 outline-none"
            placeholder="Describe_the_role_or_project..."
            required
            rows="4"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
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
