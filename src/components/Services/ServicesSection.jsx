import { motion } from 'framer-motion';
import applianceIcon from '../../assets/images/appliance-header.webp';
import homeIcon from '../../assets/images/home-s3.webp';
import scrapIcon from '../../assets/images/manu-scrap-1.webp';
import SectionTitle from '../common/SectionTitle';

const serviceIcons = [applianceIcon, homeIcon, scrapIcon];

const ServicesSection = ({ services = [] }) => (
  <section id="services" className="bg-slate-50 py-24">
    <div className="container-padding mx-auto">
      <SectionTitle align="center" eyebrow="What We Do" title="Timely, Efficient, Effective Scrap Metal Recycling." description="We provides a complete range of recycling services for Ferrous and Nonferrous Metals, Cardboard and Paper, Glass, Plastics, and Electronics. Our operations include complete shredding, shearing, and sorting facilities, baling, torching, and auto crushing, as well as automobile and appliance decommissioning. Also, a complete fleet of trucks, containers, and trailers.  We operate the only two port loading facilities in the southwest United States. Our full range of services are designed to meet the recycling needs of everyone from the individual recycler to the largest manufacturers." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const iconSrc = serviceIcons[index % serviceIcons.length];
          return (
            <motion.article whileHover={{ y: -6 }} key={service.title} className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-200">
              <div className="mb-6 grid w-auto place-items-center rounded-2xl">
                <img src={iconSrc} alt={`${service.title} icon`} className="object-contain" />
              </div>
              <h3 className="text-xl font-bold text-slate-950">{service.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
);

export default ServicesSection;
