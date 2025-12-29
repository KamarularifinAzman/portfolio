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
  BookAlertIcon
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

  // Combined Timeline Data (Education + Experience)
  const combinedTimeline = [
    // 2024-2025: Education - MSc
    {
      id: 'masters',
      type: 'education',
      year: '2024-2025',
      title: 'Master of Science in Applied Computing',
      subtitle: 'by Coursework. Major: Big Data Analytics',
      institution: 'Universiti Teknologi PETRONAS (UTP)',
      location: 'Perak, Malaysia',
      cgpa: '3.98/4.0',
      achievements: [
        'High Achiever Award Recipient - Graduate on Time',
        'Specialised in Big Data Analytics with Machine Learning focus',
        'Research on Cyber-Physical System Optimisation for Energy Systems',
        'Relevant Courses: IT Project Management, IT Governance, Real Time Analytics, Machine Learning Analytics, Digital Analytics'
      ],
      dissertation: 'SMR Φ*: Cyber-Physical System Optimisation for Flexible Operation in Market Responsive Energy Systems',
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
      subtitle: 'Business Operations',
      company: 'Contraves Advanced Devices Sdn. Bhd. (Rheinmetall AG)',
      location: 'Cyberjaya, Selangor, Malaysia',
      achievements: [
        'Leading digital transformation from Industry 3.0 to 5.0',
        'Implemented Malaysia E-invoicing in SAP ECC 6.0 (1 month ahead of mandate)',
        'Developed multi-jurisdictional data privacy framework',
        'Launched Intranet Portal with Redis caching for 60% performance boost',
        'Developed secured application infrastructure for discrete manufacturing'
      ],
      duration: '3 years',
      color: colors.accent,
      icon: <Cpu className="w-5 h-5" />
    },
    // 2019-2022: Classical Performing Arts
    {
      id: 'dfp',
      type: 'experience',
      year: '2019-2022',
      title: 'IT Specialist (Consultant) & Executive Assistant to CEO',
      subtitle: 'CEO\'s Office',
      company: 'Dewan Filharmonik PETRONAS (DFP) & Malaysian Philharmonic Orchestra (MPO)',
      location: 'Kuala Lumpur City Centre, Malaysia',
      achievements: [
        'Achieved 99.99894% cost savings (RM 2M+ annually)',
        'Maintained business continuity during COVID-19 pandemic',
        'Generated RM 2.2M in media coverage value',
        'Developed digital monetisation blueprint',
        'Assistant secretary for MPC and Board Meetings'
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
      subtitle: 'Planning and Corporate Services',
      company: 'PETRONAS Project Delivery & Technology (PD&T)',
      location: 'Kuala Lumpur City Centre, Malaysia',
      achievements: [
        'Launched two extranet websites on SharePoint and .NET',
        'Developed Technology Challenge Innovation Gateway @ PETRONAS website',
        'Created interactive digital media and communications',
        'Maintained website administration and content management',
        'Managed corporate crisis communications and events - Siaga 3 with National Security Council'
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
      subtitle: 'Group Legal, Senior Vice President\'s Office',
      company: 'PETRONAS',
      location: 'Kuala Lumpur City Centre, Malaysia',
      achievements: [
        'Developed Legal Workbench (Record Management System)',
        'Developed Board Paperless System',
        'Integrated Sharepoint with OpenText for document lifecycle',
        'Reduced data migration costs by 60%',
        'Implemented comprehensive BCM solution - Siaga 2',
        'Achieved multinational deployment of contract system (ACS)',
        'Maintained website administration and content management',
        'Founding Member of Young Counsel Club'
      ],
      duration: '4+ years',
      color: colors.error,
      icon: <Server className="w-5 h-5" />
    },
    // 2012-2012: PETRONAS Entry Level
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
        'Project: Interactive Digital Media - Javacript and Flash',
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

  // Enhanced Projects Data with detailed descriptions
  const projects = [
    {
      id: 1,
      title: "Industry 4.0 Manufacturing Transformation",
      category: ["Enterprise Architecture", "Digital Transformation", "Cybersecurity", "Data Science", "Crisis Management", "Cost Optimisation", "Digital Workplace", "Governance", "Risk Management"],
      year: "2023-Present",
      company: "Discrete Manufacturing Firm",
      role: "Assistant Manager to CEO, Digital Solutions",
      duration: "2023-Present",
      subtitle: "Enterprise Architecture & Digital Transformation Programme (2023–Present)",
      
      // Detailed sections
      overview: "Enterprise-wide digital transformation initiative to transition a discrete manufacturing organisation (aerospace, defence, electronics, maritime) from Industry 3.0 towards Industry 4.0 and 5.0 readiness. The programme established the digital foundations required for secure operations, regulatory compliance, and data-driven manufacturing.",
      
      solutionSections: [
        {
          title: "Digital Infrastructure & Platform Architecture",
          content: "Designed and deployed a secure internal digital environment covering intranet systems, site monitoring, survey platforms, domain and email governance, and application hosting, ensuring data residency and operational resilience."
        },
        {
          title: "Regulatory & Compliance Enablement",
          content: "Delivered Malaysia e-Invoicing compliance three weeks ahead of mandate and developed an integrated data privacy policy covering seven jurisdictions, aligned with PDPA, GDPR, ISO 27001, and NIST frameworks."
        },
        {
          title: "Manufacturing Systems & Enterprise Integration",
          content: "Developed strategic blueprints for SAP ECC 6.0 to S/4HANA migration, application infrastructure optimisation (including Redis caching), and secure OT–IT integration aligned with MCMC and CyberSecurity Malaysia guidelines (MyVAC-3-GUI-4-IR4-v1)."
        },
        {
          title: "Cybersecurity & Operations Governance",
          content: "Embedded cybersecurity-by-design across all solutions, supported by operations and maintenance playbooks to ensure long-term sustainability."
        }
      ],
      
      dataScience: {
        techniques: ["Predictive Maintenance", "Real-time Analytics", "Machine Learning Models"],
        impact: "Applied predictive maintenance, real-time analytics, and machine learning techniques to support manufacturing optimisation and decision-making."
      },
      
      outcomes: [
        "Established the Digital Solutions department from ground zero",
        "Delivered Malaysia e-Invoicing compliance ahead of regulatory deadline",
        "Implemented a seven-jurisdiction data privacy framework",
        "Deployed a secured, scalable application service infrastructure (intranet) achieving 60% performance improvement through Redis caching",
        "Designed comprehensive SAP ECC 6.0 to S/4HANA migration roadmap with phased approach",
        "Developed Industry 4.0 transformation roadmap encompassing IoT, OT-IT integration, and manufacturing automation",
        "Formulated ISO 27001 implementation plan aligned with CyberSecurity Malaysia frameworks"
      ],
      
      technologies: ["Windows Server 2016", "Hyper-V", "VMware", "Apache", "Docker", "PHP", "PowerShell (PS1)", "MariaDB/MySQL", "NoSQL", "Redis", "SAP ECC 6.0", "S/4HANA", "IoT", "Machine Learning", "APIs", "Webhooks", "HTTPS/TLS", "Token-based Authentication", "RBAC", "Firewall", "DNS", "TCP/IP", "Git", "npm", "Node.js", "Adobe API", "PDPA", "GDPR", "ISO 27001", "ISO 9001", "ISO 14001", "ISO 45001", "EN 9100"],
      
      frameworks: ["PDPA (Malaysia Act 709)", "ASEAN Data Privacy Framework", "GDPR (EU)", "BDSG (Germany)", "APPI (Japan)", "UAE FDL No.45", "CCPA (USA)", "ISO 27001", "ISO 9001", "ISO 14001", "ISO 45001", "EN 9100", "NIST Cybersecurity Framework", "MCMC Regulations", "CyberSecurity Malaysia MyVAC-3-GUI-4-IR4-v1"],
      
      metrics: {
        compliance: "7 international jurisdictions",
        performance: "60% infrastructure improvement",
        timeline: "3 weeks ahead of mandate (e-invoice)",

      }
    },
    {
      id: 2,
      title: "Big Data Analytics Research",
      category: ["Data Science", "Research", "Innovation"],
      year: "2024-2025",
      company: "Universiti Teknologi PETRONAS (UTP) - Academic Research",
      role: "Research Scholar (Master of Science in Applied Computing)",
      duration: "2024-2025",
      subtitle: "Cyber-Physical Systems Optimisation for Smart Energy Markets",
      
      overview: "Advanced academic research focused on optimising cyber-physical systems in energy markets through novel machine learning approaches, contributing to Industry 4.0 transformation and smart grid intelligence. Research culminated in dissertation 'SMR Φ*: Cyber-Physical System Optimisation for Flexible Operation in Market Responsive Energy Systems' achieving CGPA 3.98/4.0.",
      
      solutionSections: [
        {
          title: "SMR Φ* Optimisation Framework Development",
          content: "Developed novel optimisation framework (SMR Φ*) leveraging golden ratio (φ = 1.618...) mathematical principles for flexible operation of Small Modular Reactors (SMRs) in responsive energy markets. Framework addresses real-time market dynamics, demand response requirements, and operational constraints while maintaining safety parameters and economic viability in deregulated energy markets."
        },
        {
          title: "Predictive Modelling & Machine Learning",
          content: "Created comprehensive machine learning models using TensorFlow and Python ecosystem (NumPy, Pandas, Scikit-learn) for multi-horizon energy demand forecasting, electricity market price prediction, and operational flexibility optimisation. Implemented time series analysis techniques including ARIMA, LSTM neural networks, and ensemble methods for enhanced prediction accuracy across varying market conditions and seasonal patterns."
        },
        {
          title: "Cyber-Physical System Integration",
          content: "Designed IoT-enabled monitoring and control architecture for real-time data acquisition from physical energy systems, automated decision-making algorithms, and responsive control mechanisms. Developed MATLAB Simulink models for system dynamics simulation, performance validation, and scenario analysis across diverse operating conditions and market structures."
        },
        {
          title: "Digital Analytics & Visualisation",
          content: "Implemented comprehensive analytical dashboards and visualisation frameworks using Python libraries (Matplotlib, Seaborn) and MATLAB for real-time performance monitoring, market analysis, and decision support. Created interactive tools enabling stakeholders to evaluate operational scenarios, market strategies, and financial implications of flexible operation strategies."
        }
      ],
      
      dataScience: {
        techniques: ["Machine Learning (Supervised & Unsupervised)", "Deep Learning (LSTM, Neural Networks)", "Predictive Analytics", "Time Series Forecasting", "Optimisation Algorithms", "Regression Analysis", "Ensemble Methods", "Feature Engineering", "Model Validation & Testing"],
        impact: "Advanced the state-of-art in cyber-physical energy system optimisation through novel integration of golden ratio principles with machine learning. Research demonstrates practical applicability to Industry 4.0 smart energy systems, providing quantifiable improvements in operational flexibility, market responsiveness, and economic performance of next-generation nuclear energy systems within liberalised electricity markets."
      },
      
      outcomes: [
        "Completed MSc Applied Computing (Big Data Analytics) with CGPA 3.98/4.0",
        "Developed novel SMR Φ* optimisation framework integrating golden ratio principles",
        "Published dissertation: 'SMR Φ*: Cyber-Physical System Optimisation for Flexible Operation in Market Responsive Energy Systems'",
        "Created validated predictive models demonstrating high accuracy for energy market forecasting",
        "Established framework with industry applicability to smart grid and flexible energy systems",
        "Contributed to academic knowledge bridging machine learning, optimisation theory, and energy systems engineering"
      ],
      
      technologies: ["Python 3.x", "TensorFlow", "Keras", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn", "MATLAB", "MATLAB Simulink", "Jupyter Notebook", "Git", "GitHub", "Cloud Computing (AWS/Azure)", "IoT Platforms", "SQL", "NoSQL", "Data Visualisation Tools"],
      
      academicContext: {
        institution: "Universiti Teknologi PETRONAS (UTP)",
        programme: "Master of Science in Applied Computing",
        specialisation: "Big Data Analytics",
        relevantCourses: ["IT Project Management", "Digital Innovation & Transformation", "Emerging Technology", "Digital & Knowledge Economy", "Research Method in IT", "IT Governance, Risk & Compliance", "Information System Strategic Planning", "Machine Learning Analytics", "Real-time Analytics", "Digital Analytics"]
      },
      
      metrics: {
        academicPerformance: "CGPA 3.98/4.0",
        models: "Multiple validated ML models",
        applicability: "Industry-ready framework",
        researchImpact: "Contributing to Industry 4.0 energy systems"
      },

      links: [
        { name: "View Research Paper & Dashboard", url: "https://gray-river-012fc1a00.3.azurestaticapps.net/", icon: "ExternalLink" },
      ]
    
    },
    {
      id: 3,
      title: "Performing Arts Digital Transformation & Crisis Management",
      category: ["Digital Transformation", "Cost Optimisation", "Digital Workplace", "Crisis Management", "Executive Support", "Cybersecurity", "Data Science"],
      year: "2019-2022",
      company: "Dewan Filharmonik PETRONAS (DFP) & Malaysian Philharmonic Orchestra (MPO)",
      role: "Dual Role: IT Specialist (Consultant) & Executive Assistant to CEO",
      duration: "2019-2022 (3 years)",
      subtitle: "Digital Transformation Programme & COVID-19 Crisis Response",
      
      overview: "Spearheaded comprehensive end-to-end digital transformation of Malaysia's premier national performing arts institutions, modernising operational workflows, digital presence, and cost structures while providing executive support directly to the CEO. Successfully navigated organisation through COVID-19 pandemic crisis, enabling virtual performance capabilities and ensuring business continuity with zero operational disruption. Served as adjunct member of Executive Team managing RM 4 million investment project for brand equity enhancement.",
      
      solutionSections: [
        {
          title: "Digital Operations & Workflow Automation",
          content: "Designed and implemented cloud-based operational workflow management systems using Microsoft Power Apps and Teams Planner to streamline internal processes, project coordination, executive task management, and cross-departmental collaboration. Automated administrative workflows reducing manual processing time and improving operational transparency across artistic, technical, and administrative functions."
        },
        {
          title: "Digital Presence & Audience Engagement",
          content: "Delivered two comprehensive end-to-end corporate websites (DFP and MPO) with modern responsive design, content management systems, SEO optimisation, and integrated analytics. Developed scalable digital ticketing system blueprint with payment gateway integration, seat selection functionality, customer relationship management, and real-time inventory management to support future implementation and revenue growth."
        },
        {
          title: "Cloud Architecture & Infrastructure Optimisation",
          content: "Architected comprehensive cloud migration strategy transitioning from legacy on-premises infrastructure to modern cloud platforms, achieving unprecedented 99.99894% cost reduction through optimised resource allocation, serverless architectures, and automated scaling. Generated annual operational savings exceeding RM 2 million while improving system reliability, performance, and global accessibility. Migration delivered on time, on budget, and on scope (OTOBOS) with zero downtime during transition."
        },
        {
          title: "Crisis Response & Business Continuity (COVID-19)",
          content: "Led rapid digital transformation initiatives enabling organisational resilience during COVID-19 pandemic. Developed and deployed virtual performance infrastructure including live-streaming capabilities, video-on-demand (VOD) platforms, and digital content distribution channels. Provided solution blueprints and hardware specifications for high-quality broadcast production, enabling orchestra to maintain artistic mission and audience engagement throughout lockdown periods with zero operational disruption."
        },
        {
          title: "Digital Monetisation & Brand Strategy",
          content: "Developed comprehensive digital monetisation blueprint establishing presence across YouTube, Apple Music, Spotify, and streaming platforms to create new revenue streams and expand global audience reach. Coordinated with Malaysian Philharmonic Youth Orchestra (MPYO) musicians in producing and publishing digital content that generated RM 2.2 million in estimated media coverage value through local and international press coverage during pandemic period."
        },
        {
          title: "Executive Support & Strategic Planning",
          content: "Provided high-level executive support to CEO serving as 'gatekeeper' and 'gateway' managing access to CEO's office, schedule coordination, and stakeholder communications. Created strategic documentation, board presentations, and executive briefings for senior management. Facilitated communication between CEO's office and internal departments, Board of Directors, government agencies, and media partners maintaining confidentiality, credibility, and trust across all interactions."
        },
        {
          title: "Orchestra Planning and Administration System (OPAS)",
          content: "Assisted internal IT executive in developing and implementing a comprehensive orchestra planning and administration system to streamline operations, manage schedules, and enhance orchestral scheduling for training and performance."
        }
      ],
      
      dataScience: {
        techniques: ["Audience Analytics & Segmentation", "Real-time Performance Monitoring", "Cost Optimisation Modelling", "Digital Engagement Metrics", "Conversion Rate Analysis", "User Behaviour Analysis", "Revenue Forecasting"],
        impact: "Implemented comprehensive analytics frameworks tracking user behaviour, conversion funnels, and digital engagement patterns across websites and ticketing platforms. Applied data-driven cost optimisation analysis identifying cloud migration opportunities resulting in 99.99894% operational cost reduction."
      },
      
      businessImpact: [
        "Navigated organisation through COVID-19 crisis with zero operational disruption",
        "Achieved transformational operational cost savings exceeding RM 2M annually",
        "Improved organisational efficiency through automated digital workflows",
        "Established sustainable digital foundation enabling long-term operational excellence",
        "Enhanced brand equity and global reach through digital presence and streaming platforms"
      ],
      
      outcomes: [
        "Migrated from legacy infrastructure to cloud-based solutions achieving 99.99894% cost reduction (RM 2M+ annual savings)",
        "Developed 2 comprehensive corporate websites (DFP & MPO) and digital ticketing system blueprint",
        "Generated RM 2.2M in media coverage value for MPYO virtual performances during COVID-19",
        "Developed digital monetisation blueprint with YouTube, Apple Music, and Spotify integration",
        "Enhanced virtual performance capabilities maintaining artistic mission during pandemic",
        "Served as adjunct Executive Team member managing RM 4M brand enhancement investment",
        "Delivered all solutions OTOBOS (On Time, On Budget, On Scope) with zero disruption",
        "Enabled business continuity throughout COVID-19 with virtual performance infrastructure"
      ],
      
      technologies: ["Cloud Platforms (Azure/AWS)", "Microsoft Power Apps", "Microsoft Teams", "Microsoft Planner", "Content Management Systems", "WordPress", "Payment Gateway Integration", "Live Streaming Infrastructure", "VOD Platforms", "HTML5", "CSS3", "JavaScript", "Analytics Platforms", "SEO Tools", "Social Media APIs"],
      
      metrics: {
        costSaving: "99.99894% (RM 2M+ annually)",
        mediaValue: "RM 2.2M earned coverage",
        continuity: "Zero operational disruption",
        investment: "RM 4M project managed",
        delivery: "100% OTOBOS achievement",
        involvement: "11 Board Meetings sucessfully assisted"
      },
      
      links: [
        { name: "DFP Website", url: "https://www.dfp.com.my", icon: "ExternalLink" },
        { name: "MPO Website", url: "https://mpo.com.my", icon: "ExternalLink" },
        { name: "DFP Ticketing", url: "https://dfptickets.sales.ticketsearch.com", icon: "ExternalLink"}
      ]
    },
    
    {id: 4,
      title: "Group Intranet & Corporate Digital Platforms",
      category: ["Enterprise Architecture", "Digital Transformation", "Digital Workplace", "Governance", "Cost Optimisation", "Data Science"],
      year: "2015-2018",
      company: "PETRONAS (Group-level Corporate Division)",
      role: "Senior Executive - Project Manager & Platform Administrator",
      duration: "2015-2018 (3+ years)",
      subtitle: "Group-wide Intranet Architecture & Transformation Initiatives",
      
      overview: "Led and delivered multiple group-wide digital platform initiatives across PETRONAS enterprise, focusing on intranet modernisation, workflow automation, enterprise analytics, content governance, and cost-optimised digital enablement. Collaborated with Project Delivery & Technology (PD&T), Group Research & Technology (GRT), Corporate Communications, and PETRONAS ICT to establish scalable digital foundations supporting 50,000+ employees globally.",
      
      solutionSections: [
        {
          title: "Group Intranet Architecture & Administration",
          content: "Designed, developed, and administered PETRONAS Group Intranet on SharePoint 2016 platform, establishing comprehensive information architecture, taxonomies, metadata frameworks, and content governance models. Implemented enterprise-grade navigation structures, search optimisation, and knowledge management capabilities supporting group-wide collaboration, document management, and internal communications across corporate headquarters and international subsidiaries."
        },
        {
          title: "Enterprise Workflow Automation & Digital Forms",
          content: "Created and maintained extensive library of digital forms, multi-level approval workflows, automated routing logic, and business process automation using SharePoint Designer and Power Automate. Enabled paperless processes across HR, procurement, facilities management, and administrative functions reducing processing time by average 70% while improving audit trails, compliance tracking, and management visibility."
        },
        {
          title: "Analytics, Reporting & Business Intelligence",
          content: "Developed comprehensive analytics dashboards, executive reporting mechanisms, and KPI tracking systems providing real-time visibility into platform adoption, content effectiveness, workflow efficiency, and user engagement patterns. Implemented SQL-based reporting solutions, Power BI integrations, and custom analytics enabling data-driven decision-making for senior management and department heads."
        },
        {
          title: "MyPETRONAS Platform Development & Administration",
          content: "Supported development and administration of MyPETRONAS enterprise intranet platform built on Microsoft .NET framework, contributing to enterprise content management architecture, workflow development, system integration, user authentication mechanisms (Active Directory/LDAP), and platform governance. Provided ongoing technical support, troubleshooting, and user training ensuring high availability and adoption rates."
        },
        {
          title: "PETRONAS Technology Challenge Platform",
          content: "Collaborated with Group Research & Technology and Corporate Communications to conceptualise, design, and launch PETRONAS Technology Challenge microsite integrated within main corporate website. Platform enabled external stakeholder engagement, innovation submissions, competition management, and public-facing brand positioning. System remains operational and maintained, supporting ongoing innovation initiatives and technology partnerships."
        },
        {
          title: "Transformation & Cost Optimisation Initiatives",
          content: "Delivered multiple digital solutions supporting organisational transformation and cost optimisation programmes including Project Cactus efficiency initiatives. Implemented digital event management platforms, collaborative workspaces, knowledge repositories, and communication tools reducing operational overheads, travel requirements, and manual administrative burden while improving cross-functional collaboration and information accessibility."
        }
      ],
      
      dataScience: {
        techniques: ["Usage Analytics & User Behaviour Tracking", "Content Performance Analysis", "Workflow Efficiency Metrics", "Adoption Curve Modelling", "Engagement Scoring", "Predictive Maintenance for Platform Health"],
        impact: "Enabled comprehensive data-driven insights into enterprise platform adoption, content effectiveness, and workflow efficiency across group-wide operations. Analytics informed continuous improvement initiatives, content strategy refinement, and platform enhancement priorities. Usage pattern analysis identified training needs, optimisation opportunities, and areas requiring additional automation or simplified user experiences."
      },
      
      outcomes: [
        "Established and governed PETRONAS Group Intranet on SharePoint 2016 serving 50,000+ employees",
        "Delivered enterprise-wide digital workflows reducing processing time by average 70%",
        "Implemented comprehensive analytics and reporting frameworks for management visibility",
        "Supported MyPETRONAS intranet platform development and ongoing administration",
        "Launched PETRONAS Technology Challenge platform (remains operational to date)",
        "Contributed to Project Cactus delivering measurable cost optimisation and efficiency gains",
        "Achieved high platform adoption rates through effective change management and training"
      ],
      
      technologies: ["SharePoint 2016", "SharePoint Designer", "Microsoft .NET Framework", "Microsoft SQL Server", "Power BI", "Power Automate", "PowerShell (PS1)", "JavaScript", "HTML5/CSS3", "REST APIs", "SOAP APIs", "Active Directory", "LDAP", "IIS (Internet Information Services)", "SQL Server Reporting Services (SSRS)", "Analytics Platforms", "Content Management Systems"],
      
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
        { name: "PETRONAS Technology Challenge", url: "https://www.petronas.com/innovation-petronas/technology-challenge", icon: "ExternalLink" },
        { name: "PETRONAS Technology Marketplace", url: "https://www.petronas.com/innovation-petronas/technology-marketplace", icon: "ExternalLink" }
      ]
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
      
      overview: "Led enterprise-wide digital transformation and adoption of Group Legal function spanning 20+ subsidiaries globally, with ERP solution transitioning from legacy systems to modern SharePoint-based governance platform linked with OpenText for document lifecycle management. Delivered comprehensive legal information management system enhancing accessibility, workflow visibility, and governance compliance across multinational operations. System was based on Library Negara Malaysia’s records management practices.",
      
      dataScience: {
        techniques: ["Real-time Analytics",],
        impact: "Applied real-time analytics on usage analytics, Tracked system adoption, user engagement, and workflow efficiency metrics."
      },
      
      solutionSections: [
        {
          title: "Legal Workbench (Record Management System)",
          content: "Centralised legal documentation and artefacts within a structured SharePoint-based platform. Created from SharePoint 2013, integrated with OpenText for document lifecycle management, and deployed across 20+ subsidiaries globally. System was then Migrated and upgraded to SharePoint 2016 for enhanced performance and features."
        },
        {
          title: "Workflow & Progress Visibility",
          content: "Enabled real-time progress tracking across hierarchical organisational structures, improving governance and accountability."
        },
        {
          title: "Information Management Governance",
          content: "Recreated SharePoint 2007 Site to SharePoint 2013 site and Migrated to SharePoint 2016. Architected comprehensive SharePoint-based portal with full RMPG compliance. Supported the deployment of a group-wide Information Management Manual to standardise practices across business units."
        }
      ],
      
      outcomes: [
        "Improved enterprise-wide legal information accessibility",
        "Enhanced visibility and tracking of legal and governance activities",
        "Strengthened information management maturity across the organisation"
      ],
      
      technologies: ["SharePoint 2016", "SharePoint 2013", "SharePoint 2007", "Microsoft Office Suite", "OpenText", "PowerShell (PS1)", "C#", "REST APIs", "HTTPS/TLS", "Token-based Authentication", "Firewall", "DNS", "TCP/IP"],
      
      frameworks: ["PDPA (Malaysia Act 709)", "GDPR (EU)", "Record Management Policy & Guidelines (RMPG)", "Petroleum Regulation 1974", "Petroleum Income Tax Act", "Companies Act 1965", "Income Tax Act 1967", "Financial Procedure Act 1957", "Evidence Act 1950", "Occupational Safety and Health Act 1994", "Factories & Machenieries Act 1995", "Customs Act 2005", "Malaysian Anti-Corruption Commission Act 2009", "Employment Act 1955", "Competition Act 2010", "Encironemnt Act 1995", "Digital Signature Act", "Electronic Signature Act"],
      
      metrics: {
        users: "150+ legal professionals globally",
        scope: "Multinational",
        recognition: "100% Digital Adoption Rate"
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
      
      overview: "Led critical enterprise governance system modernisation initiatives, managing end-to-end migration of board paper management and legal contract lifecycle systems from legacy platforms to secure, scalable, paperless digital solutions. Collaborated closely with Corporate Secretariat, Group Legal (Downstream Division), and PETRONAS ICT to deliver mission-critical systems supporting Board of Directors, Executive Committee (EXCO), Management Committee (MC), and legal operations serving international operations.",
      
      solutionSections: [
        {
          title: "Board Paper System Migration (Lotus Notes to SharePoint)",
          content: "Served as Project Manager orchestrating complex migration of PETRONAS Group Board Paper management system from legacy Lotus Notes platform to modern SharePoint-based architecture. Managed cross-functional project team including business stakeholders from Corporate Secretariat, technical resources from PETRONAS ICT, and external consultants. Ensured seamless transition maintaining document version control, approval workflows, audit trails, and stringent confidentiality requirements. Successfully delivered migration with zero data loss and minimal business disruption to executive operations."
        },
        {
          title: "Paperless Board System Implementation",
          content: "Subsequently led strategic transition from SharePoint-based board management to fully integrated Paperless Board System, eliminating physical document distribution and enabling secure digital collaboration among Board Directors and Executive Committee members. Implemented advanced features including offline access capabilities, digital annotation tools, secure document distribution, real-time version synchronisation. Enhanced confidentiality, usability, meeting efficiency, and environmental sustainability while reducing preparation time by 60% and paper consumption by 100%."
        },
        {
          title: "Contract Management ERP System (Group Legal Downstream)",
          content: "Designed and implemented comprehensive automated contract lifecycle management ERP system for Group Legal Downstream Division, integrating with ACS Contracts platform. System encompassed end-to-end contract processes including drafting, negotiation tracking, approval workflows, execution management, obligation monitoring, renewal alerts, and compliance reporting. Developed both internal extranet for legal team collaboration and external portal enabling counterparty interactions, document exchange, and status tracking while maintaining strict security and confidentiality protocols."
        },
        {
          title: "Security & Governance Architecture",
          content: "Architected multi-layered security frameworks ensuring confidentiality, integrity, and availability of highly sensitive board and legal documentation. Implemented role-based access controls (RBAC), information rights management (IRM), data encryption at rest and in transit (HTTPS/TLS), audit logging, digital watermarking, and device-level security controls. Ensured compliance with corporate information security policies, data classification standards, and regulatory requirements governing executive governance and legal documentation."
        }
      ],
      
      dataScience: {
        techniques: ["Process Analytics & Efficiency Metrics", "Compliance Tracking & Reporting", "Contract Performance Analysis", "Workflow Optimisation", "Usage Pattern Analysis", "Risk Indicator Monitoring"],
        impact: "Implemented analytics and reporting frameworks providing governance transparency, compliance oversight, and operational efficiency visibility. Process analytics demonstrated 60% reduction in board paper preparation time and 100% elimination of paper-based distribution. Contract management analytics enabled proactive obligation tracking, renewal management, and risk identification across legal portfolio. Usage monitoring informed continuous improvement initiatives and user training requirements."
      },
      
      outcomes: [
        "Successfully migrated Board Paper system from Lotus Notes to SharePoint with zero data loss",
        "Enabled fully paperless board operations at PETRONAS group level serving Board of Directors and EXCO",
        "Delivered automated contract lifecycle management ERP system for Group Legal Downstream",
        "Achieved 60% reduction in board paper preparation time and 100% paper elimination",
        "Strengthened governance transparency, security, and compliance across executive and legal processes",
        "Enhanced document confidentiality and access control for mission-critical governance systems",
        "Improved operational efficiency and audit trail capabilities for regulatory compliance"
      ],
      
      technologies: ["Lotus Notes", "SharePoint 2016", "Paperless Board Systems", "ACS Contracts", "Microsoft SQL Server", "PowerShell (PS1)", "C#", ".NET Framework", "REST APIs", "SOAP APIs", "HTTPS/TLS 1.2", "Certificate-based Authentication", "Information Rights Management (IRM)", "RBAC", "Digital Watermarking", "Audit Logging"],
      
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
      
      overview: "Developed and deployed comprehensive Business Continuity Management (BCM) solution for PETRONAS Group Legal division, ensuring operational resilience and continuity of critical legal functions during crisis scenarios affecting Priority 1 and 2 offices globally. Solution addressed requirements for secure remote access, document availability, communication continuity, and crisis decision-making support under various disruption scenarios including natural disasters, pandemics, civil unrest, and infrastructure failures.",
      
      solutionSections: [
        {
          title: "SIAGA 2&3 BCM Platform Development",
          content: "Designed and implemented SIAGA (Sistem Gempur Bencana/Disaster Response System) Level 2 and 3 Business Continuity platform providing tiered response capabilities aligned with crisis severity levels. Platform encompassed crisis activation protocols, emergency contact management, resource allocation tracking, situation reporting mechanisms, and recovery coordination workflows. System integrated with existing Group Legal infrastructure enabling rapid transition from normal operations to crisis mode with clear escalation pathways and defined roles/responsibilities."
        },
        {
          title: "Multi-Layer Security Architecture",
          content: "Architected comprehensive security infrastructure ensuring confidential legal information accessibility during crises while maintaining strict information security controls. Implemented BitLocker full-disk encryption for endpoint devices, Cisco AnyConnect VPN for secure remote connectivity, Enterprise Vault for email archiving and e-discovery, and cloud-based secure document repositories. Security architecture encompassed multi-factor authentication (MFA), certificate-based device authentication, encrypted communications channels, and geo-redundant backup systems ensuring data protection even during infrastructure compromises."
        },
        {
          title: "QR Code Access & Mobile Enablement",
          content: "Developed innovative QR code-based access system enabling rapid, secure access to critical legal documents, emergency contact information, business continuity plans, and procedural guidelines from mobile devices during crisis situations. Solution eliminated dependency on traditional network infrastructure, enabling information access even with limited connectivity or compromised primary systems. QR codes linked to cloud-based repositories with offline caching capabilities ensuring information availability under diverse disruption scenarios."
        },
        {
          title: "Legal Opinion Bank & Knowledge Repository",
          content: "Established comprehensive Legal Opinion Bank centralising critical legal precedents, advisory opinions, regulatory interpretations, and legal memoranda essential for continued legal operations during business disruptions. Repository implemented intelligent search capabilities, topical categorisation, jurisdiction tagging, and relevance ranking enabling rapid information retrieval under time-critical crisis conditions. System integrated with BCM platform ensuring immediate accessibility when crisis protocols activated."
        }
      ],
      
      
      outcomes: [
        "Deployed comprehensive BCM solution across Priority 1 and 2 offices globally",
        "Implemented multi-layer security infrastructure (encryption, secure communications, MFA)",
        "Created web-based secure storage with QR code mobile access for crisis scenarios",
        "Established Legal Opinion Bank with 500+ critical legal documents",
        "Achieved 24/7 secure remote access capability for legal professionals during disruptions",
        "Validated BCM effectiveness through tabletop exercises and crisis simulation drills",
        "Reduced potential business disruption impact by enabling continued legal operations during crises"
      ],
      
      technologies: ["Cloud Platforms (Microsoft Azure)", "BitLocker Encryption", "Cisco AnyConnect VPN", "Enterprise Vault", "QR Code Generation & Management", "SharePoint", "Multi-Factor Authentication (MFA)", "Certificate-based Authentication", "SSL/TLS Encryption", "Geo-redundant Storage", "Mobile Device Management", "Secure Web Gateways"],
      
      metrics: {
        coverage: "Priority 1 & 2 offices globally",
        security: "Multi-layer encryption & authentication",
        accessibility: "24/7 secure remote access",
        repository: "500+ critical legal documents",
        validation: "100% drill success rate"
      }
    }
  ];

  // Generate categories from projects
  const allCategories = ['all'];
  projects.forEach(project => {
    project.category.forEach(cat => {
      if (!allCategories.includes(cat)) {
        allCategories.push(cat);
      }
    });
  });
  const categories = allCategories;

  // Project assets with images and documents
  const projectAssets = {
    1: {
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
    },
    2: {
      images: [
        "/src/files/Picture 1.png",
        "/src/files/Picture 2.png",
        "/src/files/Picture 3.png",
        "/src/files/Picture 4.png",
        "/src/files/Picture 5.png"
      ]
    },
    3: {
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
    },
    4: {
      images: [
        "/src/files/UAUC22.mov",
        "/src/files/Screen Shot 2015-08-21 at 9.42.08 AM.png"
      ],
      documents: [
        { name: "Record Managment Closing Report.pdf", icon: FileText, size: "2.8 MB", link: "/src/files/LMC240316_Record Managment Closing Report.pdf" }
      ]
    },
   
    5: {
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
    },
    6: {
      images: [
        "/src/files/Screenshot 2025-12-26 at 5.33.01 PM.png",
        "/src/files/Screenshot 2025-12-26 at 9.36.55 PM.png",
        "/src/files/Screenshot 2025-12-26 at 9.37.07 PM.png",
        "/src/files/Screenshot 2025-12-26 at 9.37.12 PM.png",
        "/src/files/Screenshot 2025-12-26 at 9.43.34 PM.png",
        "/src/files/Screenshot 2025-12-26 at 9.43.41 PM.png",
        "/src/files/Screenshot 2025-12-26 at 9.43.48 PM.png"
      ]
    },
    7: {
      images: [
        "/src/files/Screenshot 2025-12-26 at 10.02.21 PM.png",
        "/src/files/Screenshot 2025-12-26 at 10.02.27 PM.png"
      ]
    }
  };

  // Skills Matrix for bar charts
  const skillsMatrix = {
    "Data Science & Analytics": [
      { skill: "Machine Learning", level: 85, category: "Analytics" },
      { skill: "Big Data Analytics", level: 90, category: "Analytics" },
      { skill: "Real-time Analytics", level: 88, category: "Analytics" },
      { skill: "Predictive Modeling", level: 82, category: "Analytics" },
      { skill: "Data Visualization", level: 85, category: "Analytics" },
      { skill: "Python (Pandas, NumPy, Scikit)", level: 88, category: "Programming" },
      { skill: "SQL", level: 90, category: "Database" },
      { skill: "MATLAB", level: 80, category: "Analytics" }
    ],
    "Cloud & Infrastructure": [
      { skill: "Microsoft Azure", level: 85, category: "Cloud" },
      { skill: "Amazon Web Services", level: 80, category: "Cloud" },
      { skill: "Google Cloud Platform", level: 75, category: "Cloud" },
      { skill: "Docker/Kubernetes", level: 78, category: "DevOps" },
      { skill: "SAP ECC 6.0/S/4HANA", level: 82, category: "ERP" },
      { skill: "SharePoint", level: 85, category: "Platform" },
      { skill: "LAMP Stack", level: 92, category: "Web" }
    ],
    "Development & Platforms": [
      { skill: "JavaScript", level: 88, category: "Frontend" },
      { skill: "Python", level: 85, category: "Backend" },
      { skill: "PHP", level: 90, category: "Backend" },
      { skill: "HTML5/CSS3", level: 90, category: "Frontend" },
      { skill: ".NET", level: 82, category: "Platform" },
      { skill: "React", level: 80, category: "Frontend" },
      { skill: "Node.js", level: 75, category: "Backend" }
    ],
    "Security & Compliance": [
      { skill: "ISO 27001 Implementation", level: 90, category: "Security" },
      { skill: "GDPR/PDPA Compliance", level: 88, category: "Compliance" },
      { skill: "Cybersecurity", level: 85, category: "Security" },
      { skill: "Risk Management", level: 82, category: "Management" },
      { skill: "Audit & Compliance", level: 87, category: "Compliance" }
    ]
  };

  // Add this after your skillsMatrix object
const allFrameworks = {
  security: [
    { name: "PDPA (Malaysia Act 709)", category: "Data Privacy" },
    { name: "ASEAN Data Privacy Framework", category: "Regional Compliance" },
    { name: "GDPR (EU)", category: "Data Privacy" },
    { name: "BDSG (Germany)", category: "Data Privacy" },
    { name: "APPI (Japan)", category: "Data Privacy" },
    { name: "UAE FDL No.45", category: "Data Privacy" },
    { name: "CCPA (USA)", category: "Data Privacy" },
    { name: "ISO 27001", category: "Information Security" },
    { name: "ISO 9001", category: "Quality Management" },
    { name: "ISO 14001", category: "Environmental Management" },
    { name: "ISO 45001", category: "Occupational Health & Safety" },
    { name: "ISO 31010", category: "Risk Management" },
    { name: "EN 9100", category: "Aerospace Quality" },
    { name: "NIST Cybersecurity Framework", category: "Cybersecurity" },
  ],
  industry: [
    { name: "MCMC Regulations", category: "Telecommunications" },
    { name: "CyberSecurity Malaysia MyVAC-3-GUI-4-IR4-v1", category: "Cybersecurity" },
    { name: "Industry 4.0 Reference Architecture", category: "Manufacturing" }, // Added
    { name: "ITIL v4", category: "IT Service Management" }, // Added
    { name: "COBIT 2019", category: "IT Governance" } // Added
  ],
  dataScience: [
    { name: "CRISP-DM", category: "Data Mining Process" },
    { name: "TensorFlow Extended (TFX)", category: "ML Pipeline" },
    { name: "MLflow", category: "ML Lifecycle" },
    { name: "Kubeflow", category: "ML on Kubernetes" }
  ]
};

  // Skills data for spider chart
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

  // Certifications
  const certifications = [
    { name: "PMP® Project Management Professional - Scheduled", issuer: "Project Management Institute", year: "Jan-2026" },
    { name: "AWS Cloud Practitioner Essentials", issuer: "Amazon Web Services", year: "2024" },
    { name: "Machine Learning for Business Challenges (AWS)", issuer: "Amazon Web Services", year: "2024" },
    { name: "Cyber Security Certificate of Appreciation", issuer: "National Cyber Security Agency", year: "2024, 2025" },
    { name: "Microsoft SharePoint Application Development", issuer: "Microsoft", year: "2016" },
    { name: "First Aider Certified", issuer: "Cert Academy", year: "2023" },
    { name: "Environmental Friends (RAS)", issuer: "Department of Environment", year: "2024" },
    { name: "Project Management Foundation", issuer: "LinkedIn Learning", year: "2023" },
    { name: "Balance Scorecard Strategy Development", issuer: "TH Learning Resources", year: "2015" }
  ];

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

  // Spider Chart Component - Responsive Version
  const SpiderChart = () => {
  const [chartSize, setChartSize] = useState(300);
  const containerRef = useRef(null);

  useEffect(() => {
    const updateChartSize = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        // Adjust chart size based on container width
        if (containerWidth < 640) { // Mobile
          setChartSize(250);
        } else if (containerWidth < 768) { // Tablet
          setChartSize(320);
        } else if (containerWidth < 1024) { // Small desktop
          setChartSize(350);
        } else { // Large desktop
          setChartSize(400);
        }
      }
    };

    updateChartSize();
    window.addEventListener('resize', updateChartSize);
    return () => window.removeEventListener('resize', updateChartSize);
  }, []);

  const center = chartSize / 2;
  const radius = chartSize * 0.34; // Adjusted for better fit
  const labelRadius = chartSize * 0.40; 
  const numPoints = skillsData.categories.length;
  
  const getCoordinates = (value, index) => {
    const angle = (Math.PI * 2 * index) / numPoints - Math.PI / 2;
    const distance = (value / 100) * radius;
    return {
      x: center + distance * Math.cos(angle),
      y: center + distance * Math.sin(angle)
    };
  };

  // Function to split label into multiple lines
  const splitLabelIntoLines = (label, maxWordsPerLine = 2) => {
    const words = label.split(' ');
    const lines = [];
    
    // Handle different label patterns
    if (label === 'Data Science & Analytics') {
      return ['Data Science', '& Analytics'];
    } else if (label === 'Cloud & Infrastructure') {
      return ['Cloud &', 'Infrastructure'];
    } else if (label === 'Governance & Compliance') {
      return ['Governance', '& Compliance'];
    } else if (label === 'Enterprise Architecture') {
      return ['Enterprise', 'Architecture'];
    } else if (label === 'Digital Transformation') {
      return ['Digital', 'Transformation'];
    } else if (label === 'Project Management') {
      return ['Project', 'Management'];
    }

    // Split into lines with max words per line
    for (let i = 0; i < words.length; i += maxWordsPerLine) {
      lines.push(words.slice(i, i + maxWordsPerLine).join(' '));
    }
    
    return lines;
  }

  // Create labels with multi-line support
  const labels = skillsData.categories.map((category, index) => {
    const coord = getCoordinates(101, index, labelRadius);
    const lines = splitLabelIntoLines(category);
    const isMultiLine = lines.length > 1;
    
    // Adjust positioning for multi-line labels
    const textAnchor = 
      coord.x > center + 20 ? 'start' : 
      coord.x < center - 20 ? 'end' : 'middle';
    
    const dominantBaseline = 'middle';
    
    // Adjust font size based on chart size
    const fontSize = chartSize <= 220 ? '9px' : '10px';
    const lineHeight = 1.2; // Adjust line spacing
    
    return (
      <text
        key={index}
        x={coord.x}
        y={coord.y}
        textAnchor={textAnchor}
        dominantBaseline={dominantBaseline}
        style={{ 
          fontSize: fontSize, 
          fontFamily: 'Inter, system-ui, sans-serif',
          fontWeight: 500,
          fill: colors.textPrimary
        }}
      >
        {lines.map((line, lineIndex) => {
          // Calculate dy (vertical offset) for each line
          let dy = 0;
          if (isMultiLine) {
            const totalLines = lines.length;
            const middleLine = (totalLines - 1) / 2;
            dy = (lineIndex - middleLine) * (parseInt(fontSize) * lineHeight);
          }
          
          return (
            <tspan
              key={lineIndex}
              x={coord.x}
              dy={lineIndex === 0 ? 0 : `${lineHeight}em`}
              textAnchor={textAnchor}
            >
              {line}
            </tspan>
          );
        })}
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
    <div className="bg-white rounded-xl p-4 sm:p-6 border" 
         style={{ borderColor: colors.border }}
         ref={containerRef}>
      <h3 className="text-lg font-bold mb-4 sm:mb-6 text-center" 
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
        
        {/* Legend - Moved to side on larger screens */}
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

  // Enhanced NavBar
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

  // Hero Component with justified text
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
              Strategic Technology Leader
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ color: colors.dark }}>
              Kamarularifin Azman
            </h1>
            
            <p className="text-xl md:text-2xl font-semibold mb-6" style={{ color: colors.primary }}>
              Enterprise Architecture • Digital Transformation • Technology Leadership
            </p>
            
            <p className="text-lg mb-8 leading-relaxed text-justify" style={{ color: colors.textSecondary }}>
              Technology executive with {calculateExperience()}+ years of experience driving digital transformation across manufacturing, energy, and performing arts sectors. 
              Combines enterprise architecture expertise with data-driven decision making through MSc in Applied Computing (Big Data Analytics). 
              Proven in delivering secured, blueprint-led initiatives with measurable cost savings, architecting enterprise solutions, and translating C-suite strategy into scalable architectures.
            </p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-8">
              <div className="flex items-center gap-2" style={{ color: colors.textSecondary }}>
                <MapPin className="w-5 h-5" />
                <span>Kuala Lumpur, Malaysia</span>
              </div>
              <div className="flex items-center gap-2" style={{ color: colors.textSecondary }}>
                <Building className="w-5 h-5" />
                <span>Available for Consulting & Leadership Roles</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Professional Experience', value: `${calculateExperience()}+`, sublabel: 'Years', color: colors.primary },
              { label: 'Enterprise Projects', value: '20+', sublabel: 'Major Initiatives', color: colors.success },
              { label: 'Cost Savings', value: 'RM 10M+', sublabel: 'Accumulated', color: colors.accent },
              { label: 'Analytics Focus', value: 'MSc', sublabel: 'Big Data Analytics', color: colors.secondary }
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
              onClick={() => setActiveSection('timeline')}
              className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all hover:shadow-md hover:-translate-y-0.5"
              style={{ backgroundColor: colors.primary, color: 'white' }}>
              View Professional Journey
              <ChevronRight className="w-4 h-4" />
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
        
        {/* Updated Core Expertise Section - Balanced approach */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border hover:shadow-xl transition-shadow" 
          style={{ borderColor: colors.border }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.accent}10` }}>
              <Layers className="w-6 h-6" style={{ color: colors.accent }} />
            </div>
            <div>
              <h3 className="text-xl font-bold" style={{ color: colors.dark }}>Core Expertise</h3>
              <p className="text-sm mt-1" style={{ color: colors.textSecondary }}>Technology leadership integrating enterprise architecture with data-driven insights</p>
            </div>
          </div>
          
          <div className="space-y-6">
            {/* Balanced Expertise Approach */}
            <div className="p-4 rounded-lg border" style={{ borderColor: colors.border, backgroundColor: `${colors.primary}5` }}>
              <div className="text-sm font-semibold mb-3" style={{ color: colors.primary }}>
                Integrated Technology Approach
              </div>
              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { label: 'Architecture', desc: 'Enterprise systems design', icon: 'Building' },
                  { label: 'Transformation', desc: 'Digital strategy & execution', icon: 'TrendingUp' },
                  { label: 'Analytics', desc: 'Data-driven decision making', icon: 'BarChart' },
                  { label: 'Governance', desc: 'Security & compliance', icon: 'Shield' }
                ].map((step, idx) => (
                  <div key={idx} className="relative">
                    <div className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center text-sm font-bold"
                      style={{ backgroundColor: colors.primary, color: 'white' }}>
                      {step.icon === 'Building' && <Building className="w-5 h-5" />}
                      {step.icon === 'TrendingUp' && <TrendingUp className="w-5 h-5" />}
                      {step.icon === 'BarChart' && <BarChart className="w-5 h-5" />}
                      {step.icon === 'Shield' && <Shield className="w-5 h-5" />}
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


           
            
            
              
              {/* Key Projects */}
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2" style={{ color: colors.dark }}>
                  <Sparkles className="w-4 h-4" />
                  Data-Driven Projects
                </h4>
                <div className="space-y-3">
                  {projects.slice(0, 3).map((project, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg border hover:border-blue-300 transition-colors" 
                      style={{ borderColor: colors.border }}>
                      <div className="p-1.5 rounded" style={{ backgroundColor: `${project.dataScience ? colors.accent : colors.primary}10` }}>
                        <Database className="w-4 h-4" style={{ color: project.dataScience ? colors.accent : colors.primary }} />
                      </div>
                      <div>
                        <div className="font-medium" style={{ color: colors.textPrimary }}>
                          {project.title}
                        </div>
                        <div className="text-sm" style={{ color: colors.textSecondary }}>
                          {project.company} • {project.year}
                        </div>
                        {project.dataScience && (
                          <div className="text-xs mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: `${colors.accent}10`, color: colors.accent }}>
                            <BarChart className="w-3 h-3" />
                            Analytics Integration
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Current Focus */}
              <div className="pt-6 border-t" style={{ borderColor: colors.border }}>
                <h4 className="font-semibold mb-3" style={{ color: colors.dark }}>Current Analytics Focus</h4>
                <div className="flex flex-wrap gap-2">
                  {['Machine Learning', 'Real-time Analytics', 'Predictive Modeling', 'Big Data', 'Cloud Analytics', 'IoT Analytics'].map((skill, idx) => (
                    <span key={idx} className="px-3 py-1.5 text-sm rounded-full transition-all hover:scale-105"
                      style={{ 
                        backgroundColor: `${colors.accent}10`,
                        color: colors.accent,
                        border: `1px solid ${colors.border}`
                      }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Combined Timeline Component with justified text
  const Timeline = () => (
    <section className="py-20" style={{ backgroundColor: colors.light }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" style={{ color: colors.dark }}>Professional Journey</h2>
          <p className="text-lg max-w-2xl mx-auto text-justify" style={{ color: colors.textSecondary }}>
            Combined education and experience timeline showing progressive development
          </p>
        </div>
        
        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 h-full w-0.5"
            style={{ backgroundColor: colors.border }}></div>
          
          {combinedTimeline.map((item, index) => {
            const isEducation = item.type === 'education';
            const isLeft = index % 2 === 0;
            
            return (
              <div key={item.id} className={`relative mb-12 md:flex ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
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
                    {item.dissertation && (
                      <div className="mb-4 p-3 rounded-lg border" 
                        style={{ 
                          backgroundColor: `${colors.primary}5`,
                          borderColor: colors.border
                        }}>
                        <div className="text-sm font-semibold mb-1" style={{ color: colors.primary }}>
                          Dissertation:
                        </div>
                        <p className="text-sm mb-2 text-justify" style={{ color: colors.textSecondary }}>
                          {item.dissertation}
                        </p>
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
                          <li key={i} className="flex items-start gap-2 text-justify">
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
            );
          })}
        </div>
        
        {/* Key Metrics */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 border" style={{ borderColor: colors.border }}>
          <h3 className="text-xl font-bold text-center mb-8" style={{ color: colors.dark }}>
            Career Impact Metrics
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Digital Transformation', value: '5+', sublabel: 'Major Projects', color: colors.primary },
              { label: 'Cost Savings', value: 'RM 10M+', sublabel: 'Accumulated', color: colors.success },
              { label: 'Team Leadership', value: '10+', sublabel: 'Team Members', color: colors.warning },
              { label: 'Compliance', value: '100%', sublabel: 'Audit Success', color: colors.secondary }
            ].map((metric, idx) => (
              <div key={idx} className="text-center p-4 rounded-lg border hover:shadow-sm transition-shadow"
                style={{ borderColor: colors.border }}>
                <div className="text-2xl md:text-3xl font-bold mb-2" style={{ color: metric.color }}>
                  {metric.value}
                </div>
                <div className="font-semibold mb-1" style={{ color: colors.textPrimary }}>
                  {metric.label}
                </div>
                <div className="text-sm" style={{ color: colors.textSecondary }}>
                  {metric.sublabel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  // Projects Component with justified text and enhanced details
  const ProjectsSection = () => {
    // Filter projects based on selected category
    const filteredProjects = filter === 'all' 
      ? projects 
      : projects.filter(p => p.category.includes(filter));

    // Helper function to get project image
    const getProjectImage = (project) => {
    if (project.assets && project.assets.images && project.assets.images.length > 0) {
      return project.assets.images[0];
    }
    return 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
  };


    return (
      <section className="py-20" style={{ backgroundColor: colors.light }} id="projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4" style={{ color: colors.dark }}>Project Portfolio</h2>
            <p className="text-lg max-w-2xl mx-auto text-center" style={{ color: colors.textSecondary }}>
              Illustrative of Enterprise-scale solutions with documented case studies and deliverables
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
  {categories.map((cat) => {
    const isFrameworkRelated = [
      'Framework Implementation', 
      'Compliance & Governance', 
      'Cybersecurity', 
      'Governance'
    ].includes(cat);
    
    return (
      <button
        key={cat}
        onClick={() => setFilter(cat)}
        className={`px-5 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
          filter === cat 
            ? 'shadow-md' 
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
        style={{
          backgroundColor: filter === cat 
            ? isFrameworkRelated ? colors.accent : colors.primary 
            : colors.border,
          color: filter === cat ? 'white' : colors.textPrimary
        }}
      >
        {cat === 'all' ? 'All Projects' : cat}
        {isFrameworkRelated && <Layers className="w-4 h-4" />}
      </button>
    );
  })}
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
                  <img 
                    src={getProjectImage(project.id)} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 z-30">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/90 backdrop-blur-sm"
                      style={{ color: colors.primary }}>
                      {project.category[0]}
                    </span>
                  </div>
                </div>
                
                {/* Project Header */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{ 
                        backgroundColor: project.dataScience ? `${colors.accent}10` : `${colors.primary}10`,
                        color: project.dataScience ? colors.accent : colors.primary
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
                  
                  {/* Multiple Category Tags */}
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
                  
                  {/* Data Science Badge */}
                  {project.dataScience && (
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg mb-4"
                      style={{ backgroundColor: `${colors.accent}10` }}>
                      <BarChart className="w-4 h-4" style={{ color: colors.accent }} />
                      <span className="text-sm font-medium" style={{ color: colors.accent }}>
                        Analytics Integration
                      </span>
                    </div>
                  )}
                  
                  {/* Outcomes Preview */}
                  <div className="space-y-2">
                    {project.outcomes.slice(0, 2).map((outcome, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: colors.success }} />
                        <span className="text-sm line-clamp-2 text-justify" style={{ color: colors.textSecondary }}>
                          {outcome}
                        </span>
                      </div>
                    ))}
                  </div>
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
                          backgroundColor: selectedProject.dataScience ? `${colors.accent}10` : `${colors.primary}10`,
                          color: selectedProject.dataScience ? colors.accent : colors.primary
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
                  <div className="mb-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                      {projectAssets[selectedProject.id]?.images?.map((img, idx) => (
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
                      )) || (
                        <div className="col-span-2 md:col-span-4">
                          <img 
                            src={getProjectImage(selectedProject.id)} 
                            alt={selectedProject.title}
                            className="w-full h-64 object-cover rounded-lg"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Website Links */}
                  {selectedProject.links && selectedProject.links.length > 0 && (
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3 flex items-center gap-2" style={{ color: colors.textPrimary }}>
                        <Globe className="w-5 h-5" />
                        Live Websites & Links
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {selectedProject.links.map((link, idx) => (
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
                                <div className="text-sm truncate max-w-xs" style={{ color: colors.textSecondary }}>
                                  {link.url}
                                </div>
                              </div>
                            </div>
                            <ExternalLink className="w-4 h-4" style={{ color: colors.textSecondary }} />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Documents Section */}
                  {projectAssets[selectedProject.id]?.documents && projectAssets[selectedProject.id].documents.length > 0 && (
                    <div className="bg-gray-50 rounded-lg p-4 border mb-8" style={{ borderColor: colors.border }}>
                      <h4 className="font-semibold mb-3 flex items-center gap-2" style={{ color: colors.textPrimary }}>
                        <FileText className="w-5 h-5" />
                        Project Documents
                      </h4>
                      <div className="space-y-2">
                        {projectAssets[selectedProject.id].documents.map((doc, idx) => (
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

// Project Modal Content Component
    const ProjectModalContent = ({ project }) => (
      <div className="space-y-6">
        {/* Header with multiple tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.category.map((tag, idx) => (
            <span 
              key={idx} 
              className="px-3 py-1 text-sm font-medium rounded-full"
              style={{ 
                backgroundColor: `${colors.primary}10`,
                color: colors.primary,
                border: `1px solid ${colors.border}`
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Programme Overview */}
        {project.overview && (
          <div className="space-y-3">
            <h4 className="font-bold text-lg flex items-center gap-2" style={{ color: colors.textPrimary }}>
              <Target className="w-5 h-5" />
              Programme Overview
            </h4>
            <p className="text-justify leading-relaxed" style={{ color: colors.textSecondary }}>
              {project.overview}
            </p>
          </div>
        )}

        {/* Solution Sections */}
        {project.solutionSections && (
          <div className="space-y-4">
            <h4 className="font-bold text-lg flex items-center gap-2" style={{ color: colors.textPrimary }}>
              <Layers className="w-5 h-5" />
              Solution Scope (Segmented Delivery)
            </h4>
            {project.solutionSections.map((section, idx) => (
              <div key={idx} className="space-y-2">
                <h5 className="font-semibold flex items-center gap-2" style={{ color: colors.primary }}>
                  <ChevronRight className="w-4 h-4" />
                  {section.title}
                </h5>
                <p className="text-justify ml-6" style={{ color: colors.textSecondary }}>
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Challenge & Solution (for older projects) */}
        {project.challenge && project.solution && (
          <div className="mb-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2" style={{ color: colors.textPrimary }}>Challenge</h4>
                <p className="text-justify" style={{ color: colors.textSecondary }}>{project.challenge}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2" style={{ color: colors.textPrimary }}>Solution</h4>
                <p className="text-justify" style={{ color: colors.textSecondary }}>{project.solution}</p>
              </div>
            </div>
          </div>
        )}

        {/* Business Impact */}
        {project.businessImpact && (
          <div className="space-y-3">
            <h4 className="font-bold text-lg flex items-center gap-2" style={{ color: colors.textPrimary }}>
              <TrendingUp className="w-5 h-5" />
              Business Impact
            </h4>
            <ul className="space-y-2 ml-4">
              {project.businessImpact.map((impact, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                    style={{ backgroundColor: colors.success }}></div>
                  <span className="text-justify" style={{ color: colors.textSecondary }}>
                    {impact}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Data Science Integration */}
        {project.dataScience && (
          <div className="space-y-3 p-4 rounded-lg border" 
            style={{ 
              backgroundColor: `${colors.accent}5`,
              borderColor: colors.border
            }}>
            <h4 className="font-bold text-lg flex items-center gap-2" style={{ color: colors.accent }}>
              <BarChart className="w-5 h-5" />
              Analytics Integration
            </h4>
            <p className="text-justify" style={{ color: colors.textSecondary }}>
              {project.dataScience.impact}
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.dataScience.techniques.map((tech, i) => (
                <span key={i} className="px-2 py-1 text-xs rounded"
                  style={{ 
                    backgroundColor: `${colors.accent}10`,
                    color: colors.accent
                  }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Key Outcomes */}
        <div className="space-y-3">
          <h4 className="font-bold text-lg flex items-center gap-2" style={{ color: colors.textPrimary }}>
            <CheckCircle className="w-5 h-5" />
            Key Outcomes
          </h4>
          <ul className="space-y-3">
            {project.outcomes.map((outcome, i) => (
              <li key={i} className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: `${colors.success}10`, color: colors.success }}>
                  <CheckCircle className="w-3 h-3" />
                </div>
                <span className="text-justify" style={{ color: colors.textSecondary }}>
                  {outcome}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies Used */}
        <div className="space-y-3">
          <h4 className="font-bold text-lg flex items-center gap-2" style={{ color: colors.textPrimary }}>
            <Server className="w-5 h-5" />
            Technologies Used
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

        {selectedProject.frameworks && (
  <div className="space-y-3 mt-6">
    <h4 className="font-bold text-lg flex items-center gap-2" style={{ color: colors.textPrimary }}>
      <Layers className="w-5 h-5" />
      Frameworks & Standards Compliance
    </h4>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
      {selectedProject.frameworks.map((framework, i) => (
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

        {/* Metrics */}
        {project.metrics && (
          <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl p-6 border"
            style={{ borderColor: colors.border }}>
            <h4 className="font-semibold text-center mb-6" style={{ color: colors.textPrimary }}>
              Project Impact Metrics
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(project.metrics).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div className="text-2xl font-bold mb-2" style={{ color: colors.primary }}>
                    {value}
                  </div>
                  <div className="text-sm font-medium" style={{ color: colors.textSecondary }}>
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );


  // Add this component after SkillsMatrix
const FrameworksSection = () => (
  <section className="py-12" style={{ backgroundColor: colors.light }}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2" style={{ color: colors.dark }}>
          Framework Implementation Expertise
        </h2>
        <p className="text-lg max-w-2xl mx-auto" style={{ color: colors.textSecondary }}>
          Comprehensive experience implementing and integrating multiple regulatory,
          security, and industry frameworks
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6">
        {Object.entries(allFrameworks).map(([category, frameworks]) => (
          <div key={category} className="bg-white rounded-xl shadow-lg p-6 border hover:shadow-xl transition-shadow"
            style={{ borderColor: colors.border }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg" style={{ 
                backgroundColor: category === 'security' ? `${colors.error}10` :
                               category === 'industry' ? `${colors.primary}10` :
                               `${colors.accent}10`
              }}>
                {category === 'security' ? <ShieldCheck className="w-6 h-6" style={{ color: colors.error }} /> :
                 category === 'industry' ? <Building className="w-6 h-6" style={{ color: colors.primary }} /> :
                 <Database className="w-6 h-6" style={{ color: colors.accent }} />}
              </div>
              <h3 className="text-lg font-bold" style={{ color: colors.textPrimary }}>
                {category === 'security' ? 'Security & Compliance' :
                 category === 'industry' ? 'Industry & Governance' :
                 'Data Science'}
              </h3>
            </div>
            
            <div className="space-y-3">
              {frameworks.map((framework, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border hover:border-blue-300 transition-colors"
                  style={{ borderColor: colors.border }}>
                  <div>
                    <div className="font-medium" style={{ color: colors.textPrimary }}>
                      {framework.name}
                    </div>
                    <div className="text-sm" style={{ color: colors.textSecondary }}>
                      {framework.category}
                    </div>
                  </div>
                  <CheckCircle className="w-5 h-5" style={{ color: colors.success }} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  </section>
);

  // Skills Matrix with Spider Chart
  const SkillsMatrix = () => (
    <section className="py-20" style={{ backgroundColor: colors.light }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" style={{ color: colors.dark }}>Skills Matrix</h2>
          <p className="text-lg mx-auto " style={{ color: colors.textSecondary }}>
            Comprehensive technical expertise visualised through proficiency radar and detailed breakdown
          </p>
        </div>
        
        {/* Spider Chart */}
        <div className="mb-12">
          <SpiderChart />
        </div>
        
        {/* Skills Grid */}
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
                      <span className="text-sm" style={{ color: colors.secondary }}>
                        {item.level}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full" style={{ backgroundColor: colors.border }}>
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ 
                          width: `${item.level}%`,
                          backgroundColor: item.level > 80 ? colors.primary : 
                                        item.level > 70 ? colors.secondary : colors.accent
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

         {/* Add the new Frameworks Section */}
      <FrameworksSection />

        {/* Certifications */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border" style={{ borderColor: colors.border }}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.accent}10` }}>
                <Award className="w-6 h-6" style={{ color: colors.accent }} />
              </div>
              <div>
                <h3 className="text-xl font-bold" style={{ color: colors.dark }}>Certifications & Professional Development</h3>
                <p className="text-sm mt-1 text-justify" style={{ color: colors.textSecondary }}>Industry-recognised credentials</p>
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
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.slice(0, expandedCertifications ? certifications.length : 4).map((cert, idx) => (
              <div key={idx} className="p-4 rounded-lg border hover:border-blue-300 transition-colors"
                style={{ borderColor: colors.border }}>
                <div className="flex items-start gap-3">
                  <div className="p-1.5 rounded" style={{ backgroundColor: `${colors.primary}10` }}>
                    <Award className="w-4 h-4" style={{ color: colors.primary }} />
                  </div>
                  <div>
                    <div className="font-medium text-sm" style={{ color: colors.textPrimary }}>
                      {cert.name}
                    </div>
                    <div className="text-xs mt-1" style={{ color: colors.textSecondary }}>
                      {cert.issuer} • {cert.year}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

  );

  // Contact Component with justified text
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