export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Work',
    href: '#work',
  },
  {
    id: 4,
    name: 'Contact',
    href: '#contact',
  },
];

export const clientReviews = [
  {
    id: 1,
    name: 'Emily Johnson',
    position: 'Marketing Director at GreenLeaf',
    img: 'assets/review1.png',
    review:
      'Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.',
  },
  {
    id: 2,
    name: 'Mark Rogers',
    position: 'Founder of TechGear Shop',
    img: 'assets/review2.png',
    review:
      'Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional! Fantastic work.',
  },
  {
    id: 3,
    name: 'John Dohsas',
    position: 'Project Manager at UrbanTech ',
    img: 'assets/review3.png',
    review:
      'I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.',
  },
  {
    id: 4,
    name: 'Ether Smith',
    position: 'CEO of BrightStar Enterprises',
    img: 'assets/review4.png',
    review:
      'Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.',
  },
];

export const myProjects = [
  {
    title: 'AI Video Generator Full Stack SaaS',
    desc: 'A scalable AI SaaS platform that automates video generation workflows using Next.js Server Actions. It optimizes server-side data fetching and reduces database latency by 30%.',
    subdesc:
      'Built with Next.js 14, PostgreSQL (Neon), Clerk for Auth, and Prisma ORM. Achieved a 95+ Lighthouse Performance Score with 100% mobile responsiveness.',
    href: 'https://ai-video-generator-gules.vercel.app/',
    texture: '/textures/project/project1.mp4',
    logo: '/assets/project-logo1.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [
      { id: 1, name: 'Next.js 14', path: '/assets/nextjs.svg' },
      { id: 2, name: 'PostgreSQL', path: '/assets/postgresql.svg' },
      { id: 3, name: 'Prisma', path: '/assets/prisma.svg' },
      { id: 4, name: 'Tailwind CSS', path: '/assets/tailwindcss.png' },
      { id: 5, name: 'Framer Motion', path: '/assets/framer.png' },
    ],
  },
  {
    title: 'Fake News Detection Engine',
    desc: 'An intelligent MERN platform achieving 90%+ accuracy in detecting news authenticity. It delivers real-time predictions in under 1.5 seconds through optimized request-response cycles.',
    subdesc:
      'Leverages a Node.js/Express backend with ML model integration via RESTful APIs, featuring a dynamic React dashboard for visualizing confidence scores.',
    href: 'https://vernis.netlify.app/',
    texture: '/textures/project/project2.mp4',
    logo: '/assets/project-logo2.png',
    logoStyle: {
      backgroundColor: '#13202F',
      border: '0.2px solid #17293E',
      boxShadow: '0px 0px 60px 0px #2F6DB54D',
    },
    spotlight: '/assets/spotlight2.png',
    tags: [
      { id: 1, name: 'React.js', path: '/assets/react.svg' },
      { id: 2, name: 'MongoDB', path: '/assets/mongo.svg' },
      { id: 3, name: 'Node.js', path: '/assets/nodejs.svg' },
      { id: 4, name: 'Express.js', path: '/assets/Express.png' },
    ],
  },
  // {
  //   title: 'AI Smart Triage System',
  //   desc: 'An automated patient prioritization system developed for hackathons. It processes text and voice input to streamline hospital emergency workflows.',
  //   subdesc:
  //     'Engineered using FastAPI and SQLite, with advanced NLP models like BERT and Random Forest for high-integrity medical data classification.',
  //   href: 'https://shafqaportfolio.com', // Replace with your actual live demo link
  //   texture: '/textures/project/project3.mp4',
  //   logo: '/assets/project-logo3.png',
  //   logoStyle: {
  //     backgroundColor: '#60f5a1',
  //     background: 'linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)',
  //     border: '0.2px solid rgba(208, 213, 221, 1)',
  //     boxShadow: '0px 0px 60px 0px rgba(35, 131, 96, 0.3)',
  //   },
  //   spotlight: '/assets/spotlight3.png',
  //   tags: [
  //     { id: 1, name: 'FastAPI', path: '/assets/fastapi.svg' },
  //     { id: 2, name: 'Python', path: '/assets/python.svg' },
  //     { id: 3, name: 'Machine Learning', path: '/assets/ml.png' },
  //     { id: 4, name: 'SQLite', path: '/assets/sqlite.svg' },
  //   ],
  // },
  // {
  //   title: 'AXON - Job Portal Platform',
  //   desc: 'A comprehensive job portal integrating real-time listings via the Adzuna API. It provides a seamless interface for job seekers to browse and apply for roles.',
  //   subdesc:
  //     'Built using React and Tailwind CSS, featuring smooth UI transitions and efficient state management for high-traffic listing pages.',
  //   href: 'https://shafqaportfolio.com', // Replace with your actual live demo link
  //   texture: '/textures/project/project4.mp4',
  //   logo: '/assets/project-logo4.png',
  //   logoStyle: {
  //     backgroundColor: '#0E1F38',
  //     border: '0.2px solid #0E2D58',
  //     boxShadow: '0px 0px 60px 0px #2F67B64D',
  //   },
  //   spotlight: '/assets/spotlight4.png',
  //   tags: [
  //     { id: 1, name: 'React.js', path: '/assets/react.svg' },
  //     { id: 2, name: 'Tailwind CSS', path: '/assets/tailwindcss.png' },
  //     { id: 3, name: 'REST API', path: '/assets/api.png' },
  //   ],
  // },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
    ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'Framer',
    pos: 'Lead Web Developer',
    duration: '2022 - Present',
    title: "Framer serves as my go-to tool for creating interactive prototypes. I use it to bring designs to  life, allowing stakeholders to experience the user flow and interactions before development.",
    icon: '/assets/framer.svg',
    animation: 'victory',
  },
  {
    id: 2,
    name: 'Figma',
    pos: 'Web Developer',
    duration: '2020 - 2022',
    title: "Figma is my collaborative design platform of choice. I utilize it to work seamlessly with team members and clients, facilitating real-time feedback and design iterations. Its cloud-based.",
    icon: '/assets/figma.svg',
    animation: 'clapping',
  },
  {
    id: 3,
    name: 'Notion',
    pos: 'Junior Web Developer',
    duration: '2019 - 2020',
    title: "Notion helps me keep my projects organized. I use it for project management, task tracking, and as a central hub for documentation, ensuring that everything from design notes to.",
    icon: '/assets/notion.svg',
    animation: 'salute',
  },
];
