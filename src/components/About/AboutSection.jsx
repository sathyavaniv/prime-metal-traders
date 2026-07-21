import SectionTitle from '../common/SectionTitle';

const AboutSection = ({ profile }) => (
  <section id="about" className="bg-white py-24">
    <div className="container-padding mx-auto grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
      <SectionTitle eyebrow="Who I Am" title={profile?.name || 'Sathyavani V'} description="A frontend developer focused on clean architecture, accessible design and enterprise-quality delivery." />
      <div className="rounded-[2rem] bg-slate-50 p-8 text-lg leading-8 text-slate-700 shadow-sm">
        <p>I specialize in React UI development, AEM-integrated websites, reusable component systems and responsive layouts. My experience includes banking and financial services platforms where maintainability, security and user experience are important.</p>
        <p className="mt-5 font-semibold text-slate-950">Location: {profile?.location}</p>
      </div>
    </div>
  </section>
);

export default AboutSection;
