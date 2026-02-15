export interface Skill {
  name: string;
  proficiency: number; // 0-100
  category: SkillCategory;
  yearsOfExperience?: number;
}

export enum SkillCategory {
  ElectricalEngineering = 'Electrical Engineering',
  SoftwareDevelopment = 'Software Development',
  AviationSystems = 'Aviation Systems',
  Tools = 'Tools & Technologies'
}

export interface SkillGroup {
  category: SkillCategory;
  skills: Skill[];
}
