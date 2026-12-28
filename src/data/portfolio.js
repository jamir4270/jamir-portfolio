export const profile = {
  name: 'Jamir Oasis M. Andrade',
  location: 'Ormoc City, Leyte, Philippines',
  roles: 'Full-Stack Developer / Technical Lead',
  availability: 'Open to software engineering internships and freelance work.',
  email: 'jamirandrade4270@gmail.com',
  cvUrl: '/Andrade_Resume.pdf',
  badge: 'DOST Scholar · Since 2023',
  photo: '/images/profile.jpg',
}

export const aboutLong = [
  [
    ['I am a senior Computer Science student at Visayas State University and a ', ''],
    ['DOST Undergraduate Scholar', 'b'],
    [' who builds full-stack web applications and leads the teams behind them. My work centers on a simple idea: ', ''],
    ['build systems that create lasting impact, and build teams that can sustain them.', 'i'],
  ],
  [
    ['Currently, I serve as Technical Lead for Project Florence — a student records platform for VSU’s Faculty of Nursing — and as a Backend Developer on Veris and USSC Connect, a multi-tenant platform for VSU student organizations. Previously, I interned at Alliance Software Inc. as a Technical Lead and Backend Developer, where I was recognized as a Top Performing Trainee.', ''],
  ],
  [
    ['Beyond shipping software, I serve as Public Relations Officer and former President of the Computer Science Students’ Society, mentor junior students in programming fundamentals, and train in data science and machine learning through GCI World by the Matsuo-Iwasawa Lab, University of Tokyo, with a focus on analytics and models that inform business strategy.', ''],
  ],
]

export const navItems = [
  // One item per row of the two-column layout; each anchor is the row's first section.
  ['About', '#about'],
  ['Experience', '#stack'],
  ['Work', '#projects'],
  ['Leadership', '#leadership'],
  ['Honors', '#certifications'],
  ['Contact', '#contact'],
]

