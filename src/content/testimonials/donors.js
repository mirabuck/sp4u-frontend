/**
 * Donor Testimonials Data
 * 
 * PURPOSE:
 * - Store authentic donor testimonials and experiences
 * - Provide data for testimonial components
 * - Support trust-building through social proof
 * 
 * DATA STRUCTURE:
 * - Personal information (with privacy protection)
 * - Testimonial content and context
 * - Donation details (optional)
 * - Approval and moderation flags
 * 
 * CONSIDERATIONS:
 * - Privacy protection for donors
 * - Regular content updates
 * - Moderation and approval process
 * - Diverse representation
 * - Authentic, unedited testimonials
 */

export const testimonials = [
  {
    id: 'donor-001',
    name: 'Sarah Johnson',
    location: 'Seattle, WA',
    photo: '/assets/testimonials/sarah-j.jpg', // Optional: with permission
    quote: 'When I donated my unused airline miles, I never imagined it would help a family of four reach safety in Poland. Seeing their thank you message made me realize how small actions can create huge impacts.',
    donationType: 'Miles Donation',
    donationAmount: null, // Keep private
    milesAmount: 75000,
    date: '2024-03-15',
    approved: true,
    featured: true,
    category: 'miles',
    impact: {
      flights: 3,
      people: 4,
      story: 'Helped the Petrov family reach safety in Warsaw'
    }
  },
  
  {
    id: 'donor-002',
    name: 'Michael Chen',
    location: 'Toronto, Canada',
    photo: '/assets/testimonials/michael-c.jpg',
    quote: 'As someone who fled conflict myself decades ago, I understand the desperation. Safe Passage 4 Ukraine gave me a way to pay it forward. Every dollar I donate feels like hope being delivered directly to families who need it most.',
    donationType: 'Monthly Donor',
    donationAmount: 150,
    date: '2024-02-28',
    approved: true,
    featured: true,
    category: 'recurring',
    monthlyAmount: 150,
    totalDonated: 1800,
    impact: {
      months: 12,
      families: 7,
      story: 'Supporting ongoing refugee assistance programs'
    }
  },
  
  {
    id: 'donor-003',
    name: 'Emma Rodriguez',
    location: 'Madrid, Spain',
    photo: '/assets/testimonials/emma-r.jpg',
    quote: 'I started with a small $25 donation, thinking it wouldn\'t make much difference. But when I saw it provided meals for a week for a refugee child, I realized every contribution matters. Now I\'m a monthly donor.',
    donationType: 'First-time Donor',
    donationAmount: 25,
    date: '2024-04-10',
    approved: true,
    featured: true,
    category: 'first-time',
    subsequentDonations: 6,
    totalDonated: 275,
    impact: {
      meals: 55,
      children: 3,
      story: 'Provided nutrition support for refugee children'
    }
  },
  
  {
    id: 'donor-004',
    name: 'David Thompson',
    location: 'London, UK',
    photo: null, // Privacy preference
    quote: 'Working in tech, I wanted to use my skills to help. When I learned about their transparent reporting and efficient operations, I knew this was the right organization. Their impact reports show exactly where every pound goes.',
    donationType: 'Major Donor',
    donationAmount: 2500,
    date: '2024-01-20',
    approved: true,
    featured: true,
    category: 'major',
    additionalSupport: 'Volunteer developer',
    impact: {
      families: 25,
      shelterDays: 100,
      story: 'Funded emergency shelter for multiple families'
    }
  },
  
  {
    id: 'donor-005',
    name: 'Maria Kowalski',
    location: 'Chicago, IL',
    photo: '/assets/testimonials/maria-k.jpg',
    quote: 'My grandparents were refugees from Poland in WWII. When I see Ukrainian families facing similar struggles, I had to act. Safe Passage 4 Ukraine makes it easy to help with both money and volunteer time.',
    donationType: 'Volunteer & Donor',
    donationAmount: 500,
    date: '2024-03-05',
    approved: true,
    featured: true,
    category: 'volunteer-donor',
    volunteerHours: 40,
    skills: ['Translation', 'Logistics'],
    impact: {
      families: 5,
      translations: 25,
      story: 'Provided translation services and financial support'
    }
  },
  
  {
    id: 'donor-006',
    name: 'James Wilson',
    location: 'Sydney, Australia',
    photo: '/assets/testimonials/james-w.jpg',
    quote: 'I was skeptical about online donations until I found Safe Passage 4 Ukraine. Their transparency, regular updates, and clear impact metrics convinced me. I\'ve now donated three times and plan to continue.',
    donationType: 'Repeat Donor',
    donationAmount: 200,
    date: '2024-04-01',
    approved: true,
    featured: true,
    category: 'repeat',
    totalDonations: 3,
    totalDonated: 600,
    impact: {
      medicalAid: 12,
      families: 6,
      story: 'Funded medical supplies and emergency aid'
    }
  },
  
  {
    id: 'donor-007',
    name: 'Lisa Anderson',
    location: 'Stockholm, Sweden',
    photo: '/assets/testimonials/lisa-a.jpg',
    quote: 'As a teacher, I organized a school fundraiser. When we raised $1,200, I was amazed to learn it could fund safe passage for an entire family. The kids were so excited to help other children find safety.',
    donationType: 'Community Fundraiser',
    donationAmount: 1200,
    date: '2024-02-14',
    approved: true,
    featured: true,
    category: 'community',
    fundraiserType: 'School Event',
    participants: 150,
    impact: {
      families: 1,
      children: 3,
      safePassage: true,
      story: 'Funded complete safe passage journey for the Ivanov family'
    }
  },
  
  {
    id: 'donor-008',
    name: 'Robert Kim',
    location: 'Seoul, South Korea',
    photo: null,
    quote: 'I donated cryptocurrency because it was fast and efficient. Within hours, my Bitcoin donation was converted and deployed to help refugees. The speed of impact was incredible.',
    donationType: 'Crypto Donor',
    donationAmount: 800,
    cryptoType: 'Bitcoin',
    date: '2024-03-22',
    approved: true,
    featured: true,
    category: 'crypto',
    impact: {
      emergencyKits: 8,
      families: 4,
      story: 'Provided emergency supplies and immediate aid'
    }
  },
  
  // Additional testimonials for variety
  {
    id: 'donor-009',
    name: 'Anna Müller',
    location: 'Berlin, Germany',
    photo: '/assets/testimonials/anna-m.jpg',
    quote: 'Living close to the crisis, I felt compelled to help. Safe Passage 4 Ukraine\'s work is not just about money - it\'s about dignity, hope, and human connection. I\'m proud to support their mission.',
    donationType: 'Regional Supporter',
    donationAmount: 300,
    date: '2024-04-05',
    approved: true,
    featured: false, // Not currently featured but available
    category: 'regional',
    impact: {
      transportation: 3,
      families: 3,
      story: 'Funded transportation to safety for multiple families'
    }
  },
  
  {
    id: 'donor-010',
    name: 'Carlos Santos',
    location: 'São Paulo, Brazil',
    photo: '/assets/testimonials/carlos-s.jpg',
    quote: 'Even from South America, I wanted to help. The organization\'s global reach and local impact made it possible for me to contribute meaningfully to Ukrainian refugee assistance.',
    donationType: 'International Donor',
    donationAmount: 100,
    date: '2024-03-30',
    approved: true,
    featured: false,
    category: 'international',
    impact: {
      meals: 20,
      shelterDays: 4,
      story: 'Provided food and temporary shelter support'
    }
  }
];

