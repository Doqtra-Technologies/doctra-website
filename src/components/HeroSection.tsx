export function HeroSection() {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        {/* Visual Separator */}
        <div className="mb-16">
          <div className="flex items-center">
            <div className="flex-1 h-px bg-gray-200 border-dashed border-t-2"></div>
            <div className="mx-4 w-2 h-2 bg-gray-400 transform rotate-45"></div>
            <div className="flex-1 h-px bg-gray-200 border-dashed border-t-2"></div>
          </div>
        </div>

        {/* Hero Section - Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Column - Headline */}
          <div className="text-left">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
              <span className="block">We have global</span>
              <span className="block">expertise to grow</span>
              <span className="block">your organization</span>
            </h1>
          </div>
          
          {/* Right Column - Description and CTA */}
          <div className="text-left">
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We are a <span className="font-bold text-gray-900">dedicated team</span>, passionate about partnering with nonprofits, faith-based organizations, and for-profit companies to achieve their goals.
            </p>
            
            <div className="flex items-center">
              <a 
                href="#contact"
                className="bg-gradient-to-r from-blue-500 to-teal-400 text-white px-8 py-4 rounded-full font-semibold uppercase tracking-wide hover:from-blue-600 hover:to-teal-500 transition-all duration-300 flex items-center space-x-3 shadow-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Book a Free Call</span>
              </a>
              
              {/* Decorative dotted line */}
              <div className="hidden lg:flex items-center ml-8">
                <div className="w-16 h-px bg-gray-200 border-dashed border-t-2"></div>
                <div className="w-2 h-2 bg-gray-400 transform rotate-45 ml-2"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Service Categories Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Small to Mid-Sized Enterprises */}
          <div className="bg-gray-100 rounded-full p-6 flex items-center space-x-4 hover:bg-gray-200 transition-colors">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-gray-900 uppercase text-sm">Small to Mid-Sized</div>
              <div className="font-bold text-gray-900 uppercase text-sm">Enterprises</div>
            </div>
          </div>

          {/* Faith-Based Organizations */}
          <div className="bg-gray-100 rounded-full p-6 flex items-center space-x-4 hover:bg-gray-200 transition-colors">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-gray-900 uppercase text-sm">For Faith-Based</div>
              <div className="font-bold text-gray-900 uppercase text-sm">Organizations</div>
            </div>
          </div>

          {/* Nonprofits & Charities */}
          <div className="bg-gray-100 rounded-full p-6 flex items-center space-x-4 hover:bg-gray-200 transition-colors">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-gray-900 uppercase text-sm">For Nonprofits</div>
              <div className="font-bold text-gray-900 uppercase text-sm">& Charities</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
