export interface CompanyInternship {
  id: string;
  companyName: string;
  companyType: 'MNC' | 'Startup' | 'Government' | 'PSU';
  title: string;
  description: string;
  skills: string;
  location: string;
  qualificationRequired: string;
  slots: number;
  filledSlots: number;
  stipend: string;
  duration: string;
  sector: string;
  minPercentage: number;
}

export const sampleMNCInternships: CompanyInternship[] = [
  {
    id: "MNC_001",
    companyName: "Tata Consultancy Services",
    companyType: "MNC",
    title: "Software Development Intern",
    description: "Work on enterprise software solutions using cutting-edge technologies",
    skills: "Java, Python, Spring Boot, MySQL, Problem Solving, Communication",
    location: "Bangalore",
    qualificationRequired: "graduate",
    slots: 25,
    filledSlots: 0,
    stipend: "₹25,000/month",
    duration: "6 months",
    sector: "IT Services",
    minPercentage: 70
  },
  {
    id: "MNC_002", 
    companyName: "Infosys Limited",
    companyType: "MNC",
    title: "Data Analytics Intern",
    description: "Analyze business data and create insights using modern analytics tools",
    skills: "Python, R, SQL, Tableau, Excel, Data Analysis, Statistics",
    location: "Hyderabad",
    qualificationRequired: "graduate",
    slots: 20,
    filledSlots: 0,
    stipend: "₹23,000/month",
    duration: "6 months",
    sector: "IT Services",
    minPercentage: 75
  },
  {
    id: "MNC_003",
    companyName: "Wipro Technologies",
    companyType: "MNC",
    title: "Cybersecurity Intern",
    description: "Learn and implement cybersecurity measures for enterprise systems",
    skills: "Network Security, Ethical Hacking, Linux, Python, Risk Assessment",
    location: "Pune",
    qualificationRequired: "graduate", 
    slots: 15,
    filledSlots: 0,
    stipend: "₹22,000/month",
    duration: "6 months",
    sector: "IT Services",
    minPercentage: 72
  },
  {
    id: "MNC_004",
    companyName: "HCL Technologies",
    companyType: "MNC",
    title: "Cloud Computing Intern",
    description: "Work on cloud migration and infrastructure management projects",
    skills: "AWS, Azure, Docker, Kubernetes, Linux, DevOps, Python",
    location: "Noida",
    qualificationRequired: "graduate",
    slots: 18,
    filledSlots: 0,
    stipend: "₹24,000/month",
    duration: "6 months", 
    sector: "IT Services",
    minPercentage: 73
  },
  {
    id: "MNC_005",
    companyName: "Accenture India",
    companyType: "MNC", 
    title: "Digital Marketing Intern",
    description: "Create and manage digital marketing campaigns for global clients",
    skills: "Digital Marketing, SEO, SEM, Social Media, Analytics, Content Writing",
    location: "Mumbai",
    qualificationRequired: "graduate",
    slots: 12,
    filledSlots: 0,
    stipend: "₹20,000/month",
    duration: "6 months",
    sector: "Consulting",
    minPercentage: 68
  },
  {
    id: "MNC_006",
    companyName: "IBM India",
    companyType: "MNC",
    title: "AI/ML Research Intern", 
    description: "Research and develop AI/ML solutions for business problems",
    skills: "Python, Machine Learning, TensorFlow, PyTorch, Data Science, Statistics",
    location: "Bangalore",
    qualificationRequired: "postgraduate",
    slots: 10,
    filledSlots: 0,
    stipend: "₹28,000/month",
    duration: "6 months",
    sector: "Technology Research",
    minPercentage: 80
  },
  {
    id: "MNC_007",
    companyName: "Microsoft India",
    companyType: "MNC",
    title: "Product Management Intern",
    description: "Assist in product strategy and roadmap planning for Azure services",
    skills: "Product Management, Market Research, Analytics, Communication, Leadership",
    location: "Hyderabad", 
    qualificationRequired: "postgraduate",
    slots: 8,
    filledSlots: 0,
    stipend: "₹35,000/month",
    duration: "6 months",
    sector: "Technology",
    minPercentage: 85
  },
  {
    id: "MNC_008",
    companyName: "Amazon India",
    companyType: "MNC",
    title: "Operations Management Intern",
    description: "Optimize supply chain and logistics operations",
    skills: "Operations Management, Supply Chain, Excel, Data Analysis, Problem Solving",
    location: "Delhi",
    qualificationRequired: "graduate",
    slots: 15,
    filledSlots: 0,
    stipend: "₹26,000/month",
    duration: "6 months",
    sector: "E-commerce",
    minPercentage: 75
  },
  {
    id: "MNC_009",
    companyName: "Google India",
    companyType: "MNC",
    title: "UX Design Intern",
    description: "Design user experiences for Google products and services",
    skills: "UI/UX Design, Figma, Adobe Creative Suite, User Research, Prototyping",
    location: "Bangalore",
    qualificationRequired: "graduate",
    slots: 6,
    filledSlots: 0,
    stipend: "₹32,000/month",
    duration: "6 months",
    sector: "Technology",
    minPercentage: 78
  },
  {
    id: "MNC_010",
    companyName: "Cognizant Technology Solutions",
    companyType: "MNC",
    title: "Business Analyst Intern",
    description: "Analyze business processes and recommend improvements",
    skills: "Business Analysis, Excel, SQL, Process Mapping, Communication, Analytics",
    location: "Chennai",
    qualificationRequired: "graduate",
    slots: 20,
    filledSlots: 0,
    stipend: "₹21,000/month",
    duration: "6 months",
    sector: "IT Services",
    minPercentage: 70
  },
  {
    id: "MNC_011",
    companyName: "Deloitte India",
    companyType: "MNC",
    title: "Financial Advisory Intern",
    description: "Support financial advisory services for corporate clients",
    skills: "Financial Analysis, Excel, PowerPoint, Accounting, Research, Communication",
    location: "Mumbai",
    qualificationRequired: "graduate",
    slots: 12,
    filledSlots: 0,
    stipend: "₹24,000/month",
    duration: "6 months",
    sector: "Financial Services",
    minPercentage: 75
  },
  {
    id: "MNC_012",
    companyName: "PwC India",
    companyType: "MNC",
    title: "Tax Consulting Intern",
    description: "Assist in tax advisory and compliance services",
    skills: "Taxation, Accounting, Excel, Legal Research, Communication, Attention to Detail",
    location: "Delhi",
    qualificationRequired: "graduate",
    slots: 10,
    filledSlots: 0,
    stipend: "₹22,000/month",
    duration: "6 months",
    sector: "Professional Services",
    minPercentage: 72
  },
  {
    id: "MNC_013",
    companyName: "EY India",
    companyType: "MNC",
    title: "Audit & Assurance Intern",
    description: "Support audit processes for large corporate clients",
    skills: "Auditing, Accounting, Excel, Risk Assessment, Communication, Analytics",
    location: "Pune",
    qualificationRequired: "graduate",
    slots: 14,
    filledSlots: 0,
    stipend: "₹21,000/month",
    duration: "6 months",
    sector: "Professional Services",
    minPercentage: 70
  },
  {
    id: "MNC_014",
    companyName: "KPMG India",
    companyType: "MNC",
    title: "Risk Advisory Intern",
    description: "Analyze business risks and develop mitigation strategies",
    skills: "Risk Management, Analytics, Excel, Research, Communication, Problem Solving",
    location: "Bangalore",
    qualificationRequired: "graduate",
    slots: 8,
    filledSlots: 0,
    stipend: "₹23,000/month",
    duration: "6 months",
    sector: "Professional Services",
    minPercentage: 73
  },
  {
    id: "MNC_015",
    companyName: "Capgemini India",
    companyType: "MNC",
    title: "Digital Transformation Intern",
    description: "Support digital transformation initiatives for clients",
    skills: "Digital Strategy, Process Improvement, Analytics, Communication, Project Management",
    location: "Mumbai",
    qualificationRequired: "graduate",
    slots: 16,
    filledSlots: 0,
    stipend: "₹22,000/month",
    duration: "6 months",
    sector: "Consulting",
    minPercentage: 71
  },
  {
    id: "MNC_016",
    companyName: "Tech Mahindra",
    companyType: "MNC",
    title: "Telecom Solutions Intern",
    description: "Develop telecom and networking solutions",
    skills: "Networking, Telecommunications, Java, Python, Problem Solving, Communication",
    location: "Hyderabad",
    qualificationRequired: "graduate",
    slots: 18,
    filledSlots: 0,
    stipend: "₹20,000/month",
    duration: "6 months",
    sector: "Telecommunications",
    minPercentage: 68
  },
  {
    id: "MNC_017",
    companyName: "L&T Infotech",
    companyType: "MNC",
    title: "Infrastructure Solutions Intern",
    description: "Work on IT infrastructure and automation projects",
    skills: "Infrastructure Management, Automation, Linux, Python, Networking, Problem Solving",
    location: "Pune",
    qualificationRequired: "graduate",
    slots: 12,
    filledSlots: 0,
    stipend: "₹21,000/month",
    duration: "6 months",
    sector: "IT Services",
    minPercentage: 69
  },
  {
    id: "MNC_018",
    companyName: "Mphasis Limited",
    companyType: "MNC",
    title: "Application Development Intern",
    description: "Develop and maintain enterprise applications",
    skills: "Java, .NET, JavaScript, SQL, Agile, Problem Solving, Communication",
    location: "Bangalore",
    qualificationRequired: "graduate",
    slots: 22,
    filledSlots: 0,
    stipend: "₹19,000/month",
    duration: "6 months",
    sector: "IT Services",
    minPercentage: 67
  },
  {
    id: "MNC_019",
    companyName: "Mindtree Limited",
    companyType: "MNC",
    title: "Quality Assurance Intern",
    description: "Test software applications and ensure quality standards",
    skills: "Software Testing, Selenium, Java, Manual Testing, Automation, Attention to Detail",
    location: "Chennai",
    qualificationRequired: "graduate",
    slots: 16,
    filledSlots: 0,
    stipend: "₹18,000/month",
    duration: "6 months",
    sector: "IT Services",
    minPercentage: 65
  },
  {
    id: "MNC_020",
    companyName: "Oracle India",
    companyType: "MNC",
    title: "Database Solutions Intern",
    description: "Work on database management and optimization projects",
    skills: "Oracle Database, SQL, PL/SQL, Database Administration, Performance Tuning, Problem Solving",
    location: "Hyderabad",
    qualificationRequired: "graduate",
    slots: 10,
    filledSlots: 0,
    stipend: "₹25,000/month",
    duration: "6 months",
    sector: "Technology",
    minPercentage: 74
  }
];

export const getAllInternships = () => sampleMNCInternships;

export const getInternshipsBySkills = (skills: string[]) => {
  const lowerSkills = skills.map(s => s.toLowerCase());
  return sampleMNCInternships.filter(internship => {
    const requiredSkills = internship.skills.toLowerCase().split(',').map(s => s.trim());
    return requiredSkills.some(reqSkill => 
      lowerSkills.some(candSkill => 
        candSkill.includes(reqSkill) || reqSkill.includes(candSkill)
      )
    );
  });
};

export const getInternshipsByLocation = (location: string) => {
  return sampleMNCInternships.filter(internship => 
    internship.location.toLowerCase().includes(location.toLowerCase())
  );
};

export const getInternshipsBySector = (sector: string) => {
  return sampleMNCInternships.filter(internship => 
    internship.sector.toLowerCase().includes(sector.toLowerCase())
  );
};