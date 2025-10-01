import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function MarketsPage() {
  const markets = [
    {
      title: "Nonprofits & Charities",
      description: "Empowering mission-driven organizations with technology solutions that amplify their impact and streamline operations.",
      href: "/markets/nonprofits",
      image: "/Project/nonprofits.jpg",
      features: [
        "Donor management systems",
        "Volunteer coordination platforms",
        "Grant tracking and reporting",
        "Community engagement tools"
      ]
    },
    {
      title: "Faith-Based Organizations",
      description: "Supporting religious communities with digital tools that enhance worship, community building, and outreach efforts.",
      href: "/markets/faith-based",
      image: "/Project/faith-based.jpg",
      features: [
        "Member management systems",
        "Event planning and coordination",
        "Online giving platforms",
        "Community communication tools"
      ]
    },
    {
      title: "Small to Mid-Sized Enterprises",
      description: "Helping growing businesses scale efficiently with custom technology solutions and process automation.",
      href: "/markets/enterprises",
      image: "/Project/enterprises.jpg",
      features: [
        "Business process automation",
        "Custom web applications",
        "Data analytics and reporting",
        "Integration solutions"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Markets Served</h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            We partner with organizations across diverse sectors, providing tailored technology solutions 
            that drive growth, efficiency, and meaningful impact.
          </p>
        </div>
      </section>

      {/* Markets Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {markets.map((market, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-500 to-teal-400 text-white p-6">
                  <h3 className="text-xl font-bold">{market.title}</h3>
                </div>
                
                {/* Image Placeholder */}
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <div className="text-gray-500 text-center">
                    <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-sm">Market Image</p>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {market.description}
                  </p>
                  
                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">Key Solutions:</h4>
                    <ul className="space-y-2">
                      {market.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-2">
                          <svg className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* CTA Button */}
                  <Link 
                    href={market.href}
                    className="inline-flex items-center bg-gradient-to-r from-blue-500 to-teal-400 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-teal-500 transition-all duration-300"
                  >
                    Learn More
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to Transform Your Organization?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's discuss how our technology solutions can help your organization achieve its goals and make a greater impact.
          </p>
          <Link 
            href="/contact"
            className="inline-flex items-center bg-gradient-to-r from-blue-600 to-teal-500 text-white px-8 py-4 rounded-full font-semibold uppercase tracking-wide hover:from-blue-700 hover:to-teal-600 transition-all duration-300 shadow-lg"
          >
            Get Started Today
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
