import type { ExtractedSkills } from './skillExtractor';

export interface RoundChecklist {
  round: string;
  items: string[];
}

export interface DayPlan {
  day: string;
  focus: string;
  tasks: string[];
}

export interface AnalysisResult {
  extractedSkills: ExtractedSkills;
  checklist: RoundChecklist[];
  plan: DayPlan[];
  questions: string[];
}

export function generateChecklist(skills: ExtractedSkills): RoundChecklist[] {
  const hasSkill = (skill: string) => skills.allSkills.some(s => 
    s.toLowerCase().includes(skill.toLowerCase())
  );

  const checklist: RoundChecklist[] = [
    {
      round: 'Round 1: Aptitude / Basics',
      items: [
        'Practice quantitative aptitude (percentages, ratios, profit/loss)',
        'Solve logical reasoning puzzles',
        'Review verbal ability (grammar, comprehension)',
        'Complete 2-3 full mock aptitude tests',
        'Time management practice (30-45 sec per question)',
      ],
    },
    {
      round: 'Round 2: DSA + Core CS',
      items: [
        'Revise arrays, strings, and basic algorithms',
        'Practice linked lists and tree traversals',
        'Solve 5 medium-level coding problems daily',
        hasSkill('DBMS') ? 'Review SQL joins, normalization, and indexing' : 'Basic DBMS concepts (ER diagrams, keys)',
        hasSkill('OS') ? 'Study process scheduling, memory management, deadlocks' : 'OS fundamentals (processes, threads)',
        hasSkill('Networks') ? 'Deep dive into TCP/IP, HTTP, and network protocols' : 'Basic networking (OSI model, IP addresses)',
        'Time complexity analysis for all solutions',
      ],
    },
    {
      round: 'Round 3: Tech Interview',
      items: [
        hasSkill('React') ? 'React hooks, lifecycle, and state management deep dive' : 'Frontend basics (HTML, CSS, JS)',
        hasSkill('Node.js') ? 'Node.js event loop, streams, and Express middleware' : 'Backend concepts (APIs, servers)',
        'Prepare 2-3 project explanations with technical depth',
        'System design basics (scalability, database design)',
        hasSkill('SQL') ? 'Advanced SQL queries and optimization techniques' : 'Database fundamentals',
        'Review your resume thoroughly - every point must be explainable',
      ],
    },
    {
      round: 'Round 4: Managerial / HR',
      items: [
        'Prepare STAR format answers for behavioral questions',
        'Research company background, products, and culture',
        'Practice "Tell me about yourself" pitch (2 minutes)',
        'Prepare questions to ask the interviewer',
        'Review salary negotiation strategies',
        'Mock HR interview with friend/mentor',
      ],
    },
  ];

  return checklist;
}

export function generatePlan(skills: ExtractedSkills): DayPlan[] {
  const hasSkill = (skill: string) => skills.allSkills.some(s => 
    s.toLowerCase().includes(skill.toLowerCase())
  );

  const plan: DayPlan[] = [
    {
      day: 'Day 1',
      focus: 'Basics + Core CS',
      tasks: [
        'Review OOP concepts (inheritance, polymorphism, encapsulation)',
        'Study DBMS fundamentals (normalization, ACID properties)',
        'Practice 3 easy array problems',
      ],
    },
    {
      day: 'Day 2',
      focus: 'Core CS Continued',
      tasks: [
        'OS concepts (processes, threads, scheduling)',
        'Computer Networks basics (OSI model, TCP/IP)',
        'Practice 3 string manipulation problems',
      ],
    },
    {
      day: 'Day 3',
      focus: 'DSA + Coding Practice',
      tasks: [
        'Linked lists (reversal, cycle detection, merge)',
        'Stacks and Queues (implementations, applications)',
        'Practice 5 medium DSA problems',
      ],
    },
    {
      day: 'Day 4',
      focus: 'Advanced DSA',
      tasks: [
        'Trees and Graphs (BFS, DFS, traversals)',
        'Dynamic Programming basics (memoization, tabulation)',
        'Practice 5 hard problems with optimization focus',
      ],
    },
    {
      day: 'Day 5',
      focus: 'Project + Resume Alignment',
      tasks: [
        'Document 2-3 projects with technical details',
        hasSkill('React') ? 'Build a mini React project showcasing hooks' : 'Practice frontend mini-challenges',
        'Align resume with JD keywords',
        'Prepare project explanation (problem, solution, impact)',
      ],
    },
    {
      day: 'Day 6',
      focus: 'Mock Interview Questions',
      tasks: [
        'Technical mock interview (coding + system design)',
        hasSkill('SQL') ? 'Practice 10 advanced SQL queries' : 'Database schema design exercises',
        'Behavioral question preparation (STAR format)',
        'Company research and culture fit preparation',
      ],
    },
    {
      day: 'Day 7',
      focus: 'Revision + Weak Areas',
      tasks: [
        'Review all mistakes from practice problems',
        'Focus on weak areas identified during preparation',
        'Light coding practice (2-3 problems for confidence)',
        'Relax and prepare mentally for the interview',
      ],
    },
  ];

  return plan;
}

