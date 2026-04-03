import { UserInputs, RecommendationResult, TechRecommendation, ProjectIdea, Warning, Tip } from './types';

export function generateRecommendations(inputs: UserInputs): RecommendationResult {
  return {
    techStack: generateTechStack(inputs),
    projectIdeas: generateProjectIdeas(inputs),
    warnings: generateWarnings(inputs),
    tips: generateTips(inputs),
  };
}

function generateTechStack(inputs: UserInputs): TechRecommendation[] {
  const { domain, complexity, knownTools, deployment } = inputs;
  const stack: TechRecommendation[] = [];

  // Frontend
  if (['AI/ML', 'Data Science'].includes(domain)) {
    const hasReact = knownTools.includes('React');
    stack.push({
      category: 'Frontend',
      icon: '🎨',
      technologies: hasReact ? ['React', 'Streamlit', 'Tailwind CSS'] : ['Streamlit', 'Gradio'],
      explanation: hasReact
        ? 'React for rich UIs combined with Streamlit for rapid ML prototyping and data visualization.'
        : 'Streamlit and Gradio provide instant ML model interfaces without frontend expertise.',
    });
  } else if (['Mobile App'].includes(domain)) {
    stack.push({
      category: 'Frontend',
      icon: '🎨',
      technologies: knownTools.includes('React') ? ['React Native', 'Expo'] : ['Flutter', 'Dart'],
      explanation: knownTools.includes('React')
        ? 'React Native leverages your React skills for cross-platform mobile apps with Expo for fast iteration.'
        : 'Flutter offers beautiful, natively compiled apps with a single codebase and excellent documentation.',
    });
  } else if (domain === 'Game Development') {
    stack.push({
      category: 'Frontend',
      icon: '🎨',
      technologies: complexity === 'Beginner' ? ['Phaser.js', 'HTML5 Canvas'] : ['Unity', 'C#'],
      explanation: complexity === 'Beginner'
        ? 'Phaser.js is perfect for 2D web games with a gentle learning curve.'
        : 'Unity is the industry standard for game development with extensive resources.',
    });
  } else {
    const fw = knownTools.includes('React') ? 'React' :
               knownTools.includes('Vue') ? 'Vue.js' :
               knownTools.includes('Angular') ? 'Angular' : 'React';
    stack.push({
      category: 'Frontend',
      icon: '🎨',
      technologies: [fw, 'Tailwind CSS', complexity === 'Advanced' ? 'Next.js' : 'Vite'],
      explanation: `${fw} paired with Tailwind CSS for rapid, responsive UI development. ${complexity === 'Advanced' ? 'Next.js adds SSR and API routes.' : 'Vite provides lightning-fast development builds.'}`,
    });
  }

  // Backend
  if (['AI/ML', 'Data Science'].includes(domain)) {
    stack.push({
      category: 'Backend',
      icon: '⚙️',
      technologies: ['FastAPI', 'Python', knownTools.includes('TensorFlow') ? 'TensorFlow Serving' : 'MLflow'],
      explanation: 'FastAPI is the fastest Python web framework, ideal for serving ML models with automatic API documentation.',
    });
  } else if (domain === 'IoT') {
    stack.push({
      category: 'Backend',
      icon: '⚙️',
      technologies: ['Node.js', 'MQTT.js', 'Express'],
      explanation: 'Node.js excels at handling real-time IoT data streams with event-driven architecture.',
    });
  } else {
    const hasPython = knownTools.includes('Python');
    const hasNode = knownTools.includes('Node.js');
    stack.push({
      category: 'Backend',
      icon: '⚙️',
      technologies: hasPython ? ['FastAPI', 'Python'] : hasNode ? ['Express', 'Node.js'] : ['FastAPI', 'Python'],
      explanation: hasPython
        ? 'FastAPI leverages your Python skills with async support and auto-generated docs.'
        : hasNode ? 'Express.js is minimal and flexible, great for REST APIs.' : 'FastAPI is beginner-friendly with excellent documentation.',
    });
  }

  // Database
  if (domain === 'Data Science' || inputs.dataAvailability === 'Yes') {
    stack.push({
      category: 'Database',
      icon: '🗄️',
      technologies: ['PostgreSQL', complexity === 'Beginner' ? 'SQLite' : 'Redis', 'Pandas'],
      explanation: 'PostgreSQL handles complex queries; SQLite/Redis for caching. Pandas for data manipulation.',
    });
  } else if (domain === 'Blockchain') {
    stack.push({
      category: 'Database',
      icon: '🗄️',
      technologies: ['IPFS', 'MongoDB', 'LevelDB'],
      explanation: 'Decentralized storage with IPFS, MongoDB for off-chain data, LevelDB for blockchain state.',
    });
  } else {
    stack.push({
      category: 'Database',
      icon: '🗄️',
      technologies: complexity === 'Beginner' ? ['SQLite', 'Firebase'] : ['PostgreSQL', 'Redis'],
      explanation: complexity === 'Beginner'
        ? 'SQLite requires zero setup; Firebase adds real-time sync and auth.'
        : 'PostgreSQL is production-grade with Redis for caching and session management.',
    });
  }

  // Dev Tools
  const devTools: string[] = ['Git', 'VS Code'];
  if (knownTools.includes('Docker') || complexity === 'Advanced') devTools.push('Docker');
  if (complexity === 'Advanced') devTools.push('GitHub Actions');
  if (['AI/ML', 'Data Science'].includes(domain)) devTools.push('Jupyter Notebooks');
  else devTools.push('Postman');
  stack.push({
    category: 'Development Tools',
    icon: '🛠️',
    technologies: devTools,
    explanation: 'Essential developer toolkit for version control, testing, and productivity.',
  });

  // Hosting
  if (deployment === 'Local') {
    stack.push({
      category: 'Hosting',
      icon: '☁️',
      technologies: ['Docker', 'localhost', 'ngrok'],
      explanation: 'Local development with Docker for consistency and ngrok for temporary sharing.',
    });
  } else if (deployment === 'Production') {
    stack.push({
      category: 'Hosting',
      icon: '☁️',
      technologies: ['AWS', 'Vercel', 'Docker', 'Cloudflare'],
      explanation: 'Production-grade hosting with AWS for scalability, Vercel for frontend, Cloudflare for CDN.',
    });
  } else {
    if (['AI/ML', 'Data Science'].includes(domain)) {
      stack.push({
        category: 'Hosting',
        icon: '☁️',
        technologies: ['Hugging Face Spaces', 'GitHub Pages', 'Streamlit Cloud'],
        explanation: 'Free hosting platforms perfect for ML demos and academic projects.',
      });
    } else {
      stack.push({
        category: 'Hosting',
        icon: '☁️',
        technologies: ['Vercel', 'Netlify', 'Railway'],
        explanation: 'Free-tier hosting with automatic deployments from Git repositories.',
      });
    }
  }

  return stack;
}

