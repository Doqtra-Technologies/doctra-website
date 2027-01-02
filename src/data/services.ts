export const serviceKeys = ['web', 'erp', 'automation', 'ai'] as const;
export type ServiceKey = (typeof serviceKeys)[number];

/** Address of each service page: /services/<slug>. */
export const serviceSlugs: Record<ServiceKey, string> = {
  web: 'web-development',
  erp: 'erp-systems',
  automation: 'workflow-automation',
  ai: 'ai-integration',
};

export const servicePath = (key: ServiceKey) => `/services/${serviceSlugs[key]}`;
export const serviceFromSlug = (slug: string) => serviceKeys.find((key) => serviceSlugs[key] === slug);
