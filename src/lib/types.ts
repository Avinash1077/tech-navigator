export interface UserInputs {
  // Step 1
  domain: string;
  complexity: string;
  teamSize: string;
  // Step 2
  knownTools: string[];
  timeAvailability: string;
  hardware: string;
  dataAvailability: string;
  // Step 3
  learningObjective: string;
  interestTags: string[];
  deployment: string;
}

export interface TechRecommendation {
  category: string;
  icon: string;
  technologies: string[];
  explanation: string;
}

export interface ProjectIdea {
  title: string;
  tags: string[];
  description: string;
  suggestedStack: string[];
}

export interface Warning {
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
}

export interface Tip {
  title: string;
  description: string;
}

export interface RecommendationResult {
  techStack: TechRecommendation[];
  projectIdeas: ProjectIdea[];
  warnings: Warning[];
  tips: Tip[];
}

export const DOMAINS = [
  'AI/ML', 'Web Development', 'Mobile App', 'Data Science',
  'Game Development', 'IoT', 'Cybersecurity', 'Blockchain',
  'Cloud Computing', 'DevOps'
];

export const KNOWN_TOOLS = [
  'Python', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue',
  'Node.js', 'Django', 'Flask', 'FastAPI', 'TensorFlow', 'PyTorch',
  'Java', 'C++', 'Go', 'Rust', 'Docker', 'Kubernetes',
  'SQL', 'MongoDB', 'PostgreSQL', 'Firebase', 'AWS', 'Git'
];

export const INTEREST_TAGS = [
  'Healthcare', 'Automation', 'Finance', 'Education', 'E-commerce',
  'Social Media', 'Environment', 'Gaming', 'Transportation', 'Agriculture'
];
