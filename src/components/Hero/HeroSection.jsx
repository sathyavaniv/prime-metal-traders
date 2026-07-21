import { motion } from 'framer-motion';
import { FaReact } from 'react-icons/fa';
import Button from '../common/Button';

const HeroSection = ({ profile }) => (
  <section id="home" className="relative min-h-screen overflow-hidden bg-slate-950 pt-28 pb-5 text-white">
    <video
      autoPlay
      muted
      loop
      playsInline
      className="absolute inset-0 h-full w-full object-cover pointer-events-none"
      aria-hidden="true"
    >
      <source src="https://cdn.prod.website-files.com/671a98f57a8159f0369ba23e%2F6725204f0d8f5d1de8e1392d_Scrap%20Clip1%20%281%29%20%281%29-transcode.webm" type="video/webm" />
      <source src="https://cdn.prod.website-files.com/671a98f57a8159f0369ba23e%2F6725204f0d8f5d1de8e1392d_Scrap%20Clip1%20%281%29%20%281%29-transcode.mp4" type="video/mp4" />
    </video>
    <div className="absolute inset-0 bg-slate-950/60 pointer-events-none" />
    <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />
    <div className="absolute bottom-10 left-10 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
    <div className="container-padding mx-auto grid min-h-[calc(100vh-7rem)] items-center gap-12 relative">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="mb-5 inline-flex rounded-full border border-orange-400/30 px-4 py-2 text-sm font-bold text-orange-300">{profile?.role}</p>
        <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">Supply chain management solutions for your most pressing challenges.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{profile?.summary}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="#projects">View Projects</Button>
          <Button href="#contact" variant="secondary">Contact Us</Button>
        </div>
      </motion.div>
      {/* <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
        <div className="mb-8 flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-orange-500 text-4xl"><FaReact /></div>
          <div>
            <h2 className="text-2xl font-bold">Frontend Capability Hub</h2>
            <p className="text-slate-400">React • AEM-EDS • Tailwind • APIs</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {['Reusable Components', 'Secure UI Patterns', 'Performance Focus', 'Responsive Design'].map((item) => (
            <div key={item} className="rounded-2xl bg-slate-900 p-5 text-sm font-semibold text-slate-200">{item}</div>
          ))}
        </div>
      </motion.div> */}
    </div>
    
  </section>
);

export default HeroSection;
