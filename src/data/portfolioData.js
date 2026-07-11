// Central data file for Pavan Palika's Portfolio
export const developerInfo = {
  name: "Pavan Palika",
  firstName: "Pavan",
  lastName: "Palika",
  role: "Aspiring Software Developer",
  shortAbout: "B.Tech Computer Science & Engineering student focused on building intelligent, practical, and user-focused digital experiences through code, AI, and automation.",
  email: "palikapavan2474@gmail.com",
  github: "https://github.com/pssr187",
  resumeUrl: "", // Configurable placeholder link, if left empty, a modal/message will clarify download state.
  status: "CURRENTLY LEARNING & BUILDING",
};

export const identityStripItems = [
  "STUDENT DEVELOPER",
  "AI EXPLORER",
  "PROBLEM SOLVER",
  "CONTINUOUS LEARNER",
  "AUTOMATION ENTHUSIAST",
];

export const traits = [
  {
    id: "01",
    title: "CONTINUOUS LEARNER",
    description: "Exploring technologies and strengthening my development foundations through consistent practice."
  },
  {
    id: "02",
    title: "PROBLEM SOLVER",
    description: "Interested in debugging, algorithms, and understanding why a solution works."
  },
  {
    id: "03",
    title: "AI EXPLORER",
    description: "Learning how artificial intelligence and automation can improve practical software experiences."
  }
];

export const education = {
  year: "2029",
  degree: "B.TECH COMPUTER SCIENCE & ENGINEERING",
  institution: "Chaitanya Deemed to be University",
  graduation: "Expected Graduation — 2029",
  description: "Building foundations in programming, computer science, databases, software development, and emerging artificial intelligence technologies."
};

export const skillsUniverse = {
  centralNode: "PAVAN.DEV",
  categories: [
    {
      id: "programming",
      name: "PROGRAMMING",
      description: "Core logic and problem-solving foundations",
      skills: ["Python", "C++"]
    },
    {
      id: "frontend",
      name: "FRONTEND",
      description: "User interfaces and interactive client-side design",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive Web Design"]
    },
    {
      id: "backend",
      name: "BACKEND",
      description: "Server architecture and API development",
      skills: ["Node.js", "Express.js", "REST APIs"]
    },
    {
      id: "database",
      name: "DATABASE",
      description: "Structured data storage and relational management",
      skills: ["SQL", "SQLite", "DBMS", "SQL Joins", "Database Normalization"]
    },
    {
      id: "ai_automation",
      name: "AI & AUTOMATION",
      description: "Exploring smart workflows and machine learning concepts",
      skills: ["Artificial Intelligence Fundamentals", "Machine Learning Exploration", "Google Colab", "n8n Workflow Automation"]
    },
    {
      id: "tools",
      name: "TOOLS",
      description: "Developer utilities and version control pipelines",
      skills: ["Git", "GitHub", "Visual Studio Code", "Vite", "Postman"]
    }
  ]
};