export const projects = [
  {
    title: 'Oreo Finance', year: '2026',
    description: 'Full-stack personal finance tracker with multi-currency accounts, cross-currency transfers, category budgets that carry unspent or overspent balances into the next period, spending analytics, and installable PWA support.',
    role: 'FULL-STACK DEV',
    stack: 'NEXT.JS + TYPESCRIPT + SUPABASE',
    image: '/images/projects/oreo.webp',
    githubUrl: 'https://github.com/jamir4270/oreo-finance',
    demoUrl: 'https://oreo-finance.vercel.app/',
    demoLabel: 'Live Demo',
  },
  {
    title: 'Student Organization Election System', year: '2026',
    description: 'Campus voting platform covering candidate setup, voting, and live tallying, with an admin dashboard for running elections. Led end-to-end development.',
    role: 'TECHNICAL LEAD & DEV',
    stack: 'NEXT.JS + SUPABASE',
    image: '/images/projects/election-system.png',
    githubUrl: 'https://github.com/Shinkrbs/agora',
    demoUrl: 'https://www.soes-election.online/landing',
    demoLabel: 'Live Demo',
  },
  {
    title: 'Project Minerva', year: '2026',
    description: 'Library management system delivered by an intern team in under three weeks of development. Led the team, configured CI and QA testing, and built the borrowing and fines engine, role-based access, and audit trail.',
    role: 'TECHNICAL LEAD & BACKEND DEV',
    stack: 'ASP.NET CORE MVC + SQL SERVER',
    image: '/images/projects/minerva.jpg',
    githubUrl: null,
    demoUrl: null,
    demoLabel: 'Live Demo',
  },
  {
    title: 'Project Florence', year: '2026',
    description: 'In development: student records platform for VSU’s Faculty of Nursing, planned to cover events, payments, merits and demerits, service hours, and semester clearance. Designed the architecture and PostgreSQL schema and lead the project.',
    role: 'TECHNICAL LEAD',
    stack: 'NEXT.JS + TYPESCRIPT + SUPABASE',
    image: '/images/projects/florence.webp',
    githubUrl: 'https://github.com/BSN101/project-florence',
    demoUrl: 'https://project-florence-theta.vercel.app/',
    demoLabel: 'Preview',
  },
  {
    title: 'Veris & USSC Connect', year: '2026',
    description: 'Multi-tenant platform for VSU student organizations and its dedicated USSC Connect deployment — spearheaded the Veris student portal for attendance, fines, fees, and online payments, built bulk attendance recording, and contributed frontend loading states and QA.',
    role: 'BACKEND, FRONTEND & QA',
    stack: 'NEXT.JS + FIREBASE + VERCEL',
    image: '/images/projects/ussc-connect.webp',
    githubUrl: null,
    demoUrl: 'https://coral-ussc-bay.vercel.app/',
    demoLabel: 'Live Demo',
  },
  {
    title: 'VSU Nursing Conduct System', year: '2025',
    description: 'Student conduct tracker with separate dashboards for students, faculty, and administrators, a review workflow, and automatic email notifications.',
    role: 'FULL-STACK DEV',
    stack: 'NEXT.JS + TYPESCRIPT + SUPABASE',
    image: '/images/projects/nursing-conduct.png',
    githubUrl: 'https://github.com/CSci-153-Web-Systems-and-Technologies/batch-2025-vsu-ncs-web',
    demoUrl: 'https://vsu-ncs-real.vercel.app/',
    demoLabel: 'Live Demo',
  },
  {
    title: 'AUJ Store Management System', year: '2025',
    description: 'Point-of-sale and inventory web app with low-stock alerts and a daily sales and profit dashboard.',
    role: 'LEAD DEV',
    stack: 'NEXT.JS + TYPESCRIPT + SUPABASE',
    image: '/images/projects/auj-store.png',
    githubUrl: 'https://github.com/jamir4270/auj-store',
    demoUrl: 'https://auj-store.vercel.app/',
    demoLabel: 'Live Demo',
  },
  {
    title: 'RoboArm Controller', year: '2025',
    description: 'Mobile app that controls a 4-axis robotic arm over Bluetooth with on-screen joysticks; published on Uptodown with 120+ downloads.',
    role: 'MOBILE DEV',
    stack: 'FLUTTER + ARDUINO',
    image: '/images/projects/roboarm.webp',
    githubUrl: 'https://github.com/jamir4270/roboarm_controller_app',
    demoUrl: 'https://roboarm-controller.en.uptodown.com/android',
    demoLabel: 'Uptodown',
  },
  {
    title: 'Hippocrates’ Tool', year: '2025',
    description: 'Rule-based respiratory symptom checker that screens for allergies and health risks. Educational use only.',
    role: 'FRONTEND DEV',
    stack: 'REACT + TAILWIND',
    image: '/images/projects/hippocrates-tool.png',
    githubUrl: 'https://github.com/jamir4270/hippocrates-tool-2',
    demoUrl: 'https://hippocratestool.vercel.app/',
    demoLabel: 'Live Demo',
  },
  {
    title: 'GWACalc', year: '2025',
    description: 'Offline mobile app that calculates and stores a student’s General Weighted Average.',
    role: 'MOBILE DEV',
    stack: 'FLUTTER',
    image: '/images/projects/gwacalc.jpg',
    githubUrl: 'https://github.com/jamir4270/grade_calculator_app',
    demoUrl: 'https://drive.google.com/drive/u/1/folders/1NX3kSLhHYm9qzO72HOpNAWMdi6gm6j_l',
    demoLabel: 'APK',
  },
]

export const skills = {
  Languages: ['TypeScript', 'JavaScript', 'Python', 'C#', 'C/C++', 'Java', 'Dart', 'SQL', 'R'],
  Frameworks: ['Next.js', 'React', 'Express', 'ASP.NET Core MVC', 'Flutter', 'Tailwind CSS'],
  'Databases & Tools': ['PostgreSQL', 'Supabase', 'Firebase', 'MySQL', 'SQL Server', 'Git', 'Jupyter', 'RStudio'],
}

export const education = {
  school: 'Visayas State University',
  degree: 'BS Computer Science',
  period: '2023 — Present',
  location: 'Baybay City, Leyte',
  headline: 'DOST Scholar',
  subline: 'Since 2023 · Expected graduation 2027',
  highlights: [
    'GCI World Cohort · Matsuo-Iwasawa Lab, UTokyo',
    'College Honors 2023–2024',
    'Former CS Students’ Society President',
  ],
}

export const experience = [
  {
    role: 'Technical Lead',
    org: 'Project Florence — VSU Faculty of Nursing',
    year: 'Sep 2026–Present',
  },
  {
    role: 'Backend Developer',
    org: 'Veris & USSC Connect',
    year: 'Aug 2026–Present',
  },
  {
    role: 'Public Relations Officer',
    org: 'Computer Science Students’ Society, VSU',
    year: 'Aug 2026–Present',
  },
  {
    role: 'Technical Lead · Backend Developer Intern',
    org: 'Alliance Software Inc. — Top Performing Trainee',
    year: 'Jun–Jul 2026',
  },
  {
    role: 'Frontend Developer & QA Tester',
    org: 'USSC Connect',
    year: 'Jan–Apr 2026',
  },
  {
    role: 'President',
    org: 'Computer Science Students’ Society, VSU',
    year: '2025–2026',
  },
  {
    role: 'CS3 Mentor',
    org: 'Computer Science Students’ Society, VSU',
    year: '2024–Present',
  },
]

