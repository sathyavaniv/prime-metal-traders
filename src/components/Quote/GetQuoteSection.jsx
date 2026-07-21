import SectionTitle from '../common/SectionTitle';
import Button from '../common/Button';
import scrapImg from '../../assets/images/picture-taking-scrap-720x396-1.jpg';

const GetQuoteSection = ({ experience = [] }) => (
  <section id="quote" className="bg-white py-24">
    <div className="container-padding mx-auto">
      <SectionTitle eyebrow="Get A Quote" title="Tips for getting a faster and more accurate quote" description="" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-8">
        <div>
          <ul className="list-disc pl-6 space-y-3 text-lg leading-7 text-slate-700">
            <li>Take a picture of your scrap</li>
            <li>Provide quantity or weight estimate</li>
            <li>Describe condition of scrap (mixed metal, all one material type, mixed with other waste)</li>
            <li>Include address where scrap is located</li>
          </ul>
          <Button href="#contact">Get a Quote</Button>
        </div>
        <div className="flex justify-center md:justify-end">
          <img src={scrapImg} alt="Person taking picture of scrap metal" className="w-full max-w-md rounded-2xl object-cover shadow-lg" />
        </div>
      </div>

      {/* <div className="mt-12 space-y-6">
        {experience.map((item) => (
          <div key={`${item.company}-${item.role}`} className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm md:flex md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-950">{item.role}</h3>
              <p className="mt-1 font-semibold text-orange-600">{item.company}</p>
              <p className="mt-3 max-w-3xl leading-7 text-slate-600">{item.description}</p>
            </div>
            <p className="mt-4 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 md:mt-0">{item.period}</p>
          </div>
        ))}
      </div> */}
    </div>
  </section>
);

export default GetQuoteSection;
