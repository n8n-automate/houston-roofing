/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://houstoncommercialroofingconstruction.com",
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
    ],
  },
  changefreq: "weekly",
  priority: 0.7,
  transform: async (config, path) => {
    const priorities = {
      "/": 1.0,
      "/services/emergency-roof-repair": 0.95,
      "/contact": 0.95,
      "/services": 0.9,
      "/about": 0.8,
      "/faq": 0.8,
      "/projects": 0.8,
      "/service-areas": 0.8,
    };

    const isServicePage = path.startsWith("/services/");
    const isCityPage = path.startsWith("/service-areas/") && path !== "/service-areas";
    const isResourcePage = path.startsWith("/resources/") && path !== "/resources";

    return {
      loc: path,
      changefreq: config.changefreq,
      priority: priorities[path] || (isServicePage ? 0.85 : isCityPage ? 0.75 : isResourcePage ? 0.65 : 0.7),
      lastmod: new Date().toISOString(),
    };
  },
};