export function generateQuestions(skills: ExtractedSkills): string[] {
  const questions: string[] = [];
  const hasSkill = (skill: string) => skills.allSkills.some(s => 
    s.toLowerCase().includes(skill.toLowerCase())
  );

  // Add questions based on detected skills
  if (hasSkill('SQL')) {
    questions.push('Explain indexing in databases and when it helps vs. hurts performance.');
    questions.push('What is the difference between INNER JOIN and LEFT JOIN? Give examples.');
    questions.push('How would you optimize a slow-running SQL query?');
  }

  if (hasSkill('React')) {
    questions.push('Explain the difference between useState and useEffect hooks.');
    questions.push('What are the options for state management in React? When would you use each?');
    questions.push('How does React Virtual DOM work and why is it beneficial?');
  }

  if (hasSkill('DSA')) {
    questions.push('How would you optimize search in a sorted dataset? Compare approaches.');
    questions.push('Explain time and space complexity of merge sort vs. quick sort.');
    questions.push('When would you use a hash table vs. a tree data structure?');
  }

  if (hasSkill('Java')) {
    questions.push('Explain the difference between ArrayList and LinkedList in Java.');
    questions.push('What is the Java Memory Model and how does garbage collection work?');
  }

  if (hasSkill('Python')) {
    questions.push('What are Python decorators and how do they work?');
    questions.push('Explain list comprehensions and generator expressions.');
  }

  if (hasSkill('AWS')) {
    questions.push('Explain the difference between EC2, Lambda, and ECS.');
    questions.push('How would you design a highly available architecture on AWS?');
  }

  if (hasSkill('Docker')) {
    questions.push('What is the difference between a Docker image and a container?');
    questions.push('How does Docker networking work?');
  }

  if (hasSkill('Node.js')) {
    questions.push('Explain the Node.js event loop and how it handles async operations.');
    questions.push('What is the difference between callbacks, promises, and async/await?');
  }

  if (hasSkill('MongoDB')) {
    questions.push('When would you choose MongoDB over a relational database?');
    questions.push('Explain MongoDB aggregation pipeline with an example.');
  }

  if (hasSkill('OOP')) {
    questions.push('Explain the four pillars of OOP with real-world examples.');
    questions.push('What is the difference between abstraction and encapsulation?');
  }

  // Fill remaining with general questions if needed
  const generalQuestions = [
    'Tell me about a challenging project you worked on and how you overcame obstacles.',
    'How do you approach debugging a complex issue in production?',
    'Explain the trade-offs between monolithic and microservices architecture.',
    'What is your approach to writing clean, maintainable code?',
    'How do you stay updated with the latest technologies in your field?',
    'Describe a time when you had to learn a new technology quickly.',
    'How do you handle conflicts or disagreements in a team setting?',
    'What are your career goals for the next 3-5 years?',
  ];

  // Add general questions to reach 10
  while (questions.length < 10 && generalQuestions.length > 0) {
    const question = generalQuestions.shift();
    if (question && !questions.includes(question)) {
      questions.push(question);
    }
  }

  return questions.slice(0, 10);
}

import { extractSkills } from './skillExtractor';

export function analyzeJD(jdText: string, _company: string, _role: string): AnalysisResult {
  const skills = extractSkills(jdText);

  return {
    extractedSkills: skills,
    checklist: generateChecklist(skills),
    plan: generatePlan(skills),
    questions: generateQuestions(skills),
  };
}
