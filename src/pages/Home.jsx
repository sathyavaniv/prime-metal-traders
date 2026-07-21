import { useEffect, useState } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import HeroSection from '../components/Hero/HeroSection';
import ServicesSection from '../components/Services/ServicesSection';
import BookBinSection from '../components/Book-Bin/BookBinSection';
import MetricsSection from '../components/Metrics/MetricsSection';
import GetQuoteSection from '../components/Quote/GetQuoteSection';
import TestimonialsSection from '../components/Testimonials/TestimonialsSection';
import ContactSection from '../components/Contact/ContactSection';
import { portfolioService } from '../services/portfolioService';

const Home = () => {
  const [data, setData] = useState({
    profile: null,
    services: [],
    skills: [],
    metrics: [],
    experience: [],
    testimonials: []
  });

  useEffect(() => {
    const loadPortfolio = async () => {
      const [profile, services, skills, metrics, projects, experience, testimonials] = await Promise.all([
        portfolioService.getProfile(),
        portfolioService.getServices(),
        portfolioService.getSkills(),
        portfolioService.getMetrics(),
        portfolioService.getProjects(),
        portfolioService.getExperience(),
        portfolioService.getTestimonials()
      ]);

      setData({ profile, services, skills, metrics, projects, experience, testimonials });
    };

    loadPortfolio();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection profile={data.profile} />
        <ServicesSection services={data.services} />
        <MetricsSection metrics={data.metrics} />
        <BookBinSection skills={data.skills} />
        <GetQuoteSection experience={data.experience} />
        <TestimonialsSection testimonials={data.testimonials} />
        <ContactSection profile={data.profile} />
      </main>
      <Footer />
    </>
  );
};

export default Home;
