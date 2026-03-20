// ─────────────────────────────────────────
//   Career Discovery Platform — data.js
//   All careers and skill groups live here.
//   Add or edit careers easily!
// ─────────────────────────────────────────

const skillGroups = {
  tech: [
    "HTML", "CSS", "JavaScript", "React", "Java",
    "Python", "Node.js", "SQL", "Git", "REST APIs",
    "Spring Boot", "TypeScript", "PHP", "C++"
  ],
  design: [
    "Figma", "UI/UX", "Adobe XD", "Prototyping",
    "Canva", "Illustration", "Wireframing"
  ],
  data: [
    "Excel", "Statistics", "Machine Learning",
    "Data Visualization", "Tableau", "Pandas", "Power BI"
  ],
  soft: [
    "Communication", "Teamwork", "Problem Solving",
    "Leadership", "Project Management", "Critical Thinking"
  ]
};

const careers = [
  {
    id: 1,
    title: "Frontend Developer",
    desc: "Build beautiful, responsive web interfaces that users interact with every day.",
    salary_india: "₹4–10 LPA",
    salary_global: "$65k–$110k",
    skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Git", "Figma", "Wireframing"],
    roadmap: [
      "Master HTML & CSS basics",
      "Learn JavaScript deeply (ES6+)",
      "Pick React or Vue as your framework",
      "Build 3 real portfolio projects",
      "Deploy on Vercel or Netlify (free)",
      "Write a good GitHub README for each project",
      "Apply for internships or junior roles"
    ]
  },
  {
    id: 2,
    title: "Full Stack Developer",
    desc: "Work across frontend and backend, owning the complete product from UI to database.",
    salary_india: "₹6–15 LPA",
    salary_global: "$80k–$130k",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL", "REST APIs", "Git"],
    roadmap: [
      "Master frontend (HTML / CSS / JavaScript)",
      "Learn a backend language (Node.js or Java)",
      "Understand SQL and database design",
      "Build and consume REST APIs",
      "Build 2 full-stack apps end to end",
      "Deploy on Render or Railway (free tier)",
      "Apply with a strong GitHub portfolio"
    ]
  },
  {
    id: 3,
    title: "Backend Developer",
    desc: "Build server-side logic, APIs and databases that power applications behind the scenes.",
    salary_india: "₹5–14 LPA",
    salary_global: "$75k–$125k",
    skills: ["Java", "Python", "SQL", "REST APIs", "Spring Boot", "Node.js", "Git"],
    roadmap: [
      "Learn Java or Python deeply",
      "Master SQL and database design",
      "Understand OOP and design patterns",
      "Build REST APIs from scratch",
      "Learn Spring Boot or Express.js",
      "Study basic system design concepts",
      "Apply for backend or SDE roles"
    ]
  },
  {
    id: 4,
    title: "UI/UX Designer",
    desc: "Design user-friendly products through research, wireframes and high-fidelity prototypes.",
    salary_india: "₹4–10 LPA",
    salary_global: "$60k–$105k",
    skills: ["Figma", "Adobe XD", "Wireframing", "Prototyping", "UI/UX", "Illustration", "Communication"],
    roadmap: [
      "Learn the principles of visual design",
      "Master Figma (free for students)",
      "Study UX research and user flows",
      "Redesign 3 apps as case studies",
      "Build a 5-piece portfolio on Behance",
      "Practice writing case study narratives",
      "Apply and take freelance projects"
    ]
  },
  {
    id: 5,
    title: "Data Analyst",
    desc: "Turn raw data into clear business insights using statistics and visualisation tools.",
    salary_india: "₹4–12 LPA",
    salary_global: "$60k–$100k",
    skills: ["SQL", "Excel", "Python", "Statistics", "Tableau", "Power BI", "Data Visualization", "Pandas", "Critical Thinking"],
    roadmap: [
      "Learn SQL thoroughly (joins, aggregations)",
      "Master Excel and Google Sheets",
      "Learn Python with Pandas and NumPy",
      "Pick a viz tool — Tableau or Power BI",
      "Build a portfolio with real public datasets",
      "Post findings on LinkedIn or GitHub",
      "Apply for analyst or BI roles"
    ]
  },
  {
    id: 6,
    title: "Machine Learning Engineer",
    desc: "Design and train ML models that power intelligent features inside real products.",
    salary_india: "₹8–25 LPA",
    salary_global: "$100k–$160k",
    skills: ["Python", "Machine Learning", "Statistics", "Pandas", "Data Visualization", "SQL", "Critical Thinking"],
    roadmap: [
      "Master Python, NumPy, and Pandas",
      "Study statistics and linear algebra",
      "Learn core ML algorithms (regression, trees, SVM)",
      "Complete Andrew Ng's ML course",
      "Work on 3 Kaggle competitions",
      "Build and deploy an ML API",
      "Apply for ML or AI engineer roles"
    ]
  },
  {
    id: 7,
    title: "Project Manager",
    desc: "Lead cross-functional teams to deliver tech products on time and within budget.",
    salary_india: "₹6–18 LPA",
    salary_global: "$70k–$120k",
    skills: ["Project Management", "Communication", "Leadership", "Teamwork", "Critical Thinking", "Problem Solving"],
    roadmap: [
      "Learn project management frameworks (Agile, Scrum)",
      "Get Scrum Master or PMP certification",
      "Use Jira, Trello, or Notion to manage projects",
      "Lead a college project or open-source team",
      "Study stakeholder communication techniques",
      "Build a PM portfolio with case studies",
      "Apply for associate PM or coordinator roles"
    ]
  },
  {
    id: 8,
    title: "DevOps Engineer",
    desc: "Automate deployments, manage infrastructure and ensure application reliability at scale.",
    salary_india: "₹6–18 LPA",
    salary_global: "$85k–$140k",
    skills: ["Git", "REST APIs", "Node.js", "Python", "SQL", "Problem Solving", "Critical Thinking"],
    roadmap: [
      "Learn Linux and the command line",
      "Understand CI/CD pipelines (GitHub Actions)",
      "Learn Docker and containerisation basics",
      "Study Kubernetes fundamentals",
      "Try a cloud platform — AWS free tier",
      "Automate a real deployment workflow",
      "Apply for DevOps or cloud engineer roles"
    ]
  }
];
