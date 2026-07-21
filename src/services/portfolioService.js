import { getCollection, getProfile } from './dbConnection';

export const portfolioService = {
  getProfile,
  getServices: () => getCollection('services'),
  getSkills: () => getCollection('skills'),
  getMetrics: () => getCollection('metrics'),
  getProjects: () => getCollection('projects'),
  getExperience: () => getCollection('experience'),
  getTestimonials: () => getCollection('testimonials')
};
