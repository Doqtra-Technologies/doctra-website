export function ContactHero() {
  return (
    <section className="bg-doqtra-beige py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-primary mb-8">
            Get a Personalized Quotation
          </h1>
          
          <div className="prose prose-lg max-w-none text-neutral leading-relaxed mb-12">
            <p className="text-lg">
              Partner with our expert team to transform your digital presence. Book a free call or email us for a personalized quote on your custom tech needs.
            </p>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-lg p-8 max-w-2xl mx-auto shadow-sm">
            <div className="space-y-6">
              <div className="flex items-center justify-center space-x-4">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-lg font-normal text-primary">nikhilbajantri86@gmail.com</span>
              </div>
              
              <div className="flex items-center justify-center space-x-4">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-lg font-normal text-primary">+91 89044 45302</span>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-12">
            <a 
              href="mailto:nikhilbajantri86@gmail.com"
              className="bg-cta text-white px-8 py-4 rounded-full font-normal uppercase tracking-wide hover:bg-cta hover:opacity-90 transition-all duration-300 flex items-center space-x-3 shadow-lg mx-auto inline-flex"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Send Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
