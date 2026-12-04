// src/App.jsx
import React, { useState, useEffect, useRef } from 'react';

import { 
  ArrowUp, Menu, X, Download, Mail, Linkedin, ExternalLink, ChevronRight, 
  Code, Database, Shield, BarChart, Zap, Users, Award, Briefcase, 
  GraduationCap, FileText, Presentation, Calendar, MapPin, Building, 
  Layers, Cloud, Server, Cpu, TrendingUp, Globe, ShieldCheck,
  CheckCircle, ArrowUpRight, Clock, Target, Rocket, Sparkles,
  ChevronLeft, ChevronDown, Eye, Maximize2, Minimize2, Home,
  GitBranch, BookOpen, ArrowRight, Filter, Search
} from 'lucide-react';

if (typeof window !== 'undefined') {
  // Add debugging for cookie consent
  window.debugCookieConsent = () => {
    console.log('CookieConsent debug:');
    console.log('- window.CookieConsent:', window.CookieConsent);
    console.log('- window.cookieConsentReady:', window.cookieConsentReady);
    console.log('- Cookie consent elements:', {
      settingsBtn: document.querySelector('[data-cc="c-settings"]'),
      prefBtn: document.querySelector('[data-cc="show-preferences-modal"]'),
      consentModal: document.querySelector('.cc--show'),
      prefModal: document.querySelector('.pm--show')
    });
  };
}

// Replace the entire CookieConsentBanner component with this fixed version
const CookieConsentBanner = () => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Check if already loaded
    if (window.CookieConsent) {
      setIsReady(true);
      return;
    }

    // Dynamically load the cookieconsent library
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/orestbida/cookieconsent@3.0.1/dist/cookieconsent.umd.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    
    script.onload = () => {
      // Wait a bit for the library to fully initialize
      setTimeout(() => {
        if (window.CookieConsent) {
          initializeCookieConsent();
          setIsReady(true);
          // Set a global flag for other components to check
          window.cookieConsentReady = true;
        }
      }, 100);
    };

    script.onerror = (error) => {
      console.error('Failed to load cookie consent library:', error);
    };

    document.head.appendChild(script);

    // Load CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.jsdelivr.net/gh/orestbida/cookieconsent@3.0.1/dist/cookieconsent.css';
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);

    // Add custom CSS for better styling
    const style = document.createElement('style');
    style.textContent = `
      :root {
        --cc-bg: #ffffff;
        --cc-text: #1e293b;
        --cc-btn-primary-bg: #1e40af;
        --cc-btn-primary-hover-bg: #1e3a8a;
        --cc-btn-secondary-bg: #e2e8f0;
        --cc-btn-secondary-hover-bg: #cbd5e1;
        --cc-toggle-on-bg: #1e40af;
        --cc-cookie-category-block-bg: #f8fafc;
        --cc-overlay-bg: rgba(0, 0, 0, 0.7);
        --cc-webkit-scrollbar-bg: #f1f5f9;
        --cc-webkit-scrollbar-thumb-bg: #cbd5e1;
      }
      
      #cc-main .cm {
        border-radius: 12px;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
      }
      
      #cc-main .pm {
        border-radius: 12px;
        max-width: 600px;
      }
      
      #cc-main .pm__badge {
        background: #dcfce7;
        color: #166534;
        padding: 2px 8px;
        border-radius: 4px;
        font-size: 11px;
        font-weight: 600;
      }
      
      #cc-main .cc__link {
        color: #1e40af;
        text-decoration: underline;
        font-weight: 500;
      }
      
      #cc-main .cc__link:hover {
        color: #1e3a8a;
      }
      
      #cc-main button {
        border-radius: 8px;
        font-weight: 500;
        transition: all 0.2s ease;
      }
      
      #cc-main button:hover {
        transform: translateY(-1px);
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      }
      #cc-main .cc__description,
      #cc-main .pm__section-desc,
      #cc-main .pm__section-desc p,
      #cc-main .pm__section-desc li {
            text-align: justify;
            text-justify: inter-word;
    }
    `;
    document.head.appendChild(style);

    const initializeCookieConsent = () => {
      if (!window.CookieConsent) return;

      window.CookieConsent.run({
        guiOptions: {
          consentModal: {
            layout: "box wide",
            position: "bottom right"
          },
          preferencesModal: {
            layout: "box",
            position: "right",
            equalWeightButtons: true,
            flipButtons: false
          }
        },

        
        categories: {
          necessary: {
            readOnly: true,
            enabled: true
          },
          analytics: {
            enabled: false,
            readOnly: false
          }
        },

        language: {
          default: "en",
          autoDetect: "browser",
          translations: {
            en: {
              consentModal: {
                title: "🍪 We value your privacy",
                description: "This website uses cookies to enhance your experience and analyse site traffic. We respect your privacy and give you full control over your data. <strong>No marketing or advertising cookies are used.</strong>",
                acceptAllBtn: "Accept all",
                acceptNecessaryBtn: "Reject all",
                showPreferencesBtn: "Manage preferences",
                footer: '<a href="#privacy" class="cc__link" id="open-privacy-modal">Privacy Policy</a>'
              },
              preferencesModal: {
                title: "Cookie Preferences Center",
                acceptAllBtn: "Accept all",
                acceptNecessaryBtn: "Reject all",
                savePreferencesBtn: "Save my preferences",
                closeIconLabel: "Close",
                serviceCounterLabel: "Service|Services",
                sections: [
                  {
                    title: "Your Privacy Choices",
                    description: "This website uses a minimal set of cookies and telemetry tools to ensure core functionality and to monitor technical performance. I prioritise privacy by design. No marketing, advertising, or profiling cookies are used. <br> <br> All analytics and diagnostics data are anonymised and used solely to improve reliability, performance, and security. For more details about cookies and how I use them, please review the full <a href=\"#privacy\" class=\"cc__link\" id=\"open-privacy-modal-from-prefs\">privacy policy</a>.  You may review and manage your preferences below at any time."
                  },
                  {
                    title: "Strictly Necessary Cookies <span class=\"pm__badge\">Always Enabled</span>",
                    description: "These cookies are required for essential website functionality, such as remembering your cookie consent preferences. Without them, the site may not operate correctly.",
                    linkedCategory: "necessary",
                    cookieTable: {
                      headers: {
                        name: "Cookie",
                        domain: "Domain",
                        description: "Description",
                        expiration: "Expiration"
                      },
                      body: [
                        {
                          name: "cc_cookie",
                          domain: window.location.hostname,
                          description: "Stores your cookie consent preferences",
                          expiration: "6 months"
                        }
                      ]
                    }
                  },
                  {
                    title: "Analytics & Performance Cookies",
                    description: "These cookies collect information about how you use the website, which pages you visited and which links you clicked on. <strong>All data is anonymized</strong> and cannot be used to identify you. This helps me improve the website performance and user experience.",
                    linkedCategory: "analytics",
                    cookieTable: {
                      headers: {
                        name: "Cookie",
                        domain: "Domain",
                        description: "Description",
                        expiration: "Expiration"
                      },
                      body: [
                      
                        {
                          name: "ai_session, ai_user",
                          domain: "Microsoft Azure",
                          description: "Application Insights - Performance monitoring, tracks page load times and technical errors",
                          expiration: "Session / 1 year"
                        }
                      ]
                    }
                  },
                  {
                    title: "Marketing & Advertising Cookies",
                    description: "<strong>Not Used on This Site</strong><br><br>This portfolio does not use any marketing, advertising, or third-party tracking cookies. Your privacy is respected, and I don't share your data with advertisers, marketing platforms, or social media networks.</div>",
                    linkedCategory: "marketing"
                  },
                  {
                    title: "More Information",
                    description: 'For any queries regarding my cookie policy and your privacy choices, please <a class="cc__link" href="mailto:kamarularifin.azman@icloud.com">contact me directly</a> or review the complete <a href=\"#privacy\" class=\"cc__link\" id=\"open-privacy-modal-from-prefs\">privacy policy</a>.'
                  }
                ]
              }
            }
          }
        },

        onFirstConsent: ({ cookie }) => {
          console.log('✓ Cookie consent initialised:', cookie);
          window.cookieConsentReady = true;
          setupPrivacyLinks();
        },
        

        onConsent: ({ cookie }) => {
          console.log('✓ Cookie consent updated:', cookie);
          window.cookieConsentReady = true;
          // Initialize analytics if accepted
          if (cookie.categories.includes('analytics')) {
            // TODO: Initialize Google Analytics
            // TODO: Initialize Azure Application Insights
            console.log('✓ Analytics tracking enabled');
          } else {
            console.log('○ Analytics tracking disabled by user preference');
          }
        },

        onChange: ({ changedCategories, changedServices }) => {
          console.log('◎ Cookie preferences changed:', changedCategories);
          
          // Handle analytics toggle
          if (changedCategories.includes('analytics')) {
            const analyticsEnabled = window.CookieConsent.acceptedCategory('analytics');
            if (analyticsEnabled) {
              console.log('✓ Analytics enabled by user');
              // TODO: Initialize analytics scripts here
            } else {
              console.log('○ Analytics disabled by user');
              // TODO: Remove analytics cookies and disable tracking
            }
          }
        },
         onModalShow: () => {
      // This runs when modal is shown
      setTimeout(setupPrivacyLinks, 100);
    },
    
  });
  const setupPrivacyLinks = () => {
    setTimeout(() => {
      const privacyLinks = document.querySelectorAll('#open-privacy-modal, #open-privacy-modal-from-prefs');
      privacyLinks.forEach(link => {
        // Remove any existing handlers to avoid duplicates
        link.removeEventListener('click', handlePrivacyClick);
        link.addEventListener('click', handlePrivacyClick);
      });
    }, 200);
  };

  const handlePrivacyClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Close cookie consent modals
    if (window.CookieConsent) {
      if (typeof window.CookieConsent.hide === 'function') {
        window.CookieConsent.hide();
      }
      if (typeof window.CookieConsent.hidePreferences === 'function') {
        window.CookieConsent.hidePreferences();
      }
    }
    
    // This is a hack to communicate with the Portfolio component
    // Dispatch a custom event that Portfolio can listen for
    window.dispatchEvent(new CustomEvent('open-privacy-policy'));
  };

    };

    return () => {
      // Cleanup
      if (script.parentNode) script.parentNode.removeChild(script);
      if (link.parentNode) link.parentNode.removeChild(link);
      if (style.parentNode) style.parentNode.removeChild(style);
      window.cookieConsentReady = false;
    };
  }, []);

  return null;
};



