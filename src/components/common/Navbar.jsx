import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'What We Do', href: '#services' },
  { label: 'Book A Bin', href: '#bin' },
  { label: 'Get A Quote', href: '#quote' },
  { label: 'Contact', href: '#contact' }
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur">
      <nav className="container-padding mx-auto flex h-20 items-center justify-between text-white">
        <a href="#home" className="text-xl font-extrabold tracking-tight">Prime<span className="gradient-text"> Metals</span></a>
        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => <a key={item.href} href={item.href} className="text-sm font-semibold text-slate-300 hover:text-orange-400">{item.label}</a>)}
        </div>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-slate-950 px-6 py-5 lg:hidden">
          {navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block py-3 text-white">{item.label}</a>)}
        </div>
      )}
    </header>
  );
};

export default Navbar;
