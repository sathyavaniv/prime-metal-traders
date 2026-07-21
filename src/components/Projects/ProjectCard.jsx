import { FaArrowRight } from 'react-icons/fa6';

const ProjectCard = ({ project }) => (
  <article className="group rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-200 transition hover:shadow-xl">
    <p className="text-sm font-bold uppercase tracking-widest text-orange-500">{project.domain}</p>
    <h3 className="mt-3 text-2xl font-extrabold text-slate-950">{project.title}</h3>
    <p className="mt-4 leading-7 text-slate-600">{project.description}</p>
    <div className="mt-6 flex flex-wrap gap-2">
      {project.tech.map((tech) => <span key={tech} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{tech}</span>)}
    </div>
    <a href="#contact" className="mt-7 inline-flex items-center gap-2 font-bold text-slate-950 group-hover:text-orange-600">Discuss similar work <FaArrowRight /></a>
  </article>
);

export default ProjectCard;
