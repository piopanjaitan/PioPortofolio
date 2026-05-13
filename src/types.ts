export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  updated: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Skill {
  name: string;
  category: "Languages" | "Frameworks" | "Tools" | "Concepts";
}