// Replace the PrivacyPolicyModal component with this fixed version
const PrivacyPolicyModal = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState('summary');
  const [pdfUrl, setPdfUrl] = useState(`${import.meta.env.BASE_URL}files/PrivacyPolicy.pdf`);

  // Handle cookie settings button
  const handleManageCookies = () => {
    onClose();
    setTimeout(() => {
      if (window.CookieConsent) {
        // Show the main cookie consent banner first
        if (typeof window.CookieConsent.show === 'function') {
          window.CookieConsent.show();
        }
        // Then show preferences after a short delay
        setTimeout(() => {
          if (window.CookieConsent && typeof window.CookieConsent.showPreferences === 'function') {
            window.CookieConsent.showPreferences();
          }
        }, 300);
      }
    }, 100);
  };




  const PDFViewer = () => (
    <div className="w-full h-full flex flex-col">
      <div className="flex items-center justify-between mb-4 p-4 border-b">
        <h3 className="text-lg font-semibold">Full Privacy Policy Document</h3>
        
      </div>
      
      <div className="flex-1 border rounded-lg overflow-hidden">
        {pdfUrl ? (
          <iframe
            src={pdfUrl}
            className="w-full h-full min-h-[500px]"
            title="Privacy Policy PDF"
            frameBorder="0"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-64">
            <FileText className="w-16 h-16 text-gray-400 mb-4" />
            <p className="text-gray-600">Privacy Policy PDF not available</p>
            <p className="text-sm text-gray-500 mt-2">
              Please contact for full privacy policy document
            </p>
          </div>
        )}
      </div>
      
      <div className="mt-4 flex justify-end gap-3">
        {pdfUrl && (
          <a
            href={pdfUrl}
            download={`${import.meta.env.BASE_URL}files/PrivacyPolicy.pdf`}
            className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </a>
        )}
        <button
          onClick={() => setViewMode('summary')}
          className="px-4 py-2 text-sm bg-gray-200 rounded-lg hover:bg-gray-300"
        >
          Back to Summary
        </button>
      </div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center z-20">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Privacy Policy</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('summary')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  viewMode === 'summary'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Summary Statement
              </button>
              <button
                onClick={() => setViewMode('pdf')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  viewMode === 'pdf'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Full Document (PDF)
              </button>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>
        
        <div className="p-6">
          {viewMode === 'pdf' ? (
            <PDFViewer />
          ) : (
            <div className="space-y-6">
              <section>
                <h3 className="text-xl font-bold mb-3">Introduction</h3>
                <p className="text-gray-600 leading-relaxed text-justify">
                  This Privacy Policy outlines how personal information is collected, used, and safeguarded when you access and interact with this professional portfolio site.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold mb-3">1. Information We Collect</h3>
                <p className="text-gray-600 leading-relaxed mb-3 text-justify">
                  This website is designed to operate with minimal data collection. Information may include:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600 text-justify">
                  <li><strong>Analytics Information:</strong> Aggregated data such as page views, session duration, browser type, and approximate location (city or country level only), collected solely where consent for analytics cookies has been provided.</li>
                  <li><strong>Contact Information:</strong> Personal data voluntarily submitted via direct email correspondence, including email address and message content.</li>
                  <li><strong>Cookie Preferences:</strong> Records of cookie consent selections, stored locally within the user’s browser.</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-bold mb-3">2. Use of Cookies</h3>
                <p className="text-gray-600 leading-relaxed mb-4 text-justify">
                 Cookies are utilised to support essential website functionality and, where consent is granted, to analyse website performance and usage trends. 
                 Users retain full control over cookie preferences at all times..
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Cookie Categories:</h4>
                  <ul className="space-y-2 text-sm text-gray-600 text-justify">
                    <li><strong>Necessary Cookies (Always Enabled):</strong> Required to ensure core site functionality and preference management.</li>
                    <li><strong>Analytics Cookies (Optional):</strong> Used to collect anonymised usage statistics to support performance optimisation.</li>
                    <li><strong>Marketing Cookies:</strong> Not used on this website.</li>
                  </ul>
                </div>
                <button
                  onClick={handleManageCookies}
                  className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Shield className="w-5 h-5" />
                  Manage Cookie Preferences
                </button>
              </section>

              <section>
                <h3 className="text-xl font-bold mb-3">3. Data Sharing</h3>
                <p className="text-gray-600 leading-relaxed text-justify">
                  Personal data is not sold, traded, or rented to third parties. Where analytics cookies are enabled, anonymised analytics data may be processed by third-party service providers, including Microsoft Azure Application Insights, strictly for the purposes of performance monitoring, reliability improvement, and service optimisation.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold mb-3">4. Your Rights</h3>
                <p className="text-gray-600 leading-relaxed mb-3">
                  You have the right to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600 text-justify">
                  <li>Access the personal data about you</li>
                  <li>Request correction of inaccurate data or incomplete information</li>
                  <li>Request deletion of your personal data</li>
                  <li>Withdraw consent for analytics cookies at any time</li>
                  <li>Object to processing of your personal data</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-bold mb-3">5. Data Security</h3>
                <p className="text-gray-600 leading-relaxed text-justify">
                  Appropriate technical and organisational measures are implemented to protect personal information, including HTTPS encryption for data transmitted over the network and reasonable safeguards against unauthorised access, disclosure, alteration, or destruction.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold mb-3">6. Contact Information</h3>
                <p className="text-gray-600 leading-relaxed text-justify">
                  For enquiries regarding this Privacy Policy or to exercise your data protection rights, please contact:
                </p>
                <div className="mt-3 p-4 bg-gray-50 rounded-lg">
                  <p className="font-semibold text-gray-800">Kamarularifin Azman</p>
                  <a href="mailto:kamarularifin.azman@icloud.com" 
                     className="text-blue-600 hover:underline flex items-center gap-2 mt-2">
                    <Mail className="w-4 h-4" />
                    kamarularifin.azman@icloud.com
                  </a>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-bold mb-3">7. Updates to This Policy</h3>
                <p className="text-gray-600 leading-relaxed text-justify">
                  This Privacy Policy may be reviewed and updated periodically to reflect changes in legal, technical, or operational requirements. 
                  </p><p></p><p>Last update: January 2, 2025.
                </p>
              </section>
            </div>
          )}
        </div>
        
        <div className="sticky bottom-0 bg-gray-50 border-t p-4 flex justify-between items-center">
          <div className="flex gap-3">
            <button
              onClick={handleManageCookies}
              className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-white transition-colors text-gray-700"
            >
              Cookie Settings
            </button>
            {viewMode === 'summary' && pdfUrl && (
              <button
                onClick={() => setViewMode('pdf')}
                className="px-4 py-2 border border-blue-300 rounded-lg font-medium hover:bg-blue-50 transition-colors text-blue-600 flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                View Full Document (PDF)
              </button>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-lg font-medium transition-all hover:shadow-md bg-blue-600 text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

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
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  // ============================================
  // IMAGE PROTECTION (Combined)
  // ============================================
  useEffect(() => {
    // Disable right-click on images
    const handleContextMenu = (e) => {
      if (e.target.tagName === 'IMG') {
        e.preventDefault();
        
        // Show warning message
        const warning = document.createElement('div');
        warning.textContent = 'Images are protected. Contact kamarularifin.azman@icloud.com for usage rights.';
        warning.style.cssText = `
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: rgba(0, 0, 0, 0.9);
          color: white;
          padding: 20px 40px;
          border-radius: 8px;
          z-index: 10000;
          font-size: 14px;
          max-width: 90%;
          text-align: center;
        `;
        document.body.appendChild(warning);
        setTimeout(() => warning.remove(), 2500);
        
        return false;
      }
    };

    // Disable image dragging
    const handleDragStart = (e) => {
      if (e.target.tagName === 'IMG') {
        e.preventDefault();
        return false;
      }
    };

    // Add CSS protection
    const style = document.createElement('style');
    style.textContent = `
      img {
        user-select: none;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        -webkit-user-drag: none;
        -moz-user-drag: none;
        user-drag: none;
        -webkit-touch-callout: none;
        pointer-events: auto;
      }
    `;
    document.head.appendChild(style);

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('dragstart', handleDragStart);
    
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('dragstart', handleDragStart);
      if (style.parentNode) style.parentNode.removeChild(style);
    };
  }, []);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
  const handlePrivacyLinkClick = (e) => {
    // Check if clicked element is a privacy policy link from cookie consent
    const target = e.target;
    const isPrivacyLink = 
      target.id === 'open-privacy-modal' || 
      target.id === 'open-privacy-modal-from-prefs' ||
      target.closest('#open-privacy-modal') ||
      target.closest('#open-privacy-modal-from-prefs');
    
    if (isPrivacyLink) {
      e.preventDefault();
      e.stopPropagation();
      
      // Close any open cookie consent modals
      if (window.CookieConsent) {
        if (typeof window.CookieConsent.hide === 'function') {
          window.CookieConsent.hide();
        }
        if (typeof window.CookieConsent.hidePreferences === 'function') {
          window.CookieConsent.hidePreferences();
        }
      }
      
      // Open privacy policy modal
      setTimeout(() => {
        setShowPrivacyPolicy(true);
      }, 100);
    }
  };

  // Use event delegation for dynamically added elements
  document.addEventListener('click', handlePrivacyLinkClick, true); // Use capture phase
  
  return () => {
    document.removeEventListener('click', handlePrivacyLinkClick, true);
  };
}, [setShowPrivacyPolicy]);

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
      skillsGained: ["Machine Learning", "Predictive Analytics", "Optimisation Theory", "Research Methodology", "Data Science Frameworks"]
    },
    'current': {
      whatILearned: "Starting a digital solutions department from zero taught me to translate executive vision into executable architecture. Manufacturing transformation isn't technology deployment—it's organisational change management where technology enables new capabilities.",
      transitionInsight: "From corporate environments with established infrastructure to startup mentality within established company.",
      skillsGained: ["Digital Strategy", "Department Building", "Regulatory Compliance", "Industry 4.0 Architecture", "Executive Stakeholder Management"]
    },
    'dfp': {
      whatILearned: "COVID-19 became the ultimate test of resilience and digital transformation. Achieving 99.99894% cost reduction taught me that optimisation isn't about expensive enterprise solutions—it's about questioning assumptions and finding elegant simplicity.",
      transitionInsight: "From enterprise oil & gas to performing arts exposed me to completely different organisational culture, budget constraints, and stakeholder expectations.",
      skillsGained: ["Crisis Leadership", "Cloud Economics", "Digital Monetisation", "Executive Communication", "Business Continuity"]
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
      whatILearned: "This academic foundation provided the theoretical underpinnings for my technical career. The Graphics and Multimedia specialisation taught me to think creatively about technology implementation.",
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
      title: 'Master of Computer Science in Applied Computing',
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
      dissertationLink: 'https://kamarularifinazman.github.io/smr-digital-twin/',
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
      company: 'Contraves Advanced Devices Sdn Bhd (Rheinmetall AG)',
      location: 'Cyberjaya, Selangor, Malaysia',
      achievements: [
        'Established the Digital Solutions department from ground zero, defining enterprise architecture, governance and delivery capability.',
        'Led enterprise-wide digital transformation roadmap spanning Industry 3.0 to Industry 5.0.',
        'Implemented Malaysia E-invoicing in SAP ECC 6.0 delivered compliance one month ahead of statutory mandate.',
        'Designed and implemented a multi-jurisdictional data privacy framework covering seven regulatory jurisdictions.',
        'Spearheaded enterprise SAP architecture modernisation roadmap towards S/4HANA migration',
        'Established Digital Solutions department from ground zero',
        'Owned end-to-end management of corporate website and intranet platforms, including architecture, security hardening, access control, and operational governance.',
        'Launched a high-performance intranet portal with Redis caching, achieving ~60% performance improvement',
        'Led HR ERP system implementation project for digital workforce management'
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
        'Delivered RM 2M+ annual cost savings (≈99.9989% cost savings) through strategic cloud migration of websites and ticketing systems.',
        'Ensured full business continuity during and post-COVID-19 with zero operational disruption',
        'Generated RM 2.2M in equivalent media value through rapid digital pivot and online engagement strategy.',
        'Led migration from on-premise infrastructure to cloud-based platforms for mission-critical systems.',
        'Developed a comprehensive digital monetisation and sustainability blueprint for performing arts operations',
        'Served as Assistant Secretary for 11 Board and Management Committee meetings.',
        'Coordinated special projects managing RM 4M in sector development funding.'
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
      subtitle: 'Planning & Corporate Services',
      company: 'PETRONAS Project Delivery & Technology (PD&T)',
      location: 'Kuala Lumpur City Centre, Malaysia',
      achievements: [
        'Managed corporate crisis communications (Siaga 3) in coordination with the National Security Council.',
        'Led development and administration of the group intranet platform using SharePoint and .NET technologies.',
        'Led the development of the PETRONAS Technology Challenge Innovation Gateway.',
        'Provided advisory support for MyPETRONAS platform development and administration.',
        'Produced digital communications assets for town halls, conferences, and major corporate events.'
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
      subtitle: 'Strategic Planning Research & Information Technology',
      company: 'PETRONAS Group Legal, Senior Vice President\'s Office',
      location: 'Kuala Lumpur City Centre, Malaysia',
      achievements: [
        'Designed and delivered the Legal Workbench (records management system) deployed across PETRONAS and its subsidiaries',
        'Implemented a paperless Board system supporting the Board of Directors and Executive Committee.',
        'Reduced enterprise data migration costs by 60% through optimised multi-system migration methodology.',
        'Developed and managed leadership reporting dashboards for SVP-level oversight (finance, projects, training).',
        'Implemented Business Continuity Management (Siaga 2) for Priority 1 and 2 offices',
        'Founding Member of PETRONAS Young Counsel Club'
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
        'Developed an interactive digital annual report using JavaScript and Flash',
        'Supported international and domestic public affairs operations',
        'Assisted group communications and event management activities'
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
        'Project: Interactive Digital Flipbook with embedded multimedia.',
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

  // Enhanced Projects Data - All 7 Projects
  const projects = [
    {
      id: 1,
      title: "Industry 4.0 Manufacturing Transformation",
      category: ["Enterprise Architecture", "Digital Transformation", "Cybersecurity", "Data Science (AI/ML)", "Crisis Management", "Cost Optimisation", "Digital Workplace", "Governance", "Risk Management", "Cloud & Infrastructure"],
      year: "2023-Present",
      company: "Discrete Manufacturing Firm (Aerospace, Defence, Electronics, Maritime)",
      role: "Assistant Manager to CEO, Digital Solutions",
      duration: "2+ years ongoing",
      subtitle: "Enterprise Digital Transformation Programme",
      
      // Problem Framing & Strategic Insight (from first code)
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
      
      // Overview (from second code)
      overview: "Enterprise-wide digital transformation initiative to transition a discrete manufacturing organisation (aerospace, defence, electronics, maritime) from Industry 3.0 towards Industry 4.0 and 5.0 readiness.",
      
      // Solution Approach (from second code)
      solutionSections: [
        {
          title: "Digital Infrastructure & Platform Architecture",
          content: "Designed and deployed a secure internal digital environment covering intranet systems, site monitoring, survey platforms, domain and email governance, and application hosting."
        },
        {
          title: "Regulatory & Compliance Enablement",
          content: "Delivered Malaysia e-Invoicing compliance three weeks ahead of mandate and developed an integrated data privacy policy covering seven jurisdictions."
        },
        {
          title: "Manufacturing Systems & Enterprise Integration",
          content: "Developed strategic blueprints for SAP ECC 6.0 to S/4HANA migration, application infrastructure optimisation, and secure OT–IT integration."
        },
        {
          title: "Cybersecurity & Operations Governance",
          content: "Embedded cybersecurity-by-design across all solutions, supported by operations and maintenance playbooks."
        }
      ],
      
      // Analytics Integration (from both)
      dataScience: {
        techniques: ["Predictive Maintenance", "Real-time Analytics", "Machine Learning Models"],
        impact: "Applied predictive maintenance, real-time analytics, and machine learning techniques to support manufacturing optimisation and decision-making."
      },
      
      // Key Outcomes (combined from both)
      outcomes: [
        "Established Digital Solutions department from ground zero",
        "Delivered Malaysia e-Invoicing compliance ahead of regulatory deadline",
        "Implemented seven-jurisdiction data privacy framework",
        "Deployed secured, scalable application infrastructure achieving 60% performance improvement",
        "Designed SAP S/4HANA migration roadmap with phased approach"
      ],
      
      // Technologies Used (from both)
      technologies: ["Windows Server 2016", "Hyper-V", "VMware", "Apache", "Docker", "PHP", "PowerShell", "MariaDB/MySQL", "NoSQL", "Redis", "SAP ECC 6.0", "S/4HANA", "IoT", "Machine Learning", "APIs", "HTTPS/TLS", "Token-based Authentication", "RBAC", "Firewall", "DNS", "TCP/IP", "NSLog", "Uptime Monitor"],
      
      // Framework Standard Compliance (from first code)
      frameworks: ["PDPA (Malaysia)", "ASEAN Data Privacy", "GDPR (EU)", "BDSG (Germany)", "APPI (Japan)", "UAE FDL", "CCPA (USA)", "ISO 27001", "ISO 9001", "NIST Cybersecurity", "Act 854 - Cybersecurity", "Act 562 - Digital Signature Act", "Act 658 - Electronic Commerce Act 2006", "NIS2"],
      
      // Project Impact Metrics (from both)
      metrics: {
        compliance: "7 international jurisdictions",
        performance: "60% infrastructure improvement",
        timeline: "3 weeks ahead of mandate",
        users: "300+ enterprise users",
        reliability: "99.9% uptime"
      },

      // Assets (from second code)
      assets: {
          images: [
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 141837.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2026-01-14 141151.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 142024.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2026-01-14 095602.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 142550.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2026-01-15 160929.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 142641.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 143543.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 143612.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 155130.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 155913.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 160242.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-26 172057.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-26 172129.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-26 172226.webp`
      ],
        documents: [
          { name: "Roadmap to 4.0.pptx", icon: Presentation, size: "4.3 MB", link: `${import.meta.env.BASE_URL}files/20240222_ContravesExtranetSolutions.pdf` }
        ]
      }
    },
    {
      id: 2,
      title: "Big Data Analytics Research",
      category: ["Data Science (AI/ML)", "Research", "Innovation"],
      year: "2024-2025",
      company: "Universiti Teknologi PETRONAS (UTP) - Academic Research",
      role: "Research Scholar (Master of Science in Applied Computing)",
      duration: "2024-2025",
      subtitle: "Cyber-Physical Systems Optimisation for Smart Energy Markets",
      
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
      
      overview: "Advanced academic research focused on optimising cyber-physical systems in energy markets through novel machine learning approaches.",
      
      solutionSections: [
        {
          title: "SMR Φ* Optimisation Framework Development",
          content: "Developed novel optimisation framework leveraging golden ratio mathematical principles for flexible operation in responsive energy markets."
        },
        {
          title: "Predictive Modelling & Machine Learning",
          content: "Created comprehensive machine learning models for multi-horizon energy demand forecasting and market price prediction."
        }
      ],
      
      dataScience: {
        techniques: ["Machine Learning", "Deep Learning", "Predictive Analytics", "Time Series Forecasting", "AI", "Optimisation Algorithms"],
        impact: "Advanced the state-of-art in cyber-physical energy system optimisation through novel integration of golden ratio principles with machine learning."
      },
      
      outcomes: [
        "Completed MSc Applied Computing (Big Data Analytics) with CGPA 3.98/4.0",
        "Developed novel SMR Φ* optimisation framework integrating golden ratio principles",
        "Published dissertation on SMR Φ* optimisation",
        "Created validated predictive models demonstrating high accuracy for energy market forecasting"
      ],
      
      technologies: ["Spyder 8", "MongoDB", "Python 3.x", "TensorFlow", "Keras", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "MATLAB", "Git", "Azure", "NoSQL", "tqdm", "cbc"],
      
      frameworks: ["CRISP-DM", "TensorFlow Extended (TFX)", "MLflow", "Kubeflow"],
      
      metrics: {
        academicPerformance: "CGPA 3.98/4.0",
        award: "High Achiever Award",
        research: "Published dissertation",
        applicability: "Industry-ready framework"
      },

      links: [
        { name: "View Research Paper & Dashboard", url: "https://kamarularifinazman.github.io/smr-digital-twin/", icon: ExternalLink }
      ],

      assets: {
        images: [
        `${import.meta.env.BASE_URL}files/Picture_1.webp`,
        `${import.meta.env.BASE_URL}files/Picture 2.webp`,
        `${import.meta.env.BASE_URL}files/Picture 3.webp`,
        `${import.meta.env.BASE_URL}files/Picture 4.webp`,
        `${import.meta.env.BASE_URL}files/Picture 5.webp`,
        `${import.meta.env.BASE_URL}files/Grad.webp`,
        `${import.meta.env.BASE_URL}files/Award.webp`
      ]
    }
    },
    {
      id: 3,
      title: "Applied Data Science & Machine Learning for System Modelling and Optimisation",
      category: [
        "Data Science (AI/ML)",
        "Big Data Analytics",
        "Statistical Modelling",
        "Optimisation",
        "Research"
      ],
  year: "2024-2025",
  company: "Universiti Teknologi PETRONAS (UTP)",
  role: "Research Scholar – Applied Data Science & AI/ML",
  duration: "2024-2025",
  subtitle: "Statistical Learning, Predictive Modelling & Optimisation Using Real Datasets",

  problemFraming: {
    businessContext: "AI initiatives frequently fail not due to lack of tools, but due to weak statistical grounding, incorrect model assumptions, and poor linkage between predictions and decision-making.",
    coreChallenge: "How do you design machine learning models that are statistically valid, interpretable, and directly usable for optimisation and decision support?",
    systemicInsight: "Effective AI systems combine data preparation, statistical validation, model selection, and optimisation logic into a single decision pipeline.",
    universalRelevance: "Industry adoption increasingly prioritises explainable, auditable, and optimisation-aware AI models over black-box accuracy alone."
  },

  strategicContext: {
    businessChallenge: "Extracting reliable insights and predictive signals from large datasets while maintaining statistical validity and optimisation readiness.",
    executiveConcerns: [
      "Incorrect model assumptions leading to misleading predictions",
      "Overfitting and lack of model validation",
      "Weak connection between analytics outputs and operational decisions",
      "Limited explainability in AI-driven recommendations"
    ],
    riskScenarios: "Forecasting errors, optimisation failure, misinformed decision-making, and model governance issues"
  },

  overview: "Designed and implemented end-to-end data science workflows encompassing data preparation, statistical analysis, machine learning modelling, and optimisation as part of postgraduate Big Data Analytics coursework and applied research.",

  solutionSections: [
    {
      title: "Data Preparation & Exploratory Data Analysis (EDA)",
      content: "Performed data cleaning, transformation, normalisation, and exploratory analysis to identify distributions, correlations, and outliers prior to modelling."
    },
    {
      title: "Statistical Modelling & Hypothesis Testing",
      content: "Applied regression analysis, probability theory, and statistical hypothesis testing to validate assumptions and quantify relationships between variables."
    },
    {
      title: "Machine Learning & Predictive Modelling",
      content: "Implemented supervised learning models and time-series forecasting techniques, including model evaluation using error metrics and cross-validation."
    },
    {
      title: "Optimisation & Decision Modelling",
      content: "Integrated predictive outputs into optimisation formulations using objective functions and constraints to support decision-making scenarios."
    }
  ],

  techniquesApplied: [
    "Data Cleaning & Preprocessing",
    "Exploratory Data Analysis (EDA)",
    "Linear & Multiple Regression",
    "Statistical Hypothesis Testing",
    "Probability Modelling",
    "Supervised Machine Learning",
    "Time Series Forecasting",
    "Model Validation & Error Metrics",
    "Constraint-Based Optimisation",
    "Mathematical Modelling"
  ],

  outcomes: [
    "Developed statistically validated predictive models using real datasets",
    "Demonstrated correct application of regression, forecasting, and optimisation techniques",
    "Produced explainable models with traceable assumptions and parameters",
    "Delivered end-to-end analytics pipelines from raw data to decision-ready outputs"
  ],

  dataScience: {
        techniques: ["Machine Learning", "Deep Learning", "Predictive Analytics", "Time Series Forecasting", "AI", "Optimisation Algorithms"],
        impact: "ML Solution across broad case of industry applications."
      },
  technologies: [
    "Python",
    "NumPy",
    "Pandas",
    "Scikit-learn",
    "Matplotlib",
    "Statistical Modelling",
    "Optimisation Techniques"
  ],

  metrics: {
    modelling: "Multiple predictive and statistical models implemented and validated",
    optimisation: "Objective functions and constraints formally defined",
    explainability: "Parameter-level interpretability and assumption transparency",
    academicPerformance: "MSc Applied Computing (Big Data Analytics) – CGPA 3.98/4.0"
  },

  assets: {
    images: [
      `${import.meta.env.BASE_URL}files/Screenshot 2026-01-08 at 10.46.04 AM.webp`,
      `${import.meta.env.BASE_URL}files/Screenshot 2026-01-08 at 10.46.38 AM.webp`,
      `${import.meta.env.BASE_URL}files/Screenshot 2026-01-08 at 10.46.47 AM.webp`,
      `${import.meta.env.BASE_URL}files/Screenshot 2026-01-08 at 10.46.54 AM.webp`,
      `${import.meta.env.BASE_URL}files/Screenshot 2026-01-08 at 10.47.06 AM.webp`,
      `${import.meta.env.BASE_URL}files/Screenshot 2026-01-08 at 10.47.14 AM.webp`

    ],
    documents: [
          { name: `Coursework1.pdf`, icon: FileText, size: "1.2 MB", link: `${import.meta.env.BASE_URL}files/250315_OAT5113_Test1_24006345.pdf` },
          { name: `Coursework2.pdf`, icon: FileText, size: "2.4 MB", link: `${import.meta.env.BASE_URL}files/250317_OAT5113_Test2_24006345.pdf` }
        ]
  }
},
  {
    id: 4,
    title: "Group Intranet & Corporate Digital Platforms",
    category: ["Enterprise Architecture", "Digital Transformation", "Digital Workplace", "Governance", "Cost Optimisation", "Data Science (AI/ML)", "Cloud & Infrastructure"],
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
      
      overview: "Led and delivered multiple group-wide digital platform initiatives across PETRONAS enterprise.",
      
      solutionSections: [
        {
          title: "Group Intranet Architecture & Administration",
          content: "Designed, developed, and administered PETRONAS Group Intranet on SharePoint 2016 platform."
        },
        {
          title: "Enterprise Workflow Automation & Digital Forms",
          content: "Created extensive library of digital forms and multi-level approval workflows reducing processing time by average 70%."
        },
        {
          title: "Analytics, Reporting & Business Intelligence",
          content: "Developed comprehensive analytics dashboards, executive reporting mechanisms, and KPI tracking systems."
        }
      ],
      
      dataScience: {
        techniques: ["Usage Analytics & User Behaviour Tracking", "Content Performance Analysis", "Workflow Efficiency Metrics"],
        impact: "Enabled comprehensive data-driven insights into enterprise platform adoption, content effectiveness, and workflow efficiency."
      },
      
      outcomes: [
        "Established PETRONAS Group Intranet on SharePoint 2016 serving 50,000+ employees",
        "Delivered enterprise-wide digital workflows reducing processing time by average 70%",
        "Implemented comprehensive analytics and reporting frameworks for management visibility",
        "Launched PETRONAS Technology Challenge platform (remains operational to date)"
      ],
      
      technologies: ["SharePoint 2016", "SharePoint Designer", "Microsoft .NET Framework", "Microsoft SQL Server", "Power BI", "Power Automate", "PowerShell", "JavaScript", "HTML5/CSS3", "REST APIs", "SOAP APIs", "Active Directory", "LDAP"],
      
      metrics: {
        scope: "Group-wide (Corporate & International Subsidiaries)",
        users: "50,000+ employees globally",
        platforms: "Multiple enterprise digital platforms",
        efficiency: "70% average workflow improvement"
      },
      
      links: [
        { name: "PETRONAS Technology Challenge", url: "https://www.petronas.com/innovation-petronas/technology-challenge", icon: ExternalLink },
        { name: "PETRONAS Technology Marketplace", url: "https://www.petronas.com/innovation-petronas/technology-marketplace", icon: ExternalLink }
      ],

      assets: {
        images: [
          `${import.meta.env.BASE_URL}files/UAUC22.gif`,
          `${import.meta.env.BASE_URL}files/Screen Shot 2015-08-21 at 9.42.08 AM.webp`,
          `${import.meta.env.BASE_URL}files/Screenshot 2025-12-31 at 9.34.03 AM.webp`
        ],
        documents: [
          { name: `Record Management Closing Report.pdf`, icon: FileText, size: "2.8 MB", link: `${import.meta.env.BASE_URL}files/LMC240316_Record Managment Closing Report.pdf` }
        ]
      }
    },
    {
      id: 5,
      title: "Legal Workbench & Portal",
      category: ["Enterprise Architecture", "Governance", "Digital Workplace", "Cybersecurity", "Cost Optimisation", "Digital Transformation", "Data Science (AI/ML)", "Cloud & Infrastructure"],
      year: "2012-2016",
      company: "Global Energy Corporation",
      role: "Project Manager & Technology Capability Lead",
      duration: "2012-2016 (4+ years)",
      subtitle: "Enterprise Architecture & Governance Platform",
      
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
      
      overview: "Led enterprise-wide digital transformation and adoption of Group Legal function spanning 20+ subsidiaries globally.",
      
      solutionSections: [
        {
          title: "Legal Workbench (Record Management System)",
          content: "Centralised legal documentation and artefacts within a structured SharePoint-based platform integrated with OpenText."
        },
        {
          title: "Workflow & Progress Visibility",
          content: "Enabled real-time progress tracking across hierarchical organisational structures."
        },
        {
          title: "Information Management Governance",
          content: "Architected comprehensive SharePoint-based portal with full RMPG compliance."
        }
      ],
      
      dataScience: {
        techniques: ["Real-time Analytics"],
        impact: "Applied real-time analytics on usage analytics, tracked system adoption, user engagement, and workflow efficiency metrics."
      },
      
      outcomes: [
        "Improved enterprise-wide legal information accessibility",
        "Enhanced visibility and tracking of legal and governance activities",
        "Strengthened information management maturity across the organisation"
      ],
      
      technologies: ["SharePoint 2016", "SharePoint 2013", "SharePoint 2007", "Microsoft Office Suite", "OpenText", "PowerShell", "C#", "REST APIs"],
      
      frameworks: ["PDPA (Malaysia Act 709)", "GDPR (EU)", "Record Management Policy & Guidelines (RMPG)"],
      
      metrics: {
        users: "150+ legal professionals globally",
        scope: "Multinational",
        recognition: "100% Digital Adoption Rate"
      },

      assets: {
        images: [
          `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 at 3.19.20 PM.webp`,
        `${import.meta.env.BASE_URL}files/02  Landing Page of WB.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 at 3.47.02 PM.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 at 3.48.30 PM.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-26 at 10.00.19 PM.webp`
        ],
        documents: [
          { name: `Record Management Closing Report.pdf`, icon: FileText, size: "2.8 MB", link: `${import.meta.env.BASE_URL}files/LMC240316_Record Managment Closing Report.pdf` }
        ]
      }
    },
    {
      id: 6,
      title: "Board & Contract Management System Modernisation",
      category: ["Enterprise Architecture", "Governance", "Digital Transformation", "Cybersecurity", "Digital Workplace", "Cost Optimisation", "Data Science (AI/ML)", "Cloud & Infrastructure"],
      year: "2014-2015",
      company: "PETRONAS (Group-level Corporate Division)",
      role: "Project Manager & Solution Architect",
      duration: "2014-2015 (2 years)",
      subtitle: "Executive Governance & Legal Systems Digital Transformation",
      
      problemFraming: {
        businessContext: "Board and contract management processes depended on ageing platforms and paper-based workflows, creating governance, confidentiality, and continuity risks at executive and board levels.",
        coreChallenge: "How do you modernise mission-critical governance systems serving the highest levels of organisational leadership where failure isn't an option and any disruption would impact strategic decision-making?",
        systemicInsight: "Executive governance efficiency is organisational decision velocity. When board preparation takes 2-3 days, strategic decisions lag behind market reality.",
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
      
      overview: "Led critical enterprise governance system modernisation initiatives.",
      
      solutionSections: [
        {
          title: "Board Paper System Migration (Lotus Notes to SharePoint)",
          content: "Orchestrated complex migration of PETRONAS Group Board Paper management system."
        },
        {
          title: "Paperless Board System Implementation",
          content: "Led strategic transition to fully integrated Paperless Board System."
        },
        {
          title: "Contract Management ERP System",
          content: "Designed and implemented comprehensive automated contract lifecycle management ERP system."
        }
      ],
      
      dataScience: {
        techniques: ["Process Analytics & Efficiency Metrics", "Compliance Tracking & Reporting", "Contract Performance Analysis"],
        impact: "Implemented analytics and reporting frameworks providing governance transparency, compliance oversight, and operational efficiency visibility."
      },
      
      outcomes: [
        "Successfully migrated Board Paper system with zero data loss",
        "Enabled fully paperless board operations serving Board of Directors and EXCO",
        "Delivered automated contract lifecycle management ERP system",
        "Achieved 60% reduction in board paper preparation time and 100% paper elimination"
      ],
      
      technologies: ["Lotus Notes", "SharePoint 2016", "Paperless Board Systems", "ACS Contracts", "Microsoft SQL Server", "PowerShell", "C#", ".NET Framework"],
      
      metrics: {
        governance: "Board, EXCO, MC & Group Legal",
        efficiency: "60% reduction in preparation time",
        sustainability: "100% paper elimination",
        security: "Zero security incidents"
      },

      assets: {
        images: [
          `${import.meta.env.BASE_URL}files/Screenshot 2025-12-26 at 5.33.01 PM.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-26 at 9.36.55 PM.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-26 at 9.37.07 PM.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-26 at 9.37.12 PM.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-26 at 9.43.34 PM.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-26 at 9.43.41 PM.webp`,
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
      
      overview: "Developed and deployed comprehensive Business Continuity Management (BCM) solution for PETRONAS Group Legal division.",
      
      solutionSections: [
        {
          title: "SIAGA 2&3 BCM Platform Development",
          content: "Designed and implemented SIAGA Level 2 and 3 Business Continuity platform."
        },
        {
          title: "Multi-Layer Security Architecture",
          content: "Architected comprehensive security infrastructure ensuring confidential legal information accessibility during crises."
        },
        {
          title: "QR Code Access & Mobile Enablement",
          content: "Developed innovative QR code-based access system enabling rapid, secure access to critical legal documents."
        }
      ],
      
      outcomes: [
        "Deployed comprehensive BCM solution across Priority 1 and 2 offices globally",
        "Implemented multi-layer security infrastructure",
        "Created web-based secure storage with QR code mobile access for crisis scenarios",
        "Established Legal Opinion Bank with 500+ critical legal documents"
      ],
      
      
      technologies: ["Cloud Platforms (Microsoft Azure)", "BitLocker Encryption", "Cisco AnyConnect VPN", "Enterprise Vault", "QR Code Generation", "SharePoint", "Multi-Factor Authentication"],
      
      metrics: {
        coverage: "Priority 1 & 2 offices globally",
        security: "Multi-layer encryption & authentication",
        accessibility: "24/7 secure remote access",
        repository: "500+ critical legal documents"
      },

      assets: {
        images: [
          `${import.meta.env.BASE_URL}files/Screenshot 2025-12-26 at 10.02.21 PM.webp`,
          `${import.meta.env.BASE_URL}files/Screenshot 2025-12-26 at 10.02.27 PM.webp`
          
        ]
      }
    },
    {
      id: 8,
      title: "Performing Arts Digital Transformation",
      category: ["Digital Transformation", "Cost Optimisation", "Digital Workplace", "Crisis Management", "Executive Support", "Cloud Architecture", "Cloud & Infrastructure"],
      year: "2019-2022",
      company: "Dewan Filharmonik PETRONAS (DFP) & Malaysian Philharmonic Orchestra (MPO)",
      role: "Dual Role: IT Specialist (Consultant) & Executive Assistant to CEO",
      duration: "2019-2022 (3 years)",
      subtitle: "Digital Transformation Programme & COVID-19 Crisis Response",
      
      problemFraming: {
        businessContext: "Malaysia's premier performing arts institutions operated with traditional business models optimised for physical performances and in-person audiences.",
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
          "Brand equity maintenance during industry-wide shutdown"
        ],
        crisisResponse: "Zero operational disruption during COVID-19 with rapid digital pivot to virtual performances"
      },
      
      overview: "Spearheaded comprehensive end-to-end digital transformation of Malaysia's premier national performing arts institutions.",
      
      solutionSections: [
        {
          title: "Cloud Architecture & Infrastructure Transformation",
          content: "Architected comprehensive migration from legacy to cloud-native infrastructure with serverless architectures."
        },
        {
          title: "Digital Operations & Workflow Automation",
          content: "Modernised operational workflows and collaboration systems with Microsoft Power Apps and Teams Planner."
        },
        {
          title: "Crisis Response & Virtual Performance Infrastructure",
          content: "Enabled organisational survival during complete operational disruption with live-streaming infrastructure."
        }
      ],
      
      dataScience: {
        techniques: ["Audience Analytics & Segmentation", "Cost Optimisation Modelling", "Digital Engagement Metrics"],
        impact: "Implemented comprehensive analytics frameworks tracking user behaviour, conversion funnels, and digital engagement patterns."
      },
      
      outcomes: [
        "Achieved 99.99894% infrastructure cost reduction through cloud migration",
        "Generated annual operational savings exceeding RM 2 million",
        "Created RM 2.2 million in earned media coverage value during COVID-19",
        "Maintained zero operational disruption throughout COVID-19 pandemic"
      ],
      
      technologies: ["Windows Server", "Microsoft Power Apps", "Microsoft Teams", "WordPress", "HTML5", "CSS3", "JavaScript", "Payment Gateway", "Live Streaming"],
      
      metrics: {
        costSaving: "99.99894% (RM 2M+ annually)",
        mediaValue: "RM 2.2M earned coverage",
        continuity: "Zero operational disruption",
        investment: "RM 4M project managed"
      },
      
      links: [
        { name: "DFP Website", url: "https://www.dfp.com.my", icon: ExternalLink },
        { name: "MPO Website", url: "https://mpo.com.my", icon: ExternalLink }
      ],

      assets: {
        images: [
          "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 at 5.16.27 PM.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 at 4.48.04 PM.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 at 4.48.26 PM.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 at 4.48.31 PM.webp`,
        `${import.meta.env.BASE_URL}files/Screenshot 2025-12-24 at 4.48.36 PM.webp`,
        `${import.meta.env.BASE_URL}files/Picture 6.webp`,
        `${import.meta.env.BASE_URL}files/Picture 7.webp`,
        `${import.meta.env.BASE_URL}files/Picture 8.webp`
        ],
        documents: [
          { name: `DFP MPO Website.pdf`, icon: FileText, size: "4.5 MB", link: `${import.meta.env.BASE_URL}files/0804 DFPXMPO-Website.pdf` }
        ]
      }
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
      if (e.key >= '1' && e.key <= '9' && parseInt(e.key) <= images.length) {
        setCurrentImageIndex(parseInt(e.key) - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, images.length, goToNext, goToPrev]); // FIXED: Added missing dependencies
  
  return (
    <div 
      className="fixed inset-0 bg-black/95 backdrop-blur-lg z-[100] flex items-center justify-center p-4"
      onClick={onClose} // Click background to close
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between bg-black/50 backdrop-blur-sm z-10">
        <div className="text-white">
          <div className="font-semibold">Project Images</div>
          <div className="text-sm opacity-75">
            Image {currentImageIndex + 1} of {images.length}
          </div>
        </div>
        <button 
          onClick={(e) => {
            e.stopPropagation(); // Prevent background click
            onClose();
          }} 
          className="text-white hover:text-gray-300 p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>
      
      {/* Previous Button */}
      <button 
        onClick={(e) => { 
          e.stopPropagation(); 
          goToPrev(); 
        }}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10 p-2 rounded-full hover:bg-white/10 transition-colors"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>
      
      {/* Next Button */}
      <button 
        onClick={(e) => { 
          e.stopPropagation(); 
          goToNext(); 
        }}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10 p-2 rounded-full hover:bg-white/10 transition-colors"
      >
        <ChevronRight className="w-8 h-8" />
      </button>
      
      {/* Main Image Container */}
      <div 
        className="relative max-w-7xl max-h-[80vh] w-full h-full flex items-center justify-center mt-16"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
      >
        <img 
  src={images[currentImageIndex]}
  alt={`Project image ${currentImageIndex + 1}`}
  className="max-w-full max-h-full object-contain rounded-lg"
/>
      </div>
      
      {/* Thumbnail Strip */}
      <div 
        className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm p-4"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking thumbnails
      >
        <div className="flex items-center gap-2 overflow-x-auto max-w-6xl mx-auto">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              onClick={(e) => { 
                e.stopPropagation(); 
                setCurrentImageIndex(idx); 
              }}
              className={`relative w-20 h-14 rounded overflow-hidden flex-shrink-0 cursor-pointer border-2 transition-all ${
                currentImageIndex === idx ? 'border-white scale-110' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img 
                src={img} 
                alt={`Thumb ${idx + 1}`}
                className="w-full h-full object-cover" 
              />
              <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1 rounded">
                {idx + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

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
      title: 'Data Science (AI/ML) & Analytics',
      icon: <BarChart className="w-6 h-6" />,
      proficiency: 'Advanced',
      yearsExperience: 13,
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
      realApplication: 'Developed SMR Φ* optimisation framework for energy systems using TensorFlow and MATLAB (MSc research, CGPA 3.98/4.0). Created predictive models for demand forecasting.',
      relatedProjects: [1, 2],
      color: colors.accent
    },
    {
      id: 'cloud-architecture',
      title: 'Cloud Architecture & Modern Infrastructure',
      icon: <Cloud className="w-6 h-6" />,
      proficiency: 'Advanced',
      yearsExperience: 13,
      briefDescription: 'Designing cloud-native and cloud-ready architectures that are scalable, fast (ms), cost-effective, resilient and secure.',
      whatThisMeans: 'Understanding when to lift-and-shift vs. re-architect, how to optimise costs, and how to build systems that grow with organisational needs.',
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

  // Skills Matrix for bar charts (from first code)
const skillsMatrix = {
  "Data Science (AI/ML) & Analytics": [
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

// Skills data for spider chart (from first code)
const skillsData = {
  categories: [
    "Enterprise Architecture",
    "Digital Transformation",
    "Data Science (AI/ML) & Analytics",
    "Cybersecurity",
    "Cloud & Infrastructure",
    "Governance & Compliance",
    "Project Management",
    "Web Administration"
  ],
  values: [92, 88, 85, 90, 82, 87, 89, 94]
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
    
    {/* Problem Framing Section */}
    {project.problemFraming && (
      <div>
        <h4 className="text-lg font-bold mb-3" style={{ color: colors.dark }}>Problem Framing & Strategic Insight</h4>
        <div className="space-y-4">
          <div>
            <div className="text-sm font-medium mb-1" style={{ color: colors.textSecondary }}>Business Context</div>
            <p style={{ color: colors.textPrimary }}>{project.problemFraming.businessContext}</p>
          </div>
          <div>
            <div className="text-sm font-medium mb-1" style={{ color: colors.textSecondary }}>Core Challenge</div>
            <p style={{ color: colors.textPrimary }}>{project.problemFraming.coreChallenge}</p>
          </div>
          <div>
            <div className="text-sm font-medium mb-1" style={{ color: colors.textSecondary }}>Systemic Insight</div>
            <p style={{ color: colors.textPrimary }}>{project.problemFraming.systemicInsight}</p>
          </div>
          <div>
            <div className="text-sm font-medium mb-1" style={{ color: colors.textSecondary }}>Relevance</div>
            <p style={{ color: colors.textPrimary }}>{project.problemFraming.universalRelevance}</p>
          </div>
        </div>
      </div>
    )}

    {/* Strategic Context Section */}
    {project.strategicContext && (
      <div>
        <h4 className="text-lg font-bold mb-3" style={{ color: colors.dark }}>Strategic Context</h4>
        <div className="space-y-4">
          <div>
            <div className="text-sm font-medium mb-1" style={{ color: colors.textSecondary }}>Business Challenge</div>
            <p style={{ color: colors.textPrimary }}>{project.strategicContext.businessChallenge}</p>
          </div>
          {project.strategicContext.executiveConcerns && (
            <div>
              <div className="text-sm font-medium mb-1" style={{ color: colors.textSecondary }}>Executive Concerns</div>
              <ul className="list-disc pl-5 space-y-1">
                {project.strategicContext.executiveConcerns.map((concern, i) => (
                  <li key={i} style={{ color: colors.textPrimary }}>{concern}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    )}

    {/* Solution Approach */}
    {project.solutionSections && (
      <div>
        <h4 className="text-lg font-bold mb-3" style={{ color: colors.dark }}>Solution Approach</h4>
        <div className="space-y-4">
          {project.solutionSections.map((section, i) => (
            <div key={i}>
              <h5 className="font-bold mb-1" style={{ color: colors.primary }}>{section.title}</h5>
              <p style={{ color: colors.textPrimary }}>{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Data Science Integration */}
    {project.dataScience && (
      <div>
        <h4 className="text-lg font-bold mb-3" style={{ color: colors.dark }}>Data Science (AI/ML)Integration</h4>
        <div className="space-y-4">
          <div>
            <div className="text-sm font-medium mb-1" style={{ color: colors.textSecondary }}>Techniques Applied</div>
            <div className="flex flex-wrap gap-2">
              {project.dataScience.techniques.map((tech, i) => (
                <span key={i} className="px-3 py-1 rounded-full text-sm"
                  style={{ backgroundColor: `${colors.accent}10`, color: colors.accent }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="text-sm font-medium mb-1" style={{ color: colors.textSecondary }}>Impact</div>
            <p style={{ color: colors.textPrimary }}>{project.dataScience.impact}</p>
          </div>
        </div>
      </div>
    )}

    {/* Key Outcomes */}
    {project.outcomes && (
      <div>
        <h4 className="text-lg font-bold mb-3" style={{ color: colors.dark }}>Key Outcomes</h4>
        <ul className="space-y-2">
          {project.outcomes.map((outcome, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: colors.success }} />
              <span style={{ color: colors.textPrimary }}>{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
    )}

    {/* Technologies Used */}
    {project.technologies && (
      <div>
        <h4 className="text-lg font-bold mb-3" style={{ color: colors.dark }}>Technologies & Tools</h4>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, i) => (
            <span key={i} className="px-3 py-1.5 text-sm rounded-lg border"
              style={{ borderColor: colors.border, color: colors.textPrimary }}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    )}

    {/* Frameworks */}
    {project.frameworks && (
      <div>
        <h4 className="text-lg font-bold mb-3" style={{ color: colors.dark }}>Framework Compliance</h4>
        <div className="flex flex-wrap gap-2">
          {project.frameworks.map((framework, i) => (
            <span key={i} className="px-3 py-1 text-sm rounded-full"
              style={{ backgroundColor: `${colors.success}10`, color: colors.success }}>
              {framework}
            </span>
          ))}
        </div>
      </div>
    )}

    {/* Metrics */}
    {project.metrics && (
      <div>
        <h4 className="text-lg font-bold mb-3" style={{ color: colors.dark }}>Performance Metrics</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(project.metrics).map(([key, value], i) => (
            <div key={i} className="bg-gray-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold mb-1" style={{ color: colors.primary }}>{value}</div>
              <div className="text-sm" style={{ color: colors.textSecondary }}>
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </div>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* External Links */}
    {project.links && (
      <div>
        <h4 className="text-lg font-bold mb-3" style={{ color: colors.dark }}>Related Links</h4>
        <div className="space-y-2">
          {project.links.map((link, i) => (
            <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-3 rounded-lg border hover:shadow-sm transition-all"
              style={{ borderColor: colors.border }}>
              <link.icon className="w-4 h-4" />
              <span style={{ color: colors.primary }}>{link.name}</span>
              <ExternalLink className="w-4 h-4 ml-auto" />
            </a>
          ))}
        </div>
      </div>
    )}
  </div>
);

// All Frameworks data (from first code)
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
    { name: "Industry 4.0 Reference Architecture", category: "Manufacturing" },
    { name: "ITIL v4", category: "IT Service Management" },
    { name: "COBIT 2019", category: "IT Governance" }
  ],
  dataScience: [
    { name: "CRISP-DM", category: "Data Mining Process" },
    { name: "TensorFlow Extended (TFX)", category: "ML Pipeline" },
    { name: "MLflow", category: "ML Lifecycle" },
    { name: "Kubeflow", category: "ML on Kubernetes" }
  ]
};

// Certifications (from first code)
const certifications = [
  { name: "PMP® Project Management Professional - Scheduled (ID 12413016)", issuer: "Project Management Institute", year: "Feb-2026" },
  { name: "AWS Cloud Practitioner Essentials", issuer: "Amazon Web Services", year: "2024" },
  { name: "Machine Learning for Business Challenges (AWS)", issuer: "Amazon Web Services", year: "2024" },
  { name: "Career Essentials in Cybersecurity", issuer: "Microsoft and LinkedIn", year: "2024" },
  { name: "Career Essentials in Generative AI", issuer: "Microsoft and LinkedIn", year: "2024" },
  { name: "Cyber Security Certificate of Appreciation", issuer: "National Cyber Security Agency", year: "2024, 2025" },
  { name: "Microsoft SharePoint Application Development", issuer: "Microsoft", year: "2016" },
  { name: "First Aider Certified", issuer: "Cert Academy", year: "2023" },
  { name: "Environmental Friends (RAS)", issuer: "Department of Environment", year: "2024" },
  { name: "Project Management Foundation", issuer: "LinkedIn Learning", year: "2023" },
  { name: "Balance Scorecard Strategy Development", issuer: "TH Learning Resources", year: "2015" }
]

// Add the SpiderChart Component from the first code (place this after the Lightbox component in the second code)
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

  const splitLabelIntoLines = (label, maxWordsPerLine = 2) => {
    const words = label.split(' ');
    const lines = [];
    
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
    } else if (label === 'Web Administration') {
      return ['Web &', 'Administration'];
    }


    for (let i = 0; i < words.length; i += maxWordsPerLine) {
      lines.push(words.slice(i, i + maxWordsPerLine).join(' '));
    }
    
    return lines;
  }

  const labels = skillsData.categories.map((category, index) => {
    const coord = getCoordinates(101.5, index, labelRadius);
    const lines = splitLabelIntoLines(category);
    const isMultiLine = lines.length > 1;
    
    const textAnchor = 
      coord.x > center + 10 ? 'start' : 
      coord.x < center - 10 ? 'end' : 'middle';
    
    const dominantBaseline = 'middle';
    const fontSize = chartSize <= 220 ? '9px' : '10px';
    const lineHeight = 1.2;
    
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

  const polygonPoints = skillsData.values
    .map((value, index) => getCoordinates(value, index))
    .map(coord => `${coord.x},${coord.y}`)
    .join(' ');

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

  const dataPoints = skillsData.values.map((value, index) => {
  const { x, y, angle } = getCoordinates(75, index, radius * 0.55);

  const textAnchor =
    Math.cos(angle) > 0.1 ? 'start' :
    Math.cos(angle) < -0.1 ? 'end' : 'middle';

  return (
    <g key={index}>
      <text
        x={x}
        y={y}
        textAnchor={textAnchor}
        dominantBaseline="middle"
        style={{
          fontSize: '10px',
          fontWeight: 600,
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
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="relative" style={{ width: `${chartSize}px`, height: `${chartSize}px` }}>
            <svg 
              width="100%" 
              height="100%" 
              viewBox={`0 0 ${chartSize} ${chartSize}`}
              preserveAspectRatio="xMidYMid meet"
            >
              {gridCircles}
              {axisLines}
              <polygon
                points={polygonPoints}
                fill={colors.primary + '20'}
                stroke={colors.primary}
                strokeWidth="2"
              />
              {dataPoints}
              {labels}
            </svg>
          </div>
        </div>
        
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

// Frameworks Section Component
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
              Technology executive with 13+ years architecting enterprise-scale digital transformations across discrete (aerospace, defence, maritime, electronics) manufacturing, energy, performing arts, and corporate sectors. 
              MSc in Applied Computing (Big Data Analytics) combining technical depth with strategic business acumen.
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
                { label: 'Big Data Analytics', value: 'MSc', sublabel: 'CGPA 3.98/4.0', color: colors.secondary }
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
              <a href="mailto:kamarularifin.azman@icloud.com"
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
                  {['Discrete Manufacturing', 'Energy', 'Oil & Gas', 'Performing Arts', 'Corporate', 'Legal', 'Aerospace/Defense'].map((item, idx) => (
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
                        <div className="mb-6 p-4 rounded-lg border " 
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
                achievements: 'Department establishment, Multi-jurisdictional compliance, Data Science (AI/ML)',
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

// Enhanced Projects Component with justified text and enhanced details
const ProjectsSection = () => {
  // Filter projects based on selected category
  const categories = [
    'all',
    'Enterprise Architecture',
    'Digital Transformation',
    'Data Science (AI/ML)',
    'Cybersecurity',
    'Cloud & Infrastructure',
    'Governance',
    'Cost Optimisation',
    'Crisis Management',
    'Digital Workplace',
    'Research',
    'Innovation',
    'Executive Support',
    'Risk Management'
  ];
  
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category.includes(filter));

  // Helper function to get project image
  const getProjectImage = (project) => {
    if (project.assets && project.assets.images && project.assets.images.length > 0) {
    return project.assets.images[0]
    }
    return 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
  };

  return (
    <section className="py-20" style={{ backgroundColor: colors.light }} id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div className="text-left">
              <h2 className="text-3xl font-bold mb-2" style={{ color: colors.dark }}>Strategic Project Portfolio</h2>
              <p className="text-lg" style={{ color: colors.textSecondary }}>
                {filteredProjects.length} selection of enterprise-scale solutions with documented case studies. Due to NDAs, selected work are represented through academic coursework and research artefacts, with remaining details protected as company intellectual property. The Master’s programme was undertaken to formally demonstrate applied data science and AI/ML capability.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: colors.textSecondary }} />
                <input
                  type="text"
                  placeholder="Search projects..."
                  className="pl-10 pr-4 py-2 rounded-lg border text-sm"
                  style={{ borderColor: colors.border, backgroundColor: colors.card }}
                />
              </div>
              <button className="px-4 py-2 rounded-lg border flex items-center gap-2 text-sm"
                style={{ borderColor: colors.border, backgroundColor: colors.card }}>
                <Filter className="w-4 h-4" />
                Sort
              </button>
            </div>
          </div>
        </div>

        {/* Filter Buttons with Scroll */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide" style={{ color: colors.textSecondary }}>
              Filter by Expertise
            </h3>
            <button 
              onClick={() => setFilter('all')}
              className="text-sm px-4 py-1 rounded-full hover:bg-gray-100"
              style={{ color: colors.textSecondary }}
            >
              Clear filters
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                  filter === cat 
                    ? 'shadow-md transform scale-105' 
                    : 'hover:bg-gray-100 hover:shadow-sm'
                }`}
                style={{
                  backgroundColor: filter === cat ? colors.primary : colors.card,
                  color: filter === cat ? 'white' : colors.textPrimary,
                  border: `1px solid ${filter === cat ? colors.primary : colors.border}`
                }}
              >
                {cat === 'all' ? 'All Projects' : cat}
                {filter === cat && (
                  <span className="ml-1 px-1.5 py-0.5 text-xs rounded-full bg-white/20">
                    {cat === 'all' ? projects.length : projects.filter(p => p.category.includes(cat)).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid - Enhanced Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const imageCount = project.assets?.images?.length || 0;
            
            return (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="bg-white rounded-xl shadow-sm border overflow-hidden cursor-pointer group hover:shadow-lg transition-all hover:-translate-y-1 flex flex-col h-full"
                style={{ borderColor: colors.border }}
              >
                {/* Project Image with Overlay */}
                <div className="relative h-52 overflow-hidden">
                  <img 
                    src={getProjectImage(project)}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Image Count Badge */}
                  {imageCount > 0 && (
                    <div className="absolute top-3 left-3 z-20">
                      <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-sm">
                        <Eye className="w-3 h-3 text-white" />
                        <span className="text-xs font-medium text-white">
                          {imageCount} image{imageCount !== 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>
                  )}
                  
                  {/* Year Badge */}
                  <div className="absolute top-3 right-3 z-20">
                    <span className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-sm font-medium"
                      style={{ color: colors.primary }}>
                      {project.year}
                    </span>
                  </div>
                  
                  {/* Category Tag */}
                  <div className="absolute bottom-3 left-3 z-20">
                    <span className="px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-sm text-sm font-semibold"
                      style={{ color: colors.dark }}>
                      {project.category[0]}
                    </span>
                  </div>
                </div>
                
                {/* Project Content */}
                <div className="p-5 flex-grow flex flex-col">
                  {/* Title and Subtitle */}
                  <div className="mb-4">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-blue-600 transition-colors line-clamp-2"
                      style={{ color: colors.textPrimary }}>
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="text-sm mb-3 line-clamp-2" style={{ color: colors.textSecondary }}>
                        {project.subtitle}
                      </p>
                    )}
                  </div>
                  
                  {/* Company and Role */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-sm mb-1">
                      <Building className="w-4 h-4 flex-shrink-0" style={{ color: colors.textSecondary }} />
                      <span className="font-medium line-clamp-1" style={{ color: colors.textPrimary }}>
                        {project.company}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Briefcase className="w-4 h-4 flex-shrink-0" style={{ color: colors.textSecondary }} />
                      <span className="line-clamp-1" style={{ color: colors.textSecondary }}>
                        {project.role}
                      </span>
                    </div>
                  </div>
                  
                  {/* Category Tags - Compact View */}
                  <div className="mb-4">
                    <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: colors.textSecondary }}>
                      Expertise Areas
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.category.slice(0, 3).map((tag, i) => (
                        <span key={i} className="px-2.5 py-1 text-xs rounded-full border"
                          style={{ 
                            backgroundColor: colors.light,
                            color: colors.textSecondary,
                            borderColor: colors.border
                          }}>
                          {tag}
                        </span>
                      ))}
                      {project.category.length > 3 && (
                        <span className="px-2.5 py-1 text-xs rounded-full border"
                          style={{ 
                            backgroundColor: colors.light,
                            color: colors.primary,
                            borderColor: colors.border
                          }}>
                          +{project.category.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {/* Data Science Badge */}
                  {project.dataScience && (
                    <div className="mb-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg"
                        style={{ backgroundColor: `${colors.accent}10` }}>
                        <BarChart className="w-4 h-4" style={{ color: colors.accent }} />
                        <span className="text-xs font-medium" style={{ color: colors.accent }}>
                          Data Science Integration
                        </span>
                      </div>
                    </div>
                  )}
                  
                  {/* Outcomes Preview - Justified Text */}
                  <div className="mt-auto pt-4 border-t" style={{ borderColor: colors.border }}>
                    <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: colors.textSecondary }}>
                      Key Outcomes
                    </div>
                    <ul className="space-y-2">
                      {project.outcomes.slice(0, 2).map((outcome, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: colors.success }} />
                          <span className="text-sm text-justify line-clamp-3" style={{ color: colors.textSecondary }}>
                            {outcome}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Project Footer */}
                <div className="border-t px-5 py-4" style={{ borderColor: colors.border, backgroundColor: colors.light }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4" style={{ color: colors.textSecondary }} />
                      <span style={{ color: colors.textSecondary }}>{project.duration}</span>
                    </div>
                    <button className="font-medium flex items-center gap-2 group-hover:gap-3 transition-all px-3 py-1.5 rounded-lg hover:bg-white"
                      style={{ color: colors.primary }}>
                      <span className="text-sm">View Details</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${colors.border}` }}>
              <Search className="w-8 h-8" style={{ color: colors.textSecondary }} />
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ color: colors.dark }}>No projects found</h3>
            <p style={{ color: colors.textSecondary }}>
              No projects match the selected filter "{filter}". Try a different category or view all projects.
            </p>
            <button onClick={() => setFilter('all')} className="mt-4 px-6 py-2 rounded-lg font-medium"
              style={{ backgroundColor: colors.primary, color: 'white' }}>
              View All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
  
  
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

      {/* Spider Chart from first code */}
      <div className="mb-12">
        <SpiderChart />
      </div>
      
      {/* REMOVED: Skills Matrix Grid (progress bars for Data Science, Cloud, Development, Security) */}
      {/* This section has been removed as requested */}
      
      {/* REMOVED: FrameworksSection component */}
      {/* This section has been removed as requested */}

      {/* Competency Areas from second code (keep this) */}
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

      {/* Certifications from first code */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border" style={{ borderColor: colors.border }}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.accent}10` }}>
              <Award className="w-6 h-6" style={{ color: colors.accent }} />
            </div>
            <div>
              <h3 className="text-xl font-bold" style={{ color: colors.dark }}>Certifications & Professional Development</h3>
              <p className="text-sm mt-1" style={{ color: colors.textSecondary }}>Industry-recognised credentials</p>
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
            <a href="mailto:kamarularifin.azman@icloud.com" className="block mb-2 hover:underline" style={{ color: colors.primary }}>
              kamarularifin.azman@icloud.com
            </a>
            <div className="mt-4 pt-4 border-t" style={{ borderColor: colors.border }}>
              <a href="mailto:kamarularifin.azman@icloud.com"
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
            <a href="https://www.linkedin.com/in/kamarularifin-azman/" target="_blank" rel="noopener noreferrer" 
              className="block mb-2 hover:underline" style={{ color: colors.primary }}>
              linkedin.com/kamarularifin-azman
            </a>
            <div className="mt-4 pt-4 border-t" style={{ borderColor: colors.border }}>
              <a href="https://www.linkedin.com/in/kamarularifin-azman/" target="_blank" rel="noopener noreferrer"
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
            <a href="https://kamarularifinazman.github.io/smr-digital-twin/" target="_blank" rel="noopener noreferrer" 
              className="block mb-2 hover:underline" style={{ color: colors.primary }}>
              Interactive Dashboard
            </a>
            <div className="mt-4 pt-4 border-t" style={{ borderColor: colors.border }}>
              <a href="https://kamarularifinazman.github.io/smr-digital-twin/" target="_blank" rel="noopener noreferrer"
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


// helper function in the Portfolio component (before the return statement)
const handleCookieSettings = () => {
  console.log('Cookie settings requested...');
  
  // Check multiple ways to open cookie preferences
  const openCookiePreferences = () => {
    // Method 1: Direct API call
    if (window.CookieConsent && typeof window.CookieConsent.showPreferences === 'function') {
      try {
        window.CookieConsent.showPreferences();
        return true;
      } catch (error) {
        console.error('Method 1 failed:', error);
        return false;
      }
    }
    
    // Method 2: Click on cookie consent button
    const ccButton = document.querySelector('[data-cc="c-settings"], .cc--show [data-cc="show-preferences-modal"]');
    if (ccButton) {
      ccButton.click();
      return true;
    }
    
    // Method 3: Trigger cookie consent modal
    const ccShowBtn = document.querySelector('.cc__btn--secondary, [data-cc="show-preferences"]');
    if (ccShowBtn) {
      ccShowBtn.click();
      return true;
    }
    
    return false;
  };

  // Try to open preferences
  if (!openCookiePreferences()) {
    // If all methods fail, show the cookie consent banner
    console.log('Showing initial cookie consent banner...');
    if (window.CookieConsent && typeof window.CookieConsent.show === 'function') {
      window.CookieConsent.show();
    } else {
      // Ultimate fallback: reload page
      alert('Please wait for cookie settings to load. The page will refresh.');
      window.location.reload();
    }
  }
}
  // Updated Footer Component - Add this to your Portfolio component
const Footer = () => {
  const handleCookieSettings = () => {
    console.log('Cookie settings clicked in footer');
    
    // Close privacy policy modal if open
    setShowPrivacyPolicy(false);
    
    // Wait for modal to close, then open cookie preferences
    setTimeout(() => {
      // Try multiple methods
      let success = false;
      
      // Method 1: Direct API
      if (window.CookieConsent && typeof window.CookieConsent.showPreferences === 'function') {
        try {
          window.CookieConsent.showPreferences();
          success = true;
        } catch (e) {
          console.error('Method 1 failed:', e);
        }
      }
      
      if (!success) {
        // Method 2: Find and click cookie settings button
        const ccMain = document.getElementById('cc-main');
        if (ccMain) {
          const settingsBtn = ccMain.querySelector('[data-cc="c-settings"]');
          if (settingsBtn) {
            settingsBtn.click();
            success = true;
          }
        }
      }
      
      if (!success) {
        // Method 3: Show cookie consent first
        if (window.CookieConsent && typeof window.CookieConsent.show === 'function') {
          window.CookieConsent.show();
          success = true;
        }
      }
      
      if (!success) {
        // Method 4: Reload page
        console.warn('Could not open cookie settings, reloading page');
        window.location.reload();
      }
    }, 100);
  };
  return (
    <footer className="py-6 border-t mt-auto" style={{ backgroundColor: colors.dark, color: '#94a3b8', borderColor: colors.border }}>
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
            <a href="mailto:kamarularifin.azman@icloud.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="w-4 h-4" /> <span>Email</span>
            </a>
            <a href="https://www.linkedin.com/in/kamarularifin-azman/" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors">
              <Linkedin className="w-4 h-4" /> <span>LinkedIn</span>
            </a>
            <a href="https://kamarularifinazman.github.io/smr-digital-twin/" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors">
              <Database className="w-4 h-4" /> <span>Research</span>
            </a>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <button 
              onClick={() => setShowPrivacyPolicy(true)}
              data-privacy-link
              className="flex items-center gap-2 hover:text-white transition-colors px-3 py-1 rounded hover:bg-white/10"
            >
              <FileText className="w-4 h-4" /> 
              Privacy Policy
            </button>
            <button 
              onClick={handleCookieSettings}
              className="flex items-center gap-2 hover:text-white transition-colors px-3 py-1 rounded hover:bg-white/10"
            >
              <Shield className="w-4 h-4" /> 
              Cookie Settings
            </button>
          </div>
          
          <div className="text-center lg:text-right">
            <p className="text-xs">© 2025 Kamarularifin Azman</p>
            <p className="text-xs mt-1">MSc Applied Computing (Big Data Analytics)</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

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

  const ScrollToTop = ({ colors }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

   return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-8 right-8 p-3 rounded-full shadow-lg transition-all duration-300 z-40 flex items-center justify-center ${
        showScrollTop
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
      style={{
        backgroundColor: colors.primary,
        color: 'white',
      }}
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};

return (
    <div className="min-h-screen">
      <CookieConsentBanner />
      <NavBar />
      {renderSection()}
      <ScrollToTop colors={colors} />
      <Footer />

      {showPrivacyPolicy && (
  <PrivacyPolicyModal 
    isOpen={showPrivacyPolicy} 
    onClose={() => setShowPrivacyPolicy(false)} 
  />
  )}
      
      {/* Project Detail Modal */}
{selectedProject && (
  <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
    <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto my-8"
      onClick={(e) => e.stopPropagation()}>
      
      {/* Modal Header - Sticky */}
      <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-start z-20"
        style={{ borderColor: colors.border }}>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-sm font-medium"
              style={{ 
                backgroundColor: `${colors.primary}10`,
                color: colors.primary
              }}>
              {selectedProject.category[0]}
            </span>
            <span className="text-sm" style={{ color: colors.textSecondary }}>
              {selectedProject.year}
            </span>
          </div>
          <h3 className="text-2xl font-bold mb-2" style={{ color: colors.textPrimary }}>
            {selectedProject.title}
          </h3>
          {selectedProject.subtitle && (
            <p className="text-sm" style={{ color: colors.textSecondary }}>
              {selectedProject.subtitle}
            </p>
          )}
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-2 text-sm">
              <Building className="w-4 h-4" style={{ color: colors.textSecondary }} />
              <span style={{ color: colors.textPrimary }}>{selectedProject.company}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Briefcase className="w-4 h-4" style={{ color: colors.textSecondary }} />
              <span style={{ color: colors.textSecondary }}>{selectedProject.role}</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => setSelectedProject(null)} 
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors ml-4"
          style={{ color: colors.textSecondary }}
        >
          <X className="w-6 h-6" />
        </button>
      </div>
      
      {/* Modal Content */}
      <div className="p-6">
        {/* Image Gallery Section */}
        {selectedProject.assets?.images && selectedProject.assets.images.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold flex items-center gap-2" style={{ color: colors.dark }}>
                <Eye className="w-5 h-5" />
                Project Images ({selectedProject.assets.images.length})
              </h4>
              <button
                onClick={() => {
                  setCurrentImageIndex(0);
                  setLightboxOpen(true);
                }}
                className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border hover:shadow-sm transition-all"
                style={{ borderColor: colors.border, color: colors.primary }}
              >
                <Maximize2 className="w-4 h-4" />
                View Fullscreen Gallery
              </button>
            </div>
            
            {/* Main Image Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
              {selectedProject.assets.images.slice(0, 8).map((img, idx) => (
                <div key={idx} 
                  className="relative aspect-video rounded-lg overflow-hidden group cursor-pointer border-2 transition-all hover:border-blue-500"
                  style={{ borderColor: colors.border }}
                  onClick={() => { 
                    setCurrentImageIndex(idx); 
                    setLightboxOpen(true); 
                  }}>
                  <img src={img}
                    alt={`${selectedProject.title} - Image ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                      <Eye className="w-6 h-6 text-white" />
                      <span className="text-white text-sm font-medium">View</span>
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {idx + 1}
                  </div>
                </div>
              ))}
              
              {/* Show More Images Indicator */}
              {selectedProject.assets.images.length > 8 && (
                <div 
                  className="relative aspect-video rounded-lg overflow-hidden cursor-pointer border-2 flex items-center justify-center"
                  style={{ 
                    borderColor: colors.border,
                    backgroundColor: `${colors.primary}10`
                  }}
                  onClick={() => { 
                    setCurrentImageIndex(8); 
                    setLightboxOpen(true); 
                  }}>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-1" style={{ color: colors.primary }}>
                      +{selectedProject.assets.images.length - 8}
                    </div>
                    <div className="text-sm" style={{ color: colors.textSecondary }}>
                      More Images
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            
          </div>
        )}
        
        {/* Project Details Content */}
        <ProjectModalContent project={selectedProject} />
        
        {/* Documents Section */}
        {selectedProject.assets?.documents && selectedProject.assets.documents.length > 0 && (
          <div className="mt-8 p-6 rounded-lg border" 
            style={{ 
              backgroundColor: `${colors.primary}5`,
              borderColor: colors.border
            }}>
            <h4 className="font-semibold mb-4 flex items-center gap-2" style={{ color: colors.dark }}>
              <FileText className="w-5 h-5" />
              Project Documentation
            </h4>
            <div className="grid md:grid-cols-2 gap-3">
              {selectedProject.assets.documents.map((doc, idx) => (
                <a 
                  key={idx}
                  href={doc.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-lg border bg-white hover:shadow-md transition-all group"
                  style={{ borderColor: colors.border }}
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
                  <Download className="w-5 h-5 group-hover:scale-110 transition-transform" 
                    style={{ color: colors.textSecondary }} />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Modal Footer */}
      <div className="sticky bottom-0 bg-gray-50 border-t p-4 flex justify-between items-center"
        style={{ borderColor: colors.border }}>
        <div className="text-sm" style={{ color: colors.textSecondary }}>
          <Clock className="w-4 h-4 inline mr-2" />
          Duration: {selectedProject.duration}
        </div>
        <button
          onClick={() => setSelectedProject(null)}
          className="px-6 py-2 rounded-lg font-medium transition-all hover:shadow-md"
          style={{ backgroundColor: colors.primary, color: 'white' }}
        >
          Close Details
        </button>
      </div>
    </div>
  </div>
)}

{/* Lightbox - Keep as is */}
{lightboxOpen && selectedProject?.assets?.images && (
  <Lightbox 
    images={selectedProject.assets.images}
    currentIndex={currentImageIndex}
    onClose={() => setLightboxOpen(false)}

  />
)}
    </div>
  );
};

export default Portfolio;
