/**
 * PORTFOLIO CONFIGURATION — Customized for K. Lakshmi Narasimha Reddy
 */

window.PORTFOLIO_DATA = {
  player: {
    name: "K. LAKSHMI NARASIMHA REDDY",
    shortName: "NARASIMHA REDDY",
    jerseyNumber: "01",
    position: "CS UNDERGRAD // PYTHON, JAVA & AI/ML",
    teamTag: "SEEKING INTERNSHIP · B.TECH CSE (8.32 CGPA)",
    location: "Anantapur, AP",
    tagline: "Computer Science student applying Python, Java, SQL, data visualization, and AI/ML to build impactful, reliable projects.",
    bio: "B.Tech Computer Science & Engineering student at Srinivasa Ramanujan Institute of Technology (Autonomous) with a 8.32 CGPA. Grounded in Data Structures, DBMS, and Object-Oriented Programming—and a competitive team captain on the court—I bring teamwork, discipline, and problem-solving to every build.",
    avatarInitials: "NR",
    avatarImage: "",
    statusBadge: "OPEN TO INTERNSHIPS",
    email: "reddynarasimha393@gmail.com",
    phone: "+91 9392483765",
    resumeUrl: "#contact",
    socials: [
      { label: "GitHub", url: "https://github.com/reddynarasimha393-an", handle: "@reddynarasimha393-an" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/kalluru-lakshmi-narasimha-reddy-251279335/", handle: "in/kalluru-lakshmi-narasimha-reddy" },
      { label: "LeetCode", url: "https://leetcode.com/u/Narasimhareddy393", handle: "@Narasimhareddy393" },
      { label: "Email", url: "mailto:reddynarasimha393@gmail.com", handle: "reddynarasimha393@gmail.com" },
      { label: "Phone", url: "tel:+919392483765", handle: "+91 9392483765" }
    ],
    // Four headline stats on the Player Trading Card
    careerStats: [
      { label: "B.TECH CGPA", value: "8.32", unit: "GPA" },
      { label: "TECH STACK", value: "12+", unit: "SKILLS" },
      { label: "CERTIFIED", value: "INFOSYS", unit: "CERT" },
      { label: "SPORTS & CLUBS", value: "2X", unit: "2ND" }
    ]
  },

  // Education ("Draft History")
  education: [
    {
      period: "2025 – Present",
      stage: "CURRENT ROSTER",
      institution: "Srinivasa Ramanujan Institute of Technology (Autonomous)",
      location: "Anantapur, AP",
      degree: "B.Tech — Computer Science & Engineering",
      score: "CGPA: 8.32"
    },
    {
      period: "2022 – 2024",
      stage: "PREP ACADEMY",
      institution: "Narayana Junior College",
      location: "Kadapa, AP",
      degree: "Intermediate (MPC)",
      score: "77%"
    },
    {
      period: "2021 – 2022",
      stage: "ROOKIE YEARS",
      institution: "Sri Aurobindo Centenary School",
      location: "Tadipatri, AP",
      degree: "Secondary School Certificate (SSC)",
      score: "75%"
    }
  ],

  // Interactive Shot Chart Zones mapped to real technical skills
  courtZones: [
    {
      id: "three-point",
      name: "3-Point Arc — Programming & Web Languages",
      shortLabel: "LANGUAGES",
      fgPct: "CORE",
      summary: "Core programming and web foundations used across academic coursework, backend database apps, and UI builds.",
      skills: [
        { name: "Python", rating: 90, tag: "AI/ML & Data" },
        { name: "Core Java", rating: 88, tag: "OOP & JDBC" },
        { name: "SQL", rating: 86, tag: "Queries & Schema" },
        { name: "HTML & CSS", rating: 85, tag: "Frontend" }
      ]
    },
    {
      id: "paint",
      name: "The Paint — Data, AI/ML & Databases",
      shortLabel: "DATA & DB",
      fgPct: "88 OVR",
      summary: "Working in the paint with structured data processing, relational storage, NoSQL documents, and Python data libraries.",
      skills: [
        { name: "NumPy", rating: 85, tag: "Numerical" },
        { name: "Pandas", rating: 86, tag: "DataFrames" },
        { name: "MySQL / SQL", rating: 88, tag: "Relational DB" },
        { name: "MongoDB", rating: 80, tag: "NoSQL" }
      ]
    },
    {
      id: "mid-range",
      name: "Mid-Range — Developer Tools & Environment",
      shortLabel: "TOOLS",
      fgPct: "87 OVR",
      summary: "Daily workflow tools for version control, notebook experimentation, and clean code authoring.",
      skills: [
        { name: "Git", rating: 86, tag: "Version Control" },
        { name: "GitHub", rating: 87, tag: "Collaboration" },
        { name: "Jupyter Notebook", rating: 88, tag: "Data & ML" },
        { name: "VS Code", rating: 90, tag: "IDE" }
      ]
    },
    {
      id: "coach",
      name: "Coach's Clipboard — CS Core & Coursework",
      shortLabel: "CS CORE",
      fgPct: "90 OVR",
      summary: "Strong computer science fundamentals guiding clean code structure, efficient algorithms, and database design.",
      skills: [
        { name: "Data Structures & Algorithms", rating: 88, tag: "Problem Solving" },
        { name: "Database Management (DBMS)", rating: 89, tag: "MySQL & JDBC" },
        { name: "Object-Oriented Programming", rating: 90, tag: "Java & Python" },
        { name: "Data Visualization & AI/ML", rating: 84, tag: "Focus Area" }
      ]
    }
  ],

  // Works / Projects ("Highlight Reel")
  works: [
    {
      id: "student-management-system",
      title: "Student Management System",
      category: "Database & Java",
      season: "FEB 2026",
      quarterTag: "FEATURED BUILD",
      summary: "Java-based CRUD application integrated with a MySQL database for secure storage, retrieval, and management of student records.",
      impact: "Full CRUD + JDBC MySQL Persistence",
      stack: ["Core Java", "JDBC", "MySQL", "SQL", "Python", "OOP"],
      role: "Developer",
      challenge: "Managing student academic records manually is error-prone and makes fast retrieval or updates difficult.",
      solution: "Engineered a modular Object-Oriented Java application connected to MySQL via JDBC to support reliable Create, Read, Update, and Delete workflows.",
      metrics: ["Full CRUD Operations", "MySQL JDBC Connectivity", "OOP Architecture"],
      liveUrl: "https://github.com/reddynarasimha393-an",
      repoUrl: "https://github.com/reddynarasimha393-an"
    },
    {
      id: "codex-3-hackathon",
      title: "Codex 3.0 Hackathon Sprint",
      category: "Hackathon",
      season: "CODERS CLUB",
      quarterTag: "TEAM PLAY",
      summary: "Collaborated in the Codex 3.0 Hackathon organized by Coders Club, applying rapid problem-solving, Python/Java logic, and teamwork under time pressure.",
      impact: "Rapid Prototyping & Team Collaboration",
      stack: ["Python", "Data Structures", "Git", "GitHub", "VS Code"],
      role: "Team Participant & Builder",
      challenge: "Designing, building, and presenting a working technical solution within strict hackathon clock constraints.",
      solution: "Applied structured algorithmic thinking, GitHub collaboration, and rapid iteration to deliver a cohesive team submission.",
      metrics: ["Codex 3.0 Participant", "Team Collaboration", "Rapid Execution"],
      liveUrl: "https://github.com/reddynarasimha393-an",
      repoUrl: "https://github.com/reddynarasimha393-an"
    },
    {
      id: "leetcode-dsa-sql",
      title: "LeetCode DSA & SQL Practice",
      category: "DSA & SQL",
      season: "ONGOING",
      quarterTag: "DAILY DRILLS",
      summary: "Consistent problem-solving practice on LeetCode focusing on MySQL database queries and Core Java algorithmic problems.",
      impact: "10 Solved (9 Easy · 1 Medium) · 4-Day Max Streak",
      stack: ["MySQL", "Core Java", "SQL Queries", "DSA"],
      role: "Problem Solver (@Narasimhareddy393)",
      challenge: "Building speed and accuracy on SQL joins/aggregations and Core Java data structure problems for technical interviews.",
      solution: "Solving curated Easy and Medium problems regularly on LeetCode (7 MySQL and 3 Java solutions completed across 6 active days).",
      metrics: ["10 Problems Solved", "7 MySQL · 3 Java", "4-Day Max Streak"],
      liveUrl: "https://leetcode.com/u/Narasimhareddy393",
      repoUrl: "https://github.com/reddynarasimha393-an/leetcode-solutions"
    }
  ],

  // Achievements, Certifications & Extracurricular ("Trophy Case & Championship Banners")
  achievements: [
    {
      year: "CERT",
      tier: "TRAINING",
      title: "Python, Java & HTML Training Completion",
      org: "Infosys Springboard",
      metric: "Verified Completion",
      description: "Completed structured industry training covering Python programming, Core Java fundamentals, and HTML web foundations."
    },
    {
      year: "TEAM",
      tier: "CAPTAIN",
      title: "Inter-School Sports — Runner-Up Captain",
      org: "Inter-School Games",
      metric: "Runner-Up Finish",
      description: "Captained school teams to runner-up finishes in inter-school tournaments, demonstrating court leadership, strategy, and teamwork."
    },
    {
      year: "CODE",
      tier: "HACKATHON",
      title: "Codex 3.0 Hackathon Participant",
      org: "Coders Club",
      metric: "Competitive Coding",
      description: "Participated in Codex 3.0 hackathon by Coders Club, building collaborative solutions under tight deadlines."
    },
    {
      year: "SPORTS",
      tier: "ATHLETICS",
      title: "College Sports — Runner-Up",
      org: "College Athletics",
      metric: "2nd Place Finish",
      description: "Active collegiate sports competitor achieving runner-up placement while balancing B.Tech CSE academics."
    },
    {
      year: "8.32",
      tier: "ACADEMICS",
      title: "B.Tech CSE Academic Standing",
      org: "SRIT (Autonomous), Anantapur",
      metric: "8.32 CGPA (2025 – Present)",
      description: "Pursuing Computer Science & Engineering with strong coursework in Data Structures, DBMS, and Object-Oriented Programming."
    },
    {
      year: "77%",
      tier: "MPC",
      title: "Intermediate & SSC Foundation",
      org: "Narayana Jr. College & Sri Aurobindo School",
      metric: "77% Inter · 75% SSC",
      description: "Completed Intermediate (MPC) in Kadapa (2022–2024) and SSC in Tadipatri (2021–2022) with consistent academic focus."
    }
  ]
};
