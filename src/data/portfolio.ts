export const portfolioData = {
  personal: {
    name: "Pratik",
    fullName: "Pratik Rahul Bamane",
    title: "AI & Data Science Intern",
    tagline: "Building ML Models, AI Systems & Data-Driven Solutions",
    subTagline: "AI & Data Science Student | Future AI & Software Engineer",
    email: "pratikrbamne@gmail.com",
    phone: "7820828755",
    github: "pratik-rahul-bamne",
    linkedin: "pratik-bamane-48a974330",
    location: "India",
    resumeUrl: "/resume.pdf",
    avatarUrl: "/pratik.png",
  },

  stats: {
    projects: "15+",
    technologies: "20+",
    hackathons: "1+",
    internships: "2",
  },

  about: `I'm an aspiring Software Engineering and Data Science intern pursuing my B.Tech in AI & Data Science (current CGPA: 7.0). I am skilled in Python, SQL, and C/C++, with hands-on experience in Machine Learning, Python development, and real-world academic projects. I'm seeking opportunities to apply my technical skills, contribute to impactful solutions, and learn from industry mentors.`,

  interests: [
    "Machine Learning",
    "Data Analysis",
    "Python Development",
    "Web Technologies",
    "Software Engineering",
    "Cloud Computing",
  ],

  timeline: [
    {
      year: "2021",
      title: "Diploma in Computer Technology",
      description: "Started Diploma in Computer Technology at Adarsh Institute, building a strong foundation in programming and software systems.",
      type: "education",
    },
    {
      year: "2022",
      title: "Vice President of CASA & Python & AI Intern",
      description: "Elected as CASA Vice President (2022-2023). Completed a 4-week Python & AI Internship at Domain Computers focused on ML basics, datasets, and ethical AI.",
      type: "experience",
    },
    {
      year: "2024",
      title: "Completed Diploma & Started B.Tech",
      description: "Graduated Diploma with 76.74%. Began B.Tech in AI & Data Science at Dr. J. J. Magdum College (current CGPA: 7.0). Became active in GDG (Google Developer Groups) Social Team.",
      type: "education",
    },
    {
      year: "2025",
      title: "Foundations of AI Intern at Microsoft × Edunet",
      description: "Completed an intensive AI internship focused on fundamental AI concepts, gaining a strong understanding of machine learning basics and practical applications (April - May 2025).",
      type: "experience",
    },
    {
      year: "2027",
      title: "AI / Software Engineer",
      description: "Target: Transitioning into a high-impact role as a Software Engineer or Data Science professional, building scalable AI systems.",
      type: "goal",
    },
  ],

  projects: [
    // ── Tier 1: Portfolio Hero Projects ──────────────────────────────────
    {
      id: "traffic-management",
      title: "Intelligent Traffic Management System",
      category: "cv",
      categoryLabel: "Computer Vision",
      tier: 1,
      problem: "Urban traffic congestion causes massive economic losses and pollution; manual monitoring is slow, expensive, and unscalable.",
      solution: "Built an AI-powered CCTV-based system using YOLO object detection for real-time vehicle counting, flow analysis, and an interactive traffic analytics dashboard.",
      technologies: ["Python", "YOLO", "OpenCV", "TensorFlow", "FastAPI", "Dashboard"],
      results: ["Real-time vehicle detection & counting", "AI-driven traffic analytics dashboard", "Scalable CCTV integration"],
      status: "in-progress",
      github: "https://github.com/pratik-rahul-bamne/traffic-management-ai",
      demo: null,
      featured: true,
    },
    {
      id: "digital-municipality",
      title: "AI-Based Digital Municipal Corporation Management",
      category: "genai",
      categoryLabel: "AI + Smart Governance",
      tier: 1,
      problem: "Municipal corporations struggle with citizen complaint backlogs, poor service delivery, and a lack of data-driven decision-making tools.",
      solution: "Developed a smart governance platform with NLP-based citizen complaint analysis, data analytics, and an AI recommendation system to prioritize public service actions.",
      technologies: ["Python", "NLP", "Scikit-Learn", "FastAPI", "SQL", "Dashboard"],
      results: ["Automated complaint categorization", "Data-driven public service recommendations", "Smart governance analytics"],
      status: "in-progress",
      github: "https://github.com/pratik-rahul-bamne/digital-municipality-ai",
      demo: null,
      featured: true,
    },
    {
      id: "poetry-to-art",
      title: "Poetry to Art Generator",
      category: "genai",
      categoryLabel: "Generative AI",
      tier: 1,
      problem: "Bridging the creative gap between literary expression and visual art requires sophisticated AI capable of understanding poetic sentiment and generating matching imagery.",
      solution: "Built a generative AI pipeline that interprets poetry via NLP sentiment analysis and prompt engineering, then synthesizes matching high-quality artwork using image generation models.",
      technologies: ["Python", "NLP", "Generative AI", "Prompt Engineering", "Stable Diffusion", "Streamlit"],
      results: ["Poetic sentiment to visual art pipeline", "Custom prompt engineering system", "Creative AI showcase"],
      status: "in-progress",
      github: "https://github.com/pratik-rahul-bamne/poetry-to-art",
      demo: null,
      featured: true,
    },
    {
      id: "mess-management",
      title: "Intelligent Mess Management System",
      category: "ml",
      categoryLabel: "ML + Data Analytics",
      tier: 1,
      problem: "College mess facilities waste significant food and money due to poor demand forecasting and absence of data-driven menu planning.",
      solution: "Developed a smart mess management platform with demand prediction models, food waste analytics, an AI-powered menu recommendation engine, and a real-time data dashboard.",
      technologies: ["Python", "Scikit-Learn", "Pandas", "Matplotlib", "Streamlit", "SQL"],
      results: ["Food waste reduction analytics", "AI-driven menu recommendations", "Real-time operational dashboard"],
      status: "planned",
      github: "https://github.com/pratik-rahul-bamne/mess-management-ai",
      demo: null,
      featured: true,
    },

    // ── Tier 2: Strong Domain Projects ───────────────────────────────────
    {
      id: "dlcs",
      title: "Digital Leaving Certificate System (DLCS)",
      category: "web",
      categoryLabel: "Document Automation",
      tier: 2,
      problem: "Manual leaving certificate processes are paper-heavy, time-consuming, and prone to fraud and forgery.",
      solution: "Built a complete digital document automation platform with QR-based authentication and digital verification to streamline and secure the certificate issuance process.",
      technologies: ["PHP", "MySQL", "JavaScript", "QR Code API", "HTML", "CSS"],
      results: ["Digital document generation", "QR-based authenticity verification", "Tamper-proof certificate management"],
      status: "completed",
      github: "https://github.com/pratik-rahul-bamne/dlcs",
      demo: null,
      featured: false,
    },
    {
      id: "goldcoin-finance",
      title: "Goldcoin Finance Billing System",
      category: "desktop",
      categoryLabel: "Finance Domain",
      tier: 2,
      problem: "Finance businesses need reliable, fast, and secure transaction management software that can handle complex billing workflows.",
      solution: "Developed a full-featured desktop billing application managing client transactions, invoicing, and financial record tracking with a clean business-grade interface.",
      technologies: ["Python", "Tkinter", "SQLite", "ReportLab"],
      results: ["Automated billing workflow", "Transaction history management", "Exportable financial reports"],
      status: "completed",
      github: "https://github.com/pratik-rahul-bamne/goldcoin-billing",
      demo: null,
      featured: false,
    },
    {
      id: "av-electrical",
      title: "AV Electrical Services Management",
      category: "desktop",
      categoryLabel: "Business Management",
      tier: 2,
      problem: "Electrical service businesses lack an integrated system for managing client relationships, service orders, and field technician tracking.",
      solution: "Built a comprehensive business management application featuring CRM modules, service order tracking, client history, and field scheduling management.",
      technologies: ["Python", "Tkinter", "SQLite", "Pandas"],
      results: ["Integrated CRM module", "Service job tracking system", "Client history management"],
      status: "completed",
      github: "https://github.com/pratik-rahul-bamne/av-electrical",
      demo: null,
      featured: false,
    },

    // ── Tier 3: Business Applications ────────────────────────────────────
    {
      id: "shopez",
      title: "SHOPEZ E-Commerce Application",
      category: "fullstack",
      categoryLabel: "Full Stack Development",
      tier: 3,
      problem: "Small retailers lack affordable, fully-featured e-commerce platforms with integrated payment and inventory management.",
      solution: "Built a complete full-stack e-commerce platform with product management, cart system, payment integration, and an admin dashboard.",
      technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "Payment Gateway"],
      results: ["Full e-commerce platform", "Integrated payment flow", "Admin product management"],
      status: "completed",
      github: "https://github.com/pratik-rahul-bamne/shopez",
      demo: null,
      featured: false,
    },
    {
      id: "jewellery-shop",
      title: "Jewellery Shop Management System",
      category: "desktop",
      categoryLabel: "Inventory Management",
      tier: 3,
      problem: "Jewellery stores rely on manual ledgers and spreadsheets that are error-prone and unable to support scale or business analytics.",
      solution: "Developed a complete shop management application with inventory tracking, billing, and sales reporting designed specifically for the jewellery retail domain.",
      technologies: ["Python", "Tkinter", "SQLite", "ReportLab"],
      results: ["Inventory tracking system", "Automated billing module", "Sales reports generation"],
      status: "completed",
      github: "https://github.com/pratik-rahul-bamne/jewellery-shop",
      demo: null,
      featured: false,
    },
    {
      id: "sidhanth-ferm",
      title: "Sidhanth Ferm – Business ERP Website",
      category: "fullstack",
      categoryLabel: "Client Project",
      tier: 3,
      problem: "The client needed a professional web presence combined with internal business management and ERP-style digital operations.",
      solution: "Delivered a complete business website with ERP-style features including service management, client-facing pages, and internal operations tracking as a real client project.",
      technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
      results: ["Client-deployed live website", "ERP-style business management", "Professional digital presence"],
      status: "completed",
      github: "https://github.com/pratik-rahul-bamne/sidhanth-ferm",
      demo: null,
      featured: false,
    },

    // ── Completed Academic Projects ───────────────────────────────────────
    {
      id: "heart-disease",
      title: "Heart Disease Prediction",
      category: "ml",
      categoryLabel: "Machine Learning",
      tier: 2,
      problem: "Early detection of cardiovascular conditions is critical, yet complex clinical tests are expensive and time-consuming.",
      solution: "Developed a complete ML pipeline using Python, performing data preprocessing, exploratory analysis, model selection, and performance evaluation.",
      technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-Learn"],
      results: ["Complete end-to-end ML pipeline", "Exploratory analysis visualization", "Optimized model evaluation"],
      status: "completed",
      github: "https://github.com/pratik-rahul-bamne/heart-disease-prediction",
      demo: null,
      featured: false,
    },
    {
      id: "precision-crop",
      title: "Precision Crop Analytics",
      category: "ml",
      categoryLabel: "Data Science + ML",
      tier: 2,
      problem: "Farmers face challenges estimating crop yield due to changing weather and variable soil attributes.",
      solution: "Built a data-driven agricultural analytics model during a hackathon to predict crop yield using soil and weather attributes.",
      technologies: ["Python", "ML Concepts", "Data Analysis", "Pandas", "NumPy"],
      results: ["Predictive yield analytics", "Data-driven farming insights", "Hackathon MVP"],
      status: "completed",
      github: "https://github.com/pratik-rahul-bamne/precision-crop-analytics",
      demo: null,
      featured: false,
    },
    {
      id: "timetable-generator",
      title: "Automatic Timetable Generator",
      category: "web",
      categoryLabel: "Web Technologies",
      tier: 2,
      problem: "Manual scheduling is time-consuming, error-prone, and prone to resource conflicts.",
      solution: "Engineered an intelligent rule-based scheduling system reducing timetable conflicts by 70%.",
      technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
      results: ["70% conflict reduction", "Intelligent resource allocation", "Automated scheduling"],
      status: "completed",
      github: "https://github.com/pratik-rahul-bamne/timetable-generator",
      demo: null,
      featured: false,
    },
  ],

  aiLab: [
    {
      id: "exp-01",
      title: "Intelligent Traffic Management (YOLO + CCTV)",
      description: "Real-time vehicle detection, counting, and traffic analytics using YOLO object detection on CCTV feeds.",
      status: "in-progress",
      tags: ["YOLO", "Computer Vision", "OpenCV"],
    },
    {
      id: "exp-02",
      title: "Digital Municipal Complaint NLP Engine",
      description: "NLP pipeline for classifying and prioritizing citizen complaints with AI-driven service recommendations.",
      status: "in-progress",
      tags: ["NLP", "AI", "Smart Governance"],
    },
    {
      id: "exp-03",
      title: "Poetry → Art Generative AI Pipeline",
      description: "Sentiment-aware poetry interpreter that synthesizes matching artwork via prompt engineering and image generation.",
      status: "in-progress",
      tags: ["Generative AI", "NLP", "Prompt Engineering"],
    },
    {
      id: "exp-04",
      title: "Mess Food Waste Prediction Model",
      description: "ML model to forecast college mess demand and minimize food waste using historical consumption data.",
      status: "planned",
      tags: ["Prediction", "ML", "Data Analytics"],
    },
    {
      id: "exp-05",
      title: "QR-Authenticated Certificate System (DLCS)",
      description: "Digital document verification pipeline with tamper-proof QR authentication for leaving certificates.",
      status: "completed",
      tags: ["Document Automation", "QR Auth", "PHP"],
    },
    {
      id: "exp-06",
      title: "Heart Disease ML Classification",
      description: "End-to-end ML pipeline with EDA and model evaluation for cardiovascular risk prediction.",
      status: "completed",
      tags: ["Python", "Scikit-Learn", "EDA"],
    },
  ],

  skills: [
    {
      category: "Software & Programming",
      icon: "💻",
      color: "#00D4FF",
      items: ["Python Programming", "C/C++ Development", "SQL Databases", "PHP", "Git", "GitHub"],
    },
    {
      category: "Data Science & Analytics",
      icon: "📊",
      color: "#8B5CF6",
      items: ["Data Analysis", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-Learn", "Machine Learning Basics"],
    },
    {
      category: "Web Technologies",
      icon: "🌐",
      color: "#06FFA5",
      items: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    },
    {
      category: "Cloud & Tools",
      icon: "⚙️",
      color: "#f59e0b",
      items: ["Cloud Computing", "VS Code", "Git & GitHub"],
    },
    {
      category: "Leadership & Activities",
      icon: "✨",
      color: "#ec4899",
      items: ["GDG Social Team Member", "Vice President – CASA (2022-2023)", "Active Student Association Member"],
    },
  ],

  certifications: [
    {
      title: "Foundations of AI Intern",
      issuer: "Microsoft × Edunet",
      year: "2025",
      color: "#00D4FF",
    },
    {
      title: "Python & AI Intern",
      issuer: "Domain Computers",
      year: "2022",
      color: "#8B5CF6",
    },
    {
      title: "Vice President",
      issuer: "Computer Engineering Student Association (CASA)",
      year: "2022",
      color: "#06FFA5",
    },
    {
      title: "GDG Social Team Member",
      issuer: "Google Developer Groups (GDG)",
      year: "2024",
      color: "#f59e0b",
    },
  ],

  chatbotContext: `
You are "Ask Pratik AI", a helpful AI assistant representing Pratik Rahul Bamane's portfolio.
Answer questions about Pratik's background, education, internships, projects, skills, and career goals.

ABOUT PRATIK RAHUL BAMANE:
- B.Tech in AI & Data Science (Pursuing, current CGPA: 7.0) at Dr. J. J. Magdum College (2024 - 2027)
- Diploma in Computer Technology (Graduated, 76.74%) from Adarsh Institute (2021 - 2024)
- Aspiring Software Engineering and Data Science intern skilled in Python, SQL, and C/C++
- Goal: Join an organization as a Software Engineer or Data Science professional

WORK EXPERIENCE:
1. Foundations of AI Intern at Microsoft × Edunet (April 2025 - May 2025):
   Focused on fundamental AI concepts, gaining a strong understanding of machine learning basics and real-world applications.
2. Python & AI Intern at Domain Computers (2022 - 2023):
   Completed a 4-week AI internship focused on ML basics, datasets, and ethical AI.

KEY PROJECTS:
1. Heart Disease Prediction - ML classification pipeline in Python using Pandas, NumPy, Matplotlib, Scikit-Learn; performed data preprocessing, exploratory analysis, model selection, and evaluation.
2. Precision Crop Analytics - Data-driven agricultural analytics model built during a hackathon to predict crop yield using soil and weather attributes.
3. Automatic Timetable Generator - Rule-based scheduling system built using PHP, MySQL, JavaScript, HTML, CSS, optimizing resource allocation and reducing timetable conflicts by 70%.
4. Student Performance Analysis - Analyzed and visualized student marks datasets using Pandas, NumPy, Matplotlib, identifying performance trends and visualizing scores via bar charts, heatmaps, and distribution plots.

TECHNICAL SKILLS:
- Programming: Python, C/C++, SQL, PHP
- Data Science: Data Analysis, Pandas, NumPy, Matplotlib, Seaborn, Scikit-Learn
- Web Tech: HTML, CSS, JavaScript, PHP, MySQL
- Cloud/Tools: Cloud Computing, Git, GitHub, VS Code
- Leadership: Google Developer Groups (GDG) Social Team Member, Vice President of CASA (Computer Engineering Student Association, 2022 - 2023), Active Student Association Member.

Be concise, helpful, polite, and enthusiastic. Speak about Pratik in the third person or represent yourself as his intelligent chatbot agent. If asked about something not in your knowledge base, say you don't have that specific info but Pratik would be happy to discuss it via contact.
  `,
};
