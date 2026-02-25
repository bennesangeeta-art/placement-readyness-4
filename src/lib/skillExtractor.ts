export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface ExtractedSkills {
  categories: Record<string, string[]>;
  allSkills: string[];
}

const SKILL_CATEGORIES: Record<string, string[]> = {
  'Core CS': ['DSA', 'OOP', 'DBMS', 'OS', 'Networks'],
  'Languages': ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go'],
  'Web': ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL'],
  'Data': ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis'],
  'Cloud/DevOps': ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'],
  'Testing': ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest'],
};

export function extractSkills(jdText: string): ExtractedSkills {
  const text = jdText.toLowerCase();
  const categories: Record<string, string[]> = {};
  const allSkills: string[] = [];

  // Check each category
  Object.entries(SKILL_CATEGORIES).forEach(([category, skills]) => {
    const foundSkills = skills.filter(skill => {
      // Handle special cases like C++, C#
      const searchTerm = skill.toLowerCase().replace(/[+#]/g, '\\$&');
      const regex = new RegExp(`\\b${searchTerm}\\b`, 'i');
      return regex.test(text);
    });

    if (foundSkills.length > 0) {
      categories[category] = foundSkills;
      allSkills.push(...foundSkills);
    }
  });

  // If no skills found, show General fresher stack
  if (allSkills.length === 0) {
    categories['General'] = ['DSA', 'OOP', 'DBMS', 'Java/Python', 'SQL'];
    allSkills.push('DSA', 'OOP', 'DBMS', 'Java/Python', 'SQL');
  }

  return { categories, allSkills };
}

export function detectCategories(jdText: string): string[] {
  const text = jdText.toLowerCase();
  const detectedCategories: string[] = [];

  Object.entries(SKILL_CATEGORIES).forEach(([category, skills]) => {
    const hasSkill = skills.some(skill => {
      const searchTerm = skill.toLowerCase().replace(/[+#]/g, '\\$&');
      const regex = new RegExp(`\\b${searchTerm}\\b`, 'i');
      return regex.test(text);
    });

    if (hasSkill) {
      detectedCategories.push(category);
    }
  });

  return detectedCategories;
}
