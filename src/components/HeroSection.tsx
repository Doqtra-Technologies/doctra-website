export function HeroSection() {
  return (
    <section className="bg-doqtra-beige py-20">
      <div className="container mx-auto px-4">
        {/* Visual Separator */}
        <div className="mb-16">
          <div className="flex items-center">
            <div className="flex-1 h-px bg-neutral border-dashed border-t-2"></div>
            <div className="mx-4 w-2 h-2 bg-accent transform rotate-45"></div>
            <div className="flex-1 h-px bg-neutral border-dashed border-t-2"></div>
          </div>
        </div>

        {/* Hero Section - Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Column - Headline */}
          <div className="text-left">
            <h1 className="text-4xl lg:text-6xl font-weight:200 text-primary leading-tight">
              <span className="block">We have global</span>
              <span className="block">expertise to grow</span>
              <span className="block">your organization</span>
            </h1>
          </div>
          
          {/* Right Column - Description and CTA */}
          <div className="text-left">
            <p className="text-lg text-neutral mb-8 leading-relaxed">
              We are a <span className="font-medium text-primary">dedicated team</span>, passionate about partnering with nonprofits, faith-based organizations, and for-profit companies to achieve their goals.
            </p>
            
            <div className="flex items-center">
              <a 
                href="#contact"
                className="bg-cta text-white px-8 py-4 rounded-full font-normal uppercase tracking-wide hover:bg-cta hover:opacity-90 transition-all duration-300 flex items-center space-x-3 shadow-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Book a Free Call</span>
              </a>
              
              {/* Decorative dotted line */}
              <div className="hidden lg:flex items-center ml-8">
                <div className="w-16 h-px bg-neutral border-dashed border-t-2"></div>
                <div className="w-2 h-2 bg-accent transform rotate-45 ml-2"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Service Categories Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Automate Operations */}
          <div className="bg-white rounded-lg p-8 text-center hover:shadow-lg transition-all duration-300 shadow-sm">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-normal text-primary mb-4 uppercase tracking-wide">Automate Operations</h3>
            <p className="text-neutral leading-relaxed text-sm">
              Streamline operations & boost efficiency with Automated Workflows (n8n).
            </p>
          </div>

          {/* Build Your Presence */}
          <div className="bg-white rounded-lg p-8 text-center hover:shadow-lg transition-all duration-300 shadow-sm">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-xl font-normal text-primary mb-4 uppercase tracking-wide">Build Your Presence</h3>
            <p className="text-neutral leading-relaxed text-sm">
              Create custom, responsive websites built for your business needs using Full Stack Development.
            </p>
          </div>

          {/* Innovate with AI */}
          <div className="bg-white rounded-lg p-8 text-center hover:shadow-lg transition-all duration-300 shadow-sm">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-neutral" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-xl font-normal text-primary mb-4 uppercase tracking-wide">Innovate with AI</h3>
            <p className="text-neutral leading-relaxed text-sm">
              Innovate & automate with intelligent solutions like Chatbots, RAG, and custom AI.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
