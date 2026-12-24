export type ExperienceItem = {
  id: string;
  title: string;
  role: string;
  period: string;
  shortLabel: string;
  points: string[];
  stack: string[];
};

export type ProjectItem = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
  preview?: string;
};

export const Info = {
  name: "Rajabov Tolibjon",
  job: "Building modern web experiences",
  title:
    "Hi, I'm Tolibjon Rajabov, a Junior Frontend Developer passionate about building modern web applications. I work with JavaScript, React, Next.js, TypeScript, HTML, and CSS. I'm continuously expanding my skills, exploring backend development with Node.js and Python, and developing an interest in cybersecurity. I'm also learning to use AI tools professionally to improve my development workflow and build smarter applications. Currently, I'm focused on learning, building personal projects, gaining practical experience, and becoming a better Software Developer every day.",
  email: "tolibrajabov370@gmail.com",
  avatar: "",
  experience: [
    {
      id: "soft-club",
      title: "Soft Club",
      role: "Frontend Development · React & Next.js",
      period: "Training",
      shortLabel: "SC",
      points: [
        "Frontend Development",
        "React & Next.js",
        "Учебные задания и экзаменационные проекты.",
      ],
      stack: ["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript"],
    },
    {
      id: "personal-development",
      title: "Personal Development",
      role: "Self-driven Projects & Practice",
      period: "Ongoing",
      shortLabel: "PD",
      points: [
        "Разработка собственных проектов.",
        "Работа с Git и GitHub.",
        "Изучение AI-инструментов для разработки.",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Git", "GitHub"],
    },
    {
      id: "team-projects",
      title: "Team Projects",
      role: "Collaborative Development",
      period: "Practice",
      shortLabel: "TP",
      points: [
        "Совместная разработка.",
        "Распределение задач.",
        "Работа с Git и GitHub.",
      ],
      stack: ["Git", "GitHub", "React", "Next.js"],
    },
  ] satisfies ExperienceItem[],
  stack: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "shadcn/ui",
    "MUI",
    "Zustand",
    "Jotai",
    "Redux Toolkit",
    "React Hook Form",
    "Zod",
    "TanStack Query",
    "Node.js",
    "PostgreSQL",
    "Git",
    "GitHub",
    "Vercel",
  ],
  projects: [
    {
      id: "no-doors-technology",
      name: "No Doors Technology",
      description:
        "Multi-page React web app featuring company, accessories, application, and contact pages with video and interactive carousels.",
      stack: ["React", "React Router", "Tailwind CSS", "Axios", "Motion", "Swiper"],
      github: "https://github.com/Tol1bjon/React.version2_EXAM3",
      demo: "https://reactversion2exam3.vercel.app",
    },
    {
      id: "abc-auto",
      name: "ABC Auto",
      description:
        "Multilingual automotive catalog built with React, featuring car listings, brand assets, carousels, and API-driven vehicle data.",
      stack: ["React", "React Router", "Tailwind CSS", "Axios", "i18next", "Swiper"],
      github: "https://github.com/Tol1bjon/React.version2_exam4",
      demo: "https://react-version2-exam4.vercel.app",
      preview:
        "https://raw.githubusercontent.com/Tol1bjon/React.version2_exam4/main/public/cars/toyota-camry.jpg",
    },
    {
      id: "adl",
      name: "ADL",
      description:
        "TypeScript management dashboard with contacts, debts, folders, archive, and authentication powered by Zustand and shadcn/ui.",
      stack: ["TypeScript", "React", "Tailwind CSS", "Zustand", "shadcn/ui", "Zod"],
      github: "https://github.com/Tol1bjon/React2_exam3",
      demo: "https://react2-exam3-one.vercel.app",
      preview:
        "https://raw.githubusercontent.com/Tol1bjon/React2_exam3/main/src/assets/hero.png",
    },
    {
      id: "fastcart",
      name: "FastCart",
      description:
        "E-commerce store in TypeScript with 3D product scenes, Google OAuth, account pages, Redux Toolkit state, and validated forms.",
      stack: [
        "TypeScript",
        "React",
        "Tailwind CSS",
        "Redux Toolkit",
        "React Hook Form",
        "Three.js",
      ],
      github: "https://github.com/Tol1bjon/React2_exam4",
      demo: "https://react2exam4.vercel.app",
    },
    {
      id: "metrology",
      name: "Metrology",
      description:
        "Static landing page for a metrology service portal built with semantic HTML and custom CSS.",
      stack: ["HTML", "CSS"],
      github: "https://github.com/Tol1bjon/EXAM.git-and-github",
    },
    {
      id: "toucha",
      name: "Toucha",
      description:
        "Responsive landing page for a Telegram website chat widget built with HTML and Tailwind CSS.",
      stack: ["HTML", "Tailwind CSS"],
      github: "https://github.com/Tol1bjon/EXAM2.git-and-github",
      preview:
        "https://raw.githubusercontent.com/Tol1bjon/EXAM2.git-and-github/main/src/ilustration.png",
    },
    {
      id: "catalyst-analytics",
      name: "Catalyst Analytics",
      description:
        "Predictive analytics agency landing page built with HTML and Tailwind CSS.",
      stack: ["HTML", "Tailwind CSS"],
      github: "https://github.com/Tol1bjon/EXAM3.git-and-github",
    },
    {
      id: "gmc-medical-center",
      name: "GMC — City Medical Center",
      description:
        "Medical center website featuring healthcare departments and diagnostics sections built with HTML and Tailwind CSS.",
      stack: ["HTML", "Tailwind CSS"],
      github: "https://github.com/Tol1bjon/Exam4.git-and-github",
      preview:
        "https://raw.githubusercontent.com/Tol1bjon/Exam4.git-and-github/main/src/Page1/Image.png",
    },
  ] satisfies ProjectItem[],
};
