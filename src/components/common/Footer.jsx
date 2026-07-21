import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => (
  <footer className="bg-slate-950 py-10 text-white">
    <div className="container-padding mx-auto flex flex-col justify-between gap-6 md:flex-row md:items-center">
      <p className="text-sm text-slate-400">© 2026 Sathyavani V. Built with React, Tailwind CSS and Vite.</p>
      <div className="flex gap-4 text-2xl text-slate-300">
        <a href="#home" aria-label="GitHub" className="hover:text-orange-400"><FaGithub /></a>
        <a href="#home" aria-label="LinkedIn" className="hover:text-orange-400"><FaLinkedin /></a>
      </div>
    </div>
  </footer>
);

export default Footer;
