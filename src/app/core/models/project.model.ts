export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  category: string;
  imageUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  featured?: boolean;
}
