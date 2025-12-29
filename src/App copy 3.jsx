import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Download, Mail, Linkedin, ExternalLink, ChevronRight, 
  Code, Database, Shield, BarChart, Zap, Users, Award, Briefcase, 
  GraduationCap, FileText, Presentation, Calendar, MapPin, Building, 
  Layers, Cloud, Server, Cpu, TrendingUp, Globe, ShieldCheck,
  CheckCircle, ArrowUpRight, Clock, Target, Rocket, Sparkles,
  ChevronLeft, ChevronDown, Eye, Maximize2, Minimize2, Home,
  GitBranch, BookOpen, ArrowRight, Filter, Search
} from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [filter, setFilter] = useState('all');
  const [expandedCertifications, setExpandedCertifications] = useState(false);
  const [showLearnings, setShowLearnings] = useState(false);
  const [expandedSkill, setExpandedSkill] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Professional Color Scheme
  const colors = {
    primary: '#1e40af',
    secondary: '#0f766e',
    accent: '#7c3aed',
    success: '#059669',
    warning: '#d97706',
    error: '#dc2626',
    dark: '#1e293b',
    light: '#f8fafc',
    card: '#ffffff',
    border: '#e2e8f0',
    textPrimary: '#1e293b',
    textSecondary: '#475569'
  };

  // Calculate experience
  const calculateExperience = () => {
    const startYear = 2012;
    const currentYear = new Date().getFullYear();
    return currentYear - startYear;
  };

  // Learning Journey Data
  const learningJourney = {
    'masters': {
      whatILearned: "This academic immersion formalised my intuitive understanding of systems optimisation through rigorous mathematical and computational frameworks. I discovered that patterns across manufacturing, energy, and organisational systems could be modelled, predicted, and optimised through machine learning.",
      transitionInsight: "From practitioner to theorist back to practitioner—now with analytical frameworks to explain architectural intuitions.",
      skillsGained: ["Machine Learning", "Predictive Analytics", "Optimization Theory", "Research Methodology", "Data Science Frameworks"]
    },
    'current': {
      whatILearned: "Starting a digital solutions department from zero taught me to translate executive vision into executable architecture. Manufacturing transformation isn't technology deployment—it's organisational change management where technology enables new capabilities.",
      transitionInsight: "From corporate environments with established infrastructure to startup mentality within established company.",
      skillsGained: ["Digital Strategy", "Department Building", "Regulatory Compliance", "Industry 4.0 Architecture", "Executive Stakeholder Management"]
    },
    'dfp': {
      whatILearned: "COVID-19 became the ultimate test of resilience and digital transformation. Achieving 99.99894% cost reduction taught me that optimisation isn't about expensive enterprise solutions—it's about questioning assumptions and finding elegant simplicity.",
      transitionInsight: "From enterprise oil & gas to performing arts exposed me to completely different organisational culture, budget constraints, and stakeholder expectations.",
      skillsGained: ["Crisis Leadership", "Cloud Economics", "Digital Monetization", "Executive Communication", "Business Continuity"]
    },
    'pdt': {
      whatILearned: "Managing group-wide platforms serving 50,000+ users taught me that scale changes everything. I learned that enterprise architecture isn't about technical elegance—it's about creating systems that non-technical people can use intuitively.",
      transitionInsight: "From legal division's focused domain to enterprise-wide scope. I learned to think in systems rather than solutions.",
      skillsGained: ["Enterprise Scale", "User Adoption", "Change Management", "Platform Thinking", "Cross-functional Collaboration"]
    },
    'legal': {
      whatILearned: "This was my formation period where I learned the fundamentals of enterprise architecture, governance, and information management. Working in Group Legal taught me that information isn't neutral—it carries risk, obligations, and strategic implications.",
      transitionInsight: "From intern to executive-level technology capability lead in four years. I learned that career progression comes from solving increasingly complex problems.",
      skillsGained: ["Information Architecture", "Governance Design", "Risk Management", "Executive Stakeholder Management", "Legal Technology"]
    },
    'intern': {
      whatILearned: "This is where I discovered that technology could transform how organisations communicate and operate. Building interactive annual reports taught me that digital isn't just 'paper on screen'—it's fundamentally different medium enabling interactivity and user-directed exploration.",
      transitionInsight: "From academic theory to professional practice. I learned that real-world projects have constraints that don't exist in university.",
      skillsGained: ["Digital Communication", "Project Delivery", "Stakeholder Management", "Technical Translation", "Multimedia Development"]
    },
    'bachelor': {
      whatILearned: "This academic foundation provided the theoretical underpinnings for my technical career. The Graphics and Multimedia specialization taught me to think creatively about technology implementation.",
      transitionInsight: "Building the technical foundation that would support 13+ years of enterprise architecture and digital transformation.",
      skillsGained: ["Multimedia Development", "Interactive Design", "Programming Fundamentals", "Database Systems", "System Analysis"]
    },
    'foundation': {
      whatILearned: "This preparatory year established the mathematical and scientific foundation essential for technology leadership. The rigorous coursework in physics and advanced mathematics developed analytical thinking patterns.",
      transitionInsight: "Transitioning from secondary education to university-level technical education, establishing discipline and study habits.",
      skillsGained: ["Mathematical Reasoning", "Scientific Method", "Analytical Thinking", "Academic Rigor", "Foundation Sciences"]
    }
  };

  // Complete Timeline Data (Education + Experience)
  const combinedTimeline = [
    // 2024-2025: Education - MSc
    {
      id: 'masters',
      type: 'education',
      year: '2024-2025',
      title: 'Master of Science in Applied Computing',
      subtitle: 'Specialisation: Big Data Analytics',
      institution: 'Universiti Teknologi PETRONAS (UTP)',
      location: 'Perak, Malaysia',
      cgpa: '3.98/4.0',
      achievements: [
        'High Achiever Award Recipient - Graduate on Time',
        'Research on Cyber-Physical System Optimisation for Energy Systems',
        'Relevant Courses: Machine Learning Analytics, Real-time Analytics, Digital Analytics, IT Governance',
        'Dissertation: SMR Φ*: Cyber-Physical System Optimisation for Flexible Operation in Market Responsive Energy Systems'
      ],
      dissertationLink: 'https://gray-river-012fc1a00.3.azurestaticapps.net',
      color: colors.primary,
      icon: <GraduationCap className="w-5 h-5" />
    },
    // 2023-Present: Current Role
    {
      id: 'current',
      type: 'experience',
      year: '2023-Present',
      title: 'Assistant Manager to CEO, Digital Solutions',
      subtitle: 'Enterprise Architecture & Digital Transformation',
      company: 'Contraves Advanced Devices Sdn. Bhd. (Rheinmetall AG)',
      location: 'Cyberjaya, Selangor, Malaysia',
      achievements: [
        'Leading digital transformation from Industry 3.0 to 5.0',
        'Implemented Malaysia E-invoicing in SAP ECC 6.0 (1 month ahead of mandate)',
        'Developed multi-jurisdictional data privacy framework covering 7 jurisdictions',
        'Launched Intranet Portal with Redis caching for 60% performance boost',
        'Established Digital Solutions department from ground zero'
      ],
      duration: '2+ years ongoing',
      color: colors.accent,
      icon: <Cpu className="w-5 h-5" />
    },
    // 2019-2022: Classical Performing Arts
    {
      id: 'dfp',
      type: 'experience',
      year: '2019-2022',
      title: 'IT Specialist (Consultant) & Executive Assistant to CEO',
      subtitle: 'Digital Transformation & Crisis Response',
      company: 'Dewan Filharmonik PETRONAS (DFP) & Malaysian Philharmonic Orchestra (MPO)',
      location: 'Kuala Lumpur City Centre, Malaysia',
      achievements: [
        'Achieved 99.99894% cost savings (RM 2M+ annually) through cloud migration',
        'Maintained business continuity during COVID-19 pandemic with zero disruption',
        'Generated RM 2.2M in media coverage value through digital pivot',
        'Developed comprehensive digital monetisation blueprint',
        'Assistant secretary for 11 Board and Management Committee meetings'
      ],
      duration: '3 years',
      color: colors.secondary,
      icon: <TrendingUp className="w-5 h-5" />
    },
    // 2016-2018: PETRONAS PD&T
    {
      id: 'pdt',
      type: 'experience',
      year: '2016-2018',
      title: 'Senior Executive Communication Management',
      subtitle: 'Group-wide Digital Platforms',
      company: 'PETRONAS Project Delivery & Technology (PD&T)',
      location: 'Kuala Lumpur City Centre, Malaysia',
      achievements: [
        'Led Group Intranet architecture serving 50,000+ employees globally',
        'Developed PETRONAS Technology Challenge Innovation Gateway',
        'Created enterprise workflow automation reducing processing time by 70%',
        'Managed corporate crisis communications - Siaga 3 with National Security Council',
        'Supported MyPETRONAS platform development and administration'
      ],
      duration: '2+ years',
      color: colors.success,
      icon: <Layers className="w-5 h-5" />
    },
    // 2012-2016: PETRONAS Legal
    {
      id: 'legal',
      type: 'experience',
      year: '2012-2016',
      title: 'Executive Information Management',
      subtitle: 'Technology Capability Lead',
      company: 'PETRONAS Group Legal, Senior Vice President\'s Office',
      location: 'Kuala Lumpur City Centre, Malaysia',
      achievements: [
        'Developed Legal Workbench (Record Management System) deployed across 20+ subsidiaries',
        'Implemented Board Paperless System for Board of Directors and Executive Committee',
        'Reduced data migration costs by 60% through efficient methodology',
        'Implemented comprehensive BCM solution - Siaga 2 for Priority 1 & 2 offices',
        'Founding Member of Young Counsel Club'
      ],
      duration: '4+ years',
      color: colors.error,
      icon: <Server className="w-5 h-5" />
    },
    // 2012: Intern - PETRONAS Entry Level
    {
      id: 'intern',
      type: 'experience',
      year: '2012',
      title: 'Intern',
      subtitle: 'Public Affairs & General Services',
      company: 'PETRONAS GAS Berhad',
      location: 'Kuala Lumpur City Centre, Malaysia',
      achievements: [
        'Developed Interactive Annual Report - Javascript & Flash',
        'Supported international and domestic public affairs operations',
        'Assisted group communications and event management'
      ],
      duration: '6 months',
      color: colors.warning,
      icon: <Server className="w-5 h-5" />
    },
    // 2009-2012: Education - Bachelor's
    {
      id: 'bachelor',
      type: 'education',
      year: '2009-2012',
      title: 'Bachelor of Information Technology (Honours)',
      subtitle: 'Graphics and Multimedia',
      institution: 'Universiti Tenaga Nasional (UNITEN)',
      location: 'Selangor, Malaysia',
      cgpa: '3.01/4.0',
      achievements: [
        'Project: Interactive Digital Media - Javascript and Flash',
        'Dissertation: Interactive Digital Flipbook with Embedded Multimedia',
        'Key Courses: Artificial Intelligence, Applied Statistics, Database Systems, Programming, System Analysis and Design'
      ],
      color: colors.secondary,
      icon: <GraduationCap className="w-5 h-5" />
    },
    // 2008-2009: Foundation
    {
      id: 'foundation',
      type: 'education',
      year: '2008-2009',
      title: 'Foundation of Information Technology (Honours)',
      subtitle: '',
      institution: 'Universiti Tenaga Nasional (UNITEN)',
      location: 'Selangor, Malaysia',
      cgpa: '3.58/4.0',
      achievements: [
        'Key Courses: Physics, Advance Mathematics, College Algebra, Data and Information'
      ],
      color: colors.secondary,
      icon: <GraduationCap className="w-5 h-5" />
    }
  ].sort((a, b) => {
    const yearA = parseInt(a.year.split('-')[0]);
    const yearB = parseInt(b.year.split('-')[0]);
    return yearB - yearA;
  });

  // Enhanced Projects Data - All 7 Projects (Keeping your existing projects data)
  const projects = [
    {
      id: 1,
      title: "Industry 4.0 Manufacturing Transformation",
      category: ["Enterprise Architecture", "Digital Transformation", "Cybersecurity", "Data Science", "Crisis Management", "Cost Optimisation", "Digital Workplace", "Governance", "Risk Management"],
      year: "2023-Present",
      company: "Discrete Manufacturing Firm (Aerospace, Defence, Electronics, Maritime)",
      role: "Assistant Manager to CEO, Digital Solutions",
      duration: "2+ years ongoing",
      subtitle: "Enterprise Digital Transformation Programme",
      
      problemFraming: {
        businessContext: "A discrete manufacturing organisation operating across aerospace, defence, electronics, and maritime sectors faced a critical transformation challenge with fragmented digital landscape.",
        coreChallenge: "How do you modernise a complex manufacturing enterprise with deeply embedded legacy systems while maintaining operational continuity and ensuring regulatory compliance?",
        systemicInsight: "The core challenge was continuity rather than replacement: modernising deeply embedded legacy systems while maintaining production stability, security, and regulatory compliance.",
        universalRelevance: "Every manufacturing organisation faces this transition point when incremental technology additions accumulate into architectural debt."
      },
      
      strategicContext: {
        businessChallenge: "Transition from Industry 3.0 to 4.0/5.0 readiness while maintaining secure operations and regulatory compliance.",
        executiveConcerns: [
          "Scalability constraints for digital initiatives",
          "Regulatory exposure across multiple jurisdictions",
          "Cybersecurity vulnerabilities in OT/IT integration",
          "Limited real-time operational visibility"
        ],
        industryPositioning: "Aerospace, defence, electronics, and maritime manufacturing with international operations"
      },
      
      executiveImpact: {
        riskMitigation: "Reduced regulatory exposure across 7 jurisdictions",
        costEfficiency: "60% infrastructure performance improvement",
        strategicAdvantage: "Established digital department from ground zero",
        timelineAchievement: "E-invoicing compliance 3 weeks ahead of mandate",
        scalability: "Platform architecture supporting Industry 4.0 roadmap"
      },
      
      solutionApproach: [
        {
          title: "Digital Infrastructure & Platform Architecture",
          content: "Established foundational digital environment from ground zero with Redis caching (60% performance improvement)."
        },
        {
          title: "Regulatory & Compliance Enablement",
          content: "Built compliance-by-design architecture delivering Malaysia e-Invoicing compliance 3 weeks ahead of mandate."
        },
        {
          title: "Enterprise Systems Integration & SAP Modernisation",
          content: "Created strategic roadmap for SAP ECC 6.0 to S/4HANA migration with phased implementation approach."
        },
        {
          title: "Industry 4.0 Transformation Roadmap",
          content: "Established pathway for intelligent manufacturing capabilities with IoT and machine learning frameworks."
        },
        {
          title: "Cybersecurity & Governance by Design",
          content: "Embedded security throughout digital architecture with multi-layered security controls."
        }
      ],
      
      measurableOutcomes: {
        strategicAchievements: [
          "Established Digital Solutions department from zero baseline to full operational capability",
          "Delivered Malaysia e-Invoicing regulatory compliance 3 weeks ahead of mandatory deadline",
          "Implemented seven-jurisdiction data privacy compliance framework"
        ],
        technicalPerformance: [
          "Achieved 60% application infrastructure performance improvement through Redis caching",
          "Deployed enterprise intranet platform serving 300+ users with 99.9% uptime",
          "Designed SAP S/4HANA migration architecture with risk-mitigated phased approach"
        ],
        businessImpact: [
          "Enabled regulatory compliance avoiding potential penalties and operational disruption",
          "Reduced infrastructure costs through architecture optimisation and cloud-ready design",
          "Positioned organisation for scalable Industry 4.0 capabilities"
        ]
      },
      
      technologies: ["Windows Server 2016", "Hyper-V", "VMware", "Apache", "Docker", "PHP", "PowerShell", "MariaDB/MySQL", "NoSQL", "Redis", "SAP ECC 6.0", "S/4HANA", "IoT", "Machine Learning", "APIs"],
      
      frameworks: ["PDPA (Malaysia)", "ASEAN Data Privacy", "GDPR (EU)", "BDSG (Germany)", "APPI (Japan)", "UAE FDL", "CCPA (USA)", "ISO 27001", "ISO 9001", "NIST Cybersecurity"],
      
      metrics: {
        compliance: "7 international jurisdictions",
        performance: "60% infrastructure improvement",
        timeline: "3 weeks ahead of mandate",
        users: "300+ enterprise users",
        reliability: "99.9% uptime"
      },

      assets: {
       images: [
               "/src/files/Screenshot 2025-12-24 141837.png",
               "/src/files/Screenshot 2025-12-24 142024.png",
               "/src/files/Screenshot 2025-12-24 142550.png",
               "/src/files/Screenshot 2025-12-24 142641.png",
               "/src/files/Screenshot 2025-12-24 143543.png",
               "/src/files/Screenshot 2025-12-24 143612.png",
               "/src/files/Screenshot 2025-12-24 155130.png",
               "/src/files/Screenshot 2025-12-24 155913.png",
               "/src/files/Screenshot 2025-12-24 160242.png",
               "/src/files/Screenshot 2025-12-26 172057.png",
               "/src/files/Screenshot 2025-12-26 172129.png",
               "/src/files/Screenshot 2025-12-26 172226.png"
             ],
             documents: [
               { name: "Roadmap to 4.0.pptx", icon: Presentation, size: "4.3 MB", link: "/src/files/20240222_ContravesExtranetSolutions.pdf" }
             ]
      }
    },
    // Add projects 2-7 here (as in previous code)
    {
      id: 2,
      title: "Big Data Analytics Research",
      category: ["Data Science", "Research", "Innovation", "Machine Learning", "Optimisation"],
      year: "2024-2025",
      company: "Universiti Teknologi PETRONAS (UTP) - Academic Research",
      role: "Research Scholar (Master of Science in Applied Computing)",
      duration: "2024-2025 (1 year)",
      subtitle: "Cyber-Physical System Optimisation for Smart Energy Markets",
      
      problemFraming: {
        businessContext: "The global energy sector is undergoing fundamental transformation driven by market liberalisation, renewable energy integration, demand volatility, and carbon constraints.",
        coreChallenge: "How do you optimise energy system operations when the optimisation space itself is constantly shifting with demand fluctuations and market price variations?",
        systemicInsight: "Energy systems are not static infrastructure—they're dynamic organisms responding continuously to market forces and environmental constraints.",
        universalRelevance: "This research addresses a fundamental challenge in systems thinking: how do you make optimal decisions when the system itself is in constant flux?"
      },
      
      strategicContext: {
        businessChallenge: "Optimising cyber-physical systems in liberalised energy markets requiring real-time adaptability to volatility and carbon valuation constraints.",
        executiveConcerns: [
          "Lack of integrated frameworks for market-responsive energy systems",
          "Inability to incorporate carbon valuation in optimisation models",
          "Limited forecasting accuracy under market uncertainty",
          "Need for flexible operational strategies in deregulated markets"
        ],
        innovationPositioning: "Novel SMR Φ* framework integrating golden ratio principles with machine learning"
      },
      
      innovationValue: {
        novelApproach: "SMR Φ* framework integrating golden ratio mathematical principles from natural systems",
        marketRelevance: "Industry-ready framework applicable to smart energy systems and Industry 4.0 transformation",
        academicRigor: "CGPA 3.98/4.0 with validated predictive models and published research",
        scalability: "Methodology applicable beyond energy to any complex adaptive system"
      },
      
      solutionApproach: [
        {
          title: "SMR Φ Optimisation Framework Development",
          content: "Created novel theoretical and computational framework leveraging golden ratio principles for dynamic equilibrium."
        },
        {
          title: "Machine Learning & Predictive Analytics",
          content: "Built comprehensive predictive modelling ecosystem with time series forecasting models and ensemble methods."
        },
        {
          title: "Cyber-Physical System Integration Architecture",
          content: "Designed IoT-enabled monitoring and control framework with real-time data acquisition systems."
        },
        {
          title: "Digital Analytics & Decision Support",
          content: "Created visualisation and analytical tools with interactive dashboards and scenario analysis."
        }
      ],
      
      researchContributions: {
        academicAchievements: [
          "Completed MSc Applied Computing (Big Data Analytics) with CGPA 3.98/4.0",
          "Recipient: High Achiever Award (Graduate on Time)",
          "Published dissertation on SMR Φ* optimisation"
        ],
        methodologicalInnovation: [
          "Advanced state-of-art in cyber-physical energy system optimisation through mathematical-ML integration",
          "Created validated predictive models demonstrating high accuracy for energy market forecasting",
          "Established framework with direct industry applicability"
        ],
        industryRelevance: [
          "Framework addresses real-world challenges in liberalised energy markets",
          "Methodology applicable to Industry 4.0 smart energy transformation",
          "Provides quantifiable improvements in operational flexibility and economic performance"
        ]
      },
      
      technologies: ["Python 3.x", "TensorFlow", "Keras", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "MATLAB", "Git", "Azure", "AWS", "SQL", "NoSQL"],
      
      academicContext: {
        institution: "Universiti Teknologi PETRONAS (UTP)",
        programme: "Master of Science in Applied Computing",
        specialisation: "Big Data Analytics",
        relevantCourses: ["Machine Learning Analytics", "Real-time Analytics", "Digital Analytics", "IT Project Management"]
      },
      
      metrics: {
        academicPerformance: "CGPA 3.98/4.0",
        award: "High Achiever Award",
        research: "Published dissertation",
        applicability: "Industry-ready framework"
      },

      links: [
        { name: "View Research Paper & Dashboard", url: "https://gray-river-012fc1a00.3.azurestaticapps.net/", icon: ExternalLink }
      ],

      assets: {
        images: [
        "/src/files/Picture 1.png",
        "/src/files/Picture 2.png",
        "/src/files/Picture 3.png",
        "/src/files/Picture 4.png",
        "/src/files/Picture 5.png"
      ]
      }
    },
    {
      id: 3,
      title: "Performing Arts Digital Transformation",
      category: ["Digital Transformation", "Cost Optimisation", "Digital Workplace", "Crisis Management", "Executive Support", "Cloud Architecture"],
      year: "2019-2022",
      company: "Dewan Filharmonik PETRONAS (DFP) & Malaysian Philharmonic Orchestra (MPO)",
      role: "Dual Role: IT Specialist (Consultant) & Executive Assistant to CEO",
      duration: "2019-2022 (3 years)",
      subtitle: "Digital Transformation Programme & COVID-19 Crisis Response",
      
      problemFraming: {
        businessContext: "Malaysia's premier performing arts institutions operated with traditional business models optimized for physical performances and in-person audiences.",
        coreChallenge: "How do you transform cultural institutions built over decades for physical presence into digitally resilient organisations capable of surviving complete disruption of their core business model?",
        systemicInsight: "This was a test of organisational resilience that revealed sustainability isn't about avoiding crisis—it's about building adaptive capacity before crisis arrives.",
        universalRelevance: "COVID-19 became the ultimate organisational stress test across every sector."
      },
      
      strategicContext: {
        businessChallenge: "Modernising Malaysia's premier performing arts institutions while navigating existential crisis during COVID-19 pandemic.",
        executiveConcerns: [
          "Financially unsustainable legacy infrastructure (RM 2M+ annual costs)",
          "Operational fragility with no business continuity plan",
          "Revenue disruption risk with traditional performance model",
          "Brand equity maintenance during industry-wide shutdown",
          "Limited digital presence and audience engagement"
        ],
        crisisResponse: "Zero operational disruption during COVID-19 with rapid digital pivot to virtual performances"
      },
      
      executiveImpact: {
        financialTransformation: "99.99894% cost reduction (RM 2M+ annual savings)",
        crisisLeadership: "Maintained business continuity through virtual performance infrastructure",
        brandEnhancement: "RM 2.2M media coverage value during pandemic",
        strategicGrowth: "Digital monetisation blueprint for sustainable revenue streams",
        executiveEnablement: "Adjunct Executive Team member managing RM 4M brand equity project"
      },
      
      solutionApproach: [
        {
          title: "Cloud Architecture & Infrastructure Transformation",
          content: "Architected comprehensive migration from legacy to cloud-native infrastructure with serverless architectures."
        },
        {
          title: "Digital Operations & Workflow Automation",
          content: "Modernised operational workflows and collaboration systems with Microsoft Power Apps and Teams Planner."
        },
        {
          title: "Corporate Digital Presence & Audience Engagement",
          content: "Delivered comprehensive websites with modern responsive design and content management systems."
        },
        {
          title: "Crisis Response & Virtual Performance Infrastructure",
          content: "Enabled organisational survival during complete operational disruption with live-streaming infrastructure."
        },
        {
          title: "Digital Monetisation & Global Brand Strategy",
          content: "Created sustainable revenue diversification with streaming platforms and digital monetisation blueprint."
        },
        {
          title: "Executive Support & Strategic Planning",
          content: "Provided high-level executive office support managing executive communications and board presentations."
        }
      ],
      
      measurableOutcomes: {
        financialImpact: [
          "Achieved 99.99894% infrastructure cost reduction through cloud migration",
          "Generated annual operational savings exceeding RM 2 million",
          "Created RM 2.2 million in earned media coverage value during COVID-19",
          "Managed RM 4 million investment project for brand equity enhancement"
        ],
        operationalExcellence: [
          "Maintained zero operational disruption throughout COVID-19 pandemic",
          "Delivered all technology solutions OTOBOS (On Time, On Budget, On Scope)",
          "Improved organisational efficiency through automated digital workflows",
          "Enhanced cross-functional collaboration through unified digital platforms"
        ],
        strategicTransformation: [
          "Successfully navigated organisations through existential crisis with complete business model pivot",
          "Established sustainable digital foundation enabling long-term operational excellence",
          "Enhanced global brand reach and audience engagement beyond physical limitations",
          "Created digital revenue diversification reducing dependency on single income streams"
        ]
      },
      
      technologies: ["Microsoft Azure", "Amazon Web Services (AWS)", "Microsoft Power Apps", "Microsoft Teams", "WordPress", "HTML5", "CSS3", "JavaScript", "Payment Gateway", "Live Streaming", "PHP", "MySQL", "REST APIs"],
      
      metrics: {
        costSaving: "99.99894% (RM 2M+ annually)",
        mediaValue: "RM 2.2M earned coverage",
        continuity: "Zero operational disruption",
        investment: "RM 4M project managed",
        delivery: "100% OTOBOS achievement",
        boardMeetings: "11 successfully assisted"
      },
      
      links: [
        { name: "DFP Website", url: "https://www.dfp.com.my", icon: ExternalLink },
        { name: "MPO Website", url: "https://mpo.com.my", icon: ExternalLink },
        { name: "DFP Ticketing", url: "https://dfptickets.sales.ticketsearch.com", icon: ExternalLink}
      ],

      assets: {
        images: [
                "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
                "/src/files/Screenshot 2025-12-24 at 5.16.27 PM.png",
                "/src/files/Screenshot 2025-12-24 at 4.48.04 PM.png",
                "/src/files/Screenshot 2025-12-24 at 4.48.26 PM.png",
                "/src/files/Screenshot 2025-12-24 at 4.48.31 PM.png",
                "/src/files/Screenshot 2025-12-24 at 4.48.36 PM.png",
                "/src/files/Picture 6.png",
                "/src/files/Picture 7.png",
                "/src/files/Picture 8.png"
              ],
              documents: [
                { name: "DFP MPO Website.pdf", icon: FileText, size: "4.5 MB", link: "/src/files/0804 DFPXMPO-Website.pdf" },
                { name: "Digital Solutions.pdf", icon: FileText, size: "11 MB", link: "/src/files/06082020-GD-PostPresent.pdf" }
              ]
      }
    },
    {
      id: 4,
      title: "Group Intranet & Corporate Digital Platforms",
      category: ["Enterprise Architecture", "Digital Transformation", "Digital Workplace", "Governance", "Cost Optimisation", "Data Science"],
      year: "2015-2018",
      company: "PETRONAS (Group-level Corporate Division)",
      role: "Senior Executive - Project Manager & Platform Administrator",
      duration: "2015-2018 (3+ years)",
      subtitle: "Group-wide Intranet Architecture & Transformation Initiatives",
      
      problemFraming: {
        businessContext: "Enterprise collaboration and information workflows were decentralised and inconsistent across business units, resulting in inefficiencies, duplicated effort, and limited governance over corporate knowledge at group scale.",
        coreChallenge: "How do you create unified digital infrastructure for a massive, geographically distributed enterprise where information flows are mission-critical but historically decentralised?",
        systemicInsight: "Enterprise knowledge management is organisational memory management. Fragmented information creates fragmented decision-making.",
        universalRelevance: "Every large organisation faces this inflection point when organic growth creates information entropy that constrains further growth."
      },
      
      strategicContext: {
        businessChallenge: "Establishing cohesive digital collaboration and knowledge management across 50,000+ employees in global energy corporation.",
        executiveConcerns: [
          "Fragmented collaboration tools reducing productivity",
          "Inconsistent information workflows across business units",
          "Limited governance over corporate knowledge assets",
          "High operational overheads from manual processes"
        ],
        scaleComplexity: "Global operations with corporate headquarters and international subsidiaries"
      },
      
      executiveImpact: {
        efficiencyGain: "70% average workflow improvement",
        scaleAchievement: "50,000+ employees globally",
        governanceEnhancement: "Group-wide platform administration",
        costOptimisation: "Project Cactus efficiency initiatives"
      },
      
      solutionApproach: [
        {
          title: "Group Intranet Architecture & Administration",
          content: "Designed, developed, and administered PETRONAS Group Intranet on SharePoint 2016 platform with comprehensive information architecture and taxonomies."
        },
        {
          title: "Enterprise Workflow Automation & Digital Forms",
          content: "Created extensive library of digital forms and multi-level approval workflows reducing processing time by average 70%."
        },
        {
          title: "Analytics, Reporting & Business Intelligence",
          content: "Developed comprehensive analytics dashboards, executive reporting mechanisms, and KPI tracking systems."
        },
        {
          title: "MyPETRONAS Platform Development & Administration",
          content: "Supported development and administration of MyPETRONAS enterprise intranet platform on Microsoft .NET framework."
        },
        {
          title: "PETRONAS Technology Challenge Platform",
          content: "Collaborated to conceptualise, design, and launch PETRONAS Technology Challenge microsite integrated within main corporate website."
        },
        {
          title: "Transformation & Cost Optimisation Initiatives",
          content: "Delivered digital solutions supporting organisational transformation and cost optimisation programmes including Project Cactus."
        }
      ],
      
      measurableOutcomes: {
        enterpriseImpact: [
          "Deployed and governed PETRONAS Group Intranet serving 50,000+ employees globally",
          "Delivered enterprise-wide digital workflows reducing processing time by average 70%",
          "Implemented comprehensive analytics frameworks providing management visibility",
          "Supported myPETRONAS platform development serving entire organisation",
          "Launched PETRONAS Technology Challenge platform (operational to present)"
        ],
        operationalExcellence: [
          "Achieved high platform adoption rates through effective change management and training",
          "Maintained system availability above 99.5% through proactive administration",
          "Reduced workflow processing time while improving audit compliance and transparency",
          "Created reusable workflow templates enabling rapid deployment across business units",
          "Established governance frameworks adopted as organisational standards"
        ],
        strategicContributions: [
          "Contributed to Project Cactus delivering measurable cost optimisation",
          "Enabled knowledge preservation reducing dependency on individual expertise",
          "Improved cross-functional collaboration accelerating group-wide initiatives",
          "Created scalable platform architecture supporting organisational growth",
          "Established digital foundation for subsequent transformation initiatives"
        ]
      },
      
      technologies: ["SharePoint 2016", "SharePoint Designer", "Microsoft .NET Framework", "Microsoft SQL Server", "Power BI", "Power Automate", "PowerShell", "JavaScript", "HTML5/CSS3", "REST APIs", "SOAP APIs", "Active Directory", "LDAP", "IIS", "SQL Server Reporting Services"],
      
      collaborations: [
        "Project Delivery & Technology (PD&T)",
        "Group Research & Technology (GRT)",
        "Corporate Communications",
        "PETRONAS ICT",
        "Corporate Secretariat",
        "Various Business Units"
      ],
      
      metrics: {
        scope: "Group-wide (Corporate & International Subsidiaries)",
        users: "50,000+ employees globally",
        platforms: "Multiple enterprise digital platforms",
        efficiency: "70% average workflow improvement",
        longevity: "Core platforms maintained beyond project lifecycle"
      },
      
      links: [
        { name: "PETRONAS Technology Challenge", url: "https://www.petronas.com/innovation-petronas/technology-challenge", icon: ExternalLink },
        { name: "PETRONAS Technology Marketplace", url: "https://www.petronas.com/innovation-petronas/technology-marketplace", icon: ExternalLink }
      ],

      assets: {
        images: [
                "/src/files/UAUC22.mov",
                "/src/files/Screen Shot 2015-08-21 at 9.42.08 AM.png"
              ],
              documents: [
                { name: "Record Managment Closing Report.pdf", icon: FileText, size: "2.8 MB", link: "/src/files/LMC240316_Record Managment Closing Report.pdf" }
              ]
      }
    },
    {
      id: 5,
      title: "Legal Workbench & Portal",
      category: ["Enterprise Architecture", "Governance", "Digital Workplace", "Cybersecurity", "Cost Optimisation", "Digital Transformation", "Data Science"],
      year: "2012-2016",
      company: "Global Energy Corporation",
      role: "Project Manager & Technology Capability Lead",
      duration: "4 years",
      subtitle: "Enterprise Architecture & Governance Platform (2012–2014)",
      
      problemFraming: {
        businessContext: "Legal and governance information was siloed across systems and manual repositories, reducing transparency, increasing compliance risk, and limiting leadership's ability to track legal exposure and decision status.",
        coreChallenge: "How do you impose order on organisational legal memory accumulated over decades without disrupting ongoing legal operations serving a multinational energy corporation?",
        systemicInsight: "Governance visibility is organisational self-awareness. When leadership can't see legal exposure, compliance status, or risk patterns in real-time, they're piloting the organisation with instruments that show yesterday's weather.",
        universalRelevance: "This pattern repeats across every corporate function managing critical but dispersed information: compliance, audit, risk, finance, quality."
      },
      
      strategicContext: {
        businessChallenge: "Centralising legal documentation and governance workflows across 20+ subsidiaries globally while maintaining information security and compliance.",
        executiveConcerns: [
          "Limited visibility into legal exposure and decision status",
          "Increased compliance risk from manual document management",
          "Siloed information reducing enterprise-wide transparency",
          "Operational inefficiencies in legal processes"
        ],
        complianceImperative: "Based on Library Negara Malaysia's records management practices with full RMPG compliance"
      },
      
      executiveImpact: {
        transparencyImprovement: "Enterprise-wide legal information accessibility",
        riskReduction: "Enhanced governance and compliance tracking",
        efficiencyGain: "Multi-level progress visibility",
        globalScale: "20+ subsidiaries deployment"
      },
      
      solutionApproach: [
        {
          title: "Legal Workbench (Record Management System)",
          content: "Centralised legal documentation and artefacts within a structured SharePoint-based platform, integrated with OpenText for document lifecycle management."
        },
        {
          title: "Workflow & Progress Visibility",
          content: "Enabled real-time progress tracking across hierarchical organisational structures, improving governance and accountability."
        },
        {
          title: "Information Management Governance",
          content: "Architected comprehensive SharePoint-based portal with full RMPG compliance and supported group-wide Information Management Manual deployment."
        },
        {
          title: "Data Migration & System Integration",
          content: "Executed complex platform transitions from SharePoint 2007 to 2013 then 2016 with zero data loss and 60% reduction in migration costs."
        },
        {
          title: "Multinational Deployment & Standardisation",
          content: "Scaled solution across global operations with deployment across 20+ subsidiaries internationally achieving standardisation of legal practices."
        }
      ],
      
      measurableOutcomes: {
        strategicAchievements: [
          "Improved enterprise-wide legal information accessibility for 150+ legal professionals globally",
          "Enhanced visibility and tracking of legal activities, exposure, and compliance status",
          "Strengthened information management maturity achieving 100% digital adoption rate",
          "Preserved institutional legal knowledge reducing dependency on individual expertise",
          "Enabled data-driven legal portfolio management and resource allocation"
        ],
        operationalExcellence: [
          "Achieved 60% reduction in data migration costs through efficient methodology",
          "Implemented comprehensive RMPG-compliant records management across Group Legal",
          "Reduced information retrieval time from hours/days to minutes through centralised architecture",
          "Improved audit readiness with comprehensive audit trails and retention compliance",
          "Streamlined document lifecycle from creation through archival"
        ],
        riskManagement: [
          "Provided leadership with real-time visibility into legal exposure and risk patterns",
          "Enabled proactive identification of emerging compliance issues",
          "Reduced risk of knowledge loss through systematic information capture",
          "Improved response time to urgent legal matters through instant information access",
          "Strengthened regulatory compliance through systematic documentation practices"
        ]
      },
      
      technologies: ["SharePoint 2016", "SharePoint 2013", "SharePoint 2007", "Microsoft Office Suite", "OpenText", "PowerShell", "C#", "REST APIs", "HTTPS/TLS", "Token-based Authentication", "Firewall", "DNS", "TCP/IP"],
      
      frameworks: ["PDPA (Malaysia Act 709)", "GDPR (EU)", "Record Management Policy & Guidelines (RMPG)", "Petroleum Regulation 1974", "Petroleum Income Tax Act", "Companies Act 1965", "Income Tax Act 1967", "Financial Procedure Act 1957", "Evidence Act 1950", "Occupational Safety and Health Act 1994", "Factories & Machineries Act 1995", "Customs Act 2005", "Malaysian Anti-Corruption Commission Act 2009", "Employment Act 1955", "Competition Act 2010", "Environment Act 1995", "Digital Signature Act", "Electronic Signature Act"],
      
      metrics: {
        users: "150+ legal professionals globally",
        scope: "Multinational deployment",
        recognition: "100% Digital Adoption Rate",
        cost: "60% migration cost reduction"
      },

      assets: {
        images: [
                "/src/files/Screenshot 2025-12-24 at 3.19.20 PM.png",
                "/src/files/02  Landing Page of WB.png",
                "/src/files/Screenshot 2025-12-24 at 3.47.02 PM.png",
                "/src/files/Screenshot 2025-12-24 at 3.48.30 PM.png",
                "/src/files/Screenshot 2025-12-26 at 10.00.19 PM.png"
              ],
              documents: [
                { name: "Record Managment Closing Report.pdf", icon: FileText, size: "2.8 MB", link: "/src/files/LMC240316_Record Managment Closing Report.pdf" }
              ]
      }
    },
    {
      id: 6,
      title: "Board & Contract Management System Modernisation",
      category: ["Enterprise Architecture", "Governance", "Digital Transformation", "Cybersecurity", "Digital Workplace", "Cost Optimisation", "Data Science"],
      year: "2014-2015",
      company: "PETRONAS (Group-level Corporate Division)",
      role: "Project Manager & Solution Architect",
      duration: "2014-2015 (2 years)",
      subtitle: "Executive Governance & Legal Systems Digital Transformation",
      
      problemFraming: {
        businessContext: "Board and contract management processes depended on ageing platforms and paper-based workflows, creating governance, confidentiality, and continuity risks at executive and board levels.",
        coreChallenge: "How do you modernize mission-critical governance systems serving the highest levels of organizational leadership where failure isn't an option and any disruption would impact strategic decision-making?",
        systemicInsight: "Executive governance efficiency is organizational decision velocity. When board preparation takes 2-3 days, strategic decisions lag behind market reality.",
        universalRelevance: "Digital transformation often focuses on operational layers while leaving executive layers untouched—creating a disconnect where C-suite strategy is developed with analog tools while operations execute digitally."
      },
      
      strategicContext: {
        businessChallenge: "Modernising mission-critical governance systems for Board of Directors and Executive Committee while maintaining stringent confidentiality and compliance requirements.",
        executiveConcerns: [
          "Governance risks from ageing Lotus Notes platform",
          "Confidentiality vulnerabilities in paper-based workflows",
          "Continuity risks for executive decision-making processes",
          "Limited audit trails and compliance tracking"
        ],
        stakeholderCriticality: "Serving Board of Directors, EXCO, Management Committee, and Group Legal"
      },
      
      executiveImpact: {
        securityEnhancement: "Zero security incidents",
        efficiencyImprovement: "60% reduction in preparation time",
        sustainabilityAchievement: "100% paper elimination",
        governanceStrengthening: "Board, EXCO & MC enablement"
      },
      
      solutionApproach: [
        {
          title: "Board Paper System Migration (Lotus Notes to SharePoint)",
          content: "Orchestrated complex migration of PETRONAS Group Board Paper management system from legacy Lotus Notes to modern SharePoint-based architecture."
        },
        {
          title: "Paperless Board System Implementation",
          content: "Led strategic transition to fully integrated Paperless Board System, eliminating physical document distribution and enabling secure digital collaboration."
        },
        {
          title: "Contract Management ERP System (Group Legal Downstream)",
          content: "Designed and implemented comprehensive automated contract lifecycle management ERP system integrating with ACS Contracts platform."
        },
        {
          title: "Security & Governance Architecture",
          content: "Architected multi-layered security frameworks ensuring confidentiality, integrity, and availability of highly sensitive board and legal documentation."
        }
      ],
      
      measurableOutcomes: {
        governanceTransformation: [
          "Successfully migrated Board Paper system with zero data loss and minimal business disruption",
          "Enabled fully paperless board operations serving Board of Directors, EXCO, and MC",
          "Achieved 60% reduction in board paper preparation time",
          "Delivered automated contract lifecycle management ERP system for Group Legal Downstream",
          "Strengthened governance transparency, security, and compliance across executive and legal processes"
        ],
        operationalExcellence: [
          "Eliminated 100% of paper-based board distribution reducing environmental impact and courier costs",
          "Improved board meeting efficiency with instant document access and digital collaboration",
          "Enhanced document confidentiality through advanced security controls",
          "Provided real-time contract portfolio visibility enabling proactive risk management",
          "Created comprehensive audit trails supporting regulatory compliance and internal controls"
        ],
        riskReduction: [
          "Maintained zero security incidents throughout and post-implementation",
          "Reduced compliance risk through systematic documentation and audit trails",
          "Improved contract obligation tracking reducing missed deadlines and renewal lapses",
          "Enhanced business continuity with geo-redundant systems and disaster recovery capabilities",
          "Strengthened executive governance supporting fiduciary responsibilities"
        ]
      },
      
      technologies: ["Lotus Notes", "SharePoint 2016", "Paperless Board Systems", "ACS Contracts", "Microsoft SQL Server", "PowerShell", "C#", ".NET Framework", "REST APIs", "SOAP APIs", "HTTPS/TLS 1.2", "Certificate-based Authentication", "Information Rights Management (IRM)", "RBAC", "Digital Watermarking", "Audit Logging"],
      
      stakeholders: [
        "Board of Directors",
        "Executive Committee (EXCO)",
        "Management Committee (MC)",
        "Corporate Secretariat",
        "Group Legal (Downstream)",
        "PETRONAS ICT",
        "Information Security Division"
      ],
      
      metrics: {
        governance: "Board, EXCO, MC & Group Legal",
        efficiency: "60% reduction in preparation time",
        sustainability: "100% paper elimination",
        adoption: "Executive and enterprise-wide usage",
        security: "Zero security incidents"
      },

      assets: {
        images: [
        "/src/files/Screenshot 2025-12-26 at 5.33.01 PM.png",
        "/src/files/Screenshot 2025-12-26 at 9.36.55 PM.png",
        "/src/files/Screenshot 2025-12-26 at 9.37.07 PM.png",
        "/src/files/Screenshot 2025-12-26 at 9.37.12 PM.png",
        "/src/files/Screenshot 2025-12-26 at 9.43.34 PM.png",
        "/src/files/Screenshot 2025-12-26 at 9.43.41 PM.png",
        "/src/files/Screenshot 2025-12-26 at 9.43.48 PM.png"
      ]
      }
    },
    {
      id: 7,
      title: "Business Continuity Management System (BCM)",
      category: ["Digital Transformation", "Cybersecurity", "Crisis Management", "Risk Management"],
      year: "2014-2015",
      company: "PETRONAS Group Legal (Corporate Division)",
      role: "End-to-End Solution Provider & Project Manager",
      duration: "2014-2015 (1 year)",
      subtitle: "Crisis Response & Business Continuity Infrastructure",
      
      problemFraming: {
        businessContext: "The organisation lacked an integrated, enterprise-wide business continuity platform capable of supporting crisis coordination, secure communications, and rapid recovery across geographically distributed priority offices.",
        coreChallenge: "How do you build business continuity infrastructure for highly confidential legal operations where security and accessibility must coexist even during infrastructure compromise?",
        systemicInsight: "Business continuity isn't backup planning—it's organisational immune system design. Resilience isn't about avoiding crisis—it's about having built redundancy, flexibility, and rapid response capacity before crisis arrives.",
        universalRelevance: "COVID-19 proved this pattern globally: organisations with business continuity infrastructure pivoted to remote operations within days. Those without struggled for months or failed."
      },
      
      strategicContext: {
        businessChallenge: "Ensuring operational resilience and continuity of critical legal functions during crisis scenarios affecting Priority 1 and 2 offices globally.",
        executiveConcerns: [
          "Lack of integrated BCM platform for crisis coordination",
          "Vulnerability in secure communications during disruptions",
          "Limited rapid recovery capabilities across geographies",
          "Insufficient crisis decision-making support infrastructure"
        ],
        riskScenarios: "Natural disasters, pandemics, civil unrest, and infrastructure failures"
      },
      
      executiveImpact: {
        resilienceAchievement: "24/7 secure remote access capability",
        riskCoverage: "Priority 1 & 2 offices globally",
        securityIntegration: "Multi-layer encryption & authentication",
        knowledgePreservation: "500+ critical legal documents"
      },
      
      solutionApproach: [
        {
          title: "SIAGA 2&3 BCM Platform Development",
          content: "Designed and implemented SIAGA (Sistem Gempur Bencana) Level 2 and 3 Business Continuity platform providing tiered response capabilities aligned with crisis severity levels."
        },
        {
          title: "Multi-Layer Security Architecture",
          content: "Architected comprehensive security infrastructure with BitLocker encryption, Cisco AnyConnect VPN, Enterprise Vault, and cloud-based secure document repositories."
        },
        {
          title: "QR Code Access & Mobile Enablement",
          content: "Developed innovative QR code-based access system enabling rapid, secure access to critical legal documents from mobile devices during crisis situations."
        },
        {
          title: "Legal Opinion Bank & Knowledge Repository",
          content: "Established comprehensive Legal Opinion Bank centralising 500+ critical legal precedents, advisory opinions, regulatory interpretations, and legal memoranda."
        }
      ],
      
      measurableOutcomes: {
        businessContinuityCapability: [
          "Deployed comprehensive BCM solution across Priority 1 and 2 offices globally",
          "Achieved 24/7 secure remote access capability for legal professionals during disruptions",
          "Created multi-layer security infrastructure (encryption, secure communications, MFA)",
          "Established Legal Opinion Bank with 500+ critical documents instantly accessible during crisis",
          "Implemented web-based secure storage with QR code mobile access for crisis scenarios"
        ],
        validationPreparedness: [
          "Validated BCM effectiveness through tabletop exercises and crisis simulation drills",
          "Achieved 100% drill success rate demonstrating operational readiness",
          "Trained legal professionals on crisis protocols and system access",
          "Created comprehensive documentation and user guides for crisis activation",
          "Established crisis communication channels tested under simulated conditions"
        ],
        riskMitigation: [
          "Reduced potential business disruption impact by enabling continued legal operations during crisis",
          "Maintained legal function continuity supporting corporate governance and compliance",
          "Protected confidential information through multi-layer security even during infrastructure failure",
          "Enabled rapid response to urgent legal matters regardless of physical office accessibility",
          "Provided leadership with confidence in legal function resilience"
        ]
      },
      
      technologies: ["Cloud Platforms (Microsoft Azure)", "BitLocker Encryption", "Cisco AnyConnect VPN", "Enterprise Vault", "QR Code Generation & Management", "SharePoint", "Multi-Factor Authentication (MFA)", "Certificate-based Authentication", "SSL/TLS Encryption", "Geo-redundant Storage", "Mobile Device Management", "Secure Web Gateways"],
      
      metrics: {
        coverage: "Priority 1 & 2 offices globally",
        security: "Multi-layer encryption & authentication",
        accessibility: "24/7 secure remote access",
        repository: "500+ critical legal documents",
        validation: "100% drill success rate"
      },

      assets: {
        images: [
        "/src/files/Screenshot 2025-12-26 at 10.02.21 PM.png",
        "/src/files/Screenshot 2025-12-26 at 10.02.27 PM.png"
      ]
      }
    }
  ];

  // Competency Areas Data
  const competencyAreas = [
    {
      id: 'enterprise-architecture',
      title: 'Enterprise Architecture & Systems Design',
      icon: <Building className="w-6 h-6" />,
      proficiency: 'Expert',
      yearsExperience: 13,
      briefDescription: 'Designing large-scale systems that integrate legacy and modern technologies, serve thousands of users across multiple locations, and remain maintainable for years.',
      whatThisMeans: 'This involves creating integration layers that unify disparate systems, establishing secure data flows, and building infrastructure backbones for future intelligence layers.',
      technicalCapabilities: [
        {
          name: 'Platform Architecture',
          technologies: ['SharePoint 2007/2013/2016', 'Microsoft .NET Framework', 'Cloud Infrastructure (Azure/AWS)', 'Docker', 'Kubernetes']
        },
        {
          name: 'Integration Design',
          technologies: ['REST APIs', 'SOAP APIs', 'Middleware', 'ETL Processes', 'System Interconnectivity']
        },
        {
          name: 'Enterprise Systems',
          technologies: ['SAP ECC 6.0', 'S/4HANA Migration Planning', 'ERP Integration', 'Contract Management Systems']
        },
        {
          name: 'Infrastructure',
          technologies: ['Windows Server', 'Linux', 'Hyper-V', 'VMware', 'Docker']
        }
      ],
      realApplication: 'Designed SharePoint platforms serving 50,000+ users across multinational operations. Architected SAP S/4HANA migration roadmap for discrete manufacturing.',
      relatedProjects: [1, 3, 4],
      color: colors.primary
    },
    {
      id: 'data-science',
      title: 'Data Science & Analytics',
      icon: <BarChart className="w-6 h-6" />,
      proficiency: 'Advanced',
      yearsExperience: 3,
      briefDescription: 'Applying mathematical and computational methods to extract insights from complex data, build predictive models, and enable data-driven decision-making.',
      whatThisMeans: 'This combines statistical rigor with business understanding—knowing which questions to ask matters more than which algorithms to apply.',
      technicalCapabilities: [
        {
          name: 'Programming',
          technologies: ['Python (NumPy, Pandas, Scikit-learn)', 'MATLAB', 'R', 'TensorFlow', 'Keras']
        },
        {
          name: 'Machine Learning',
          technologies: ['Supervised/Unsupervised Learning', 'Neural Networks', 'Deep Learning (LSTM)', 'Ensemble Methods']
        },
        {
          name: 'Analytics Methods',
          technologies: ['Predictive Modeling', 'Time Series Forecasting', 'Regression Analysis', 'Classification']
        },
        {
          name: 'Data Management',
          technologies: ['SQL (Microsoft SQL Server, MySQL)', 'NoSQL', 'Redis', 'Data Warehousing']
        }
      ],
      realApplication: 'Developed SMR Φ* optimization framework for energy systems using TensorFlow and MATLAB (MSc research, CGPA 3.98/4.0). Created predictive models for demand forecasting.',
      relatedProjects: [1, 2],
      color: colors.accent
    },
    {
      id: 'cloud-architecture',
      title: 'Cloud Architecture & Modern Infrastructure',
      icon: <Cloud className="w-6 h-6" />,
      proficiency: 'Advanced',
      yearsExperience: 6,
      briefDescription: 'Designing cloud-native and cloud-ready architectures that are scalable, cost-effective, and resilient.',
      whatThisMeans: 'Understanding when to lift-and-shift vs. re-architect, how to optimize costs, and how to build systems that grow with organizational needs.',
      technicalCapabilities: [
        {
          name: 'Cloud Platforms',
          technologies: ['Microsoft Azure (primary)', 'Amazon Web Services (AWS)', 'Google Cloud Platform']
        },
        {
          name: 'Containerization',
          technologies: ['Docker', 'Kubernetes', 'Container Orchestration']
        },
        {
          name: 'Infrastructure as Code',
          technologies: ['PowerShell Scripting', 'Automation', 'Configuration Management']
        },
        {
          name: 'Performance Optimization',
          technologies: ['Redis Caching', 'CDN', 'Load Balancing', 'Auto-scaling']
        }
      ],
      realApplication: 'Achieved 99.99894% cost reduction through cloud migration (RM 2M+ annual savings). Implemented Redis caching achieving 60% performance improvement.',
      relatedProjects: [1, 3],
      color: colors.secondary
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity & Compliance',
      icon: <Shield className="w-6 h-6" />,
      proficiency: 'Expert',
      yearsExperience: 10,
      briefDescription: 'Embedding security throughout system design, not as afterthought but as architectural principle.',
      whatThisMeans: 'Understanding regulatory requirements across jurisdictions and translating legal language into technical controls.',
      technicalCapabilities: [
        {
          name: 'Security Architecture',
          technologies: ['Multi-layer Defense', 'Zero Trust Principles', 'Security by Design']
        },
        {
          name: 'Access Control',
          technologies: ['RBAC', 'Multi-Factor Authentication (MFA)', 'Certificate-based Authentication', 'Single Sign-On']
        },
        {
          name: 'Data Protection',
          technologies: ['Encryption at Rest/Transit', 'Information Rights Management (IRM)', 'Data Loss Prevention']
        },
        {
          name: 'Network Security',
          technologies: ['Firewall Configuration', 'Network Segmentation', 'VPN', 'Secure Remote Access']
        }
      ],
      realApplication: 'Implemented seven-jurisdiction data privacy framework for multinational manufacturing. Achieved ISO 27001 alignment for enterprise systems.',
      relatedProjects: [1, 3, 6, 7],
      color: colors.error
    }
  ];

  // Lightbox Component
  const Lightbox = ({ images, currentIndex, onClose }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(currentIndex);
    
    const goToNext = () => setCurrentImageIndex((prev) => (prev + 1) % images.length);
    const goToPrev = () => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    
    useEffect(() => {
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
        if (e.key === 'ArrowRight') goToNext();
        if (e.key === 'ArrowLeft') goToPrev();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);
    
    return (
      <div className="fixed inset-0 bg-black/95 backdrop-blur-lg z-[100] flex items-center justify-center p-4"
        onClick={onClose}>
        <button onClick={onClose} className="absolute top-6 right-6 text-white hover:text-gray-300 z-10">
          <X className="w-8 h-8" />
        </button>
        
        <button onClick={(e) => { e.stopPropagation(); goToPrev(); }}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10">
          <ChevronLeft className="w-10 h-10" />
        </button>
        
        <button onClick={(e) => { e.stopPropagation(); goToNext(); }}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10">
          <ChevronRight className="w-10 h-10" />
        </button>
        
        <div className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}>
          <img src={images[currentImageIndex]} alt={`Project image ${currentImageIndex + 1}`}
            className="max-w-full max-h-full object-contain rounded-lg" />
          
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full">
            {currentImageIndex + 1} / {images.length}
          </div>
        </div>
      </div>
    );
  };

  // NavBar Component
  const NavBar = () => (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg border-b' : 'bg-transparent'}`} 
      style={{ borderColor: colors.border }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: colors.primary }}>
              <span className="text-white font-bold">KA</span>
            </div>
            <div className="hidden md:block">
              <span className="text-lg font-semibold" style={{ color: colors.dark }}>Kamarularifin Azman</span>
              <span className="ml-2 text-sm px-2 py-1 rounded-full" style={{ backgroundColor: `${colors.primary}10`, color: colors.primary }}>
                MSc Big Data Analytics
              </span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {['Home', 'Timeline', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button key={item} onClick={() => setActiveSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors ${activeSection === item.toLowerCase() ? 'border-b-2' : 'text-gray-700 hover:text-gray-900'}`}
                  style={{ color: activeSection === item.toLowerCase() ? colors.primary : colors.textPrimary,
                    borderColor: activeSection === item.toLowerCase() ? colors.primary : 'transparent' }}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button className="px-4 py-2 text-sm font-medium rounded-lg flex items-center gap-2 transition-all hover:shadow-sm"
              style={{ backgroundColor: colors.primary, color: 'white' }}>
              <Download className="w-4 h-4" /> Download CV
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b animate-slideDown" style={{ borderColor: colors.border }}>
          <div className="px-2 pt-2 pb-3 space-y-1">
            {['Home', 'Timeline', 'Projects', 'Skills', 'Contact'].map((item) => (
              <button key={item} onClick={() => { setActiveSection(item.toLowerCase()); setMobileMenuOpen(false); }}
                className={`block w-full text-left px-3 py-2 text-base font-medium rounded-md transition-colors ${
                  activeSection === item.toLowerCase() ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                style={{ color: activeSection === item.toLowerCase() ? colors.primary : colors.dark,
                  backgroundColor: activeSection === item.toLowerCase() ? `${colors.primary}10` : 'transparent' }}>
                {item}
              </button>
            ))}
            <div className="px-3 py-4 border-t" style={{ borderColor: colors.border }}>
              <button className="w-full px-4 py-2 text-sm font-medium rounded-lg flex items-center justify-center gap-2"
                style={{ backgroundColor: colors.primary, color: 'white' }}>
                <Download className="w-4 h-4" /> Download CV
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );

  // Hero Component
  const Hero = () => (
    <section className="min-h-screen pt-16 relative overflow-hidden" style={{ backgroundColor: colors.light }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
              style={{ backgroundColor: `${colors.primary}10`, color: colors.primary }}>
              <TrendingUp className="w-4 h-4" />
              Enterprise Architect | Digital Transformation Leader | Data-Driven Strategist
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ color: colors.dark }}>
              Kamarularifin Azman
            </h1>
            
            <p className="text-lg mb-8 leading-relaxed" style={{ color: colors.textSecondary }}>
              Technology executive with 13+ years architecting enterprise-scale digital transformations across manufacturing, energy, performing arts, and corporate sectors. 
              MSc in Applied Computing (Big Data Analytics, CGPA 3.98/4.0) combining technical depth with strategic business acumen.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                "Systems Architect: Designed enterprise platforms serving 50,000+ users across multinational operations",
                "Transformation Catalyst: Led digital transformations achieving measurable ROI and operational efficiency gains",
                "Data Scientist: Applied machine learning and predictive analytics to optimise complex systems",
                "Crisis Leader: Maintained business continuity with zero operational disruption during unprecedented challenges",
                "Governance Expert: Implemented multi-jurisdictional compliance frameworks (PDPA, GDPR, ISO 27001, NIST)"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: `${colors.primary}10`, color: colors.primary }}>
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <span style={{ color: colors.textSecondary }}>{item}</span>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Experience', value: '13+', sublabel: 'Years', color: colors.primary },
                { label: 'Cost Savings', value: 'MYR 10M+', sublabel: 'Accumulated', color: colors.success },
                { label: 'Infrastructure', value: '70%', sublabel: 'Optimisation', color: colors.accent },
                { label: 'Analytics', value: 'MSc', sublabel: 'CGPA 3.98/4.0', color: colors.secondary }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border hover:shadow-md transition-shadow" 
                  style={{ borderColor: colors.border }}>
                  <div className="text-2xl md:text-3xl font-bold mb-1" style={{ color: stat.color }}>
                    {stat.value}
                  </div>
                  <div className="text-sm" style={{ color: colors.textPrimary }}>{stat.label}</div>
                  {stat.sublabel && <div className="text-xs mt-1" style={{ color: colors.textSecondary }}>{stat.sublabel}</div>}
                </div>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-4">
              <button onClick={() => setActiveSection('projects')}
                className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all hover:shadow-md hover:-translate-y-0.5"
                style={{ backgroundColor: colors.primary, color: 'white' }}>
                View Strategic Projects <ChevronRight className="w-4 h-4" />
              </button>
              <button onClick={() => { setActiveSection('timeline'); setShowLearnings(true); }}
                className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all hover:shadow-md hover:-translate-y-0.5"
                style={{ backgroundColor: colors.secondary, color: 'white' }}>
                Explore Learning Journey <GraduationCap className="w-4 h-4" />
              </button>
              <a href="mailto:kamarularifin.azman1@jicloud.com"
                className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 border transition-all hover:shadow-md"
                style={{ borderColor: colors.border, backgroundColor: colors.card, color: colors.textPrimary }}>
                <Mail className="w-4 h-4" /> Contact Me
              </a>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-8 border hover:shadow-xl transition-shadow" 
            style={{ borderColor: colors.border }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.accent}10` }}>
                <Layers className="w-6 h-6" style={{ color: colors.accent }} />
              </div>
              <div>
                <h3 className="text-xl font-bold" style={{ color: colors.dark }}>Strategic Positioning</h3>
                <p className="text-sm mt-1" style={{ color: colors.textSecondary }}>Bridging C-suite vision with executable technology architecture</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="p-4 rounded-lg border" style={{ borderColor: colors.border, backgroundColor: `${colors.primary}5` }}>
                <div className="text-sm font-semibold mb-3" style={{ color: colors.primary }}>Enterprise Architecture Value Chain</div>
                <div className="grid grid-cols-4 gap-2 text-center">
                  {['Vision', 'Architecture', 'Execution', 'Governance'].map((step, idx) => (
                    <div key={idx} className="relative">
                      <div className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center text-sm font-bold"
                        style={{ backgroundColor: colors.primary, color: 'white' }}>
                        {idx + 1}
                      </div>
                      <div className="text-xs font-medium" style={{ color: colors.textPrimary }}>{step}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2" style={{ color: colors.dark }}>
                  <Sparkles className="w-4 h-4" /> Strategic Enterprise Projects
                </h4>
                <div className="space-y-3">
                  {projects.slice(0, 3).map((project, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg border hover:border-blue-300 transition-colors" 
                      style={{ borderColor: colors.border }}>
                      <div className="p-1.5 rounded" style={{ backgroundColor: `${colors.primary}10` }}>
                        <Building className="w-4 h-4" style={{ color: colors.primary }} />
                      </div>
                      <div>
                        <div className="font-medium" style={{ color: colors.textPrimary }}>{project.title}</div>
                        <div className="text-sm" style={{ color: colors.textSecondary }}>{project.company} • {project.year}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="pt-6 border-t" style={{ borderColor: colors.border }}>
                <h4 className="font-semibold mb-3" style={{ color: colors.dark }}>Sector Expertise</h4>
                <div className="flex flex-wrap gap-2">
                  {['Manufacturing', 'Energy', 'Performing Arts', 'Corporate', 'Legal', 'Aerospace/Defense'].map((item, idx) => (
                    <div key={idx} className="px-3 py-1.5 text-sm rounded-full transition-all hover:scale-105 border"
                      style={{ backgroundColor: `${colors.primary}5`, color: colors.textPrimary, borderColor: colors.border }}>
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Enhanced Timeline Component
  const Timeline = () => (
    <section className="py-20" style={{ backgroundColor: colors.light }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <h2 className="text-3xl font-bold" style={{ color: colors.dark }}>
              Complete Professional & Academic Journey
            </h2>
            <button onClick={() => setShowLearnings(!showLearnings)}
              className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all hover:shadow-md"
              style={{ backgroundColor: showLearnings ? colors.secondary : colors.primary, color: 'white' }}>
              {showLearnings ? (
                <>
                  <Calendar className="w-5 h-5" />
                  Show Timeline View
                </>
              ) : (
                <>
                  <GraduationCap className="w-5 h-5" />
                  Show Learning Journey
                </>
              )}
            </button>
          </div>
          
          <p className="text-lg max-w-2xl mx-auto" style={{ color: colors.textSecondary }}>
            {showLearnings 
              ? "Explore the complete evolution of capabilities and insights from foundation to executive leadership"
              : "Complete timeline showing academic foundation through professional progression"
            }
          </p>
        </div>
        
        {/* Educational Journey Visualization */}
        {showLearnings && (
          <div className="mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 border mb-8" style={{ borderColor: colors.border }}>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2" style={{ color: colors.dark }}>
                <Sparkles className="w-5 h-5" />
                The Completed Educational Foundation
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    level: 'Foundation',
                    year: '2008-2009',
                    cgpa: '3.58/4.0',
                    focus: 'Foundation in Information Technology',
                    institution: 'UNITEN'
                  },
                  {
                    level: "Bachelor's",
                    year: '2009-2012',
                    cgpa: '3.01/4.0',
                    focus: 'Information Technology',
                    institution: 'UNITEN'
                  },
                  {
                    level: "Master's",
                    year: '2024-2025',
                    cgpa: '3.98/4.0',
                    focus: 'Applied Computing: Big Data Analytics',
                    institution: 'UTP'
                  }
                ].map((stage, idx) => (
                  <div key={idx} className="p-4 rounded-lg border" style={{ borderColor: colors.border }}>
                    <div className="text-sm font-semibold mb-2" style={{ color: colors.primary }}>
                      {stage.level}
                    </div>
                    <div className="text-lg font-bold mb-2" style={{ color: colors.dark }}>
                      CGPA: {stage.cgpa}
                    </div>
                    <div className="text-sm mb-2" style={{ color: colors.textPrimary }}>
                      {stage.institution} • {stage.year}
                    </div>
                    <div className="text-sm" style={{ color: colors.textSecondary }}>
                      {stage.focus}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {/* Complete Timeline */}
        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 h-full w-0.5"
            style={{ backgroundColor: colors.border }}></div>
          
          {combinedTimeline.map((item, index) => {
            const isEducation = item.type === 'education';
            const isLeft = index % 2 === 0;
            const learning = learningJourney[item.id];
            
            return (
              <div key={item.id}>
                {/* Timeline Item */}
                <div className={`relative mb-12 md:flex ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline Dot */}
                  <div className={`absolute left-5 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full border-4 z-10`}
                    style={{ 
                      backgroundColor: item.color,
                      borderColor: colors.card,
                      top: '1.5rem'
                    }}></div>
                  
                  {/* Year Badge - Mobile */}
                  <div className="md:hidden mb-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                      style={{ backgroundColor: `${item.color}10`, color: item.color }}>
                      {item.year}
                      {item.type === 'education' && ' • Academic'}
                      {item.type === 'experience' && ' • Professional'}
                    </span>
                  </div>
                  
                  {/* Content Card */}
                  <div className={`ml-12 md:ml-0 md:w-5/12 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow"
                      style={{ borderColor: colors.border }}>
                      
                      {/* Year Badge - Desktop */}
                      <div className="hidden md:flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 rounded-full text-sm font-medium"
                            style={{ backgroundColor: `${item.color}10`, color: item.color }}>
                            {item.year}
                          </span>
                          <span className="px-2 py-1 rounded-full text-xs border"
                            style={{ 
                              backgroundColor: isEducation ? `${colors.secondary}5` : `${colors.success}5`,
                              color: isEducation ? colors.secondary : colors.success,
                              borderColor: colors.border
                            }}>
                            {isEducation ? 'Academic' : 'Professional'}
                          </span>
                        </div>
                        {item.duration && (
                          <span className="text-sm" style={{ color: colors.textSecondary }}>
                            {item.duration}
                          </span>
                        )}
                      </div>
                      
                      {/* Header */}
                      <div className="flex items-start gap-3 mb-4">
                        <div className="p-2 rounded-lg" style={{ backgroundColor: `${item.color}10` }}>
                          {item.icon}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold mb-1" style={{ color: colors.textPrimary }}>
                            {item.title}
                          </h3>
                          <div className="text-sm font-medium mb-1" style={{ color: item.color }}>
                            {item.subtitle || item.company}
                          </div>
                          <div className="flex items-center gap-2 text-sm" style={{ color: colors.textSecondary }}>
                            <Building className="w-4 h-4" />
                            <span>{item.institution || item.company}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm mt-1" style={{ color: colors.textSecondary }}>
                            <MapPin className="w-4 h-4" />
                            <span>{item.location}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Learning Journey Content */}
                      {showLearnings && learning && (
                        <div className="mb-6 p-4 rounded-lg border" 
                          style={{ 
                            backgroundColor: `${colors.secondary}5`,
                            borderColor: colors.border
                          }}>
                          <div className="flex items-center gap-2 mb-3">
                            <GraduationCap className="w-4 h-4" style={{ color: colors.secondary }} />
                            <h4 className="text-sm font-semibold" style={{ color: colors.secondary }}>
                              Learning Insight
                            </h4>
                          </div>
                          <p className="text-sm mb-4" style={{ color: colors.textSecondary }}>
                            {learning.whatILearned}
                          </p>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <div className="text-xs font-semibold mb-2 uppercase tracking-wide"
                                style={{ color: colors.textSecondary }}>
                                Transition Insight
                              </div>
                              <p className="text-xs" style={{ color: colors.textSecondary }}>
                                {learning.transitionInsight}
                              </p>
                            </div>
                            <div>
                              <div className="text-xs font-semibold mb-2 uppercase tracking-wide"
                                style={{ color: colors.textSecondary }}>
                                Skills Acquired
                              </div>
                              <div className="flex flex-wrap gap-1">
                                {learning.skillsGained.map((skill, idx) => (
                                  <span key={idx} className="px-2 py-0.5 text-xs rounded-full"
                                    style={{ 
                                      backgroundColor: `${colors.primary}10`,
                                      color: colors.primary
                                    }}>
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {/* CGPA for Education */}
                      {item.cgpa && (
                        <div className="mb-4">
                          <span className="px-3 py-1 rounded-full text-sm font-bold"
                            style={{ 
                              backgroundColor: `${colors.accent}10`,
                              color: colors.accent
                            }}>
                            CGPA: {item.cgpa}
                          </span>
                        </div>
                      )}
                      
                      {/* Dissertation Link for Masters */}
                      {item.dissertationLink && (
                        <div className="mb-4 p-3 rounded-lg border" 
                          style={{ 
                            backgroundColor: `${colors.primary}5`,
                            borderColor: colors.border
                          }}>
                          <div className="text-sm font-semibold mb-1" style={{ color: colors.primary }}>
                            Research Output:
                          </div>
                          <a 
                            href={item.dissertationLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3 py-1 rounded text-sm font-medium transition-all hover:shadow-sm"
                            style={{ 
                              backgroundColor: `${colors.primary}10`,
                              color: colors.primary
                            }}
                          >
                            <FileText className="w-4 h-4" />
                            View Research Dashboard & Paper
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                      
                      {/* Achievements */}
                      <div>
                        <h4 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: colors.textPrimary }}>
                          <CheckCircle className="w-4 h-4" />
                          {isEducation ? 'Key Highlights' : 'Key Achievements'}
                        </h4>
                        <ul className="space-y-2">
                          {item.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                                style={{ backgroundColor: item.color }}></div>
                              <span className="text-sm" style={{ color: colors.textSecondary }}>
                                {achievement}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Transition Indicator */}
                {showLearnings && index < combinedTimeline.length - 1 && (
                  <div className="relative mb-8">
                    <div className="flex justify-center">
                      <div className="w-32 h-px" style={{ backgroundColor: colors.border }}></div>
                    </div>
                    <div className="flex justify-center mt-2">
                      <div className="px-4 py-2 rounded-full text-xs font-medium flex items-center gap-2"
                        style={{ 
                          backgroundColor: `${colors.accent}10`,
                          color: colors.accent
                        }}>
                        <ArrowUpRight className="w-3 h-3" />
                        {combinedTimeline[index + 1].type === 'education' ? 'Academic Progression →' : 'Career Evolution →'}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
        {/* Career Progression Summary */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border" 
          style={{ borderColor: colors.border }}>
          <h3 className="text-xl font-bold text-center mb-6" style={{ color: colors.dark }}>
            Career Progression: From Technical Foundation to Strategic Leadership
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                phase: 'Foundation',
                years: '2008-2012',
                focus: 'Technical Education & Early Exposure',
                achievements: 'Bachelor\'s in IT, Multimedia Specialization, Internship at PETRONAS',
                icon: <GraduationCap className="w-5 h-5" />
              },
              {
                phase: 'Formation',
                years: '2012-2016',
                focus: 'Enterprise Architecture & Governance',
                achievements: 'Legal Workbench, Board Systems, Information Management',
                icon: <Server className="w-5 h-5" />
              },
              {
                phase: 'Expansion',
                years: '2016-2022',
                focus: 'Enterprise Scale & Digital Transformation',
                achievements: '50,000+ user platforms, COVID-19 crisis management, Cloud migration',
                icon: <TrendingUp className="w-5 h-5" />
              },
              {
                phase: 'Strategic Leadership',
                years: '2019-Present',
                focus: 'C-suite Strategy & Industry 4.0',
                achievements: 'Department establishment, Multi-jurisdictional compliance, Data Science',
                icon: <Target className="w-5 h-5" />
              }
            ].map((phase, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg border hover:shadow-sm transition-shadow"
                style={{ borderColor: colors.border }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.primary}10` }}>
                    {React.cloneElement(phase.icon, { style: { color: colors.primary } })}
                  </div>
                  <div>
                    <h4 className="font-bold" style={{ color: colors.textPrimary }}>{phase.phase}</h4>
                    <div className="text-sm" style={{ color: colors.textSecondary }}>{phase.years}</div>
                  </div>
                </div>
                <div className="text-sm font-medium mb-2" style={{ color: colors.primary }}>
                  {phase.focus}
                </div>
                <p className="text-sm" style={{ color: colors.textSecondary }}>
                  {phase.achievements}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  // Projects Section Component
  const ProjectsSection = () => {
    const filteredProjects = filter === 'all' 
      ? projects 
      : projects.filter(p => p.category.includes(filter));

    const categories = ['all', ...new Set(projects.flatMap(p => p.category))];

    return (
      <section className="py-20" style={{ backgroundColor: colors.light }} id="projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ color: colors.dark }}>Strategic Project Portfolio</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: colors.textSecondary }}>
              Enterprise-scale solutions with documented case studies, measurable outcomes, and executive impact
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.slice(0, 8).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                  filter === cat 
                    ? 'shadow-md' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                style={{
                  backgroundColor: filter === cat ? colors.primary : colors.border,
                  color: filter === cat ? 'white' : colors.textPrimary
                }}
              >
                {cat === 'all' ? 'All Projects' : cat}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="bg-white rounded-xl shadow-sm border overflow-hidden cursor-pointer group hover:shadow-md transition-all hover:-translate-y-1"
                style={{ borderColor: colors.border }}
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  {project.assets?.images && project.assets.images.length > 0 ? (
                    <img 
                      src={project.assets.images[0]} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center">
                      <Database className="w-12 h-12" style={{ color: colors.border }} />
                    </div>
                  )}
                  <div className="absolute top-4 right-4 z-30">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/90 backdrop-blur-sm"
                      style={{ color: colors.primary }}>
                      {project.category[0]}
                    </span>
                  </div>
                </div>
                
                {/* Project Header */}
                <div className="p-6">
                  {/* Strategic Badge */}
                  {project.strategicContext && (
                    <div className="mb-3">
                      <span className="px-2 py-1 text-xs rounded-full border flex items-center gap-1 w-fit"
                        style={{ 
                          backgroundColor: `${colors.primary}5`,
                          color: colors.primary,
                          borderColor: colors.border
                        }}>
                        <Target className="w-3 h-3" />
                        Strategic Initiative
                      </span>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{ 
                        backgroundColor: project.category.includes('Data Science') ? `${colors.accent}10` : `${colors.primary}10`,
                        color: project.category.includes('Data Science') ? colors.accent : colors.primary
                      }}>
                      {project.category[0]}
                    </span>
                    <div className="flex items-center gap-2 text-sm" style={{ color: colors.textSecondary }}>
                      <Calendar className="w-4 h-4" />
                      {project.year}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold mb-3 group-hover:text-blue-600 transition-colors"
                    style={{ color: colors.textPrimary }}>
                    {project.title}
                  </h3>
                  
                  <div className="text-sm mb-4" style={{ color: colors.textSecondary }}>
                    {project.role} • {project.company}
                  </div>
                  
                  {/* Problem Framing Preview */}
                  <div className="mb-4">
                    <div className="text-xs font-semibold mb-1 uppercase tracking-wide"
                      style={{ color: colors.textSecondary }}>
                      Executive Challenge
                    </div>
                    <p className="text-sm line-clamp-2" style={{ color: colors.textSecondary }}>
                      {project.problemFraming?.coreChallenge || project.subtitle}
                    </p>
                  </div>
                  
                  {/* Category Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.category.slice(0, 3).map((tag, i) => (
                      <span key={i} className="px-2 py-1 text-xs rounded border"
                        style={{ 
                          backgroundColor: colors.light,
                          color: colors.textSecondary,
                          borderColor: colors.border
                        }}>
                        {tag}
                      </span>
                    ))}
                    {project.category.length > 3 && (
                      <span className="px-2 py-1 text-xs rounded border"
                        style={{ 
                          backgroundColor: colors.light,
                          color: colors.textSecondary,
                          borderColor: colors.border
                        }}>
                        +{project.category.length - 3}
                      </span>
                    )}
                  </div>
                  
                  {/* Key Metric Preview */}
                  {project.metrics && (
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg mb-4"
                      style={{ backgroundColor: `${colors.success}10` }}>
                      <Target className="w-4 h-4" style={{ color: colors.success }} />
                      <span className="text-sm font-medium" style={{ color: colors.success }}>
                        {Object.values(project.metrics)[0]}
                      </span>
                      <span className="text-xs" style={{ color: colors.textSecondary }}>
                        {Object.keys(project.metrics)[0]}
                      </span>
                    </div>
                  )}
                </div>
                
                {/* Project Footer */}
                <div className="border-t px-6 py-4" style={{ borderColor: colors.border }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm" style={{ color: colors.textSecondary }}>
                      <Clock className="w-4 h-4" />
                      {project.duration}
                    </div>
                    <button className="font-medium flex items-center gap-1 group-hover:gap-2 transition-all"
                      style={{ color: colors.primary }}>
                      View Details
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // Project Modal Content Component
  const ProjectModalContent = ({ project }) => (
    <div className="space-y-8">
      {/* Strategic Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-3"
              style={{ 
                backgroundColor: `${colors.primary}10`,
                color: colors.primary
              }}>
              <Target className="w-4 h-4" />
              Strategic Initiative
            </div>
            <h3 className="text-2xl font-bold mb-2" style={{ color: colors.dark }}>
              {project.title}
            </h3>
            <p className="text-lg" style={{ color: colors.textPrimary }}>
              {project.subtitle}
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium mb-1" style={{ color: colors.textSecondary }}>
              DURATION
            </div>
            <div className="text-lg font-bold" style={{ color: colors.primary }}>
              {project.duration}
            </div>
          </div>
        </div>
        
        {/* Problem Framing Card */}
        {project.problemFraming && (
          <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl p-6 border mb-6"
            style={{ borderColor: colors.border }}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.error}10` }}>
                    <BookOpen className="w-5 h-5" style={{ color: colors.error }} />
                  </div>
                  <h4 className="font-bold text-lg" style={{ color: colors.dark }}>
                    Problem Framing
                  </h4>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-semibold mb-2" style={{ color: colors.textPrimary }}>
                      Business Context
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
                      {project.problemFraming.businessContext}
                    </p>
                  </div>
                  <div>
                    <div className="text-sm font-semibold mb-2" style={{ color: colors.textPrimary }}>
                      The Core Challenge
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
                      {project.problemFraming.coreChallenge}
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.success}10` }}>
                    <Briefcase className="w-5 h-5" style={{ color: colors.success }} />
                  </div>
                  <h4 className="font-bold text-lg" style={{ color: colors.dark }}>
                    Strategic Insight
                  </h4>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-semibold mb-2" style={{ color: colors.textPrimary }}>
                      Systemic Insight
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
                      {project.problemFraming.systemicInsight}
                    </p>
                  </div>
                  {project.problemFraming.universalRelevance && (
                    <div>
                      <div className="text-sm font-semibold mb-2" style={{ color: colors.textPrimary }}>
                        Why This Matters
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
                        {project.problemFraming.universalRelevance}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Executive Impact Dashboard */}
      {project.executiveImpact && (
        <div className="mb-8">
          <h4 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ color: colors.dark }}>
            <TrendingUp className="w-5 h-5" />
            Impact
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {Object.entries(project.executiveImpact).map(([key, value], idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 border hover:shadow-sm transition-shadow"
                style={{ borderColor: colors.border }}>
                <div className="text-sm font-medium mb-2" style={{ color: colors.textSecondary }}>
                  {key.split(/(?=[A-Z])/).join(' ')}
                </div>
                <div className="text-lg font-bold " style={{ color: colors.primary }}>
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Solution Approach */}
      {project.solutionApproach && (
        <div className="space-y-6">
          <h4 className="font-bold text-lg flex items-center gap-2" style={{ color: colors.dark }}>
            <Layers className="w-5 h-5" />
            Solution Architecture
          </h4>
          <div className="space-y-4">
            {project.solutionApproach.map((section, idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 border hover:shadow-sm transition-shadow"
                style={{ borderColor: colors.border }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ backgroundColor: `${colors.primary}10`, color: colors.primary }}>
                    {idx + 1}
                  </div>
                  <h5 className="font-semibold" style={{ color: colors.primary }}>
                    {section.title}
                  </h5>
                </div>
                <p className="text-sm" style={{ color: colors.textSecondary }}>
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Measurable Outcomes */}
      {project.measurableOutcomes && (
        <div className="space-y-6">
          <h4 className="font-bold text-lg flex items-center gap-2" style={{ color: colors.dark }}>
            <BarChart className="w-5 h-5" />
            Measurable Outcomes
          </h4>
          
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(project.measurableOutcomes).map(([category, outcomes], idx) => (
              <div key={idx} className="space-y-3">
                <h5 className="font-semibold text-sm flex items-center gap-2"
                  style={{ color: colors.primary }}>
                  <CheckCircle className="w-4 h-4" />
                  {category.split(/(?=[A-Z])/).join(' ')}
                </h5>
                <div className="space-y-2">
                  {outcomes.map((outcome, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                        style={{ backgroundColor: colors.success }}></div>
                      <span className="text-sm" style={{ color: colors.textSecondary }}>
                        {outcome}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Technologies & Frameworks */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h4 className="font-bold text-lg flex items-center gap-2" style={{ color: colors.dark }}>
            <Server className="w-5 h-5" />
            Technologies Deployed
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, i) => (
              <span key={i} className="px-3 py-1.5 text-sm rounded-lg border"
                style={{ 
                  backgroundColor: `${colors.secondary}10`,
                  color: colors.secondary,
                  borderColor: colors.border
                }}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {project.frameworks && (
          <div className="space-y-3">
            <h4 className="font-bold text-lg flex items-center gap-2" style={{ color: colors.dark }}>
              <ShieldCheck className="w-5 h-5" />
              Framework Compliance
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.frameworks.map((framework, i) => (
                <span key={i} className="px-3 py-1.5 text-sm rounded-lg border flex items-center gap-2"
                  style={{ 
                    backgroundColor: `${colors.primary}5`,
                    color: colors.primary,
                    borderColor: colors.border
                  }}>
                  <CheckCircle className="w-3 h-3" />
                  {framework}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Performance Metrics */}
      {project.metrics && (
        <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl p-6 border"
          style={{ borderColor: colors.border }}>
          <h4 className="font-bold text-lg text-center mb-6 flex items-center justify-center gap-2"
            style={{ color: colors.dark }}>
            <Target className="w-5 h-5" />
            Performance Metrics
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {Object.entries(project.metrics).map(([key, value]) => (
              <div key={key} className="text-center p-4">
                <div className="text font-bold mb-2" style={{ color: colors.primary }}>
                  {value}
                </div>
                <div className="text-sm font-medium tracking-wide" style={{ color: colors.textSecondary }}>
                  {key.split(/(?=[A-Z])/).join(' ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // Skills Section
  const SkillsSection = () => (
    <section className="py-20" style={{ backgroundColor: colors.light }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" style={{ color: colors.dark }}>Technical Expertise</h2>
          <p className="text-lg max-w-3xl mx-auto" style={{ color: colors.textSecondary }}>
            Comprehensive capabilities across enterprise technology stack with 13+ years practical application
          </p>
        </div>

        <div className="space-y-6 mb-12">
          {competencyAreas.map((area) => (
            <div key={area.id} className={`bg-white rounded-xl shadow-sm border overflow-hidden transition-all ${
              expandedSkill === area.id ? 'shadow-lg' : 'hover:shadow-md'}`}
              style={{ borderColor: colors.border }}>
              
              <div className="p-6 cursor-pointer" onClick={() => setExpandedSkill(expandedSkill === area.id ? null : area.id)}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg" style={{ backgroundColor: `${area.color}10` }}>
                      {React.cloneElement(area.icon, { style: { color: area.color } })}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold" style={{ color: colors.dark }}>{area.title}</h3>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="px-3 py-1 rounded-full text-sm font-medium"
                          style={{ backgroundColor: `${area.color}10`, color: area.color }}>
                          {area.proficiency} • {area.yearsExperience} years
                        </span>
                      </div>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 transition-transform ${expandedSkill === area.id ? 'rotate-180' : ''}`} 
                    style={{ color: colors.textSecondary }} />
                </div>
                
                <p className="mt-4 text-sm" style={{ color: colors.textSecondary }}>{area.briefDescription}</p>
                
                <div className="flex flex-wrap gap-2 mt-4">
                  {area.technicalCapabilities[0].technologies.slice(0, 4).map((tech, idx) => (
                    <span key={idx} className="px-2 py-1 text-xs rounded border"
                      style={{ backgroundColor: colors.light, color: colors.textSecondary, borderColor: colors.border }}>
                      {tech}
                    </span>
                  ))}
                  {area.technicalCapabilities[0].technologies.length > 4 && (
                    <span className="px-2 py-1 text-xs rounded border"
                      style={{ backgroundColor: colors.light, color: colors.textSecondary, borderColor: colors.border }}>
                      +{area.technicalCapabilities[0].technologies.length - 4} more
                    </span>
                  )}
                </div>
              </div>
              
              {expandedSkill === area.id && (
                <div className="border-t p-6" style={{ borderColor: colors.border }}>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-bold mb-3" style={{ color: colors.dark }}>What This Means</h4>
                      <p className="leading-relaxed" style={{ color: colors.textSecondary }}>{area.whatThisMeans}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-bold mb-3" style={{ color: colors.dark }}>Technical Capabilities</h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        {area.technicalCapabilities.map((category, idx) => (
                          <div key={idx} className="space-y-2">
                            <h5 className="font-semibold text-sm" style={{ color: area.color }}>{category.name}</h5>
                            <div className="flex flex-wrap gap-2">
                              {category.technologies.map((tech, i) => (
                                <span key={i} className="px-3 py-1 text-sm rounded-lg border"
                                  style={{ backgroundColor: `${colors.secondary}10`, color: colors.secondary, borderColor: colors.border }}>
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl p-6 border" style={{ borderColor: colors.border }}>
                      <h4 className="font-bold mb-3" style={{ color: colors.dark }}>Real Application</h4>
                      <p className="leading-relaxed mb-4" style={{ color: colors.textSecondary }}>{area.realApplication}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Contact Component
  const Contact = () => (
    <section className="py-20" style={{ backgroundColor: colors.light }} id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" style={{ color: colors.dark }}>Get In Touch</h2>
          <p className="text-lg mx-auto" style={{ color: colors.textSecondary }}>
            Available for consulting, leadership roles, and strategic advisory in digital transformation
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl p-6 border hover:shadow-lg transition-shadow" style={{ borderColor: colors.border }}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${colors.primary}10` }}>
              <Mail className="w-6 h-6" style={{ color: colors.primary }} />
            </div>
            <h3 className="font-bold mb-2" style={{ color: colors.dark }}>Email</h3>
            <a href="mailto:kamarularifin.azman1@jicloud.com" className="block mb-2 hover:underline" style={{ color: colors.primary }}>
              kamarularifin.azman1@jicloud.com
            </a>
            <div className="mt-4 pt-4 border-t" style={{ borderColor: colors.border }}>
              <a href="mailto:kamarularifin.azman1@jicloud.com"
                className="block w-full px-4 py-2 text-sm font-medium rounded-lg text-center transition-all hover:shadow-sm"
                style={{ backgroundColor: colors.primary, color: 'white' }}>
                Send Message
              </a>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 border hover:shadow-lg transition-shadow" style={{ borderColor: colors.border }}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${colors.primary}10` }}>
              <Linkedin className="w-6 h-6" style={{ color: colors.primary }} />
            </div>
            <h3 className="font-bold mb-2" style={{ color: colors.dark }}>Professional Profile</h3>
            <a href="https://linkedin.com/kamarularifin-azman" target="_blank" rel="noopener noreferrer" 
              className="block mb-2 hover:underline" style={{ color: colors.primary }}>
              linkedin.com/kamarularifin-azman
            </a>
            <div className="mt-4 pt-4 border-t" style={{ borderColor: colors.border }}>
              <a href="https://linkedin.com/kamarularifin-azman" target="_blank" rel="noopener noreferrer"
                className="block w-full px-4 py-2 text-sm font-medium rounded-lg text-center transition-all hover:shadow-sm"
                style={{ backgroundColor: colors.dark, color: 'white' }}>
                View Profile
              </a>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 border hover:shadow-lg transition-shadow" style={{ borderColor: colors.border }}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${colors.primary}10` }}>
              <Database className="w-6 h-6" style={{ color: colors.primary }} />
            </div>
            <h3 className="font-bold mb-2" style={{ color: colors.dark }}>Research Portfolio</h3>
            <a href="https://gray-river-012fc1a00.3.azurestaticapps.net" target="_blank" rel="noopener noreferrer" 
              className="block mb-2 hover:underline" style={{ color: colors.primary }}>
              Interactive Dashboard
            </a>
            <div className="mt-4 pt-4 border-t" style={{ borderColor: colors.border }}>
              <a href="https://gray-river-012fc1a00.3.azurestaticapps.net" target="_blank" rel="noopener noreferrer"
                className="block w-full px-4 py-2 text-sm font-medium rounded-lg text-center transition-all hover:shadow-sm"
                style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`, color: 'white' }}>
                View Research
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Footer
  const Footer = () => (
    <footer className="py-6 border-t" style={{ backgroundColor: colors.dark, color: '#94a3b8', borderColor: colors.border }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: colors.primary }}>
              <span className="text-white font-bold">KA</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">Kamarularifin Azman</p>
              <p className="text-xs mt-1">Strategic Technology Leader | Kuala Lumpur, Malaysia</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a href="mailto:kamarularifin.azman1@jicloud.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="w-4 h-4" /> <span>Email</span>
            </a>
            <a href="https://linkedin.com/kamarularifin-azman" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors">
              <Linkedin className="w-4 h-4" /> <span>LinkedIn</span>
            </a>
            <a href="https://gray-river-012fc1a00.3.azurestaticapps.net" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors">
              <Database className="w-4 h-4" /> <span>Research</span>
            </a>
          </div>
          
          <div className="text-center lg:text-right">
            <p className="text-xs">© 2025 Kamarularifin Azman</p>
            <p className="text-xs mt-1">MSc Applied Computing (Big Data Analytics)</p>
          </div>
        </div>
      </div>
    </footer>
  );

  // Main render
  const renderSection = () => {
    switch(activeSection) {
      case 'home': return <Hero />;
      case 'timeline': return <Timeline />;
      case 'projects': return <ProjectsSection />;
      case 'skills': return <SkillsSection />;
      case 'contact': return <Contact />;
      default: return <Hero />;
    }
  };

  return (
    <div className="min-h-screen">
      <NavBar />
      {renderSection()}
      <Footer />
      
      {selectedProject && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center z-10" style={{ borderColor: colors.border }}>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 rounded-full text-sm font-medium"
                    style={{ backgroundColor: `${colors.primary}10`, color: colors.primary }}>
                    {selectedProject.category[0]}
                  </span>
                  <span className="text-sm" style={{ color: colors.textSecondary }}>{selectedProject.year}</span>
                </div>
                <h3 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>{selectedProject.title}</h3>
                {selectedProject.subtitle && (
                  <p className="text-sm mt-1" style={{ color: colors.textSecondary }}>{selectedProject.subtitle}</p>
                )}
                <div className="flex items-center gap-3 mt-1">
                  <Building className="w-4 h-4" style={{ color: colors.textSecondary }} />
                  <span style={{ color: colors.textSecondary }}>{selectedProject.company}</span>
                </div>
              </div>
              <button onClick={() => setSelectedProject(null)} className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                style={{ color: colors.textSecondary }}>
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6">
              {selectedProject.assets?.images && selectedProject.assets.images.length > 0 && (
                <div className="mb-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    {selectedProject.assets.images.slice(0, 4).map((img, idx) => (
                      <div key={idx} className="relative rounded-lg overflow-hidden group cursor-pointer"
                        onClick={() => { setCurrentImageIndex(idx); setLightboxOpen(true); }}>
                        <img src={img} alt={`${selectedProject.title} - Image ${idx + 1}`}
                          className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                          <Eye className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="text-sm font-medium mb-1" style={{ color: colors.textSecondary }}>ROLE</div>
                  <div className="font-semibold" style={{ color: colors.textPrimary }}>{selectedProject.role}</div>
                </div>
                <div>
                  <div className="text-sm font-medium mb-1" style={{ color: colors.textSecondary }}>DURATION</div>
                  <div className="font-semibold" style={{ color: colors.textPrimary }}>{selectedProject.duration}</div>
                </div>
              </div>
              
              <ProjectModalContent project={selectedProject} />
            </div>
          </div>
        </div>
      )}
      
      {lightboxOpen && selectedProject && selectedProject.assets?.images && (
        <Lightbox images={selectedProject.assets.images} currentIndex={currentImageIndex} onClose={() => setLightboxOpen(false)} />
      )}
    </div>
  );
};

export default Portfolio;