function generateProjectIdeas(inputs: UserInputs): ProjectIdea[] {
  const { domain, interestTags } = inputs;
  const ideas: ProjectIdea[] = [];

  const ideaBank: Record<string, ProjectIdea[]> = {
    'AI/ML': [
      { title: 'Smart Health Diagnosis Assistant', tags: ['Healthcare', 'AI'], description: 'An AI-powered system that analyzes symptoms and medical images to provide preliminary health assessments and recommend specialist consultations.', suggestedStack: ['Python', 'TensorFlow', 'FastAPI', 'React'] },
      { title: 'Intelligent Document Analyzer', tags: ['Automation', 'NLP'], description: 'Extract, classify, and summarize information from documents using NLP. Supports PDFs, images, and handwritten text.', suggestedStack: ['Python', 'Hugging Face', 'Streamlit', 'PostgreSQL'] },
      { title: 'Financial Fraud Detection System', tags: ['Finance', 'Security'], description: 'Real-time transaction monitoring system using anomaly detection to flag suspicious financial activities.', suggestedStack: ['Python', 'Scikit-learn', 'FastAPI', 'Redis'] },
    ],
    'Web Development': [
      { title: 'Collaborative Project Manager', tags: ['Automation', 'Productivity'], description: 'A Notion-inspired project management tool with real-time collaboration, kanban boards, and automated task tracking.', suggestedStack: ['React', 'Node.js', 'PostgreSQL', 'WebSocket'] },
      { title: 'E-Learning Platform', tags: ['Education', 'Social'], description: 'Interactive learning platform with video courses, quizzes, progress tracking, and discussion forums.', suggestedStack: ['React', 'Express', 'MongoDB', 'AWS S3'] },
      { title: 'Local Business Marketplace', tags: ['E-commerce', 'Community'], description: 'Connect local businesses with customers. Features listings, reviews, real-time chat, and order management.', suggestedStack: ['React', 'FastAPI', 'PostgreSQL', 'Stripe'] },
    ],
    'Mobile App': [
      { title: 'Personal Finance Tracker', tags: ['Finance', 'Productivity'], description: 'Track expenses, set budgets, visualize spending patterns, and get AI-powered savings recommendations.', suggestedStack: ['React Native', 'Firebase', 'Chart.js'] },
      { title: 'Campus Navigation App', tags: ['Education', 'Maps'], description: 'Indoor navigation for university campuses with class schedules, event alerts, and social features.', suggestedStack: ['Flutter', 'Firebase', 'Google Maps API'] },
      { title: 'Health & Wellness Companion', tags: ['Healthcare', 'Fitness'], description: 'Track workouts, meals, sleep, and mental health with personalized recommendations and community challenges.', suggestedStack: ['React Native', 'Node.js', 'MongoDB'] },
    ],
    'Data Science': [
      { title: 'Urban Traffic Flow Analyzer', tags: ['Transportation', 'Analytics'], description: 'Analyze traffic patterns using open data to predict congestion, optimize routes, and suggest infrastructure improvements.', suggestedStack: ['Python', 'Pandas', 'Plotly', 'Streamlit'] },
      { title: 'Agricultural Yield Predictor', tags: ['Agriculture', 'Environment'], description: 'Predict crop yields using weather, soil, and satellite data. Provide actionable insights for farmers.', suggestedStack: ['Python', 'Scikit-learn', 'FastAPI', 'PostgreSQL'] },
      { title: 'Social Media Sentiment Dashboard', tags: ['Social Media', 'NLP'], description: 'Real-time sentiment analysis of social media posts with trend detection and topic modeling.', suggestedStack: ['Python', 'NLTK', 'Streamlit', 'MongoDB'] },
    ],
  };

  const domainIdeas = ideaBank[domain] || ideaBank['Web Development']!;

  // Filter by interest tags, then fill up to 3
  const tagged = domainIdeas.filter(idea => idea.tags.some(t => interestTags.includes(t)));
  const untagged = domainIdeas.filter(idea => !tagged.includes(idea));

  ideas.push(...tagged.slice(0, 3));
  if (ideas.length < 3) ideas.push(...untagged.slice(0, 3 - ideas.length));

  return ideas.slice(0, 3);
}

