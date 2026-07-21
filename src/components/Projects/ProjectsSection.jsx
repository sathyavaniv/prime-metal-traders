import SectionTitle from '../common/SectionTitle';
import ProjectCard from './ProjectCard';

const ProjectsSection = ({ projects = [] }) => (
  <section id="projects" className="bg-slate-50 py-24">
    <div className="container-padding mx-auto">
      <SectionTitle eyebrow="Featured Projects" title="Enterprise frontend delivery" description="Selected sample project stories based on banking, financial services and scalable frontend architecture experience." />
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
