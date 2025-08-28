import React from 'react';
import { Menu, X, ChevronDown, Calculator, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const currentYear = new Date().getFullYear();

  React.useEffect(() => {
    const handleScroll = () => {
      const backToTop = document.getElementById('back-to-top');
      if (backToTop) {
        backToTop.classList.toggle('visible', window.scrollY > 300);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-800 flex flex-col">
      {/* Header */}
      <header className="bg-gray-900 sticky top-0 z-50 border-b border-gray-700">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <a href="https://speed.cy/" className="flex-shrink-0">
            <img 
              src="https://speed.cy/wp-content/uploads/2025/04/logo-light-gray-font.gif" 
              alt="M&G Speed Marketing LTD. Logo" 
              className="h-16 w-auto"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null;
                target.src = 'https://placehold.co/150x64/111827/ffffff?text=M%26G+Speed';
                target.style.height = '64px';
                target.style.width = '150px';
                target.alt = 'M&G Speed Marketing Placeholder Logo';
              }}
            />
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-7">
            {/* Marketing Services Dropdown */}
            <div className="relative group">
              <button className="desktop-nav-link text-sm font-medium text-gray-300 hover:text-[#dd9933] flex items-center">
                Marketing Services <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              <div className="absolute left-0 mt-2 w-64 bg-gray-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border border-gray-700">
                <a href="/our-services" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-[#dd9933]">SEM Services</a>
                <a href="/local-seo" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-[#dd9933]">Local SEO</a>
                <a href="/email-marketing" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-[#dd9933]">Email Marketing Service</a>
                <a href="/website-loading-times-optimization-service" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-[#dd9933]">Loading Speed Optimization</a>
                <a href="/social-media-marketing" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-[#dd9933]">Social Media Marketing</a>
                <a href="/search-engine-optimization" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-[#dd9933]">SEO</a>
                <a href="/pay-per-click-ppc-management" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-[#dd9933]">PPC Agency</a>
              </div>
            </div>

            <a href="/case-studies" className="desktop-nav-link text-sm font-medium text-gray-300 hover:text-[#dd9933]">Case Studies</a>
            
            {/* About Us Dropdown */}
            <div className="relative group">
              <button className="desktop-nav-link text-sm font-medium text-gray-300 hover:text-[#dd9933] flex items-center">
                About Us <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              <div className="absolute left-0 mt-2 w-96 bg-gray-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border border-gray-700 p-4 grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-white mb-2 text-sm">Who we are</h4>
                  <a href="/about-us" className="block text-sm text-gray-300 hover:text-[#dd9933] mb-1">Our agency</a>
                  <a href="/business-philosophy" className="block text-sm text-gray-300 hover:text-[#dd9933] mb-1">Business Philosophy</a>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2 text-sm">Important Pages</h4>
                  <a href="/terms-service" className="block text-sm text-gray-300 hover:text-[#dd9933] mb-1">Terms & Conditions</a>
                  <a href="/privacy-policy" className="block text-sm text-gray-300 hover:text-[#dd9933] mb-1">Privacy Policy</a>
                  <a href="/cookie-policy-eu" className="block text-sm text-gray-300 hover:text-[#dd9933] mb-1">Cookie Policy (EU)</a>
                  <a href="/online-marketing-glossary" className="block text-sm text-gray-300 hover:text-[#dd9933] mb-1">Glossary</a>
                </div>
              </div>
            </div>

            <a href="/seo-blog" className="desktop-nav-link text-sm font-medium text-gray-300 hover:text-[#dd9933]">Articles</a>
            <a href="/contact-us" className="desktop-nav-link text-sm font-medium text-gray-300 hover:text-[#dd9933]">Contact</a>
            
            <a href="/cyta-speed-test" className="text-sm font-bold uppercase transition duration-300 ease-in-out px-4 py-2 rounded-full border-2 border-[#dd9933] text-[#dd9933] hover:bg-[#dd9933] hover:text-gray-900 shadow-sm hover:shadow-md">
              Internet Speed Test
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-gray-400 hover:text-white focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-gray-900 shadow-lg border-t border-gray-700 py-4">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
              <a href="/our-services" className="block text-base font-medium text-gray-300 hover:text-[#dd9933]">Marketing Services</a>
              <a href="/case-studies" className="block text-base font-medium text-gray-300 hover:text-[#dd9933]">Case Studies</a>
              <a href="/about-us" className="block text-base font-medium text-gray-300 hover:text-[#dd9933]">About Us</a>
              <a href="/seo-blog" className="block text-base font-medium text-gray-300 hover:text-[#dd9933]">Articles</a>
              <a href="/contact-us" className="block text-base font-medium text-gray-300 hover:text-[#dd9933]">Contact</a>
              
              <div className="border-t border-gray-700 pt-3 mt-3">
                <a href="/terms-service" className="block text-sm text-gray-400 hover:text-[#dd9933] mb-1">Terms & Conditions</a>
                <a href="/privacy-policy" className="block text-sm text-gray-400 hover:text-[#dd9933] mb-1">Privacy Policy</a>
                <a href="/cookie-policy-eu" className="block text-sm text-gray-400 hover:text-[#dd9933] mb-1">Cookie Policy (EU)</a>
                <a href="/online-marketing-glossary" className="block text-sm text-gray-400 hover:text-[#dd9933] mb-1">Glossary</a>
              </div>
              
              <a href="/cyta-speed-test" className="block w-full text-center text-sm font-bold uppercase transition duration-300 ease-in-out px-4 py-2 rounded-full border-2 border-[#dd9933] text-[#dd9933] hover:bg-[#dd9933] hover:text-gray-900 shadow-sm hover:shadow-md mt-3">
                Internet Speed Test
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-16 pb-24 md:pt-20 md:pb-32">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white text-center mb-6 font-['Red_Hat_Display'] tracking-wide capitalize">
            Marketing Tools
          </h1>

          <p className="text-base md:text-lg text-gray-300 text-center mb-12 md:mb-16 max-w-3xl mx-auto leading-relaxed">
            Explore our collection of free online marketing tools designed to help you analyze, optimize, and improve your digital strategy. More tools coming soon!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-700 flex flex-col transition duration-300 ease-in-out hover:border-orange-500/70 hover:shadow-md">
              <div className="flex-shrink-0 mb-4">
                <Calculator className="w-10 h-10 text-orange-500" />
              </div>
              <h2 className="text-xl font-semibold text-white border-b border-gray-700 pb-2 mb-3">SEO ROI Calculator</h2>
              <p className="text-gray-400 text-sm mb-6 flex-grow">
                Estimate the potential Return on Investment (ROI) from your Search Engine Optimization (SEO) efforts with our interactive calculator.
              </p>
              <a href="/tools/seo-roi-calculator" className="mt-auto inline-block bg-orange-600 hover:bg-orange-700 text-white text-center font-semibold py-2 px-4 rounded-md transition duration-200 text-sm shadow hover:shadow-lg">
                Use Tool
              </a>
            </div>

            <div className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-700 flex flex-col transition duration-300 ease-in-out hover:border-orange-500/70 hover:shadow-md">
              <div className="flex-shrink-0 mb-4">
                <Calculator className="w-10 h-10 text-orange-500" />
              </div>
              <h2 className="text-xl font-semibold text-white border-b border-gray-700 pb-2 mb-3">PPC ROI Calculator</h2>
              <p className="text-gray-400 text-sm mb-6 flex-grow">
                Calculate the Return on Investment (ROI) for your Pay-Per-Click (PPC) advertising campaigns with our easy-to-use calculator.
              </p>
              <a href="https://speed.cy/tools/ppc-roi-calculator/" className="mt-auto inline-block bg-orange-600 hover:bg-orange-700 text-white text-center font-semibold py-2 px-4 rounded-md transition duration-200 text-sm shadow hover:shadow-lg">
                Use Tool
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 border-t border-gray-700 pt-16 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Company Info */}
            <div className="lg:col-span-4">
              <a href="https://speed.cy/" className="mb-6 inline-block">
                <img 
                  src="https://speed.cy/wp-content/uploads/2025/04/logo-light-gray-font.gif" 
                  alt="M&G Speed Marketing LTD. Logo" 
                  className="h-16 w-auto"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = 'https://placehold.co/150x64/111827/ffffff?text=M%26G+Speed';
                    target.style.height = '64px';
                    target.style.width = '150px';
                    target.alt = 'M&G Speed Marketing Placeholder Logo';
                  }}
                />
              </a>
              <p className="text-sm mb-6">
                Your dedicated digital marketing partner in Limassol, Cyprus. We craft data-driven strategies for measurable results and business growth.
              </p>
              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 mb-6">
                <h6 className="font-semibold text-white mb-2">Ready to Elevate Your Brand?</h6>
                <p className="text-xs text-gray-400 mb-3">Let's discuss how our tailored strategies can amplify your online presence.</p>
                <a href="https://speed.cy/contact-us" className="inline-block bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold px-4 py-2 rounded-md transition duration-200 shadow hover:shadow-md">
                  Get Free Proposal
                </a>
              </div>
              <div className="flex space-x-4">
                <a href="https://www.facebook.com/speed.organic.traffic/" target="_blank" rel="nofollow noopener" className="text-gray-500 hover:text-orange-500 transition-colors duration-200">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://twitter.com/seo_speed" target="_blank" rel="nofollow noopener" className="text-gray-500 hover:text-orange-500 transition-colors duration-200">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/speed.search.optimization/" target="_blank" rel="nofollow noopener" className="text-gray-500 hover:text-orange-500 transition-colors duration-200">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" target="_blank" rel="nofollow noopener" className="text-gray-500 hover:text-orange-500 transition-colors duration-200">
                  <Youtube className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/company/mg-speed-marketing-ltd/" target="_blank" rel="nofollow noopener" className="text-gray-500 hover:text-orange-500 transition-colors duration-200">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Key Services */}
            <div className="lg:col-span-2">
              <h5 className="text-base font-semibold text-white mb-5 tracking-wide">Key Services</h5>
              <ul className="space-y-3 text-sm">
                <li><a href="/search-engine-optimization" className="hover:text-orange-500 transition-colors duration-200">Search Engine Optimization</a></li>
                <li><a href="/pay-per-click-ppc-management" className="hover:text-orange-500 transition-colors duration-200">PPC Advertising</a></li>
                <li><a href="/content-writing-service" className="hover:text-orange-500 transition-colors duration-200">Content Marketing</a></li>
                <li><a href="/local-seo" className="hover:text-orange-500 transition-colors duration-200">Local SEO Services</a></li>
                <li><a href="/social-media-marketing" className="hover:text-orange-500 transition-colors duration-200">Social Media Marketing</a></li>
                <li><a href="/email-marketing" className="hover:text-orange-500 transition-colors duration-200">Email Marketing</a></li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h5 className="text-base font-semibold text-white mb-5 tracking-wide">Quick Links</h5>
              <ul className="space-y-3 text-sm">
                <li><a href="/about-us" className="hover:text-orange-500 transition-colors duration-200">About Us</a></li>
                <li><a href="/case-studies" className="hover:text-orange-500 transition-colors duration-200">Success Stories</a></li>
                <li><a href="/seo-blog" className="hover:text-orange-500 transition-colors duration-200">Insights Blog</a></li>
                <li><a href="/tools" className="hover:text-orange-500 transition-colors duration-200">Tools</a></li>
                <li><a href="/contact-us" className="hover:text-orange-500 transition-colors duration-200">Contact Information</a></li>
                <li><a href="/online-marketing-glossary" className="hover:text-orange-500 transition-colors duration-200">Marketing Glossary</a></li>
                <li><a href="/cyta-speed-test" className="hover:text-orange-500 transition-colors duration-200">Internet Speed Test</a></li>
              </ul>
            </div>

            {/* Office Info */}
            <div className="lg:col-span-4">
              <h5 className="text-base font-semibold text-white mb-5 tracking-wide">Our Office</h5>
              <ul className="space-y-4 text-sm mb-6">
                <li className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <span>Christou Samara 6,</span><br />
                    <span>4155 Kato Polemidia, Limassol, Cyprus</span>
                    <a href="https://speed.cy/wp-content/uploads/2025/04/image.webp" target="_blank" rel="noopener" className="text-xs text-orange-400 hover:text-orange-300 block mt-1">
                      View on Map
                    </a>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <a href="tel:99762835" className="hover:text-white transition-colors duration-200">99 762 835</a>
                    <p className="text-xs text-gray-500">Mon-Fri 9:00 - 18:00 EET</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <a href="mailto:info@speed.cy" className="hover:text-white transition-colors duration-200">info@speed.cy</a>
                    <p className="text-xs text-gray-500">Direct Email Support</p>
                  </div>
                </li>
              </ul>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3282.818998011619!2d32.99764131523081!3d34.6853499804516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14e733a57a7c7f83%3A0x8f7ac90e7c1e8c3!2sChristou%20Samara%206%2C%20Kato%20Polemidia%2C%20Cyprus!5e0!3m2!1sen!2s!4v1678886543210!5m2!1sen!2s"
                width="100%"
                height="160"
                className="rounded-lg"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="M&G Speed Marketing Office Location"
              />
            </div>
          </div>
        </div>

        {/* Sub Footer */}
        <div className="mt-16 bg-black py-6">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm text-gray-500">
              © {currentYear} M&G Speed Marketing Ltd. All Rights Reserved. Company Reg. HE414348.
            </p>
            <p className="text-xs text-gray-600 mt-3">
              <a href="/privacy-policy" className="hover:text-gray-400 transition-colors duration-200">Privacy Policy</a>
              <span className="mx-2 text-gray-700">|</span>
              <a href="/terms-service" className="hover:text-gray-400 transition-colors duration-200">Terms & Conditions</a>
              <span className="mx-2 text-gray-700">|</span>
              <a href="/cookie-policy-eu" className="hover:text-gray-400 transition-colors duration-200">Cookie Policy (EU)</a>
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        id="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-5 right-5 bg-gray-800/80 backdrop-blur text-white p-3 rounded-full shadow-lg border border-gray-700 opacity-0 invisible transition-all duration-300"
        title="Back to Top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
}

export default App;