const EXPERIENCE_BASE_YEAR = 2026;

export function getYearsExperience(baseYears: number): number {
  const currentYear = new Date().getFullYear();
  return Math.max(baseYears, baseYears + (currentYear - EXPERIENCE_BASE_YEAR));
}

export type LeaderProfile = {
  id: string;
  slug: string;
  name: string;
  designation: string;
  shortBio: string;
  fullBio: string[];
  profileImage: string;
  linkedinUrl?: string;
  twitterUrl?: string;
  achievements?: string[];
  expertise?: string[];
  baseYearsExperience?: number;
  yearsExperience?: number;
  quote?: string;
  philosophy?: string;
  milestones?: string[];
  group: "leadership" | "advisory" | "collaborator" | "founder";
  photoWidth?: string;
  photoAspect?: string;
  photoObjectPosition?: string;
 };

export const leadershipProfiles: LeaderProfile[] = [
  {
    id: "senthil-ranganathan",
    slug: "senthil-ranganathan",
    name: "Senthil Ranganathan",
    designation: "Founder & CEO",
    shortBio:
      "Senthil Ranganathan is the CEO and Founder of Athena Technology Solutions and a seasoned manufacturing technology leader with extensive experience driving digital transformation initiatives across global manufacturing organizations. Prior to founding Athena, Senthil worked with leading manufacturing companies including Seagate Technology and Solyndra, where he gained deep exposure to large-scale manufacturing operations, engineering processes, and enterprise manufacturing systems.",
    fullBio: [
      "Senthil Ranganathan is the CEO and Founder of Athena Technology Solutions and a seasoned manufacturing technology leader with extensive experience driving digital transformation initiatives across global manufacturing organizations. Prior to founding Athena, Senthil worked with leading manufacturing companies including Seagate Technology and Solyndra, where he gained deep exposure to large-scale manufacturing operations, engineering processes, and enterprise manufacturing systems.",
      "He founded Athena Technology Solutions in 2011 and brings over 25 years of experience across semiconductor, solar, medical device, and electronics manufacturing systems, leading Athena's global strategy, European Union expansion in Maia, Porto, and the Critical Manufacturing Premier Partnership.",
    ],
    profileImage: "/assets/images/Senthil.webp",
    linkedinUrl: "https://www.linkedin.com/in/senthil-ranganathan-6168406/",
    baseYearsExperience: 25,
    yearsExperience: getYearsExperience(25),
    group: "founder",
    photoWidth: "360px",
    photoAspect: "583 / 700",
    photoObjectPosition: "center 12%",
  },
  {
    id: "sachi-javli",
    slug: "sachi-javli",
    name: "Sachi Javli",
    designation: "Managing Director & Global Delivery",
    shortBio:
      "Sachi Javli is a seasoned IT Services & cybersecurity leader and Managing Director at Athena Technology Solutions, with 30+ years of IT and security leadership experience across leading organizations including TCS, NIIT, Infosys, Accenture, PwC, and Standard Chartered. He previously served as SVP & Head of Application Security Services at Standard Chartered GBS India and Director, Cyber Security Advisory at PwC India and held key strategic roles such as Head of Security CoE at Infosys and creator of Accenture’s Application Security Liquid Studio. Currently manages Athena India Delivery and Operations.",
    fullBio: [
      "Sachi Javli is a seasoned IT Services & cybersecurity leader and Managing Director at Athena Technology Solutions, with 30+ years of IT and security leadership experience across leading organizations including TCS, NIIT, Infosys, Accenture, PwC, and Standard Chartered. He previously served as SVP & Head of Application Security Services at Standard Chartered GBS India and Director, Cyber Security Advisory at PwC India and held key strategic roles such as Head of Security CoE at Infosys and creator of Accenture’s Application Security Liquid Studio. Currently manages Athena India Delivery and Operations.",
      "He oversees global delivery excellence, ISO 9001 quality governance, and enterprise program execution across Athena's US, European (Porto, Portugal), and Critical Manufacturing MES Center of Excellence.",
      "With a strong foundation in mechanical engineering, energy engineering, and enterprise application security, Sachi guides Athena's global teams in delivering resilient, compliant, and scalable smart factory and MES transformation programs.",
    ],
    profileImage: "/assets/images/Sachii.webp",
    linkedinUrl: "https://www.linkedin.com/in/sachi-javli-b6b01523/",
    baseYearsExperience: 30,
    yearsExperience: getYearsExperience(30),
    group: "leadership",
    photoWidth: "265px",
    photoAspect: "583 / 700",
  },
  {
    id: "roberto-ribeiro",
    slug: "roberto-ribeiro",
    name: "Roberto Ribeiro",
    designation: "Head of Critical Manufacturing COE & European Operations",
    shortBio:
      "Roberto Ribeiro leads Athena Technology Solutions’ Critical Manufacturing Center of Excellence and European operations. Based in Porto, Portugal, he drives the development and expansion of the company’s manufacturing systems and delivery capabilities.",
    fullBio: [
      "Roberto Ribeiro leads Athena Technology Solutions’ Critical Manufacturing Center of Excellence and European operations. Based in Porto, Portugal, he drives the development and expansion of the company’s manufacturing systems and delivery capabilities.",
      "With extensive experience in Critical Manufacturing MES, solution architecture, industrial IoT, and digital manufacturing transformation across diverse European manufacturing sectors, Roberto combines deep technical expertise with strategic and operational leadership.",
      "At Athena, his focus is on shaping operational strategy, building high-performing teams, developing technical capabilities, and establishing scalable delivery models that drive operational and delivery excellence. He is committed to fostering innovation through artificial intelligence, intelligent automation, and engineering best practices, supporting Athena’s sustainable growth and long-term strategic ambitions.",
    ],
    profileImage: "/assets/images/roberto-ribeiro.jpg",
    linkedinUrl: "https://www.linkedin.com/in/roberto-garcia-ribeiro/",
    group: "leadership",
    photoWidth: "280px",
    photoAspect: "1086 / 1448",
    photoObjectPosition: "center 18%",
  },
  {
    id: "tiago-soares",
    slug: "tiago-soares",
    name: "Tiago Soares",
    designation: "European Operations & MES Delivery Leader",
    shortBio:
      "Tiago Soares is part of Athena Technology Solutions’ European leadership team in Porto, Portugal, driving Critical Manufacturing MES delivery, smart factory initiatives, and customer transformation programs across Europe.",
    fullBio: [
      "Tiago Soares is part of Athena Technology Solutions’ European leadership team in Porto, Portugal, driving Critical Manufacturing MES delivery, smart factory initiatives, and customer transformation programs across Europe.",
      "Working closely with European manufacturers and Athena’s global Center of Excellence, Tiago focuses on operational execution, MES implementation excellence, and building scalable connected manufacturing solutions.",
      "His leadership supports Athena’s expanding European hub in Moreira, Maia (Porto), helping semiconductor, medical device, electronics, and industrial manufacturers modernize shop-floor operations.",
    ],
    profileImage: "/assets/images/tiago-soares.webp",
    linkedinUrl: "https://www.linkedin.com/in/tiago-daniel-da-silva-soares-1a698480/",
    group: "leadership",
    photoWidth: "280px",
    photoAspect: "4 / 5",
    photoObjectPosition: "center top",
  },
  {
    id: "jothi-periasamy",
    slug: "jothi-periasamy",
    name: "Jothi Periasamy",
    designation: "Chief Agentic AI Architect",
    shortBio:
      "Jothi Periasamy is Chief Agentic AI Architect for the State of California and creator of the AAMVA-awarded California DMV Personalized License Plate machine learning algorithm. He leads Agentic AI deployments across the California DMV, Caltrans, EDD, and other state agencies, is the founder of the multi-agent orchestration platform LLM at Scale.AI, and has trained over 300,000 professionals worldwide.",
    fullBio: [
      "Jothi Periasamy is Chief Agentic AI Architect for the State of California and creator of the AAMVA-awarded California DMV Personalized License Plate machine learning algorithm. He leads Agentic AI deployments across the California DMV, Caltrans, EDD, and other state agencies, is the founder of the multi-agent orchestration platform LLM at Scale.AI, and has trained over 300,000 professionals worldwide.",
      "He has advised the Prime Minister's Offices of Dubai and Malaysia on adopting AI in public services, facilitated AI for Executives at the Massachusetts Institute of Technology (MIT), and taught data science at UC Davis. He designed and delivered the nation's first after-school Agentic AI program for middle and high school students with SMUD and the City of Rancho Cordova.",
      "A published author and global speaker, Jothi holds a Master's in Data Science from Harvard University.",
    ],
    profileImage: "/assets/images/Jothi.webp",
        linkedinUrl: "https://www.linkedin.com/in/jothiperiasamy/",
    group: "collaborator",
    photoWidth: "310px",
    photoAspect: "2756 / 3543",
    photoObjectPosition: "center 8%",
  },
 
  {
    id: "maryanne-steidinger",
    slug: "maryanne-steidinger",
    name: "Maryanne Steidinger",
    designation: "Advisor",
    shortBio:
      "Advises on partner strategy, go-to-market positioning, alliances, and operational software ecosystems.",
    fullBio: [
      "Maryanne Steidinger is a member of Athena's Advisory Board, where she concentrates on partner strategy, go-to-market planning, strategic alliances, marketing, and positioning.",
      `Maryanne has a strong background in operational software and industrial controls, with more than ${getYearsExperience(35)} years in marketing and partner management.`,
      "Her experience includes leadership roles and ecosystem work with leading industrial automation and software companies, giving Athena valuable perspective on industrial technology partnerships and market alignment.",
    ],
    profileImage: "/assets/images/maryy.webp",
    achievements: [
      `${getYearsExperience(35)}+ years across operational software and industrial controls`,
      "Built partner and alliance strategies with major industrial technology companies",
      "Advises Athena on positioning, ecosystem strategy, and go-to-market execution",
    ],
    expertise: ["Partner strategy", "Strategic alliances", "Industrial software", "Go-to-market"],
    baseYearsExperience: 35,
    yearsExperience: getYearsExperience(35),
    philosophy:
      "Maryanne brings a market-aware advisory style that connects strong positioning with meaningful partner ecosystems.",
    milestones: [
      "Led marketing and partner management initiatives across industrial software",
      "Extensive leadership experience across industrial automation and software ecosystems",
      "Joined Athena's Advisory Board to guide growth and alliance strategy",
    ],
    group: "advisory",
    photoWidth: "310px",
    photoAspect: "827 / 1162",
    photoObjectPosition: "center 18%",
  },
  {
    id: "ed-mathias",
    slug: "ed-mathias",
    name: "Ed Mathias",
    designation: "Advisor",
    shortBio:
      "Guides strategic initiatives with deep manufacturing operations, systems integration, and lean execution insight.",
    fullBio: [
      "Ed Mathias is an Advisor at Athena Technology Solutions, bringing decades of leadership experience in manufacturing operations and systems integration.",
      "Since joining Athena in 2017, Ed has played a key role in guiding strategic initiatives and ensuring operational alignment with customer expectations.",
      "With a strong focus on lean principles and data-driven decision-making, Ed helps Athena maintain transparency and efficiency across delivery processes.",
    ],
    profileImage: "/assets/images/ED.webp",
    achievements: [
      "Joined Athena as an Advisor in 2017",
      "Guided strategic initiatives and operational alignment",
      "Supported lean, transparent, data-driven delivery practices",
    ],
    expertise: ["Manufacturing operations", "Systems integration", "Lean principles", "Operational strategy"],
    baseYearsExperience: 30,
    yearsExperience: getYearsExperience(30),
    philosophy:
      "Ed's advisory approach emphasizes operational clarity, lean execution, and decisions grounded in evidence.",
    milestones: [
      "Built decades of manufacturing operations and systems integration leadership",
      "Joined Athena's advisory team in 2017",
      "Helped align strategic initiatives with customer delivery expectations",
    ],
    group: "advisory",
    photoWidth: "310px",
    photoAspect: "827 / 1162",
    photoObjectPosition: "center 12%",
  },
];

