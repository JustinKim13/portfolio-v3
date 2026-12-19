export interface WrappedYear {
  year: number;
  gradient: string;        // CSS gradient string
  headline: string;        // e.g. "SWE Intern @ Capital One"
  stat: string;            // e.g. "You shipped 3 projects"
  company: string;
  role: string;
  points: { org: string; text: string }[]; // accomplishments as "tracks"
  color: string;           // accent color for text
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: { name: string; color: string }[];
  image: string;
  modalImage?: string;
  github?: string;
  live?: string;
  duration: string;        // "3 months" — shown as track duration
  highlight?: string;      // one-line result shown in the row, e.g. "500+ users"
  featured?: boolean;
}

export interface SkillGenre {
  name: string;
  color: string;
  bgColor: string;
  skills: string[];
}

export interface Experience {
  title: string;
  company: string;
  date: string;
  points: string[];
  icon: string;
}

export interface WrappedSlide {
  kicker: string;          // small line above the number
  value: string;           // the huge number
  caption: string;         // what it means
  source: string;          // where it came from (org / project)
  gradient: string;
}
