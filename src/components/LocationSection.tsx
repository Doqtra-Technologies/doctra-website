export function LocationSection() {
  return (
    <section className="py-20 bg-doqtra-beige">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-medium mb-8 text-primary">
            Based in Mangalore, Karnataka
          </h2>
          <p className="text-lg text-neutral mb-8">
            Located in the beautiful coastal city of Mangalore, Karnataka, India, we serve clients globally while maintaining our roots in this vibrant tech hub.
          </p>
          <div className="bg-[#F5F5F0] rounded-lg p-8 shadow-lg">
            <div className="flex items-center justify-center space-x-4">
              <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <a href="https://en.wikipedia.org/wiki/Mangalore" className = "text-primary-mang">Mangalore, Karnataka, India</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
