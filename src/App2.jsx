import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Download, Mail, Linkedin, ExternalLink, ChevronRight, 
  Code, Database, Shield, BarChart, Zap, Users, Award, Briefcase, 
  GraduationCap, FileText, Presentation, Calendar, MapPin, Building, 
  Layers, Cloud, Server, Cpu, TrendingUp, Globe, ShieldCheck,
  CheckCircle, ArrowUpRight, Clock, Target, Rocket, Sparkles,
  ChevronLeft, ChevronDown, Search, Filter, Eye, Maximize2,
  Minimize2, Download as DownloadIcon, File, Link, Home,
  Settings, Bell, Lock, QrCode, PenTool,
  BookOpen, ArrowRight, Home as HomeIcon,
  GitBranch, Cpu as CpuIcon, Target as TargetIcon,
  Zap as ZapIcon, Users as UsersIcon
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
    primary: '#1e40af',    // Deep Blue
    secondary: '#0f766e',  // Teal
    accent: '#7c3aed',     // Purple
    success: '#059669',    // Emerald 600
    warning: '#d97706',    // Amber 600
    error: '#dc2626',      // Red 600
    dark: '#1e293b',       // Slate 800
    light: '#f8fafc',      // Slate 50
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
      whatILearned: "This academic immersion formalised my intuitive understanding of systems optimisation through rigorous mathematical and computational frameworks. I discovered that the patterns I'd observed across manufacturing, energy, and organisational systems could be modelled, predicted, and optimised through machine learning. The research on cyber-physical systems revealed that the future of Industry 4.0 isn't just about connecting machines—it's about creating adaptive systems that learn and optimise autonomously. This capstone synthesised 12+ years of practical experience with cutting-edge data science methodology.",
      transitionInsight: "From practitioner to theorist back to practitioner—now with the analytical frameworks to explain why my architectural intuitions worked. This equipped me to not just implement transformations, but to quantify their impact and optimize their design using data science.",
      skillsGained: ["Machine Learning", "Predictive Analytics", "Optimization Theory", "Research Methodology", "Data Science Frameworks"]
    },
    'current': {
      whatILearned: "Starting a digital solutions department from zero taught me to translate executive vision into executable architecture without existing infrastructure or precedent. I learned that manufacturing transformation isn't technology deployment—it's organisational change management where technology enables new capabilities but people and processes determine success. Leading Malaysia e-Invoicing compliance ahead of mandate taught me the value of proactive rather than reactive transformation. Most importantly: transformation doesn't require perfect systems—it requires good-enough systems deployed with clear governance.",
      transitionInsight: "From corporate environments with established infrastructure to startup mentality within an established company. I learned to build rather than inherit, to architect from first principles, and to establish credibility through early wins that fund larger ambitions.",
      skillsGained: ["Digital Strategy", "Department Building", "Regulatory Compliance", "Industry 4.0 Architecture", "Executive Stakeholder Management"]
    },
    'dfp': {
      whatILearned: "COVID-19 became the ultimate test of everything I'd learned about resilience, business continuity, and digital transformation. I discovered that cultural institutions could transform just as rapidly as technology companies when crisis demands it. Achieving 99.99894% cost reduction taught me that optimisation isn't about expensive enterprise solutions—it's about questioning assumptions and finding elegant simplicity. Working directly with a CEO taught me to communicate technical complexity in business language and to understand that executive decisions balance factors invisible to technical teams.",
      transitionInsight: "From enterprise oil & gas to performing arts exposed me to completely different organisational culture, budget constraints, and stakeholder expectations. I learned that transformation principles are universal, but implementation must adapt to context. Crisis taught me the difference between theoretical resilience and tested resilience.",
      skillsGained: ["Crisis Leadership", "Cloud Economics", "Digital Monetization", "Executive Communication", "Business Continuity"]
    },
    'pdt': {
      whatILearned: "Managing group-wide platforms serving 50,000+ users taught me that scale changes everything—what works for 100 users breaks at 10,000. I learned that enterprise architecture isn't about technical elegance—it's about creating systems that non-technical people can use intuitively. Developing the Technology Challenge platform taught me how digital platforms can enable organisational strategy (in this case, open innovation). Collaborating across multiple corporate divisions taught me that enterprise transformation requires coalition-building, not just technical competence.",
      transitionInsight: "From legal division's focused domain to enterprise-wide scope. I learned to think in systems rather than solutions, to design for adoption rather than features, and to measure success by organisational impact rather than technical metrics.",
      skillsGained: ["Enterprise Scale", "User Adoption", "Change Management", "Platform Thinking", "Cross-functional Collaboration"]
    },
    'legal': {
      whatILearned: "This was my formation period where I learned the fundamentals of enterprise architecture, governance, and information management. Working in Group Legal taught me that information isn't neutral—it carries risk, obligations, and strategic implications. Every document tells a story; every system embeds assumptions about how work should flow. I learned that governance isn't bureaucracy—it's how organisations maintain coherence as they scale. Building systems for board-level executives taught me that stakeholder management and change management matter more than technical sophistication.",
      transitionInsight: "From intern to executive-level technology capability lead in four years. I learned that career progression comes from solving increasingly complex problems, that specialisation opens doors (legal tech), and that understanding business context differentiates IT professionals from IT technicians.",
      skillsGained: ["Information Architecture", "Governance Design", "Risk Management", "Executive Stakeholder Management", "Legal Technology"]
    },
    'intern': {
      whatILearned: "This is where I discovered that technology could transform how organisations communicate and operate. Building interactive annual reports taught me that digital isn't just 'paper on screen'—it's fundamentally different medium enabling interactivity, multimedia, and user-directed exploration. I learned to translate business requirements into technical specifications and to deliver under deadline pressure.",
      transitionInsight: "From academic theory to professional practice. I learned that real-world projects have constraints (budgets, deadlines, stakeholder expectations) that don't exist in university, and that communication skills matter as much as technical skills.",
      skillsGained: ["Digital Communication", "Project Delivery", "Stakeholder Management", "Technical Translation", "Multimedia Development"]
    }
  };

  // Combined Timeline Data (Education + Experience)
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
    // 2012: Intern
    {
      id: 'intern',
      type: 'experience',
      year: '2012',
      title: 'Intern',
      subtitle: 'Digital Media & Communications',
      company: 'PETRONAS GAS Berhad',
      location: 'Kuala Lumpur City Centre, Malaysia',
      achievements: [
        'Developed Interactive Annual Report using Javascript & Flash',
        'Supported international and domestic public affairs operations',
        'Assisted group communications and event management'
      ],
      duration: '6 months',
      color: colors.warning,
      icon: <FileText className="w-5 h-5" />
    }
  ].sort((a, b) => {
    const yearA = parseInt(a.year.split('-')[0]);
    const yearB = parseInt(b.year.split('-')[0]);
    return yearB - yearA;
  });

  // Enhanced Projects Data with New Structure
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
      
      // Problem Framing Structure
      problemFraming: {
        businessContext: "A discrete manufacturing organisation operating across aerospace, defence, electronics, and maritime sectors faced a critical transformation challenge. The company had evolved through decades of incremental technology adoption, resulting in a fragmented digital landscape—isolated ERP systems, disconnected operational technology (OT) and information technology (IT) environments, manual compliance workflows, and limited real-time visibility into manufacturing operations.",
        coreChallenge: "How do you modernise a complex manufacturing enterprise with deeply embedded legacy systems while maintaining operational continuity, ensuring regulatory compliance across seven jurisdictions, and building the digital foundation necessary for Industry 4.0 and 5.0 capabilities—all without disrupting production or compromising security?",
        systemicInsight: "This wasn't a technology replacement project—it was an organisational nervous system upgrade. Manufacturing operations had developed organically over decades, creating information silos that prevented enterprise-wide visibility, decision-making agility, and adaptive response to market changes.",
        universalRelevance: "Every manufacturing organisation faces this transition point: when incremental technology additions accumulate into architectural debt that constrains growth. The Industry 4.0 transformation isn't about individual technologies—it's about creating connected, intelligent, adaptive systems."
      },
      
      strategicContext: {
        businessChallenge: "Transition from Industry 3.0 to 4.0/5.0 readiness while maintaining secure operations and regulatory compliance in a discrete manufacturing environment.",
        executiveConcerns: [
          "Scalability constraints for digital initiatives",
          "Regulatory exposure across multiple jurisdictions",
          "Cybersecurity vulnerabilities in OT/IT integration",
          "Limited real-time operational visibility",
          "Competitive pressure for Industry 4.0 capabilities"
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
          content: "Established foundational digital environment from ground zero: Designed and deployed secure internal intranet platform with Redis caching (60% performance improvement), implemented domain governance, email infrastructure, and application hosting architecture, created site monitoring systems with real-time operational visibility."
        },
        {
          title: "Regulatory & Compliance Enablement",
          content: "Built compliance-by-design architecture: Delivered Malaysia e-Invoicing compliance integration with SAP ECC 6.0 (completed 3 weeks ahead of mandate deadline), developed comprehensive multi-jurisdictional data privacy framework covering seven regulatory regimes (PDPA Malaysia, GDPR EU, BDSG Germany, APPI Japan, UAE FDL, CCPA USA, ASEAN Framework)."
        },
        {
          title: "Enterprise Systems Integration & SAP Modernisation",
          content: "Created strategic roadmap for core business systems evolution: Developed comprehensive SAP ECC 6.0 to S/4HANA migration blueprint with phased implementation approach, designed and built application infrastructure optimisation strategy incorporating containerisation (Docker) and orchestration."
        },
        {
          title: "Industry 4.0 Transformation Roadmap",
          content: "Established pathway for intelligent manufacturing capabilities: Designed IoT integration architecture for manufacturing floor connectivity, developed machine learning implementation framework for predictive maintenance and quality optimisation, created data analytics infrastructure for real-time manufacturing intelligence."
        },
        {
          title: "Cybersecurity & Governance by Design",
          content: "Embedded security throughout digital architecture: Implemented multi-layered security controls (firewall segmentation, TLS encryption, token-based authentication, RBAC), developed cybersecurity policies aligned with ISO 27001 and NIST frameworks, created operations and maintenance playbooks for sustainable system management."
        }
      ],
      
      measurableOutcomes: {
        strategicAchievements: [
          "Established Digital Solutions department from zero baseline to full operational capability",
          "Delivered Malaysia e-Invoicing regulatory compliance 3 weeks ahead of mandatory deadline",
          "Implemented seven-jurisdiction data privacy compliance framework (first in company history)",
          "Created comprehensive Industry 4.0 transformation roadmap with executive buy-in"
        ],
        technicalPerformance: [
          "Achieved 60% application infrastructure performance improvement through Redis caching implementation",
          "Deployed enterprise intranet platform serving 300+ users with 99.9% uptime",
          "Designed SAP S/4HANA migration architecture with risk-mitigated phased approach",
          "Implemented secure OT-IT integration patterns meeting CyberSecurity Malaysia standards"
        ],
        businessImpact: [
          "Enabled regulatory compliance avoiding potential penalties and operational disruption",
          "Reduced infrastructure costs through architecture optimisation and cloud-ready design",
          "Positioned organisation for scalable Industry 4.0 capabilities (IoT, ML, advanced automation)",
          "Improved decision-making velocity through real-time operational visibility"
        ]
      },
      
      technologies: ["Windows Server 2016", "Hyper-V", "VMware", "Apache", "Docker", "PHP", "PowerShell (PS1)", "MariaDB/MySQL", "NoSQL", "Redis", "SAP ECC 6.0", "S/4HANA", "IoT", "Machine Learning", "APIs", "Webhooks", "HTTPS/TLS", "Token-based Authentication", "RBAC", "Firewall", "DNS", "TCP/IP", "Git", "npm", "Node.js", "Adobe API"],
      
      frameworks: ["PDPA (Malaysia Act 709)", "ASEAN Data Privacy Framework", "GDPR (EU)", "BDSG (Germany)", "APPI (Japan)", "UAE FDL No.45", "CCPA (USA)", "ISO 27001", "ISO 9001", "ISO 14001", "ISO 45001", "EN 9100", "NIST Cybersecurity Framework", "MCMC Regulations", "CyberSecurity Malaysia MyVAC-3-GUI-4-IR4-v1"],
      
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
          "/src/files/Screenshot 2025-12-24 143543.png"
        ],
        documents: [
          { name: "Industry 4.0 Roadmap.pptx", icon: Presentation, size: "4.3 MB", link: "/src/files/20240222_ContravesExtranetSolutions.pdf" }
        ]
      }
    },
    {
      id: 2,
      title: "Big Data Analytics Research",
      category: ["Data Science", "Research", "Innovation", "Machine Learning", "Optimisation"],
      year: "2024-2025",
      company: "Universiti Teknologi PETRONAS (UTP) - Academic Research",
      role: "Research Scholar (Master of Science in Applied Computing)",
      duration: "2024-2025 (1.5 years)",
      subtitle: "Cyber-Physical System Optimisation for Smart Energy Markets",
      
      problemFraming: {
        businessContext: "The global energy sector is undergoing fundamental transformation driven by market liberalisation, renewable energy integration, demand volatility, and carbon constraints. Small Modular Reactors (SMRs) represent next-generation nuclear technology offering flexible, scalable clean energy—but their economic viability depends on operational flexibility in responsive energy markets.",
        coreChallenge: "How do you optimise energy system operations when the optimisation space itself is constantly shifting—where demand fluctuates unpredictably, market prices vary in real-time, environmental conditions change dynamically, and carbon valuations evolve? Traditional deterministic models fail because they assume stable conditions.",
        systemicInsight: "Energy systems are not static infrastructure—they're dynamic organisms responding continuously to market forces, environmental constraints, and societal needs. The research insight: what if we stopped treating uncertainty as a problem to be minimised and instead embraced it as an inherent characteristic of complex adaptive systems?",
        universalRelevance: "This research addresses a fundamental challenge in systems thinking: how do you make optimal decisions when the system itself is in constant flux? The methodological innovation has implications beyond energy: financial markets, supply chain networks, healthcare systems, manufacturing operations."
      },
      
      strategicContext: {
        businessChallenge: "Optimising cyber-physical systems in liberalised energy markets requiring real-time adaptability to volatility and carbon valuation constraints.",
        executiveConcerns: [
          "Lack of integrated frameworks for market-responsive energy systems",
          "Inability to incorporate carbon valuation in optimisation models",
          "Limited forecasting accuracy under market uncertainty",
          "Need for flexible operational strategies in deregulated markets"
        ],
        innovationPositioning: "Novel SMR Φ* framework integrating golden ratio (φ = 1.618...) principles with machine learning for dynamic equilibrium"
      },
      
      innovationValue: {
        novelApproach: "SMR Φ* framework integrating golden ratio (φ = 1.618...) mathematical principles from natural systems",
        marketRelevance: "Industry-ready framework applicable to smart energy systems and Industry 4.0 transformation",
        academicRigor: "CGPA 3.98/4.0 with validated predictive models and published research",
        scalability: "Methodology applicable beyond energy to any complex adaptive system facing decision-making under uncertainty"
      },
      
      solutionApproach: [
        {
          title: "SMR Φ Optimisation Framework Development",
          content: "Created novel theoretical and computational framework: Developed mathematical optimisation model leveraging golden ratio (φ) principles for dynamic equilibrium, integrated flexible operational constraints: load following, frequency response, market participation, incorporated multi-objective optimisation: economic return, operational safety, market responsiveness."
        },
        {
          title: "Machine Learning & Predictive Analytics",
          content: "Built comprehensive predictive modelling ecosystem: Implemented time series forecasting models (ARIMA, LSTM neural networks) for multi-horizon energy demand prediction, developed electricity market price prediction algorithms incorporating historical patterns and external variables, created ensemble methods combining multiple ML techniques for enhanced accuracy."
        },
        {
          title: "Cyber-Physical System Integration Architecture",
          content: "Designed IoT-enabled monitoring and control framework: Architected real-time data acquisition systems for physical energy infrastructure, developed automated decision-making algorithms linking prediction to action, implemented responsive control mechanisms with safety parameter enforcement."
        },
        {
          title: "Digital Analytics & Decision Support",
          content: "Created visualisation and analytical tools: Developed interactive dashboards using Python (Matplotlib, Seaborn) and MATLAB, implemented real-time performance monitoring interfaces, created scenario analysis tools for market strategy evaluation."
        }
      ],
      
      researchContributions: {
        academicAchievements: [
          "Completed MSc Applied Computing (Big Data Analytics) with CGPA 3.98/4.0",
          "Recipient: High Achiever Award (Graduate on Time)",
          "Published dissertation: 'SMR Φ*: Cyber-Physical System Optimisation for Flexible Operation in Market Responsive Energy Systems'"
        ],
        methodologicalInnovation: [
          "Advanced state-of-art in cyber-physical energy system optimisation through mathematical-ML integration",
          "Created validated predictive models demonstrating high accuracy for energy market forecasting",
          "Established framework with direct industry applicability to smart grid and flexible energy systems"
        ],
        industryRelevance: [
          "Framework addresses real-world challenges in liberalised energy markets",
          "Methodology applicable to Industry 4.0 smart energy transformation",
          "Provides quantifiable improvements in operational flexibility, market responsiveness, and economic performance"
        ]
      },
      
      technologies: ["Python 3.x", "TensorFlow", "Keras", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "cbc", "MATLAB", "Git", "GitHub", "Azure", "AWS", "SQL", "NoSQL"],
      
      academicContext: {
        institution: "Universiti Teknologi PETRONAS (UTP)",
        programme: "Master of Science in Applied Computing",
        specialisation: "Big Data Analytics",
        relevantCourses: ["Machine Learning Analytics", "Real-time Analytics", "Digital Analytics", "IT Project Management", "Digital Innovation & Transformation", "IT Governance, Risk & Compliance"]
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
      category: ["Digital Transformation", "Cost Optimisation", "Digital Workplace", "Crisis Management", "Executive Support", "Cloud Architecture", "Revenue Diversification"],
      year: "2019-2022",
      company: "Dewan Filharmonik PETRONAS (DFP) & Malaysian Philharmonic Orchestra (MPO)",
      role: "Dual Role: IT Specialist (Consultant) & Executive Assistant to CEO",
      duration: "2019-2022 (3 years)",
      subtitle: "Digital Transformation Programme & COVID-19 Crisis Response",
      
      problemFraming: {
        businessContext: "Malaysia's premier national performing arts institutions—Dewan Filharmonik PETRONAS (concert hall) and Malaysian Philharmonic Orchestra (resident orchestra)—operated with traditional business models optimised for physical performances and in-person audiences. The organisations relied heavily on legacy on-premises infrastructure, manual administrative workflows, and revenue streams concentrated in ticket sales and sponsorships.",
        coreChallenge: "How do you transform cultural institutions—built over decades for physical presence and analog operations—into digitally resilient organisations capable of surviving complete disruption of their core business model? The challenge wasn't just technical migration; it was fundamental reimagining: Can an orchestra designed for concert halls thrive in a virtual world?",
        systemicInsight: "This was a test of organisational resilience that revealed a deeper truth: sustainability isn't about avoiding crisis—it's about building adaptive capacity before crisis arrives. The organisations that survived COVID-19 disruption were those that had already invested in digital infrastructure, diversified revenue models, and flexible operational capabilities.",
        universalRelevance: "COVID-19 became the ultimate organisational stress test across every sector. The pattern was consistent: companies with digital foundations pivoted quickly; those without struggled or failed. The lesson extends beyond pandemic response—it's about resilience by design."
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
          content: "Architected comprehensive migration from legacy to cloud-native infrastructure: Led strategic assessment of existing on-premises systems and cost structures, designed cloud migration strategy, implemented serverless architectures for scalability and cost optimisation, deployed automated resource scaling based on demand patterns."
        },
        {
          title: "Digital Operations & Workflow Automation",
          content: "Modernised operational workflows and collaboration systems: Designed and implemented cloud-based workflow management using Microsoft Power Apps and Teams Planner, automated administrative processes across artistic, technical, and administrative functions, streamlined project coordination, executive task management, and cross-departmental collaboration."
        },
        {
          title: "Corporate Digital Presence & Audience Engagement",
          content: "Delivered comprehensive websites and digital engagement platforms: Developed two complete end-to-end corporate websites (DFP and MPO) with modern responsive design, implemented content management systems enabling staff to update content independently, applied SEO optimisation for improved discoverability and audience reach."
        },
        {
          title: "Crisis Response & Virtual Performance Infrastructure (COVID-19)",
          content: "Enabled organisational survival during complete operational disruption: Led rapid deployment of virtual performance capabilities in response to March 2020 lockdown, developed live-streaming infrastructure for broadcast-quality orchestra performances, implemented video-on-demand (VOD) platforms for recorded content distribution."
        },
        {
          title: "Digital Monetisation & Global Brand Strategy",
          content: "Created sustainable revenue diversification: Developed comprehensive digital monetisation blueprint for streaming revenue, established presence across YouTube, Apple Music, Spotify, and major streaming platforms, coordinated with Malaysian Philharmonic Youth Orchestra (MPYO) musicians for content production."
        },
        {
          title: "Executive Support & Strategic Planning",
          content: "Provided high-level executive office support: Served as CEO's 'gatekeeper and gateway' managing executive access and communications, created strategic documentation, board presentations, and executive briefings, facilitated communication between CEO's office, Board of Directors, government agencies, and media partners."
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
      
      technologies: ["Microsoft Azure", "Amazon Web Services (AWS)", "Microsoft Power Apps", "Microsoft Teams", "Microsoft Planner", "Content Management Systems", "WordPress", "HTML5", "CSS3", "JavaScript", "Payment Gateway Integration", "Live Streaming platforms", "Video-on-Demand (VOD) systems", "PHP", "MySQL", "REST APIs"],
      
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
          "/src/files/Screenshot 2025-12-24 at 4.48.26 PM.png"
        ],
        documents: [
          { name: "DFP MPO Website.pdf", icon: FileText, size: "4.5 MB", link: "/src/files/0804 DFPXMPO-Website.pdf" },
          { name: "Digital Solutions.pdf", icon: FileText, size: "11 MB", link: "/src/files/06082020-GD-PostPresent.pdf" }
        ]
      }
    }
    // Additional projects would continue here with similar structure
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
      whatThisMeans: 'This isn\'t about knowing tools—it\'s about understanding how organizations work and architecting technology that amplifies rather than constrains their capabilities. It involves creating integration layers that unify disparate systems, establishing secure data flows, and building infrastructure backbones for future intelligence layers.',
      technicalCapabilities: [
        {
          name: 'Platform Architecture',
          technologies: ['SharePoint 2007/2013/2016', 'Microsoft .NET Framework', 'Cloud Infrastructure (Azure/AWS)', 'Docker', 'Kubernetes (foundational)']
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
      realApplication: 'Designed SharePoint platforms serving 50,000+ users across multinational operations. Architected SAP S/4HANA migration roadmap for discrete manufacturing. Created board management systems handling confidential C-suite documents. Built legal information systems managing 20+ subsidiaries globally.',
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
      whatThisMeans: 'This combines statistical rigor with business understanding—knowing which questions to ask matters more than which algorithms to apply. Focus on practical applications that drive business outcomes rather than theoretical perfection.',
      technicalCapabilities: [
        {
          name: 'Programming',
          technologies: ['Python (NumPy, Pandas, Scikit-learn)', 'MATLAB', 'R (foundational)', 'TensorFlow', 'Keras']
        },
        {
          name: 'Machine Learning',
          technologies: ['Supervised/Unsupervised Learning', 'Neural Networks', 'Deep Learning (LSTM)', 'Ensemble Methods', 'Feature Engineering']
        },
        {
          name: 'Analytics Methods',
          technologies: ['Predictive Modeling', 'Time Series Forecasting', 'Regression Analysis', 'Classification', 'Clustering']
        },
        {
          name: 'Data Management',
          technologies: ['SQL (Microsoft SQL Server, MySQL)', 'NoSQL', 'Redis', 'Data Warehousing Concepts']
        }
      ],
      realApplication: 'Developed SMR Φ* optimization framework for energy systems using TensorFlow and MATLAB (MSc research, CGPA 3.98/4.0). Created predictive models for demand forecasting and market price prediction. Implemented real-time analytics dashboards for manufacturing operations.',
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
      whatThisMeans: 'Understanding when to lift-and-shift vs. re-architect, how to optimize costs, and how to build systems that grow with organizational needs. Focus on creating optionality through flexible, scalable infrastructure.',
      technicalCapabilities: [
        {
          name: 'Cloud Platforms',
          technologies: ['Microsoft Azure (primary)', 'Amazon Web Services (AWS)', 'Google Cloud Platform (foundational)']
        },
        {
          name: 'Containerization',
          technologies: ['Docker', 'Kubernetes (foundational)', 'Container Orchestration']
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
      realApplication: 'Achieved 99.99894% cost reduction through cloud migration at performing arts organization (RM 2M+ annual savings). Implemented Redis caching achieving 60% performance improvement in manufacturing intranet. Designed cloud-ready architecture for SAP S/4HANA migration.',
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
      whatThisMeans: 'Understanding regulatory requirements across jurisdictions and translating legal language into technical controls. Security isn\'t about perfection—it\'s about appropriate risk management aligned with business context.',
      technicalCapabilities: [
        {
          name: 'Security Architecture',
          technologies: ['Multi-layer Defense', 'Zero Trust Principles', 'Security by Design']
        },
        {
          name: 'Access Control',
          technologies: ['RBAC', 'Multi-Factor Authentication (MFA)', 'Certificate-based Authentication', 'Single Sign-On (SSO)']
        },
        {
          name: 'Data Protection',
          technologies: ['Encryption at Rest/Transit', 'Information Rights Management (IRM)', 'Data Loss Prevention (DLP)']
        },
        {
          name: 'Network Security',
          technologies: ['Firewall Configuration', 'Network Segmentation', 'VPN', 'Secure Remote Access']
        }
      ],
      realApplication: 'Implemented seven-jurisdiction data privacy framework for multinational manufacturing. Achieved ISO 27001 alignment for enterprise systems. Built secure board management systems with IRM and device-level controls. Designed business continuity infrastructure with multi-layer security for crisis scenarios.',
      relatedProjects: [1, 3, 6, 7],
      color: colors.error
    },
    {
      id: 'digital-transformation',
      title: 'Digital Transformation & Change Management',
      icon: <TrendingUp className="w-6 h-6" />,
      proficiency: 'Expert',
      yearsExperience: 13,
      briefDescription: 'Understanding that technology transformation is fundamentally organizational transformation.',
      whatThisMeans: 'The hardest problems aren\'t technical—they\'re human. Success requires executive sponsorship, stakeholder alignment, effective communication, training, and realistic change management. Technology enables transformation; people execute it.',
      technicalCapabilities: [
        {
          name: 'Strategic Planning',
          technologies: ['Transformation Roadmapping', 'Phased Implementation', 'Risk Assessment', 'Business Case Development']
        },
        {
          name: 'Stakeholder Management',
          technologies: ['Executive Communication', 'Board Presentations', 'Cross-functional Coordination']
        },
        {
          name: 'Change Leadership',
          technologies: ['Training Program Development', 'User Adoption Strategies', 'Resistance Management']
        },
        {
          name: 'Project Management',
          technologies: ['Agile Methodologies', 'Waterfall', 'Hybrid Approaches', 'Resource Management']
        }
      ],
      realApplication: 'Led Industry 4.0 transformation establishing Digital Solutions department from zero. Navigated performing arts organization through COVID-19 crisis with zero disruption. Managed SAP migration planning across manufacturing operations. Transformed board governance from paper to paperless with 60% efficiency gain.',
      relatedProjects: [1, 3, 4, 5, 6],
      color: colors.success
    }
  ];

  // Frameworks Data
  const frameworksData = {
    'Data Privacy & Protection': [
      { name: 'PDPA (Malaysia Act 709)', context: 'Primary jurisdiction compliance - manufacturing sector' },
      { name: 'GDPR (EU)', context: 'European operations - multinational compliance' },
      { name: 'BDSG (Germany)', context: 'German data protection requirements' },
      { name: 'APPI (Japan)', context: 'Japanese personal information protection' },
      { name: 'UAE FDL No.45', context: 'United Arab Emirates data protection' },
      { name: 'CCPA (USA)', context: 'California consumer privacy act' },
      { name: 'ASEAN Data Privacy Framework', context: 'Regional Southeast Asian framework' }
    ],
    'Information Security': [
      { name: 'ISO 27001', context: 'Information security management system implementation' },
      { name: 'NIST Cybersecurity Framework', context: 'Risk management framework implementation' },
      { name: 'CyberSecurity Malaysia MyVAC-3-GUI-4-IR4-v1', context: 'Malaysian cybersecurity guidelines' }
    ],
    'Quality & Safety Standards': [
      { name: 'ISO 9001', context: 'Quality management systems' },
      { name: 'ISO 14001', context: 'Environmental management systems' },
      { name: 'ISO 45001', context: 'Occupational health and safety' },
      { name: 'EN 9100', context: 'Aerospace quality management' }
    ],
    'Industry Regulations': [
      { name: 'MCMC Regulations', context: 'Malaysian communications regulations' },
      { name: 'Petroleum Regulation 1974', context: 'Energy sector compliance' },
      { name: 'Companies Act 1965', context: 'Corporate governance requirements' }
    ]
  };

  // Certifications Data
  const certifications = [
    { 
      name: "PMP® Project Management Professional - Scheduled", 
      issuer: "Project Management Institute", 
      year: "Jan-2026",
      status: "in-progress"
    },
    { 
      name: "AWS Cloud Practitioner Essentials", 
      issuer: "Amazon Web Services", 
      year: "2024",
      status: "completed"
    },
    { 
      name: "Machine Learning for Business Challenges (AWS)", 
      issuer: "Amazon Web Services", 
      year: "2024",
      status: "completed"
    },
    { 
      name: "Cyber Security Certificate of Appreciation", 
      issuer: "National Cyber Security Agency", 
      year: "2024, 2025",
      status: "completed"
    },
    { 
      name: "Microsoft SharePoint Application Development", 
      issuer: "Microsoft", 
      year: "2016",
      status: "completed"
    },
    { 
      name: "First Aider Certified", 
      issuer: "Cert Academy", 
      year: "2023",
      status: "completed"
    },
    { 
      name: "Environmental Friends (RAS)", 
      issuer: "Department of Environment", 
      year: "2024",
      status: "completed"
    }
  ];

  // Skills Matrix
  const skillsMatrix = {
    "Data Science & Analytics": [
      { skill: "Machine Learning", level: 85, category: "Analytics" },
      { skill: "Big Data Analytics", level: 90, category: "Analytics" },
      { skill: "Real-time Analytics", level: 88, category: "Analytics" },
      { skill: "Predictive Modeling", level: 82, category: "Analytics" },
      { skill: "Python (Pandas, NumPy, Scikit)", level: 88, category: "Programming" },
      { skill: "SQL", level: 90, category: "Database" }
    ],
    "Cloud & Infrastructure": [
      { skill: "Microsoft Azure", level: 85, category: "Cloud" },
      { skill: "Amazon Web Services", level: 80, category: "Cloud" },
      { skill: "Docker/Kubernetes", level: 78, category: "DevOps" },
      { skill: "SAP ECC 6.0/S/4HANA", level: 82, category: "ERP" },
      { skill: "SharePoint", level: 85, category: "Platform" }
    ],
    "Development & Platforms": [
      { skill: "JavaScript", level: 88, category: "Frontend" },
      { skill: "Python", level: 85, category: "Backend" },
      { skill: "PHP", level: 90, category: "Backend" },
      { skill: "HTML5/CSS3", level: 90, category: "Frontend" },
      { skill: ".NET", level: 82, category: "Platform" }
    ],
    "Security & Compliance": [
      { skill: "ISO 27001 Implementation", level: 90, category: "Security" },
      { skill: "GDPR/PDPA Compliance", level: 88, category: "Compliance" },
      { skill: "Cybersecurity Architecture", level: 85, category: "Security" },
      { skill: "Risk Management", level: 82, category: "Management" }
    ]
  };

  // Skills Data for Radar Chart
  const skillsData = {
    categories: [
      "Enterprise Architecture",
      "Digital Transformation",
      "Data Science & Analytics",
      "Cybersecurity",
      "Cloud & Infrastructure",
      "Governance & Compliance",
      "Project Management",
      "Web Administration"
    ],
    values: [92, 88, 85, 90, 82, 87, 89, 94]
  };

  // Image Carousel Component
  const ImageCarousel = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    
    if (!images || images.length === 0) return null;
    
    const goToNext = () => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };
    
    const goToPrev = () => {
      setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    };
    
    const goToImage = (index) => {
      setCurrentIndex(index);
    };
    
    return (
      <div className="relative overflow-hidden rounded-lg" style={{ height: '192px' }}>
        {/* Main Image */}
        <img 
          src={images[currentIndex]} 
          alt={`Project image ${currentIndex + 1}`}
          className="w-full h-full object-cover transition-opacity duration-300 cursor-pointer"
          onClick={() => {
            if (selectedProject) {
              setCurrentImageIndex(currentIndex);
              setLightboxOpen(true);
            }
          }}
        />
        
        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrev();
              }}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1.5 rounded-full transition-colors z-20"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1.5 rounded-full transition-colors z-20"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
        
        {/* Dots Indicator */}
        {images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1.5 z-20">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  goToImage(idx);
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentIndex 
                    ? 'bg-white scale-125' 
                    : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        )}
        
        {/* Image Counter */}
        <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded z-20">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    );
  };

  // Lightbox Component
  const Lightbox = ({ images, currentIndex, onClose }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(currentIndex);
    
    const goToNext = () => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };
    
    const goToPrev = () => {
      setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };
    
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
      <div 
        className="fixed inset-0 bg-black/95 backdrop-blur-lg z-[100] flex items-center justify-center p-4 animate-fadeIn"
        onClick={onClose}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors z-10"
        >
          <X className="w-8 h-8" />
        </button>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            goToPrev();
          }}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10"
        >
          <ChevronLeft className="w-10 h-10" />
        </button>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            goToNext();
          }}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10"
        >
          <ChevronRight className="w-10 h-10" />
        </button>
        
        <div 
          className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <img 
            src={images[currentImageIndex]} 
            alt={`Project image ${currentImageIndex + 1}`}
            className="max-w-full max-h-full object-contain rounded-lg"
          />
          
          {/* Image Counter */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full">
            {currentImageIndex + 1} / {images.length}
          </div>
          
          {/* Download Button */}
          <a 
            href={images[currentImageIndex]}
            download
            className="absolute bottom-6 right-6 bg-black/70 text-white p-3 rounded-full hover:bg-black/90 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <DownloadIcon className="w-6 h-6" />
          </a>
        </div>
      </div>
    );
  };

  // Spider Chart Component
  const SpiderChart = () => {
    const [chartSize, setChartSize] = useState(300);
    const containerRef = useRef(null);

    useEffect(() => {
      const updateChartSize = () => {
        if (containerRef.current) {
          const containerWidth = containerRef.current.clientWidth;
          if (containerWidth < 640) {
            setChartSize(250);
          } else if (containerWidth < 768) {
            setChartSize(320);
          } else if (containerWidth < 1024) {
            setChartSize(350);
          } else {
            setChartSize(400);
          }
        }
      };

      updateChartSize();
      window.addEventListener('resize', updateChartSize);
      return () => window.removeEventListener('resize', updateChartSize);
    }, []);

    const center = chartSize / 2;
    const radius = chartSize * 0.34;
    const numPoints = skillsData.categories.length;
    
    const getCoordinates = (value, index) => {
      const angle = (Math.PI * 2 * index) / numPoints - Math.PI / 2;
      const distance = (value / 100) * radius;
      return {
        x: center + distance * Math.cos(angle),
        y: center + distance * Math.sin(angle)
      };
    };

    // Split labels for better display
    const splitLabelIntoLines = (label) => {
      if (label === 'Data Science & Analytics') return ['Data Science', '& Analytics'];
      if (label === 'Cloud & Infrastructure') return ['Cloud &', 'Infrastructure'];
      if (label === 'Governance & Compliance') return ['Governance', '& Compliance'];
      if (label === 'Enterprise Architecture') return ['Enterprise', 'Architecture'];
      if (label === 'Digital Transformation') return ['Digital', 'Transformation'];
      if (label === 'Project Management') return ['Project', 'Management'];
      return [label];
    };

    // Create labels
    const labels = skillsData.categories.map((category, index) => {
      const coord = getCoordinates(101, index);
      const lines = splitLabelIntoLines(category);
      const textAnchor = coord.x > center + 20 ? 'start' : 
                        coord.x < center - 20 ? 'end' : 'middle';
      
      return (
        <text
          key={index}
          x={coord.x}
          y={coord.y}
          textAnchor={textAnchor}
          dominantBaseline="middle"
          style={{ 
            fontSize: '10px', 
            fontFamily: 'Inter, system-ui, sans-serif',
            fontWeight: 500,
            fill: colors.textPrimary
          }}
        >
          {lines.map((line, lineIndex) => (
            <tspan
              key={lineIndex}
              x={coord.x}
              dy={lineIndex === 0 ? 0 : '1.2em'}
              textAnchor={textAnchor}
            >
              {line}
            </tspan>
          ))}
        </text>
      );
    });

    // Create polygon points
    const polygonPoints = skillsData.values
      .map((value, index) => getCoordinates(value, index))
      .map(coord => `${coord.x},${coord.y}`)
      .join(' ');

    // Create axis lines
    const axisLines = skillsData.categories.map((_, index) => {
      const end = getCoordinates(100, index);
      return (
        <line
          key={index}
          x1={center}
          y1={center}
          x2={end.x}
          y2={end.y}
          stroke={colors.border}
          strokeWidth="1"
        />
      );
    });

    // Create grid circles
    const gridCircles = [25, 50, 75, 100].map((percent, index) => (
      <circle
        key={index}
        cx={center}
        cy={center}
        r={(percent / 100) * radius}
        fill="none"
        stroke={colors.border}
        strokeWidth="1"
        strokeDasharray="5,5"
      />
    ));

    // Create data points
    const dataPoints = skillsData.values.map((value, index) => {
      const coord = getCoordinates(value, index);
      return (
        <g key={index}>
          <circle
            cx={coord.x}
            cy={coord.y}
            r="3"
            fill={colors.primary}
            stroke="white"
            strokeWidth="1.5"
          />
          <text
            x={coord.x + 9}
            y={coord.y - 10}
            textAnchor="middle"
            style={{ 
              fontSize: '9px', 
              fontWeight: 'bold',
              fill: colors.primary
            }}
          >
            {value}%
          </text>
        </g>
      );
    });

    return (
      <div className="bg-white rounded-xl p-6 border" 
           style={{ borderColor: colors.border }}
           ref={containerRef}>
        <h3 className="text-lg font-bold mb-6 text-center" 
            style={{ color: colors.dark }}>
          Skills Proficiency Radar
        </h3>
        
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6">
          {/* Chart Container */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="relative" style={{ width: `${chartSize}px`, height: `${chartSize}px` }}>
              <svg 
                width="100%" 
                height="100%" 
                viewBox={`0 0 ${chartSize} ${chartSize}`}
                preserveAspectRatio="xMidYMid meet"
              >
                {/* Grid circles */}
                {gridCircles}
                
                {/* Axis lines */}
                {axisLines}
                
                {/* Spider polygon */}
                <polygon
                  points={polygonPoints}
                  fill={colors.primary + '20'}
                  stroke={colors.primary}
                  strokeWidth="2"
                />
                
                {/* Data points and labels */}
                {dataPoints}
                
                {/* Category labels */}
                {labels}
              </svg>
            </div>
          </div>
          
          {/* Legend */}
          <div className="w-full lg:w-1/2">
            <h4 className="text-sm font-semibold mb-3 text-center lg:text-left" 
                style={{ color: colors.textPrimary }}>
              Skill Breakdown
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillsData.categories.map((category, index) => (
                <div key={index} className="flex items-center gap-3 p-2 rounded-lg border hover:bg-gray-50 transition-colors"
                     style={{ borderColor: colors.border }}>
                  <div 
                    className="w-3 h-3 rounded-full flex-shrink-0" 
                    style={{ backgroundColor: colors.primary }}
                  ></div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate" 
                         style={{ color: colors.textPrimary }}>
                      {category}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="w-full max-w-32 h-1.5 rounded-full bg-gray-200 mr-2">
                        <div 
                          className="h-full rounded-full"
                          style={{ 
                            width: `${skillsData.values[index]}%`,
                            backgroundColor: colors.primary
                          }}
                        ></div>
                      </div>
                      <span className="text-sm font-bold whitespace-nowrap" 
                            style={{ color: colors.primary }}>
                        {skillsData.values[index]}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Additional Skills Summary */}
            <div className="mt-6 p-4 rounded-lg border" 
                 style={{ 
                   backgroundColor: `${colors.primary}5`,
                   borderColor: colors.border
                 }}>
              <h5 className="text-sm font-semibold mb-2 flex items-center gap-2"
                  style={{ color: colors.primary }}>
                <BarChart className="w-4 h-4" />
                Key Strengths
              </h5>
              <div className="flex flex-wrap gap-2">
                {[
                  { skill: 'Web Administration', level: '94%' },
                  { skill: 'Enterprise Architecture', level: '92%' },
                  { skill: 'Cybersecurity', level: '90%' }
                ].map((item, idx) => (
                  <div key={idx} className="px-3 py-1.5 rounded-full text-xs font-medium"
                       style={{ 
                         backgroundColor: colors.primary,
                         color: 'white'
                       }}>
                    {item.skill}: {item.level}
                  </div>
                ))}
              </div>
            </div>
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
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" 
              style={{ backgroundColor: colors.primary }}>
              <span className="text-white font-bold">KA</span>
            </div>
            <div className="hidden md:block">
              <span className="text-lg font-semibold" style={{ color: colors.dark }}>
                Kamarularifin Azman
              </span>
              <span className="ml-2 text-sm px-2 py-1 rounded-full" 
                style={{ backgroundColor: `${colors.primary}10`, color: colors.primary }}>
                MSc Big Data Analytics
              </span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {['Home', 'Timeline', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setActiveSection(item.toLowerCase());
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === item.toLowerCase() 
                      ? 'border-b-2' 
                      : 'text-gray-700 hover:text-gray-900'
                  }`}
                  style={{
                    color: activeSection === item.toLowerCase() ? colors.primary : colors.textPrimary,
                    borderColor: activeSection === item.toLowerCase() ? colors.primary : 'transparent'
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={() => {
                // Trigger CV download
                const link = document.createElement('a');
                link.href = '#';
                link.download = 'Kamarularifin_Azman_CV.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              className="px-4 py-2 text-sm font-medium rounded-lg flex items-center gap-2 transition-all hover:shadow-sm"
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
              <button
                key={item}
                onClick={() => {
                  setActiveSection(item.toLowerCase());
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`block w-full text-left px-3 py-2 text-base font-medium rounded-md transition-colors ${
                  activeSection === item.toLowerCase()
                    ? 'bg-blue-50'
                    : 'hover:bg-gray-50'
                }`}
                style={{
                  color: activeSection === item.toLowerCase() ? colors.primary : colors.dark,
                  backgroundColor: activeSection === item.toLowerCase() ? `${colors.primary}10` : 'transparent'
                }}
              >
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
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full" 
          style={{ backgroundColor: colors.primary }}></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full"
          style={{ backgroundColor: colors.secondary }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fadeIn">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
                style={{ backgroundColor: `${colors.primary}10`, color: colors.primary }}>
                <TrendingUp className="w-4 h-4" />
                Enterprise Architect | Digital Transformation Leader | Data-Driven Strategist
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ color: colors.dark }}>
                Kamarularifin Azman
              </h1>
              
              <p className="text-lg mb-8 leading-relaxed text-justify" style={{ color: colors.textSecondary }}>
                Technology executive with 13+ years architecting enterprise-scale digital transformations across manufacturing, energy, performing arts, and corporate sectors. MSc in Applied Computing (Big Data Analytics, CGPA 3.98/4.0) combining technical depth with strategic business acumen. Proven track record delivering measurable outcomes: RM 10M+ in accumulated cost savings, 99.99894% infrastructure optimisation, and zero-disruption crisis management during COVID-19.
              </p>
              
              <p className="text-lg mb-8 leading-relaxed text-justify" style={{ color: colors.textSecondary }}>
                Specialises in translating C-suite vision into executable architecture, bridging legacy systems with emerging technologies, and building resilient digital foundations that enable organisational evolution from Industry 3.0 to 5.0.
              </p>
              
              {/* Value Proposition Bullets */}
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
                    <span className="text-justify" style={{ color: colors.textSecondary }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-8">
                <div className="flex items-center gap-2" style={{ color: colors.textSecondary }}>
                  <MapPin className="w-5 h-5" />
                  <span>Kuala Lumpur, Malaysia</span>
                </div>
                <div className="flex items-center gap-2" style={{ color: colors.textSecondary }}>
                  <Building className="w-5 h-5" />
                  <span>Available for Strategic Leadership & Consulting Roles</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Experience', value: '13+', sublabel: 'Years', color: colors.primary },
                { label: 'Cost Savings', value: 'RM 10M+', sublabel: 'Accumulated', color: colors.success },
                { label: 'Infrastructure', value: '99.99894%', sublabel: 'Optimisation', color: colors.accent },
                { label: 'Analytics', value: 'MSc', sublabel: 'CGPA 3.98/4.0', color: colors.secondary }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border hover:shadow-md transition-shadow" 
                  style={{ borderColor: colors.border }}>
                  <div className="text-2xl md:text-3xl font-bold mb-1" style={{ color: stat.color }}>
                    {stat.value}
                  </div>
                  <div className="text-sm" style={{ color: colors.textPrimary }}>
                    {stat.label}
                  </div>
                  {stat.sublabel && (
                    <div className="text-xs mt-1" style={{ color: colors.textSecondary }}>
                      {stat.sublabel}
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setActiveSection('projects')}
                className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all hover:shadow-md hover:-translate-y-0.5"
                style={{ backgroundColor: colors.primary, color: 'white' }}>
                View Strategic Projects
                <ChevronRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => {
                  setActiveSection('timeline');
                  setShowLearnings(true);
                }}
                className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all hover:shadow-md hover:-translate-y-0.5"
                style={{ backgroundColor: colors.secondary, color: 'white' }}>
                Explore Learning Journey
                <GraduationCap className="w-4 h-4" />
              </button>
              <a 
                href="mailto:kamarularifin.azman1@jicloud.com"
                className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 border transition-all hover:shadow-md"
                style={{ 
                  borderColor: colors.border,
                  backgroundColor: colors.card,
                  color: colors.textPrimary
                }}>
                <Mail className="w-4 h-4" />
                Contact Me
              </a>
            </div>
          </div>
          
          {/* Core Expertise Section */}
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
              {/* Value Chain Visualization */}
              <div className="p-4 rounded-lg border" style={{ borderColor: colors.border, backgroundColor: `${colors.primary}5` }}>
                <div className="text-sm font-semibold mb-3" style={{ color: colors.primary }}>
                  Enterprise Architecture Value Chain
                </div>
                <div className="grid grid-cols-4 gap-2 text-center">
                  {[
                    { label: 'Vision', desc: 'C-suite strategy translation', icon: <Target className="w-5 h-5" /> },
                    { label: 'Architecture', desc: 'Enterprise system design', icon: <Layers className="w-5 h-5" /> },
                    { label: 'Execution', desc: 'Digital transformation', icon: <TrendingUp className="w-5 h-5" /> },
                    { label: 'Governance', desc: 'Risk & compliance', icon: <Shield className="w-5 h-5" /> }
                  ].map((step, idx) => (
                    <div key={idx} className="relative">
                      <div className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center text-sm font-bold"
                        style={{ backgroundColor: colors.primary, color: 'white' }}>
                        {step.icon}
                      </div>
                      <div className="text-xs font-medium" style={{ color: colors.textPrimary }}>
                        {step.label}
                      </div>
                      <div className="text-xs" style={{ color: colors.textSecondary }}>
                        {step.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Key Strategic Projects */}
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2" style={{ color: colors.dark }}>
                  <Sparkles className="w-4 h-4" />
                  Strategic Enterprise Projects
                </h4>
                <div className="space-y-3">
                  {projects.slice(0, 3).map((project, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg border hover:border-blue-300 transition-colors" 
                      style={{ borderColor: colors.border }}>
                      <div className="p-1.5 rounded" style={{ 
                        backgroundColor: `${project.category.includes('Enterprise Architecture') ? colors.primary : 
                                        project.category.includes('Data Science') ? colors.accent : colors.secondary}10` 
                      }}>
                        {project.category.includes('Enterprise Architecture') && <Building className="w-4 h-4" style={{ color: colors.primary }} />}
                        {project.category.includes('Data Science') && <Database className="w-4 h-4" style={{ color: colors.accent }} />}
                        {project.category.includes('Crisis Management') && <Shield className="w-4 h-4" style={{ color: colors.secondary }} />}
                      </div>
                      <div>
                        <div className="font-medium" style={{ color: colors.textPrimary }}>
                          {project.title}
                        </div>
                        <div className="text-sm" style={{ color: colors.textSecondary }}>
                          {project.company} • {project.year}
                        </div>
                        {project.executiveImpact && (
                          <div className="text-xs mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: `${colors.success}10`, color: colors.success }}>
                            <TrendingUp className="w-3 h-3" />
                            {Object.values(project.executiveImpact)[0]}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Industry Expertise */}
              <div className="pt-6 border-t" style={{ borderColor: colors.border }}>
                <h4 className="font-semibold mb-3" style={{ color: colors.dark }}>Sector Expertise</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    { industry: 'Manufacturing', focus: 'Industry 4.0/5.0' },
                    { industry: 'Energy', focus: 'Smart Grids' },
                    { industry: 'Performing Arts', focus: 'Digital Monetisation' },
                    { industry: 'Corporate', focus: 'Enterprise Platforms' },
                    { industry: 'Legal', focus: 'Governance Systems' },
                    { industry: 'Aerospace/Defense', focus: 'Secure Operations' }
                  ].map((item, idx) => (
                    <div key={idx} className="px-3 py-1.5 text-sm rounded-full transition-all hover:scale-105 border"
                      style={{ 
                        backgroundColor: `${colors.primary}5`,
                        color: colors.textPrimary,
                        borderColor: colors.border
                      }}>
                      <span className="font-medium">{item.industry}</span>
                      <span className="text-xs ml-1" style={{ color: colors.textSecondary }}>({item.focus})</span>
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

  // Timeline Component
  const Timeline = () => {
    return (
      <section className="py-20" style={{ backgroundColor: colors.light }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
              <h2 className="text-3xl font-bold" style={{ color: colors.dark }}>
                Professional Journey & Learning Evolution
              </h2>
              <button
                onClick={() => setShowLearnings(!showLearnings)}
                className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all hover:shadow-md"
                style={{ 
                  backgroundColor: showLearnings ? colors.secondary : colors.primary,
                  color: 'white'
                }}
              >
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
            
            <p className="text-lg max-w-2xl mx-auto text-justify" style={{ color: colors.textSecondary }}>
              {showLearnings 
                ? "Explore the evolution of capabilities and insights gained across 13+ years of enterprise technology leadership"
                : "Combined education and experience timeline showing progressive development"
              }
            </p>
          </div>
          
          {/* Learning Journey Visualization */}
          {showLearnings && (
            <div className="mb-12">
              <div className="relative h-24 mb-8">
                {/* Learning Arc Line */}
                <svg className="absolute inset-0 w-full h-full">
                  <path 
                    d="M 0,100 Q 250,20 500,100" 
                    stroke={colors.accent}
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="5,5"
                  />
                  {/* Learning Milestone Dots */}
                  {[0, 1, 2, 3, 4, 5].map((pos, idx) => {
                    const x = (idx / 5) * 500;
                    const y = 100 - (idx * 15);
                    return (
                      <g key={idx}>
                        <circle cx={x} cy={y} r="8" fill={colors.primary} />
                        <text 
                          x={x} 
                          y={y - 15} 
                          textAnchor="middle" 
                          className="text-xs font-semibold"
                          style={{ fill: colors.textPrimary }}
                        >
                          {['Foundation', 'Governance', 'Enterprise', 'Crisis', 'Industry 4.0', 'Data Science'][idx]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-8 border mb-8" style={{ borderColor: colors.border }}>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2" style={{ color: colors.dark }}>
                  <Sparkles className="w-5 h-5" />
                  The Emerging Pattern
                </h3>
                <p className="text-lg leading-relaxed text-justify mb-6" style={{ color: colors.textSecondary }}>
                  Across 13 years and 7 major roles, a pattern emerged: Organizations face the same fundamental challenges—fragmentation, inefficiency, risk exposure—just in different contexts. The solution is always architectural: designing systems that create connectivity, enable visibility, and build resilience.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { stage: 'Junior → Intermediate', focus: 'Technical Execution & Governance' },
                    { stage: 'Intermediate → Senior', focus: 'Enterprise Architecture & Scale' },
                    { stage: 'Senior → Leader', focus: 'Digital Transformation & Strategy' },
                    { stage: 'Leader → Executive', focus: 'Data-Driven Decision Making' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 rounded-lg border" style={{ borderColor: colors.border }}>
                      <div className="text-sm font-semibold mb-2" style={{ color: colors.primary }}>
                        {item.stage}
                      </div>
                      <div className="text-sm" style={{ color: colors.textSecondary }}>
                        {item.focus}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {/* Timeline Container */}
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
                      </span>
                    </div>
                    
                    {/* Content Card */}
                    <div className={`ml-12 md:ml-0 md:w-5/12 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                      <div className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow"
                        style={{ borderColor: colors.border }}>
                        
                        {/* Year Badge - Desktop */}
                        <div className="hidden md:flex items-center justify-between mb-4">
                          <span className="px-3 py-1 rounded-full text-sm font-medium"
                            style={{ backgroundColor: `${item.color}10`, color: item.color }}>
                            {item.year}
                          </span>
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
                                What I Learned Here
                              </h4>
                            </div>
                            <p className="text-sm mb-4 text-justify" style={{ color: colors.textSecondary }}>
                              {learning.whatILearned}
                            </p>
                            
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <div className="text-xs font-semibold mb-2 uppercase tracking-wide"
                                  style={{ color: colors.textSecondary }}>
                                  Transition Insight
                                </div>
                                <p className="text-xs text-justify" style={{ color: colors.textSecondary }}>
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
                        
                        {/* Dissertation Link */}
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
                                <span className="text-sm text-justify" style={{ color: colors.textSecondary }}>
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
                          Skill Evolution →
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Synthesis Card */}
          {showLearnings && (
            <div className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border" 
              style={{ borderColor: colors.border }}>
              <h3 className="text-xl font-bold text-center mb-6" style={{ color: colors.dark }}>
                The Synthesis: From Technical Specialist to Strategic Leader
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Technical Depth → Strategic Breadth",
                    description: "Evolved from implementing specific solutions to architecting enterprise systems that align with business strategy and C-suite vision.",
                    icon: <Target className="w-5 h-5" />
                  },
                  {
                    title: "Problem Solving → Pattern Recognition",
                    description: "Shifted from solving discrete technical problems to identifying systemic patterns and designing architectural solutions that prevent recurrence.",
                    icon: <Layers className="w-5 h-5" />
                  },
                  {
                    title: "Individual Contribution → Organisational Enablement",
                    description: "Moved from personal technical excellence to building systems, teams, and capabilities that enable entire organisations to succeed.",
                    icon: <Users className="w-5 h-5" />
                  }
                ].map((insight, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-lg border hover:shadow-sm transition-shadow"
                    style={{ borderColor: colors.border }}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.primary}10` }}>
                        {React.cloneElement(insight.icon, { style: { color: colors.primary } })}
                      </div>
                      <h4 className="font-bold" style={{ color: colors.textPrimary }}>
                        {insight.title}
                      </h4>
                    </div>
                    <p className="text-sm text-justify" style={{ color: colors.textSecondary }}>
                      {insight.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Senior Management Impact Metrics */}
          <div className="mt-12">
            <h4 className="text-xl font-bold text-center mb-6" style={{ color: colors.dark }}>
              Executive-Level Impact
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Digital Transformations', value: '7+', sublabel: 'Enterprise-scale', color: colors.primary, icon: <Target className="w-5 h-5" /> },
                { label: 'Cost Optimisation', value: 'RM 10M+', sublabel: 'Cumulative Savings', color: colors.success, icon: <TrendingUp className="w-5 h-5" /> },
                { label: 'Compliance Frameworks', value: '7', sublabel: 'Jurisdictions', color: colors.error, icon: <ShieldCheck className="w-5 h-5" /> },
                { label: 'User Scale', value: '50,000+', sublabel: 'Platform Users', color: colors.accent, icon: <Users className="w-5 h-5" /> }
              ].map((metric, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border text-center"
                  style={{ borderColor: colors.border }}>
                  <div className="flex justify-center mb-2">
                    <div className="p-2 rounded-lg" style={{ backgroundColor: `${metric.color}10` }}>
                      {React.cloneElement(metric.icon, { style: { color: metric.color } })}
                    </div>
                  </div>
                  <div className="text-2xl md:text-3xl font-bold mb-1" style={{ color: metric.color }}>
                    {metric.value}
                  </div>
                  <div className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                    {metric.label}
                  </div>
                  <div className="text-xs mt-1" style={{ color: colors.textSecondary }}>
                    {metric.sublabel}
                  </div>
                </div>
              ))}
            </div>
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
              PROGRAMME DURATION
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
                    <p className="text-sm text-justify leading-relaxed" style={{ color: colors.textSecondary }}>
                      {project.problemFraming.businessContext}
                    </p>
                  </div>
                  <div>
                    <div className="text-sm font-semibold mb-2" style={{ color: colors.textPrimary }}>
                      The Core Challenge
                    </div>
                    <p className="text-sm text-justify leading-relaxed" style={{ color: colors.textSecondary }}>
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
                    <p className="text-sm text-justify leading-relaxed" style={{ color: colors.textSecondary }}>
                      {project.problemFraming.systemicInsight}
                    </p>
                  </div>
                  {project.problemFraming.universalRelevance && (
                    <div>
                      <div className="text-sm font-semibold mb-2" style={{ color: colors.textPrimary }}>
                        Why This Matters Universally
                      </div>
                      <p className="text-sm text-justify leading-relaxed" style={{ color: colors.textSecondary }}>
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
            Executive Impact Dashboard
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {Object.entries(project.executiveImpact).map(([key, value], idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 border hover:shadow-sm transition-shadow"
                style={{ borderColor: colors.border }}>
                <div className="text-sm font-medium mb-2" style={{ color: colors.textSecondary }}>
                  {key.split(/(?=[A-Z])/).join(' ')}
                </div>
                <div className="text-lg font-bold" style={{ color: colors.primary }}>
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Innovation Value for Research Projects */}
      {project.innovationValue && (
        <div className="mb-8">
          <h4 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ color: colors.dark }}>
            <Sparkles className="w-5 h-5" />
            Innovation Value Proposition
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Object.entries(project.innovationValue).map(([key, value], idx) => (
              <div key={idx} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 border"
                style={{ borderColor: colors.border }}>
                <div className="text-sm font-semibold mb-2 uppercase tracking-wide" style={{ color: colors.accent }}>
                  {key.split(/(?=[A-Z])/).join(' ')}
                </div>
                <div className="text-sm" style={{ color: colors.textPrimary }}>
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
                <p className="text-sm text-justify" style={{ color: colors.textSecondary }}>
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
                      <span className="text-sm text-justify" style={{ color: colors.textSecondary }}>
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

      {/* Research Contributions */}
      {project.researchContributions && (
        <div className="space-y-6">
          <h4 className="font-bold text-lg flex items-center gap-2" style={{ color: colors.dark }}>
            <GraduationCap className="w-5 h-5" />
            Research Contributions
          </h4>
          
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(project.researchContributions).map(([category, contributions], idx) => (
              <div key={idx} className="space-y-3">
                <h5 className="font-semibold text-sm flex items-center gap-2"
                  style={{ color: colors.accent }}>
                  <CheckCircle className="w-4 h-4" />
                  {category.split(/(?=[A-Z])/).join(' ')}
                </h5>
                <div className="space-y-2">
                  {contributions.map((contribution, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                        style={{ backgroundColor: colors.accent }}></div>
                      <span className="text-sm text-justify" style={{ color: colors.textSecondary }}>
                        {contribution}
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
                <div className="text-2xl font-bold mb-2" style={{ color: colors.primary }}>
                  {value}
                </div>
                <div className="text-sm font-medium uppercase tracking-wide" style={{ color: colors.textSecondary }}>
                  {key.split(/(?=[A-Z])/).join(' ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Links Section */}
      {project.links && project.links.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-bold text-lg flex items-center gap-2" style={{ color: colors.dark }}>
            <Globe className="w-5 h-5" />
            Live Links & Resources
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {project.links.map((link, idx) => (
              <a 
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-lg border hover:border-blue-300 transition-all hover:shadow-sm group"
                style={{ 
                  borderColor: colors.border,
                  backgroundColor: `${colors.primary}5`
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded" style={{ backgroundColor: `${colors.primary}10` }}>
                    <link.icon className="w-5 h-5" style={{ color: colors.primary }} />
                  </div>
                  <div>
                    <div className="font-medium group-hover:text-blue-600 transition-colors"
                      style={{ color: colors.textPrimary }}>
                      {link.name}
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4" style={{ color: colors.textSecondary }} />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // Projects Section Component
  const ProjectsSection = () => {
    // Filter projects based on selected category
    const filteredProjects = filter === 'all' 
      ? projects 
      : projects.filter(p => p.category.includes(filter));

    // Get project categories
    const allCategories = ['all'];
    projects.forEach(project => {
      project.category.forEach(cat => {
        if (!allCategories.includes(cat)) {
          allCategories.push(cat);
        }
      });
    });

    return (
      <section className="py-20" style={{ backgroundColor: colors.light }} id="projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ color: colors.dark }}>Strategic Project Portfolio</h2>
            <p className="text-lg max-w-2xl mx-auto text-center" style={{ color: colors.textSecondary }}>
              Enterprise-scale solutions with documented case studies, measurable outcomes, and executive impact
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {allCategories.slice(0, 8).map((cat) => (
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
                    <p className="text-sm line-clamp-2 text-justify" style={{ color: colors.textSecondary }}>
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
                    <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 group-hover:gap-2 transition-all"
                      style={{ color: colors.primary }}>
                      View Details
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Project Modal */}
          {selectedProject && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div 
                className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar" 
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center z-10"
                  style={{ borderColor: colors.border }}>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 rounded-full text-sm font-medium"
                        style={{ 
                          backgroundColor: selectedProject.category.includes('Data Science') ? `${colors.accent}10` : `${colors.primary}10`,
                          color: selectedProject.category.includes('Data Science') ? colors.accent : colors.primary
                        }}>
                        {selectedProject.category[0]}
                      </span>
                      <span className="text-sm" style={{ color: colors.textSecondary }}>
                        {selectedProject.year}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
                      {selectedProject.title}
                    </h3>
                    {selectedProject.subtitle && (
                      <p className="text-sm mt-1" style={{ color: colors.textSecondary }}>
                        {selectedProject.subtitle}
                      </p>
                    )}
                    <div className="flex items-center gap-3 mt-1">
                      <Building className="w-4 h-4" style={{ color: colors.textSecondary }} />
                      <span style={{ color: colors.textSecondary }}>{selectedProject.company}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedProject(null)} 
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    style={{ color: colors.textSecondary }}
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                {/* Modal Content */}
                <div className="p-6">
                  {/* Thumbnail Grid */}
                  {selectedProject.assets?.images && selectedProject.assets.images.length > 0 && (
                    <div className="mb-8">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                        {selectedProject.assets.images.slice(0, 4).map((img, idx) => (
                          <div 
                            key={idx} 
                            className="relative rounded-lg overflow-hidden group cursor-pointer"
                            onClick={() => {
                              setCurrentImageIndex(idx);
                              setLightboxOpen(true);
                            }}
                          >
                            <img 
                              src={img} 
                              alt={`${selectedProject.title} - Image ${idx + 1}`}
                              className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                              <Eye className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                              {idx + 1}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Documents Section */}
                  {selectedProject.assets?.documents && selectedProject.assets.documents.length > 0 && (
                    <div className="bg-gray-50 rounded-lg p-4 border mb-8" style={{ borderColor: colors.border }}>
                      <h4 className="font-semibold mb-3 flex items-center gap-2" style={{ color: colors.textPrimary }}>
                        <FileText className="w-5 h-5" />
                        Project Documents
                      </h4>
                      <div className="space-y-2">
                        {selectedProject.assets.documents.map((doc, idx) => (
                          <a 
                            key={idx}
                            href={doc.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 rounded-lg border hover:border-blue-300 transition-colors group"
                            style={{ 
                              borderColor: colors.border,
                              backgroundColor: 'white'
                            }}
                          >
                            <div className="flex items-center gap-3">
                              <div className="p-2 rounded" style={{ backgroundColor: `${colors.primary}10` }}>
                                <doc.icon className="w-5 h-5" style={{ color: colors.primary }} />
                              </div>
                              <div>
                                <div className="font-medium group-hover:text-blue-600 transition-colors"
                                  style={{ color: colors.textPrimary }}>
                                  {doc.name}
                                </div>
                                <div className="text-sm" style={{ color: colors.textSecondary }}>
                                  {doc.size}
                                </div>
                              </div>
                            </div>
                            <DownloadIcon className="w-5 h-5" style={{ color: colors.textSecondary }} />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Role & Duration */}
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div>
                      <div className="text-sm font-medium mb-1" style={{ color: colors.textSecondary }}>
                        ROLE
                      </div>
                      <div className="font-semibold" style={{ color: colors.textPrimary }}>
                        {selectedProject.role}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-medium mb-1" style={{ color: colors.textSecondary }}>
                        DURATION
                      </div>
                      <div className="font-semibold" style={{ color: colors.textPrimary }}>
                        {selectedProject.duration}
                      </div>
                    </div>
                  </div>
                  
                  {/* Project Modal Content */}
                  <ProjectModalContent project={selectedProject} />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  };

  // Skills Section Component
  const SkillsSection = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [showFrameworks, setShowFrameworks] = useState(false);

    return (
      <section className="py-20" style={{ backgroundColor: colors.light }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ color: colors.dark }}>
              Technical Expertise Across the Transformation Stack
            </h2>
            <p className="text-lg max-w-3xl mx-auto mb-8 text-justify" style={{ color: colors.textSecondary }}>
              Enterprise architect with deep technical capabilities spanning infrastructure, data science, security, and governance. Skills developed through 13 years solving real-world transformation challenges across manufacturing, energy, corporate, and cultural sectors.
            </p>
          </div>

          {/* Category Navigation */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {['all', 'Architecture', 'Data Science', 'Cloud', 'Security', 'Transformation'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat.toLowerCase())}
                className={`px-5 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                  selectedCategory === cat.toLowerCase() 
                    ? 'shadow-md' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                style={{
                  backgroundColor: selectedCategory === cat.toLowerCase() ? colors.primary : colors.border,
                  color: selectedCategory === cat.toLowerCase() ? 'white' : colors.textPrimary
                }}
              >
                {cat === 'all' ? 'All Competencies' : cat}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="space-y-6 mb-12">
            {competencyAreas
              .filter(area => selectedCategory === 'all' || area.id.includes(selectedCategory))
              .map((area) => (
                <div 
                  key={area.id}
                  className={`bg-white rounded-xl shadow-sm border overflow-hidden transition-all ${
                    expandedSkill === area.id ? 'shadow-lg' : 'hover:shadow-md'
                  }`}
                  style={{ borderColor: colors.border }}
                >
                  {/* Skill Header */}
                  <div 
                    className="p-6 cursor-pointer"
                    onClick={() => setExpandedSkill(expandedSkill === area.id ? null : area.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg" style={{ backgroundColor: `${area.color}10` }}>
                          {React.cloneElement(area.icon, { style: { color: area.color } })}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold" style={{ color: colors.dark }}>
                            {area.title}
                          </h3>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="px-3 py-1 rounded-full text-sm font-medium"
                              style={{ backgroundColor: `${area.color}10`, color: area.color }}>
                              {area.proficiency} • {area.yearsExperience} years
                            </span>
                          </div>
                        </div>
                      </div>
                      <ChevronDown className={`w-5 h-5 transition-transform ${
                        expandedSkill === area.id ? 'rotate-180' : ''
                      }`} style={{ color: colors.textSecondary }} />
                    </div>
                    
                    {/* Brief Description */}
                    <p className="mt-4 text-sm text-justify" style={{ color: colors.textSecondary }}>
                      {area.briefDescription}
                    </p>
                    
                    {/* Quick Tech Tags */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {area.technicalCapabilities[0].technologies.slice(0, 4).map((tech, idx) => (
                        <span key={idx} className="px-2 py-1 text-xs rounded border"
                          style={{ 
                            backgroundColor: colors.light,
                            color: colors.textSecondary,
                            borderColor: colors.border
                          }}>
                          {tech}
                        </span>
                      ))}
                      {area.technicalCapabilities[0].technologies.length > 4 && (
                        <span className="px-2 py-1 text-xs rounded border"
                          style={{ 
                            backgroundColor: colors.light,
                            color: colors.textSecondary,
                            borderColor: colors.border
                          }}>
                          +{area.technicalCapabilities[0].technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {/* Expanded Content */}
                  {expandedSkill === area.id && (
                    <div className="border-t p-6" style={{ borderColor: colors.border }}>
                      <div className="space-y-6">
                        {/* What This Means */}
                        <div>
                          <h4 className="font-bold mb-3" style={{ color: colors.dark }}>
                            What This Means
                          </h4>
                          <p className="text-justify leading-relaxed" style={{ color: colors.textSecondary }}>
                            {area.whatThisMeans}
                          </p>
                        </div>
                        
                        {/* Technical Capabilities Grid */}
                        <div>
                          <h4 className="font-bold mb-3" style={{ color: colors.dark }}>
                            Technical Capabilities
                          </h4>
                          <div className="grid md:grid-cols-2 gap-6">
                            {area.technicalCapabilities.map((category, idx) => (
                              <div key={idx} className="space-y-2">
                                <h5 className="font-semibold text-sm" style={{ color: area.color }}>
                                  {category.name}
                                </h5>
                                <div className="flex flex-wrap gap-2">
                                  {category.technologies.map((tech, i) => (
                                    <span key={i} className="px-3 py-1 text-sm rounded-lg border"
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
                            ))}
                          </div>
                        </div>
                        
                        {/* Real Application */}
                        <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl p-6 border"
                          style={{ borderColor: colors.border }}>
                          <h4 className="font-bold mb-3" style={{ color: colors.dark }}>
                            Real Application
                          </h4>
                          <p className="text-justify leading-relaxed mb-4" style={{ color: colors.textSecondary }}>
                            {area.realApplication}
                          </p>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                              Applied in:
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {area.relatedProjects.map(projectId => {
                                const project = projects.find(p => p.id === projectId);
                                return project ? (
                                  <button
                                    key={projectId}
                                    onClick={() => setSelectedProject(project)}
                                    className="px-3 py-1 text-sm rounded-full border hover:border-blue-300 transition-colors"
                                    style={{ 
                                      backgroundColor: `${area.color}5`,
                                      color: area.color,
                                      borderColor: colors.border
                                    }}
                                  >
                                    {project.title.split(' ')[0]}
                                  </button>
                                ) : null;
                              })}
                            </div>
                          </div>
                        </div>
                        
                        {/* Experience Timeline */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                              {area.yearsExperience} years experience
                            </span>
                            <span className="text-sm font-bold" style={{ color: area.color }}>
                              {area.proficiency}
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full" style={{ backgroundColor: colors.border }}>
                            <div 
                              className="h-full rounded-full transition-all duration-1000"
                              style={{ 
                                width: `${Math.min(100, (area.yearsExperience / 13) * 100)}%`,
                                backgroundColor: area.color
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
          </div>
          
          {/* Spider Chart */}
          <div className="mb-12">
            <SpiderChart />
          </div>

          {/* Detailed Skills Matrix */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {Object.entries(skillsMatrix).map(([category, skills], idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-lg p-6 border hover:shadow-xl transition-shadow"
                style={{ borderColor: colors.border }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.primary}10` }}>
                    {category.includes('Data') ? <Database className="w-6 h-6" style={{ color: colors.primary }} /> :
                     category.includes('Cloud') ? <Cloud className="w-6 h-6" style={{ color: colors.primary }} /> :
                     category.includes('Development') ? <Code className="w-6 h-6" style={{ color: colors.primary }} /> :
                     <Shield className="w-6 h-6" style={{ color: colors.primary }} />}
                  </div>
                  <h3 className="text-lg font-bold" style={{ color: colors.textPrimary }}>{category}</h3>
                </div>
                
                <div className="space-y-4">
                  {skills.map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                          {item.skill}
                        </span>
                        <span className="text-sm font-bold" style={{ color: colors.primary }}>
                          {item.level}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full" style={{ backgroundColor: colors.border }}>
                        <div 
                          className="h-full rounded-full transition-all duration-500"
                          style={{ 
                            width: `${item.level}%`,
                            backgroundColor: item.level > 85 ? colors.success : 
                                          item.level > 75 ? colors.primary : colors.secondary
                          }}
                        ></div>
                      </div>
                      <div className="mt-1">
                        <span className="text-xs px-2 py-0.5 rounded-full"
                          style={{ 
                            backgroundColor: `${colors.border}`,
                            color: colors.textSecondary
                          }}>
                          {item.category}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Frameworks Section */}
          <div className="mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 border" style={{ borderColor: colors.border }}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.error}10` }}>
                    <ShieldCheck className="w-6 h-6" style={{ color: colors.error }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold" style={{ color: colors.dark }}>Compliance Frameworks & Standards Experience</h3>
                    <p className="text-sm mt-1" style={{ color: colors.textSecondary }}>
                      Implemented and managed compliance across multiple regulatory regimes
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowFrameworks(!showFrameworks)}
                  className="text-sm font-medium flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-gray-100"
                  style={{ color: colors.primary }}
                >
                  {showFrameworks ? 'Collapse' : 'Expand'}
                  <ChevronDown className={`w-4 h-4 transition-transform ${showFrameworks ? 'rotate-180' : ''}`} />
                </button>
              </div>
              
              {showFrameworks && (
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {Object.entries(frameworksData).map(([category, frameworks]) => (
                    <div key={category} className="space-y-3">
                      <h4 className="font-semibold text-sm flex items-center gap-2" style={{ color: colors.textPrimary }}>
                        <CheckCircle className="w-4 h-4" style={{ color: colors.success }} />
                        {category}
                      </h4>
                      <div className="space-y-2">
                        {frameworks.map((framework, idx) => (
                          <div key={idx} className="p-2 rounded border" style={{ borderColor: colors.border }}>
                            <div className="text-sm font-medium" style={{ color: colors.textPrimary }}>
                              {framework.name}
                            </div>
                            <div className="text-xs" style={{ color: colors.textSecondary }}>
                              {framework.context}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Certifications Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border" style={{ borderColor: colors.border }}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.accent}10` }}>
                  <Award className="w-6 h-6" style={{ color: colors.accent }} />
                </div>
                <div>
                  <h3 className="text-xl font-bold" style={{ color: colors.dark }}>Professional Certifications & Credentials</h3>
                  <p className="text-sm mt-1 text-justify" style={{ color: colors.textSecondary }}>
                    Industry-recognized certifications supporting executive-level technology leadership
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setExpandedCertifications(!expandedCertifications)}
                className="text-sm font-medium flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-gray-100"
                style={{ color: colors.primary }}
              >
                {expandedCertifications ? 'Show Less' : 'Show All'}
                <ChevronDown className={`w-4 h-4 transition-transform ${expandedCertifications ? 'rotate-180' : ''}`} />
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.slice(0, expandedCertifications ? certifications.length : 6).map((cert, idx) => (
                <div key={idx} className="p-4 rounded-lg border hover:border-blue-300 transition-colors group"
                  style={{ borderColor: colors.border }}>
                  <div className="flex items-start gap-3">
                    <div className="p-1.5 rounded" style={{ backgroundColor: `${colors.primary}10` }}>
                      <Award className="w-4 h-4" style={{ color: colors.primary }} />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm group-hover:text-blue-600 transition-colors"
                        style={{ color: colors.textPrimary }}>
                        {cert.name}
                      </div>
                      <div className="text-xs mt-1" style={{ color: colors.textSecondary }}>
                        {cert.issuer} • {cert.year}
                      </div>
                      {cert.status === 'in-progress' && (
                        <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs"
                          style={{ backgroundColor: `${colors.warning}10`, color: colors.warning }}>
                          <Clock className="w-3 h-3" />
                          In Progress
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };

  // Contact Component
  const Contact = () => (
    <section className="py-20" style={{ backgroundColor: colors.light }} id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" style={{ color: colors.dark }}>Get In Touch</h2>
          <p className="text-lg mx-auto text-center" style={{ color: colors.textSecondary }}>
            Available for consulting, leadership roles, and strategic advisory in digital transformation and enterprise architecture
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Contact Card */}
          <div className="bg-white rounded-xl p-6 border hover:shadow-lg transition-shadow"
            style={{ borderColor: colors.border }}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
              style={{ backgroundColor: `${colors.primary}10` }}>
              <Mail className="w-6 h-6" style={{ color: colors.primary }} />
            </div>
            <h3 className="font-bold mb-2" style={{ color: colors.dark }}>Email</h3>
            <a href="mailto:kamarularifin.azman1@jicloud.com" 
              className="block mb-2 hover:underline"
              style={{ color: colors.primary }}>
              kamarularifin.azman1@jicloud.com
            </a>
            <div className="mt-4 pt-4 border-t" style={{ borderColor: colors.border }}>
              <a 
                href="mailto:kamarularifin.azman1@jicloud.com"
                className="block w-full px-4 py-2 text-sm font-medium rounded-lg text-center transition-all hover:shadow-sm"
                style={{ backgroundColor: colors.primary, color: 'white' }}
              >
                Send Message
              </a>
            </div>
          </div>
          
          {/* LinkedIn Card */}
          <div className="bg-white rounded-xl p-6 border hover:shadow-lg transition-shadow"
            style={{ borderColor: colors.border }}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
              style={{ backgroundColor: `${colors.primary}10` }}>
              <Linkedin className="w-6 h-6" style={{ color: colors.primary }} />
            </div>
            <h3 className="font-bold mb-2" style={{ color: colors.dark }}>Professional Profile</h3>
            <a href="https://linkedin.com/kamarularifin-azman" target="_blank" rel="noopener noreferrer" 
              className="block mb-2 hover:underline"
              style={{ color: colors.primary }}>
              linkedin.com/kamarularifin-azman
            </a>
            <div className="mt-4 pt-4 border-t" style={{ borderColor: colors.border }}>
              <a 
                href="https://linkedin.com/kamarularifin-azman"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-4 py-2 text-sm font-medium rounded-lg text-center transition-all hover:shadow-sm"
                style={{ backgroundColor: colors.dark, color: 'white' }}
              >
                View Profile
              </a>
            </div>
          </div>
          
          {/* Research Card */}
          <div className="bg-white rounded-xl p-6 border hover:shadow-lg transition-shadow"
            style={{ borderColor: colors.border }}>
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
              style={{ backgroundColor: `${colors.primary}10` }}>
              <Database className="w-6 h-6" style={{ color: colors.primary }} />
            </div>
            <h3 className="font-bold mb-2" style={{ color: colors.dark }}>Research Portfolio</h3>
            <a href="https://gray-river-012fc1a00.3.azurestaticapps.net" target="_blank" rel="noopener noreferrer" 
              className="block mb-2 hover:underline"
              style={{ color: colors.primary }}>
              Interactive Dashboard
            </a>
            <div className="mt-4 pt-4 border-t" style={{ borderColor: colors.border }}>
              <a 
                href="https://gray-river-012fc1a00.3.azurestaticapps.net"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-4 py-2 text-sm font-medium rounded-lg text-center transition-all hover:shadow-sm"
                style={{ 
                  background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                  color: 'white'
                }}
              >
                View Research
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Minimalist Footer
  const Footer = () => (
    <footer className="py-6 border-t" style={{ 
      backgroundColor: colors.dark, 
      color: '#94a3b8',
      borderColor: colors.border
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          {/* Left: Brand Info */}
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: colors.primary }}>
              <span className="text-white font-bold">KA</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">Kamarularifin Azman</p>
              <p className="text-xs mt-1">
                Strategic Technology Leader | Kuala Lumpur, Malaysia
              </p>
            </div>
          </div>
          
          {/* Center: Contact Links */}
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a href="mailto:kamarularifin.azman1@jicloud.com" 
              className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
            <a href="https://linkedin.com/kamarularifin-azman" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors">
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a href="https://gray-river-012fc1a00.3.azurestaticapps.net" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors">
              <Database className="w-4 h-4" />
              <span>Research</span>
            </a>
          </div>
          
          {/* Right: Copyright */}
          <div className="text-center lg:text-right">
            <p className="text-xs">
              © 2025 Kamarularifin Azman
            </p>
            <p className="text-xs mt-1">
              MSc Applied Computing (Big Data Analytics)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );

  // Main render
  const renderSection = () => {
    switch(activeSection) {
      case 'home':
        return <Hero />;
      case 'timeline':
        return <Timeline />;
      case 'projects':
        return <ProjectsSection />;
      case 'skills':
        return <SkillsMatrix />;
      case 'contact':
        return <Contact />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen">
      <NavBar />
      {renderSection()}
      <Footer />
      
      {/* Lightbox */}
      {lightboxOpen && selectedProject && projectAssets[selectedProject.id]?.images && (
        <Lightbox 
          images={projectAssets[selectedProject.id].images}
          currentIndex={currentImageIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
};

export default Portfolio;