function generateWarnings(inputs: UserInputs): Warning[] {
  const warnings: Warning[] = [];
  const { complexity, teamSize, knownTools, hardware, dataAvailability, domain } = inputs;

  if (complexity === 'Advanced' && knownTools.length < 3) {
    warnings.push({ title: 'Skill Gap Detected', description: 'You selected advanced complexity but have few known tools. Consider starting with intermediate complexity or expanding your toolkit first.', severity: 'high' });
  }

  if (teamSize === '1' && complexity === 'Advanced') {
    warnings.push({ title: 'Solo Advanced Project Risk', description: 'Advanced projects as a solo developer can be overwhelming. Consider breaking it into smaller milestones or finding collaborators.', severity: 'medium' });
  }

  if (['AI/ML', 'Data Science'].includes(domain) && hardware === 'Low') {
    warnings.push({ title: 'Hardware Limitations', description: 'AI/ML workloads often require GPU acceleration. Consider using Google Colab, Kaggle Kernels, or cloud GPU instances.', severity: 'high' });
  }

  if (['AI/ML', 'Data Science'].includes(domain) && dataAvailability === 'No') {
    warnings.push({ title: 'Data Availability Concern', description: 'ML projects require quality datasets. Explore Kaggle, UCI ML Repository, or government open data portals.', severity: 'medium' });
  }

  if (domain === 'Blockchain' && complexity === 'Beginner') {
    warnings.push({ title: 'Steep Learning Curve', description: 'Blockchain development has a steep learning curve. Start with tutorials and simple smart contracts before building full dApps.', severity: 'medium' });
  }

  if (knownTools.includes('TensorFlow') && knownTools.includes('PyTorch')) {
    warnings.push({ title: 'Framework Overlap', description: 'You know both TensorFlow and PyTorch. Pick one for your project to avoid complexity — PyTorch for research, TensorFlow for production.', severity: 'low' });
  }

  return warnings;
}

function generateTips(inputs: UserInputs): Tip[] {
  const tips: Tip[] = [];
  const { timeAvailability, learningObjective, complexity, teamSize } = inputs;

  if (timeAvailability === '1-2 hrs') {
    tips.push({ title: '⏰ Time Management', description: 'With limited daily time, use the Pomodoro technique (25-min focused sprints). Break your project into micro-tasks you can complete in single sessions.' });
  } else if (timeAvailability === '6+ hrs') {
    tips.push({ title: '🎯 Avoid Burnout', description: 'With 6+ hours available, take regular breaks. Use the 52-17 rule: 52 minutes of work, 17 minutes of rest.' });
  }

  if (learningObjective === 'Job-ready') {
    tips.push({ title: '💼 Portfolio Focus', description: 'Document your project thoroughly on GitHub with a polished README, screenshots, and live demo link. Recruiters look for this.' });
    tips.push({ title: '📝 Resume Ready', description: 'Frame your project in terms of impact: "Reduced X by Y%" or "Served Z users". Quantify wherever possible.' });
  } else if (learningObjective === 'Research paper') {
    tips.push({ title: '📚 Literature Review', description: 'Start with a thorough literature review on Google Scholar. Document your novel contribution clearly and maintain experiment logs.' });
    tips.push({ title: '📊 Reproducibility', description: 'Use version control for code AND data. Document your methodology, hyperparameters, and environment setup for reproducibility.' });
  } else {
    tips.push({ title: '🚀 MVP First', description: 'Build the minimum viable prototype first. Get user feedback early and iterate. Don\'t aim for perfection in v1.' });
  }

  if (teamSize !== '1') {
    tips.push({ title: '🤝 Team Collaboration', description: 'Set up Git branching strategy (GitFlow or trunk-based). Use pull requests for code review and maintain a shared project board.' });
  }

  if (complexity === 'Beginner') {
    tips.push({ title: '📖 Learn by Doing', description: 'Follow official tutorials first, then modify them. Don\'t just copy — understand each line. Build muscle memory through repetition.' });
  }

  return tips.slice(0, 4);
}