export const projects = [
  {
    id: "01",
    number: "01",
    category: "REAL-WORLD WEB PROJECT",
    title: "SCHOOL DIGITAL EXPERIENCE",
    subtitle: "Murthy English Medium High School",
    description: "Worked on planning and developing a professional digital presence for an educational institution. The project focuses on presenting school information, admissions content, facilities, and institutional identity through a clear and user-friendly digital experience.",
    highlights: [
      "Educational Website Planning",
      "Responsive UI Design",
      "Branding Integration",
      "Admissions Content Structure",
      "Requirement Understanding",
      "Real-World Project Communication"
    ],
    tech: ["HTML", "CSS", "JavaScript", "React"],
    details: {
      overview: "Designed a digital gateway for Murthy English Medium High School to serve as a hub for students, parents, and administrative staff. The layout focuses on accessibility and structural clarity.",
      explored: "Explored gathering client requirements, structuring dynamic school data (like academic calendars, courses, admission procedures), and structuring styling patterns to reflect institutional branding.",
      concepts: "Component reuse, semantic HTML structure for accessibility, device queries, and client-side page routing configurations.",
      challenges: "Structuring large volumes of text (admissions details, facilities, staff info) into a visually engaging layout that doesn't overwhelm users on small mobile screens.",
      learned: "Learned how to map real-world requirements onto concrete layout components and design system constraints."
    }
  },
  {
    id: "02",
    number: "02",
    category: "FRONTEND PRACTICE",
    title: "INTERACTIVE REACT EXPERIENCES",
    subtitle: "React Development Lab",
    description: "Built multiple React applications while developing practical understanding of component-based architecture, state, props, events, and dynamic interface behavior.",
    applications: [
      "Course Catalog",
      "Technology Cards",
      "Speedometer",
      "Counter Application",
      "Fruits Counter",
      "Read More / Read Less",
      "Editable Text Input",
      "Destination Search",
      "Google Suggestions"
    ],
    tech: ["React.js", "JavaScript", "CSS"],
    details: {
      overview: "A consolidated laboratory of practical mini-apps designed to isolate and master React state patterns, lifecycle logic, conditional styling, and keyboard inputs.",
      explored: "Built a variety of applications focusing on interactive UI requirements, search queries, and toggle behaviors.",
      concepts: "Functional components, hooks (useState, useEffect), props propagation, callback functions, listing maps with keys, input binding, and responsive grids.",
      challenges: "Managing state synchronization across independent visual elements (e.g., dynamically filtering lists with custom criteria while maintaining original states).",
      learned: "Gained structural confidence in structuring component trees, understanding unidirectional data flow, and handling component side effects."
    }
  },
  {
    id: "03",
    number: "03",
    category: "BACKEND DEVELOPMENT",
    title: "REST API DEVELOPMENT",
    subtitle: "Backend API Lab",
    description: "Developed backend APIs using Node.js and Express.js while working with SQLite databases and structured HTTP routes.",
    experience: [
      "GET APIs",
      "POST APIs",
      "PUT APIs",
      "DELETE APIs",
      "Express Routes",
      "SQLite Integration",
      "SQL Queries",
      "bcrypt Password Hashing Concepts",
      "API Debugging"
    ],
    tech: ["Node.js", "Express.js", "SQLite", "SQL"],
    details: {
      overview: "A back-end project demonstrating standard database connection pipelines, routing, authentication schemas, and query operations.",
      explored: "Built functional API endpoints that read from and write to SQLite databases, testing routing middleware and schema structures.",
      concepts: "Node event loops, HTTP response status codes, SQL CRUD operations (Select, Insert, Update, Delete), database joins, and relational mapping.",
      challenges: "Ensuring secure and transactional operations when modifying data, and designing clear error response bodies for missing fields.",
      learned: "Learned how parameters are parsed, requests validated, and queries written to connect front-end requests to physical records."
    }
  },
  {
    id: "04",
    number: "04",
    category: "PROBLEM SOLVING",
    title: "THINK. DEBUG. OPTIMIZE.",
    subtitle: "Algorithm Practice",
    description: "Practicing data structures and algorithmic problem solving using C++ and Python while learning to recognize patterns and improve solution efficiency.",
    topics: [
      "Sliding Window",
      "Two Pointer Technique",
      "Hash Maps",
      "Dictionaries",
      "Arrays",
      "Strings",
      "Subarrays",
      "Group Anagrams",
      "Longest Subarray Problems",
      "Subarray Product Problems"
    ],
    tech: ["C++", "Python"],
    details: {
      overview: "A repository of algorithmic solutions and data structure practice logs compiled during problem-solving sessions on arrays, strings, and hash maps.",
      explored: "Explored efficient iteration methods, memory vs time tradeoffs, and identifying structural overlaps between problem categories.",
      concepts: "Linear scans, pointer manipulation, constant-time lookup maps, space complexity management, sorting algorithms, and subarray properties.",
      challenges: "Optimizing nested-loop time complexities (O(n²)) down to linear (O(n)) run times for sliding-window and hash-mapping problems.",
      learned: "Learned that structured analysis prior to writing code minimizes debugging hours and leads to modular, robust solutions."
    }
  }
];

export const journeyStages = [
  {
    id: "01",
    title: "PROGRAMMING FOUNDATIONS",
    description: "Learning Python, C++, programming logic, arrays, strings, and structured problem solving."
  },
  {
    id: "02",
    title: "WEB FOUNDATIONS",
    description: "Understanding the web through HTML, CSS, JavaScript, responsive layouts, and browser interactions."
  },
  {
    id: "03",
    title: "REACT DEVELOPMENT",
    description: "Building component-based applications and learning props, state, hooks, events, and dynamic interfaces."
  },
  {
    id: "04",
    title: "BACKEND & DATABASES",
    description: "Developing REST APIs using Node.js and Express while exploring SQL, SQLite, and database concepts."
  },
  {
    id: "05",
    title: "AI & AUTOMATION",
    description: "Exploring artificial intelligence, machine learning concepts, Google Colab, and n8n workflow automation."
  },
  {
    id: "06",
    title: "BUILDING REAL PROJECTS",
    description: "Applying technical learning to practical projects, requirements, and real development challenges."
  }
];

export const currentlyExploring = [
  { topic: "ARTIFICIAL INTELLIGENCE", description: "Learning core agent architectures and model APIs" },
  { topic: "MACHINE LEARNING", description: "Studying standard models, regression, classification, and dataset training" },
  { topic: "AI-POWERED APPLICATIONS", description: "Connecting LLMs and model interfaces with web interfaces" },
  { topic: "WORKFLOW AUTOMATION", description: "Designing custom nodes and execution paths" },
  { topic: "N8N", description: "Automating background data syncs and notification alerts" },
  { topic: "ADVANCED REACT", description: "Optimizing render hooks, ref triggers, and custom utility states" },
  { topic: "BACKEND DEVELOPMENT", description: "Scaling routing architectures, database indexing, and session management" },
  { topic: "FULL-STACK DEVELOPMENT", description: "Gluing modern responsive frontends with secure backend schemas" }
];

export const beyondCode = [
  {
    id: "music",
    title: "MUSIC & SINGING",
    description: "Music is one of my strongest personal interests. I enjoy listening to Telugu music and devotional songs and have a personal interest in singing."
  },
  {
    id: "badminton",
    title: "BADMINTON",
    description: "I enjoy playing badminton during my free time. It helps me stay active, focused, and refreshed."
  },
  {
    id: "tech",
    title: "EXPLORING TECHNOLOGY",
    description: "I enjoy experimenting with new technologies, AI tools, development workflows, and automation ideas."
  }
];
