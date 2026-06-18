export type DocLink = { label: string; url: string };
export type DocRoadmapStep = { title: string; detail: string };
export type DocSalary = { entry: string; mid: string; senior: string; global: string };

export type DocContent = {
  overview: string;
  skillsRequired: string[];
  roadmap: DocRoadmapStep[];
  tools: string[];
  trainingTime: string;
  certifications: string[];
  salary: DocSalary;
  jobRoles: string[];
  hiringPlatforms: string[];
  links: DocLink[];
};

export type DocRow = {
  id: string;
  slug: string;
  category: string;
  title: string;
  subtitle: string | null;
  content: DocContent;
  is_seed: boolean;
  created_by: string | null;
  created_at: string;
};