export const thesis = {
  title: 'Fine-Tuning a Multilingual Embedding Model for Cebuano Passage Retrieval on Formal and Code-Switched Queries',
  description:
    'Adapting a multilingual embedding model for Cebuano passage retrieval, targeting both formal Cebuano and code-switched queries to improve information retrieval in low-resource Philippine language settings.',
  status: 'In Progress',
}

export const leadership = [
  {
    role: 'Public Relations Officer', org: 'Computer Science Students’ Society (CS3)', year: 'Aug 2026–Present',
    points: ['External partnerships', 'Council communications', 'Student announcements'],
  },
  {
    role: 'President', org: 'Computer Science Students’ Society (CS3)', year: '2025–2026',
    points: ['CS Week & 2025 Acquaintance Party', 'Officer delegation', 'Mentorship initiatives'],
  },
  {
    role: 'Mentor', org: 'Computer Science Students’ Society (CS3)', year: '2024–Present',
    points: ['Programming fundamentals', 'Object-Oriented Programming', 'One-on-one tutoring', 'Hands-on coding sessions'],
  },
  {
    role: 'Committee on Education Head', org: 'Computer Science Students’ Society (CS3)', year: '2025',
    points: ['Academic study groups', 'Student/faculty academic liaison'],
  },
]

export const recommendations = [
  {
    quote:
      'Jamir is a great and dedicated student. He was one of the first people I had the opportunity to mentor in our dorm, and he was always one of the quickest to answer my questions and complete the tasks I provided. Jamir also participates in competitive programming and hackathons. One thing that separates Jamir from his batchmates is his ability to communicate well; the way he articulates his ideas is truly commendable and amazing. Every time we engage in discourse, he can easily match my ability to speak and think, and that is something I highly commend about him. Furthermore, he is the President of our organization in the department, and I have been amazed by his management skills as he was able to successfully lead projects and programs. Jamir is undoubtedly one of the best in his batch. He has an innovative mindset and is highly eloquent. I am proud of what he has become and confident that he will be a great professional in the future',
    name: 'John Rhuel Laurente',
    title: 'Java Cloud Engineer at Rocket Partners',
    initials: 'JRL',
    image: '/images/gallery/mentor.webp',
    linkedin: 'https://www.linkedin.com/in/jrlaurente/',
  },
]

export const certifications = [
  { title: 'Cybersecurity', org: 'Asian Development Bank Institute · Oct 2026', href: null },
  { title: 'Introduction to Data Science', org: 'Cisco Networking Academy · Sep 2025', href: 'https://www.credly.com/badges/7b05682c-0d96-4ea5-bc12-d4d6272f45e7' },
  { title: 'Data Literacy', org: 'DataCamp · Dec 2025', href: 'https://www.datacamp.com/skill-verification/DL0038401423097' },
]

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jamir4270/' },
  { label: 'GitHub', href: 'https://github.com/jamir4270' },
  { label: 'Email', href: 'mailto:jamirandrade4270@gmail.com' },
]

export const achievements = [
  { title: 'Top 10 of 200 university teams — TrendAI UCTF', year: '2025' },
  { title: 'Top 9 — Philippine Startup Challenge X, Eastern Visayas (DICT)', year: '2025' },
  { title: 'Finalist — ByteForward Hackathon, Visayas Leg', year: '2025' },
  { title: 'Champion — CS Week Hackathon', year: '2025' },
  { title: 'Champion — CS Week Quiz Bee', year: '2025' },
  { title: 'College Honors — Visayas State University', year: '2023–2024' },
  { title: 'DOST Undergraduate Scholarship', year: '2023' },
]

export const gallery = [
  { title: 'Alliance Summer Bridge', hint: 'Top Performing Trainee — Tech Lead & Backend', image: '/images/gallery/alliance.jpg' },
  { title: 'ByteForward Visayas Leg', hint: 'Finalist — Converge SME', image: '/images/gallery/converge-sme.jpg' },
  { title: 'Philippine Startup Challenge X', hint: 'Top 9 — Eastern Visayas (DICT)', image: '/images/gallery/dictx.jpg' },
  { title: 'TrendAI UCTF', hint: 'Top 10 of 200 teams', image: '/images/gallery/trendUCTF.jpg' },
  { title: 'Veris Team', hint: 'Backend Developer — Active', image: '/images/gallery/veris.jpg' },
]
