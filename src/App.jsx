import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Mail, Linkedin, ExternalLink, ChevronRight, Code, Database, Shield, BarChart, Zap, Users, Award, Briefcase, GraduationCap } from 'lucide-react';
import './App.css'; 

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 1,
      title: "I-Legal Workbench & Portal",
      category: "Enterprise Architecture",
      year: "2014-2016",
      company: "Global Energy Corporation",
      role: "Assistant PM & Technology Capability Lead",
      duration: "2 years",
      methodology: "Waterfall (Greenfield)",
      challenge: "Enterprise legal team needed centralized platform for document creation, lifecycle management, and compliance tracking across multinational operations with full RMPG compliance.",
      solution: "Architected comprehensive SharePoint-based portal integrating Microsoft Office and OpenText, enabling lawyers to create, track, and manage documents throughout full record lifecycle with hierarchical oversight and automated archival processes.",
      technologies: ["SharePoint 2013", "Microsoft Office", "OpenText", "Analytics"],
      outcomes: [
        "Deployed group-wide Information Management Manual and RMPG compliance",
        "Enabled real-time progress tracking across hierarchical structure",
        "Implemented full record lifecycle from creation to archival",
        "Achieved multinational deployment with device synchronization",
        "Received focused recognition from SVP for solution delivery"
      ],
      metrics: {
        users: "500+ legal professionals",
        scope: "Multinational operations",
        recognition: "SVP Focused Recognition"
      }
    },
    {
      id: 2,
      title: "Secured Board Paperless System",
      category: "Digital Transformation",
      year: "2015",
      company: "Global Energy Corporation",
      role: "Project Manager",
      duration: "1 year",
      methodology: "Waterfall (Brownfield)",
      challenge: "Board and executive committees required secure platform upgrade from SharePoint 2010 and Lotus Notes while maintaining existing functionality and ensuring zero data loss during migration.",
      solution: "Led platform migration to SharePoint 2013 for Corporate Governance, Finance, and Legal divisions, enhancing security features while preserving all existing content and workflows.",
      technologies: ["SharePoint 2013", "Lotus Notes Migration", "Cybersecurity"],
      outcomes: [
        "Successfully migrated legacy system with zero data loss",
        "Enhanced security and access controls for Board-level documents",
        "Maintained business continuity throughout migration",
        "Implemented advanced cybersecurity monitoring",
        "Received focused recognition from Company Secretary"
      ],
      metrics: {
        stakeholders: "Board of Directors & EXCO",
        security: "Enhanced encryption & access control",
        recognition: "Company Secretary Focused Recognition"
      }
    },
    {
      id: 3,
      title: "PD&T Intranet & Technology Marketplace",
      category: "Digital Workplace",
      year: "2016-2018",
      company: "Global Energy Corporation",
      role: "Lead Project Manager",
      duration: "Overnight implementation + 2 years management",
      methodology: "Agile (Greenfield & Brownfield)",
      challenge: "Group Technology and Engineering division required rapid deployment of comprehensive intranet platform with integrated communications and technology showcase capabilities.",
      solution: "Delivered overnight implementation of SharePoint 2013-based intranet, later expanded to include Technology Challenge marketplace with full analytics integration.",
      technologies: ["SharePoint 2013", "Site Analytics", "Content Management"],
      outcomes: [
        "Achieved overnight deployment meeting critical deadline",
        "Established group-wide communications platform",
        "Integrated HSE forms, brand guidelines, and collaboration tools",
        "Deployed analytics for usage tracking and optimization",
        "Managed ongoing enhancements and content strategy"
      ],
      metrics: {
        deployment: "Overnight implementation",
        users: "Group-wide (50,000+)",
        components: "Multiple integrated platforms"
      }
    },
    {
      id: 4,
      title: "Performing Arts Digital Transformation",
      category: "Cost Optimization",
      year: "2019-2022",
      company: "Cultural Institution",
      role: "IT Specialist & Executive Assistant to CEO",
      duration: "3 years",
      methodology: "Agile with Crisis Management",
      challenge: "Organization faced financial constraints during COVID-19, requiring radical cost reduction while maintaining operations and digital presence for orchestra and concert hall.",
      solution: "Architected cloud-based solutions achieving 99.99894% cost savings, developed ticketing system blueprint, live-streaming infrastructure, and Power Apps solutions for operations management.",
      technologies: ["Cloud Solutions", "Power Apps", "Teams Planner", "Analytics"],
      outcomes: [
        "Achieved 99.99894% cost reduction (RM 2M+ annually)",
        "Maintained business continuity during COVID-19",
        "Generated RM 2.2M in media coverage value",
        "Developed digital monetization blueprint",
        "Enabled virtual performance capabilities"
      ],
      metrics: {
        costSaving: "99.99894% (RM 2M+ annually)",
        mediaValue: "RM 2.2M coverage",
        continuity: "Zero operational disruption"
      }
    },
    {
      id: 5,
      title: "Industry 4.0 Manufacturing Transformation",
      category: "Enterprise Architecture",
      year: "2023-Present",
      company: "Defense Manufacturing Firm",
      role: "Assistant Manager, Digital Solutions",
      duration: "Ongoing",
      methodology: "Strategic Blueprint + Agile",
      challenge: "Discrete manufacturing company required comprehensive digital strategy from Industry 3.0 to 5.0, including SAP S/4HANA architecture, e-invoicing compliance, and global data privacy framework.",
      solution: "Established digital solutions function from ground up, reporting to CEO. Delivered end-to-end website and intranet, SAP e-invoicing integration (3 weeks ahead of deadline), and multi-jurisdictional data privacy framework spanning 7 jurisdictions.",
      technologies: ["SAP ECC 6.0", "S/4HANA", "LAMP Stack", "Redis", "Docker"],
      outcomes: [
        "Established digital solutions department from zero",
        "Delivered Malaysia e-Invoicing 3 weeks ahead of government mandate",
        "Implemented 7-jurisdiction data privacy framework (GDPR, PDPA, CCPA, BDSG, APPI)",
        "Architected Industry 4.0 roadmap with IoT/OT integration",
        "Reduced page load times by 60% with Redis caching"
      ],
      metrics: {
        compliance: "7 jurisdictions",
        timeline: "3 weeks ahead of mandate",
        performance: "60% load time reduction"
      }
    },
    {
      id: 6,
      title: "Business Continuity Management System",
      category: "Crisis Management",
      year: "2014-2015",
      company: "Global Energy Corporation",
      role: "End-to-End Solution Provider",
      duration: "1 year",
      methodology: "Agile with Lean focus",
      challenge: "Organization required comprehensive business continuity solution for priority operations including secure communications, data recovery, and crisis coordination.",
      solution: "Developed SIAGA 2&3 BCM platform integrating cloud solutions, QR-coded physical cards, BitLocker encryption, Cisco AnyConnect, enterprise vault, and Polycom VOIP.",
      technologies: ["Cloud Platform", "BitLocker", "Cisco AnyConnect", "Enterprise Vault", "Polycom VOIP"],
      outcomes: [
        "Deployed comprehensive BCM solution for Priority 1 & 2 offices",
        "Implemented multi-layer security (encryption, secure communications)",
        "Created web-based storage with QR code access",
        "Established Legal Opinion Bank for corporate reference",
        "Ensured business continuity during crisis scenarios"
      ],
      metrics: {
        coverage: "Priority 1 & 2 offices",
        security: "Multi-layer encryption",
        accessibility: "24/7 secure access"
      }
    }
  ];

  const achievements = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Strategic Business Recovery",
      description: "Prevented wind-down and stabilised debt for three at-risk businesses during COVID-19 and oil price shocks through base-cost, strategy-aligned digital interventions."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Compliance Leadership",
      description: "Developed and implemented multi-jurisdictional data privacy framework (GDPR, PDPA, CCPA, BDSG, APPI)."
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Digital Transformation",
      description: "Architected digital transformation roadmap integrating IoT, OT, and manufacturing automation using in-house and secured open-source technologies."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "C-Suite Advisory",
      description: "Served as trusted technology advisor to CEOs, VPs, and Board members, translating executive vision into digital strategies."
    }
  ];

  const skills = {
    "Enterprise Architecture": ["SAP ECC 6.0", "S/4HANA", "SharePoint", "Power Platform", "OpenText"],
    "Cloud & Infrastructure": ["AWS", "Azure", "Google Cloud", "Docker", "cPanel", "Windows Server"],
    "Data & Analytics": ["Python", "SQL", "Machine Learning", "Real-Time Analytics", "Power BI"],
    "Security & Compliance": ["ISO 27001", "GDPR", "PDPA", "CCPA", "Cybersecurity", "BitLocker"],
    "Development": ["C", "C++", "Python", "PHP", "JavaScript", ".NET", "HTML", "React"]

  };

  const categories = ['all', 'Enterprise Architecture', 'Digital Transformation', 'Crisis Management', 'Cost Optimization'];
  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  const NavBar = () => (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold text-white">KA</span>
          </div>
          
          <div className="hidden md:block">
            <div className="flex space-x-8">
              {['Home', 'About', 'Projects', 'Research', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === item.toLowerCase() ? 'text-blue-400' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a href="mailto:kamarularifin.azman@icloud.com" className="text-gray-300 hover:text-white">
              <Mail className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com/in/kamarularifin-azman" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {['Home', 'About', 'Projects', 'Research', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActiveSection(item.toLowerCase());
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-slate-800 rounded-md"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );

  const Hero = () => (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Kamarularifin Azman
          </h1>
          <p className="text-xl md:text-2xl text-blue-300 font-semibold mb-6">
            Senior Technology Leader | Digital Transformation & Enterprise Architecture
          </p>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            13+ years driving digital transformation across defense manufacturing, energy, and performing arts. 
            Proven track record in enterprise architecture, multi-jurisdictional compliance, and strategic business recovery.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => setActiveSection('projects')}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all flex items-center gap-2"
            >
              View Projects <ChevronRight className="w-5 h-5" />
            </button>
            <a 
              href="mailto:kamarularifin.azman@icloud.com"
              className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-all flex items-center gap-2"
            >
              <Mail className="w-5 h-5" /> Contact Me
            </a>
            <button className="px-8 py-3 border-2 border-white hover:bg-white hover:text-slate-900 text-white rounded-lg font-semibold transition-all flex items-center gap-2">
              <Download className="w-5 h-5" /> Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );

  const About = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Key Achievements</h2>
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {achievements.map((achievement, index) => (
            <div key={index} className="bg-gradient-to-br from-blue-50 to-slate-50 p-6 rounded-xl shadow-md hover:shadow-xl transition-all">
              <div className="text-blue-600 mb-4">{achievement.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{achievement.title}</h3>
              <p className="text-slate-700">{achievement.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-xl">
          <h3 className="text-2xl font-bold mb-6">Core Competencies</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {["Digital Transformation", "Enterprise Architecture", "Data Strategy & Analytics", 
              "IT Governance (ISO 27001)", "C-Level Advisory", "Regulatory Compliance",
              "Change Management", "Project Portfolio Management", "Cybersecurity"].map((comp, i) => (
              <div key={i} className="flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-blue-400" />
                <span>{comp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  const Projects = () => (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">Featured Projects</h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          Select portfolio of enterprise-scale solutions delivered across defense, energy, and cultural sectors
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                filter === cat ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat === 'all' ? 'All Projects' : cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer overflow-hidden group"
            >
              <div className="h-2 bg-gradient-to-r from-blue-600 to-blue-400"></div>
              <div className="p-6">
                <div className="text-sm text-blue-600 font-semibold mb-2">{project.category}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 mb-4">{project.company} | {project.year}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700">{project.role}</span>
                  <ChevronRight className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedProject && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedProject(null)}>
            <div className="bg-white rounded-xl max-w-4xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-400 text-white p-6 flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold">{selectedProject.title}</h3>
                  <p className="text-blue-100">{selectedProject.company} | {selectedProject.year}</p>
                </div>
                <button onClick={() => setSelectedProject(null)} className="text-white hover:text-gray-200">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-500 mb-1">ROLE</div>
                    <div className="text-slate-900">{selectedProject.role}</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-500 mb-1">DURATION</div>
                    <div className="text-slate-900">{selectedProject.duration}</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-500 mb-1">METHODOLOGY</div>
                    <div className="text-slate-900">{selectedProject.methodology}</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-500 mb-1">CATEGORY</div>
                    <div className="text-slate-900">{selectedProject.category}</div>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 mb-2">Challenge</h4>
                  <p className="text-slate-700">{selectedProject.challenge}</p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 mb-2">Solution</h4>
                  <p className="text-slate-700">{selectedProject.solution}</p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 mb-2">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 mb-2">Key Outcomes</h4>
                  <ul className="space-y-2">
                    {selectedProject.outcomes.map((outcome, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ChevronRight className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-bold text-slate-900 mb-3">Project Metrics</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    {Object.entries(selectedProject.metrics).map(([key, value]) => (
                      <div key={key}>
                        <div className="text-xs font-semibold text-blue-600 uppercase mb-1">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                        <div className="text-slate-900 font-semibold">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );

  const Research = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">Research & Academic Excellence</h2>
      <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
        Master of Science in Applied Computing with focus on Big Data Analytics and Cyber-Physical Systems
      </p>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-gradient-to-br from-blue-600 to-blue-400 text-white p-8 rounded-xl">
          <div className="mb-6">
            <GraduationCap className="w-12 h-12 mb-4" />
            <h3 className="text-2xl font-bold mb-2">MSc Applied Computing</h3>
            <p className="text-blue-100">Universiti Teknologi PETRONAS</p>
          </div>
          <div className="space-y-4">
            <div>
              <div className="text-blue-100 text-sm mb-1">CGPA</div>
              <div className="text-3xl font-bold">3.98 / 4.0</div>
            </div>
            <div>
              <div className="text-blue-100 text-sm mb-1">Recognition</div>
              <div className="text-xl font-bold">High Achiever Award</div>
              <div className="text-blue-100 text-sm">Best Student by Coursework</div>
            </div>
            <div>
              <div className="text-blue-100 text-sm mb-1">Specialization</div>
              <div className="font-semibold">Big Data Analytics</div>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-8 rounded-xl">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Dissertation Research</h3>
          <h4 className="text-xl font-semibold text-blue-600 mb-4">
            SMR Φ*: Cyber-Physical System Optimization for Market Responsive Energy Systems
          </h4>
          <p className="text-slate-700 mb-6">
            Advanced optimization framework for market-responsive energy systems using cyber-physical system architecture, 
            addressing critical challenges in balancing real-time operational constraints with dynamic market conditions.
          </p>
          <a 
            href="https://gray-river-012fc1a00.3.azurestaticapps.net" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all"
          >
            View Interactive Dashboard <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-xl mb-8">
        <h3 className="text-2xl font-bold mb-6">Technical Expertise</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-bold text-blue-400 mb-3">{category}</h4>
              <div className="space-y-2">
                {items.map((skill, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span className="text-sm">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-6 rounded-xl">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="w-6 h-6 text-blue-600" />
            <h4 className="font-bold text-slate-900">Education</h4>
          </div>
          <div className="space-y-3 text-sm text-slate-700">
            <div>
              <div className="font-semibold">MSc Applied Computing</div>
              <div className="text-xs text-slate-600">Big Data Analytics</div>
              <div className="text-xs">UTP | CGPA 3.98/4.0</div>
            </div>
            <div>
              <div className="font-semibold">BSc Information Technology</div>
              <div className="text-xs text-slate-600">Honours</div>
              <div className="text-xs">UNITEN | CGPA 3.01/4.0</div>
            </div>
          </div>
        </div>
        
        <div className="bg-blue-50 p-6 rounded-xl">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-6 h-6 text-blue-600" />
            <h4 className="font-bold text-slate-900">Certifications</h4>
          </div>
          <div className="space-y-2 text-sm text-slate-700">
            <div className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>PMP® (In Progress - Jan 2026)</span>
            </div>
            <div className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>AWS Cloud Practitioner</span>
            </div>
            <div className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>Microsoft SharePoint Developer</span>
            </div>
          </div>
        </div>
        
        <div className="bg-blue-50 p-6 rounded-xl">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-6 h-6 text-blue-600" />
            <h4 className="font-bold text-slate-900">Professional Affiliations</h4>
          </div>
          <div className="space-y-2 text-sm text-slate-700">
            <div className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>Cloud Security Alliance (CSA)</span>
            </div>
            <div className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>CIIP - Cybersecurity Malaysia</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

  const Contact = () => (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
        <p className="text-xl text-gray-300 mb-12">
          Interested in discussing digital transformation, enterprise architecture, or collaboration opportunities?
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-slate-800 p-6 rounded-xl">
            <Mail className="w-8 h-8 text-blue-400 mx-auto mb-4" />
            <h3 className="font-bold mb-2">Email</h3>
            <a href="mailto:kamarularifin.azman@icloud.com" className="text-blue-400 hover:text-blue-300 text-sm">
              kamarularifin.azman@icloud.com
            </a>
          </div>
          
          <div className="bg-slate-800 p-6 rounded-xl">
            <Linkedin className="w-8 h-8 text-blue-400 mx-auto mb-4" />
            <h3 className="font-bold mb-2">LinkedIn</h3>
            <a href="https://linkedin.com/in/kamarularifin-azman" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-sm">
              /kamarularifin-azman
            </a>
          </div>
          
          <div className="bg-slate-800 p-6 rounded-xl">
            <Database className="w-8 h-8 text-blue-400 mx-auto mb-4" />
            <h3 className="font-bold mb-2">Research Portfolio</h3>
            <a href="https://gray-river-012fc1a00.3.azurestaticapps.net" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-sm">
              View Dashboard
            </a>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <a 
            href="mailto:kamarularifin.azman@icloud.com"
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all flex items-center gap-2"
          >
            <Mail className="w-5 h-5" /> Send Message
          </a>
          <button className="px-8 py-3 border-2 border-white hover:bg-white hover:text-slate-900 text-white rounded-lg font-semibold transition-all flex items-center gap-2">
            <Download className="w-5 h-5" /> Download Resume
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-700">
          <p className="text-sm text-gray-400">
            Based in Kuala Lumpur, Malaysia | Available for consulting and leadership roles
          </p>
        </div>
      </div>
    </section>
  );

  const renderSection = () => {
  switch(activeSection) {
    case 'home':
      return <Hero />;
    case 'about':
      return <About />;
    case 'projects':
      return <Projects />;
    case 'research':
      return <Research />;
    case 'contact':
      return <Contact />;
    default:
      return <Hero />;
  }
};

 return (
  <div className="min-h-screen bg-white">
    <NavBar />
    {renderSection()}

    <footer className="bg-slate-950 text-gray-400 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm">
          © 2025 Kamarularifin Azman. All rights reserved.
        </p>
        <p className="text-xs mt-2">
          Built with React | Designed for impact
        </p>
      </div>
    </footer>
  </div>
);
};
export default Portfolio;