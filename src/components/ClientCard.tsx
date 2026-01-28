import Image from 'next/image';

interface ClientCardProps {
  logo: string;
  logoType?: 'text' | 'image';
  category: string;
  title: string;
  description: string;
  features?: string[];
}

export function ClientCard({ logo, logoType = 'text', category, title, description, features }: ClientCardProps) {
  return (
    <div className="bg-white p-8 rounded-lg hover:shadow-lg transition-shadow shadow-sm">
      {/* Logo and Category */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-secondary to-accent rounded-lg flex items-center justify-center">
            {logoType === 'image' ? (
              <Image
                src={logo} 
                alt={`${title} logo`}
                width={32}
                height={32}
                className="object-contain"
              />
            ) : (
              <span className="text-white font-normal text-lg">{logo}</span>
            )}
          </div>
          <div>
            <div className="text-sm font-normal text-neutral-light uppercase tracking-wide">{category}</div>
          </div>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-2xl font-normal text-primary mb-4">{title}</h3>

      {/* Description */}
      <p className="text-neutral mb-6 leading-relaxed">{description}</p>

      {/* Features List */}
      {features && features.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm font-normal text-primary mb-3 uppercase tracking-wide">Key Features:</h4>
          <ul className="space-y-2">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start space-x-2">
                <svg className="w-4 h-4 text-secondary mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm text-neutral">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}
