// ============================================================
// SKILLS DATA — extracted from GitHub repos + LinkedIn
// ============================================================

export interface Skill {
  name: string;
  level: number; // 0-100
  category: SkillCategory;
}

export type SkillCategory = "languages" | "backend" | "frontend" | "data" | "devops" | "tools";

export const skillCategories: Record<SkillCategory, string> = {
  languages: "Languages",
  backend: "Backend",
  frontend: "Frontend",
  data: "Data & AI",
  devops: "DevOps",
  tools: "Tools",
};

export const skills: Skill[] = [
  // Languages
  { name: "Python", level: 85, category: "languages" },
  { name: "Java", level: 80, category: "languages" },
  { name: "JavaScript", level: 72, category: "languages" },
  { name: "TypeScript", level: 65, category: "languages" },
  { name: "C#", level: 72, category: "languages" },
  { name: "C++", level: 68, category: "languages" },
  { name: "SQL", level: 82, category: "languages" },
  { name: "PHP", level: 60, category: "languages" },

  // Backend
  { name: "Spring Boot", level: 82, category: "backend" },
  { name: "Flask", level: 70, category: "backend" },
  { name: "REST APIs", level: 88, category: "backend" },
  { name: "MySQL", level: 80, category: "backend" },
  { name: ".NET", level: 65, category: "backend" },
  { name: "Maven", level: 75, category: "backend" },

  // Frontend
  { name: "React", level: 70, category: "frontend" },
  { name: "HTML/CSS", level: 85, category: "frontend" },
  { name: "Tailwind CSS", level: 72, category: "frontend" },
  { name: "Bootstrap", level: 75, category: "frontend" },

  // Data / AI
  { name: "Pandas", level: 85, category: "data" },
  { name: "NumPy", level: 80, category: "data" },
  { name: "Matplotlib", level: 78, category: "data" },
  { name: "Scikit-learn", level: 70, category: "data" },
  { name: "TensorFlow", level: 65, category: "data" },
  { name: "OpenCV", level: 65, category: "data" },
  { name: "MetaTrader 5", level: 80, category: "data" },

  // DevOps
  { name: "Git", level: 88, category: "devops" },
  { name: "Linux/Unix", level: 75, category: "devops" },
  { name: "Azure", level: 65, category: "devops" },
  { name: "Docker", level: 55, category: "devops" },
  { name: "CI/CD", level: 62, category: "devops" },

  // Tools
  { name: "VS Code", level: 92, category: "tools" },
  { name: "IntelliJ IDEA", level: 82, category: "tools" },
  { name: "Postman", level: 80, category: "tools" },
  { name: "GitHub", level: 88, category: "tools" },
];

export const topSkills = skills.sort((a, b) => b.level - a.level).slice(0, 12);
