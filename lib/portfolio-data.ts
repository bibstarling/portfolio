// Portfolio data for Bianca Starling
// Simplified version without resume builder functions

export type PortfolioExperience = {
  period: string;
  title: string;
  subtitle?: string;
  company: string;
  location: string;
  description: string;
  skills: string[];
  highlights: string[];
};

export type PortfolioProject = {
  id: string;
  title: string;
  company: string;
  cardTeaser: string;
  outcome: string;
  tags: string[];
  details: {
    heading?: string;
    paragraphs?: string[];
    list?: string[];
  }[];
};

export type ArticleOrTalk = {
  title: string;
  type: string;
  organization: string;
  url: string;
  date: string;
};

export const portfolioData = {
  fullName: 'Bianca Starling',
  title: 'Lead Product Manager',
  tagline: 'Strategic Builder | 0-to-1 PM | AI Pioneer',
  email: 'bibstarling@gmail.com',
  location: 'Brasília, Brazil',
  linkedinUrl: 'https://linkedin.com/in/biancastarling',
  websiteUrl: 'https://www.biancastarling.com',
  
  // PM Positioning - Key differentiators
  performanceLevel: 'Exceeding High Expectations',
  pmArchetype: 'Strategic High-Agency Builder',
  superpowers: [
    'Resilient through organizational change (adapts quickly and maintains momentum)',
    'Takes on multiple complex initiatives simultaneously with massive ambiguity',
    'Proactively anticipates needs and moves fast when priorities shift',
    'Ships fast with limited resources through creative problem-solving',
    'AI pioneer with shipped products (ChatGPT App, semantic search)',
    'Cross-functional force multiplier (supports teams beyond core role)',
    'Strategic thinker ready to champion product vision and influence roadmap',
  ],
  
  // Awards (peer-validated excellence)
  awards: [
    {
      title: 'Agility Award',
      quarter: 'Q1 2025',
      description: 'Awarded for finding creative ways to ship when resources are tight, keeping multiple complex projects moving through organizational shifts.',
      keyTraits: ['Resilience', 'Behemoth Projects', 'Creative Solutions', 'Resource Optimization'],
    },
    {
      title: 'Curiosity Award',
      quarter: 'Q2 2024',
      description: 'Awarded for bringing AI innovation to product development, building practical solutions that drive real efficiency gains.',
      keyTraits: ['AI Innovation', 'Practical Solutions', 'Efficiency'],
    },
    {
      title: 'Voxy Impressive Performance Award',
      quarter: 'Jan 2023',
      description: 'Global recognition for exceptional impact.',
      keyTraits: ['Exceptional Impact', 'Global Recognition'],
    },
  ],
  
  experiences: [
    {
      period: 'Mar 2024 : Present',
      title: 'Lead Product Manager',
      subtitle: 'Senior Product Manager → Lead Product Manager (Nov 2025)',
      company: 'Skillshare',
      location: 'New York, USA (Remote)',
      description: 'Promoted to Lead PM in Nov 2025. Driving company-wide AI strategy and designing multi-agent systems to connect platform data with external AI tools. Delivered 25% increase in daily engagement through personalized content discovery. Led marketplace expansion with new monetization models and creator products. Architected headless CMS infrastructure for scalable content management.',
      skills: ['AI Strategy', 'MCP', 'Community Growth', 'Marketplace', 'CMS', 'Team Leadership'],
      highlights: ['🏆 Agility Award Q1 2025 - Resourcefulness and creative problem-solving', '🔬 Curiosity Award Q2 2024 - AI innovation'],
    },
    {
      period: 'Mar 2022 : Mar 2024',
      title: 'Senior Product Manager',
      company: 'Voxy',
      location: 'New York, USA (Remote)',
      description: 'Led full rebuild of publishing platform, enabling multilingual course authoring. Introduced structured user-testing practices and continuous discovery cycles. Directed unified design system creation, cutting design-to-development time. Oversaw platform integration following acquisition.',
      skills: ['Publishing Platform', 'Design Systems', 'Continuous Discovery', 'Integration'],
      highlights: ['Impressive Performance Award Jan 2023'],
    },
    {
      period: 'May 2020 - Mar 2022',
      title: 'EdTech Product Manager',
      company: 'SENAI National Department',
      location: 'Brasília, Brazil',
      description: 'Led nationwide digital transformation initiative across 500+ schools, securing multimillion-dollar funding. Built ML-based course recommendation platform with Google and Atos. Created centralized learning resources repository and AR-based industrial machinery app.',
      skills: ['Digital Transformation', 'ML/AI', 'AR', 'Government'],
      highlights: ['Google Summit Speaker 2021'],
    },
    {
      period: 'Apr 2018 - May 2020',
      title: 'Product Manager',
      company: 'Unyleya Educacional',
      location: 'Brasília, Brazil',
      description: 'Designed custom CMS reducing course publishing from 1 week to 31 minutes, driving 200% revenue increase. Led development of streaming-inspired student platform and native mobile apps.',
      skills: ['CMS', 'Mobile Apps', 'Revenue Growth', 'UX'],
      highlights: [],
    },
  ],

  projects: [] as PortfolioProject[],

  skills: {
    strategy: ['AI Strategy & Vision', '0-to-1 Product Development', 'Platform Strategy', 'Post-Acquisition Integration', 'Marketplace Growth', 'Product Roadmapping'],
    discovery: ['Continuous Discovery Habits', 'Qualitative Research Systems', 'User Research & Testing', 'Opportunity Framing', 'Multi-Source Insight Synthesis', 'Problem Framing'],
    technical: ['Semantic Search & Vector Retrieval', 'Multi-Agent Systems (MCP)', 'LLM Integrations', 'Information Architecture & Taxonomy', 'CMS & Publishing Platforms', 'Recommendation Systems', 'API Design'],
    tools: ['Dovetail', 'Productboard', 'Pendo', 'Mixpanel', 'Maze', 'Algolia', 'Builder.io', 'Figma', 'Jira', 'Tableau'],
  },

  education: [
    {
      degree: 'Bachelor in Product Design & Graphic Design',
      institution: 'University of Brasília',
      year: '2011',
    },
    {
      degree: 'Mechatronics Engineering (Coursework)',
      institution: 'University of Brasília',
      year: '2004-2006',
      description: 'Programming, algorithms, and systems design coursework providing technical foundation for product-engineering collaboration',
    },
  ],

  certifications: [
    {
      name: 'Product-led Certification',
      issuer: 'Pendo & Mind the Product',
    },
    {
      name: 'Identifying Hidden Assumptions',
      issuer: 'Product Talk Academy',
    },
    {
      name: 'Educational Product Manager',
      issuer: 'Future Education',
    },
    {
      name: 'Strategic Digital Transformation',
      issuer: 'TDS Company',
    },
  ],

  achievements: [
    'AI Strategy & Product Innovation: Shaping Skillshare\'s company-wide AI strategy and overseeing the design of a multi-agent Model Context Protocol (MCP) to connect platform data with external AI tools, laying the groundwork for intelligent discovery and user support experiences.',
    'Community Growth & Engagement: Delivered a 25% increase in daily engagement through the launch of the Creative Feed and Follow Suggestions, scaling community participation and retention.',
    'Continuous Discovery & Insights: Established the Continuous Discovery Habits framework and used AI to accelerate qualitative data analysis, cutting the discovery-to-decision cycle by 50%.',
    'Marketplace Expansion: Launched Digital Products and the Creator Hub, expanding creator monetization through digital goods, 1-1 sessions, and cohort-based learning.',
    'Data-Driven Leadership: Built a culture of data-informed decision-making and experimentation across product squads, improving delivery velocity and user satisfaction.',
    'EdTech Transformation Impact: Previously led SENAI\'s national digital transformation program, modernizing learning infrastructure and securing multimillion-dollar funding for innovation.',
  ],

  articlesAndTalks: [
    {
      title: 'Closing the Gap Between Qualitative and Quantitative Insights with AI',
      type: 'Keynote',
      organization: 'Product Insights Summit',
      url: 'https://virtual.productledalliance.com/location/insights/speaker/biancastarling',
      date: 'Oct 2025',
    },
    {
      title: 'Interview about Continuous Discovery',
      type: 'Article',
      organization: 'Product Talk',
      url: 'https://www.producttalk.org/2023/06/one-product-managers-quest-to-adopt-cdh/',
      date: '2023',
    },
    {
      title: 'Government and Education Summit Speaker',
      type: 'Talk',
      organization: 'Google Cloud',
      url: 'https://cloudonair.withgoogle.com/events/cloud-govt-edu-summit-brazil',
      date: '2021',
    },
    {
      title: 'How to develop new digital businesses using the Lean Startup framework',
      type: 'Workshop',
      organization: 'Menos 30 Fest',
      url: 'https://www.youtube.com/watch?v=B80YC6j_Wzs',
      date: '2021',
    },
  ],
};
