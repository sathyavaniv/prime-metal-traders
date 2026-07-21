import SectionTitle from '../common/SectionTitle';
import Button from '../common/Button';

const BookBinSection = ({ skills = [] }) => (
  <section id="bin" className="bg-white py-24">
    <div className="text-center container-padding mx-auto">
      <SectionTitle align="center" eyebrow="" title="Scrap Metal Bins Drop off, Pick up" description="SA Recycling offers various types of pick-up services for your scrap metal. For companies with sizeable amounts of metal material, we can deliver a box for easy loading and pick up. The size of box recommended depends on the type of metal you’re recycling." />
      <SectionTitle align="center" eyebrow="" title="" description="SA Recycling offers various types of pick-up services for your scrap metal. Our bin options should be chosen based on the type of metal and the amount of metal you have." />
        <Button href="#contact">Book Now</Button>
    </div>
  </section>
);

export default BookBinSection;