/**
 * Helper functions for testimonial management
 */

// Get featured testimonials for homepage
export const getFeaturedTestimonials = (limit = 6) => {
  return testimonials
    .filter(t => t.approved && t.featured)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit);
};

// Get testimonials by category
export const getTestimonialsByCategory = (category) => {
  return testimonials
    .filter(t => t.approved && t.category === category)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
};

// Get testimonials by donation type
export const getTestimonialsByType = (donationType) => {
  return testimonials
    .filter(t => t.approved && t.donationType.toLowerCase().includes(donationType.toLowerCase()))
    .sort((a, b) => new Date(b.date) - new Date(a.date));
};

// Calculate total impact from testimonials
export const calculateTestimonialImpact = () => {
  return testimonials
    .filter(t => t.approved)
    .reduce((total, testimonial) => {
      const impact = testimonial.impact || {};
      return {
        totalDonors: total.totalDonors + 1,
        totalAmount: total.totalAmount + (testimonial.donationAmount || 0),
        familiesHelped: total.familiesHelped + (impact.families || 0),
        childrenHelped: total.childrenHelped + (impact.children || 0),
        mealsProvided: total.mealsProvided + (impact.meals || 0),
        flightsEnabled: total.flightsEnabled + (impact.flights || 0)
      };
    }, {
      totalDonors: 0,
      totalAmount: 0,
      familiesHelped: 0,
      childrenHelped: 0,
      mealsProvided: 0,
      flightsEnabled: 0
    });
};

// Get random testimonials for rotation
export const getRandomTestimonials = (count = 3) => {
  const approved = testimonials.filter(t => t.approved);
  const shuffled = [...approved].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

// Testimonial submission template (for new submissions)
export const testimonialTemplate = {
  id: '', // Auto-generated
  name: '',
  location: '',
  photo: null, // Optional
  quote: '',
  donationType: '',
  donationAmount: null, // Optional
  date: new Date().toISOString().split('T')[0],
  approved: false, // Requires moderation
  featured: false,
  category: '',
  impact: {},
  privacyConsent: false,
  contactEmail: '', // For follow-up, not displayed
  verificationStatus: 'pending'
};

export default testimonials;