export const founderProfile = leadershipProfiles.find(
  (leader) => leader.group === "founder",
)!;

export const leadershipTeam = leadershipProfiles.filter(
  (leader) => leader.group === "leadership",
);

export const advisoryBoard = leadershipProfiles.filter(
  (leader) => leader.group === "advisory",
);

export const strategicCollaborators = leadershipProfiles.filter(
  (leader) => leader.group === "collaborator",
);

export function getLeaderBySlug(slug: string) {
  return leadershipProfiles.find((leader) => leader.slug === slug);
}

export function getAdjacentLeaders(slug: string) {
  const currentLeader = getLeaderBySlug(slug);

  if (!currentLeader) {
    return { previous: undefined, next: undefined };
  }

  const groupProfiles = leadershipProfiles.filter(
    (leader) => leader.group === currentLeader.group,
  );
  const currentIndex = groupProfiles.findIndex((leader) => leader.slug === slug);

  if (currentIndex === -1 || groupProfiles.length < 2) {
    return { previous: undefined, next: undefined };
  }

  return {
    previous:
      currentIndex > 0 ? groupProfiles[currentIndex - 1] : groupProfiles.at(-1),
    next:
      currentIndex < groupProfiles.length - 1
        ? groupProfiles[currentIndex + 1]
        : groupProfiles[0],
  };
}
