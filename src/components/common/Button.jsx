const Button = ({ children, href = '#contact', variant = 'primary' }) => {
  const base = 'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-bold transition';
  const styles = variant === 'primary'
    ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-500/20'
    : 'border border-white/20 text-white hover:bg-white hover:text-slate-950';

  return <a href={href} className={`${base} ${styles}`}>{children}</a>;
};

export default Button;
