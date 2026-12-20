type SiteConfig = {
  name: string;
  title: string;
  description: string;
  url: string;
  author: {
    name: string;
    email: string;
    phone: string;
  };
  socials: {
    github: string;
    linkedin: string;
    facebook: string;
    whatsapp: string;
  };
};

export const siteConfig = {
  name: "Shakibul Islam",
  title: "Shakibul Islam | Full Stack Developer",
  description:
    "Portfolio of Shakibul Islam — Full Stack developer building high-performance, pixel-perfect web applications with React, Next.js, Node.js and MongoDB.",
  url: "https://shakibul-islam.vercel.app",
  author: {
    name: "Shakibul Islam",
    email: "ishakibul98@gmail.com",
    phone: "+8801889138530",
  },
  socials: {
    github: "https://github.com/shakibul-islam-Dev",
    linkedin: "https://www.linkedin.com/in/shakibul-islam-dev",
    facebook: "https://www.facebook.com/shakibulislam420",
    whatsapp: "https://wa.me/8801617897307",
  },
} satisfies SiteConfig;
