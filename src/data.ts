// src/data.ts
// This file adapts your central profile.ts object into the shapes your app expects.

import { profile } from "./data/profile";
const BASE = import.meta.env.BASE_URL || "/";

// Existing types in your project (kept as-is)
export type LinkSet = {
  email: string;
  github: string;
  linkedin: string;
  resume: string;
};

export type EducationItem = {
  school: string;
  degree: string;
  period: string;
  notes?: string;
};

export type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  bullets: string[];
  logo?: string;
  companyUrl?: string;
};

export type ProjectItem = {
  slug: string;
  name: string;
  summary: string[];
  tech: string[];
  image?: string;
  links: { code?: string; demo?: string };
};

export type PublicationItem = {
  title: string;
  venue: string;
  link?: string;
};

export type PortfolioData = {
  name: string;
  tagline: string;
  location?: string;
  about: string;
  links: LinkSet;
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: string[];
  publications: PublicationItem[];
};

// Optional grouped skills used by your Skills UI
export type SkillGroup = {
  category: string;
  items: string[];
};

// Helpers
const linkBy = (label: string): string =>
  profile.links.find(l => l.label.toLowerCase().includes(label))?.url ?? "";

// Build grouped skills straight from profile.skills
export const skillGroups: SkillGroup[] =
  profile.skills?.map(g => ({ category: g.name, items: g.items })) ?? [];

// Keep a flat unique list if some components use it
export const skills = Array.from(new Set(skillGroups.flatMap(g => g.items)));

// Slugify for project keys/paths
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Adapt profile into your app’s data shape
const data: PortfolioData = {
  name: profile.name,
  tagline: profile.headline, // shown under your name
  location: profile.location,
  about: profile.about,

  links: {
    email: profile.email,
    github: linkBy("github"),
    linkedin: linkBy("linkedin"),
    resume: `${BASE}ArchanaBhatia_Resume2025.pdf`,
  },

  education: (profile.education || []).map(ed => ({
    school: ed.school,
    degree: ed.degree,
    period: `${ed.start} to ${ed.end}`,
    notes: ed.notes,
  })),

  experience: (profile.experience || []).map(e => ({
    title: e.title,
    company: e.company,
    period: `${e.start} to ${e.end}`,
    bullets: e.bullets || [],
    // If you later add logo/companyUrl in profile, they flow through automatically
    logo: (e as any).logo,
    companyUrl: (e as any).companyUrl,
  })),

  projects: (profile.projects || []).map(p => ({
    slug: slugify(p.name),
    name: p.name,
    // If your profile has a single summary string, wrap it; if it is already an array, use as-is
    summary: Array.isArray((p as any).summary)
      ? ((p as any).summary as string[])
      : [p.summary],
    tech: p.tech || [],
    image: (p as any).image || "",
    links: {
      code: p.link, // using your single "link" as the code link
      demo: (p as any).demo, // optional if you add later
    },
  })),

  publications: (profile.publications || []).map(pub => ({
    title: pub.title,
    venue: pub.venue,
    link: pub.link,
  })),

  // Flat list for the existing UI
  skills,
};

export default data;
