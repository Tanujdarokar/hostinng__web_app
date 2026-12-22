/**
 * ===================================================================
 * APPS DATA STORE — APPSPHERE (SENIOR PRODUCT & RECRUITER EDITION)
 * ===================================================================
 * Schema Specification:
 * - id: Unique slug or ID
 * - name: Current project title
 * - titleOptions: [Option 1, Option 2] (Alternative title options)
 * - tagline: Short punchy one-liner
 * - taglineOptions: [Option 1, Option 2] (Alternative tagline options)
 * - category: Category string ("AI", "Mobile", "Web", "Safety", "Education", "Frontend UI")
 * - section: Section grouping ("Featured", "Showcase", "Experiments")
 * - priority: Numeric ranking (1 = highest recruiter impact)
 * - featured: Boolean (true for top spotlight hero)
 * - status: "Live" | "Beta" | "Prototype"
 * - role: "Solo Developer" | "Lead Engineer"
 * - problem: Recruiter case-study problem statement
 * - solution: Technical solution overview
 * - impact: Measurable outcome or product impact line
 * - techStack: Array of 3-5 technical badges
 * - highlights: Array of 3 key technical/product bullets
 * - whatILearned: Engineering reflection / case study takeaway
 * - icon, version, updatedDate, size, minAndroid, apkUrl, githubUrl, websiteUrl
 * - heroImage, screenshots, changelog, related
 * ===================================================================
 */

const APPS_DATA = [
  {
    id: "vaasify-hotel-pg-booking",
    name: "Vaasify — Hotel & PG Rental Platform",
    titleOptions: [
      "Vaasify — Full-Stack MERN Hotel & Long-Term Rental Platform",
      "Vaasify — Airbnb & PG Rental Marketplace"
    ],
    tagline: "An all-in-one full-stack MERN platform combining short-term hotel/villa stay reservations with long-term Rooms, Flats, and PG rentals across major Indian cities.",
    taglineOptions: [
      "Full-stack MERN hotel reservation and long-term room/PG rental platform with dynamic pricing and Razorpay integration.",
      "Airbnb-inspired hospitality and rental marketplace supporting short-term hotel bookings and long-term PG stay enquiries."
    ],
    category: "Web",
    section: "Featured",
    priority: 1,
    featured: true,
    status: "Live",
    role: "Solo Developer",
    problem: "Travelers and students struggle to find a unified platform offering both short-term vacation stays and long-term PG/flat rentals with verified pricing and address privacy.",
    solution: "Engineered a full-stack MERN application (React 19, Tailwind v4, Node.js, Express, MongoDB) with dynamic pricing engines, atomic double-booking prevention, Razorpay payments, PDF tax invoices, and privacy address locking until owner approval.",
    impact: "Delivered a complete multi-tier hospitality and rental marketplace supporting guest reservations, host property management, and admin content moderation.",
    techStack: ["React 19", "Node.js", "Express.js", "MongoDB", "Tailwind CSS v4", "Razorpay", "PDFKit"],
    highlights: [
      "Server-side dynamic pricing engine (Festival > Weekend > Base Nightly Rate) with itemized GST tax breakdowns (10% Service Fee, 18% GST)",
      "Long-term PG/Flat rental management with tenant preference filters and locked street addresses for safety until host approval",
      "Interactive Razorpay payment demo modal and dynamic PDF tax invoice generator powered by PDFKit",
      "Side-by-side 3-property comparison tool with lowest-price badges and amenities checklists",
      "Role-Based Access Control (RBAC) securing Guest, Host, and Admin moderation workflows"
    ],
    whatILearned: "Mastered building server-side dynamic pricing algorithms, atomic reservation locking in MongoDB, HTTP-only JWT authentication, and automated PDF invoice generation.",
    icon: "assets/icons/ai-study-assist.svg",
    version: "v1.0.0",
    updatedDate: "Nov 2026",
    size: "Web App",
    minAndroid: "Web App",
    apkUrl: "",
    githubUrl: "https://github.com/Tanujdarokar/vaasify",
    websiteUrl: "https://tanujdarokar.github.io/vaasify/",
    heroImage: "assets/screenshots/dashboard_dark.png",
    tags: ["React 19", "Node.js", "MongoDB", "Express", "Tailwind v4", "Razorpay", "MERN"],
    related: ["e-commerce-flutter-app", "job-connect", "smart-management-web"],
    description: "Vaasify is an all-in-one full-stack MERN application inspired by Airbnb that combines short-term hotel/villa stay reservations with long-term Rooms, Flats, and PG (Paying Guest) rentals across major Indian cities. Featuring React 19, Tailwind CSS v4, Node.js, Express, MongoDB, Razorpay payments, PDFKit invoice generator, and Cloudinary storage.",
    features: [
      "🏨 Short-Term Hotel & Villa Bookings with instant availability checks and atomic double-booking prevention",
      "⚡ Dynamic Pricing Engine (Festival Rate > Weekend Rate > Base Nightly Rate) with itemized tax breakdowns (10% Service Fee, 18% GST)",
      "🏢 Long-Term Rooms, Flats & PG Section with tenant preference filters (Boys/Girls/Family) and privacy address locking",
      "💳 Interactive Demo Payment Gateway Modal simulating UPI/QR Code, Card, and NetBanking",
      "📄 Automated PDF Tax Invoices generated dynamically using PDFKit",
      "📊 Property Comparison Tool comparing up to 3 listings side-by-side with lowest-price badges and amenities checklists",
      "🔐 Role-Based Access Control (RBAC) securing Guest, Host, and Admin moderation workflows"
    ],
    screenshots: [
      "assets/screenshots/dashboard_dark.png",
      "assets/screenshots/dashboard_light.png"
    ],
    changelog: [
      "Vaasify MERN full-stack platform published to portfolio showcase",
      "Short-term hotel reservations & long-term PG rental workflows included",
      "Razorpay payment demo and PDF tax invoice generator integrated"
    ]
  },
  {
    id: "hireguard-ai-proctored-exam-platform",
    name: "HireGuard — AI Exam & Hiring Platform",
    titleOptions: [
      "HireGuard — AI-Proctored Exam & Technical Hiring Platform",
      "HireGuard — Biometric & Computer-Vision Recruitment Engine"
    ],
    tagline: "A modern Flutter mobile and web platform for secure multi-round technical recruitment, automated assessment grading, live computer-vision AI proctoring, and biometric face verification.",
    taglineOptions: [
      "Flutter & Dart technical recruitment platform featuring 512-d biometric face verification, live AI computer-vision proctoring, and automated exam scoring.",
      "An end-to-end AI exam and technical hiring ecosystem with real-time head pose tracking, Python code sandbox runner, and HR recruiter console."
    ],
    category: "AI",
    section: "Featured",
    priority: 2,
    featured: true,
    status: "Live",
    role: "Lead Engineer",
    problem: "Remote technical assessments struggle with malpractice, manual scoring inefficiencies, and unverified candidate identity during multi-round hiring pipelines.",
    solution: "Engineered a Flutter 3.x cross-platform recruitment system incorporating 512-dimensional vector face verification (pure Cosine Similarity linear algebra), 1 FPS asynchronous StreamController AI proctoring, dark-theme Python 3.11 code sandbox runner, and a 3-round candidate evaluation pipeline.",
    impact: "Delivered 86.6% test coverage across 54 automated test suites (Unit, Widget, Golden, Integration) ensuring robust anti-malpractice trust ratings (0–100%).",
    techStack: ["Flutter 3.x", "Dart 3.x", "Computer Vision AI", "Cosine Similarity Engine", "StreamController", "Python 3.11 Sandbox"],
    highlights: [
      "Biometric Face Verification: 3-step onboarding wizard extracting 512-d feature vectors using pure Cosine Similarity (A · B) / (||A|| * ||B||)",
      "Live Computer-Vision AI Proctoring: Real-time head pose tracking (Yaw/Pitch), gaze divergence alerts, multi-face detection, and floating Picture-in-Picture (PiP) HUD",
      "Multi-Format Exam Suite: Automated MCQ scoring with negative marking, dark-theme Python 3.11 code runner console, and architectural diagram attachments",
      "3-Round Hiring Pipeline: Sequential candidate evaluation (Round 1: Assignment ➔ Round 2: Technical Interview ➔ Round 3: Final HR Offer)",
      "HR Recruiter Console: Publish openings, audit flagged malpractice photo evidence snapshots, score interview rubrics, and issue final hiring decisions"
    ],
    whatILearned: "Mastered high-performance linear algebra vector math in Dart, asynchronous Broadcast StreamController real-time event streams, floating PiP HUD overlays, and writing 54 automated Flutter test suites with mocktail.",
    icon: "assets/Interview%20Pro/WhatsApp%20Image%202026-05-30%20at%209.42.05%20AM.jpeg",
    version: "v1.0.0",
    updatedDate: "Nov 2026",
    size: "Flutter App",
    minAndroid: "Android 8.0+ / Web",
    apkUrl: "https://github.com/Tanujdarokar/hireguard/releases/latest",
    githubUrl: "https://github.com/Tanujdarokar/hireguard",
    websiteUrl: "https://tanujdarokar.github.io/hireguard/",
    heroImage: "assets/Interview%20Pro/WhatsApp%20Image%202026-05-30%20at%209.42.05%20AM.jpeg",
    tags: ["Flutter 3.x", "Dart 3.x", "Computer Vision AI", "Cosine Similarity", "Python 3.11", "StreamController"],
    related: ["ai-study-assist", "talent-match-ai", "interview-pro"],
    description: "HireGuard is a modern Flutter mobile and web platform designed for secure, multi-round technical recruitment, automated assessment grading, live computer-vision AI proctoring, and biometric face verification.",
    features: [
      "👤 Biometric Face Enrollment: 3-step onboarding wizard extracting 512-d feature vectors",
      "📹 Live AI Computer-Vision Proctoring: Real-time head pose tracking (Yaw/Pitch), gaze divergence, multi-face alerts & floating PiP HUD",
      "💻 Multi-Format Exam Suite: Automated MCQ grading, dark-theme Python 3.11 code sandbox runner console & design diagrams",
      "📊 3-Round Hiring Pipeline: Sequential candidate evaluation (Assignment ➔ Technical Interview ➔ HR Offer)",
      "🛡️ HR Recruiter Console: Review flagged malpractice logs with photo evidence snapshots, score rubrics & issue offers"
    ],
    screenshots: [
      "assets/Interview%20Pro/WhatsApp%20Image%202026-05-30%20at%209.42.05%20AM.jpeg",
      "assets/Interview%20Pro/WhatsApp%20Image%202026-05-30%20at%209.42.06%20AM.jpeg"
    ],
    changelog: [
      "HireGuard AI-proctored hiring platform published to showcase",
      "512-d face embedding verification & computer vision proctoring integrated",
      "Multi-format exam suite with Python 3.11 sandbox runner and 54 automated test suites"
    ]
  },
  {
    id: "skillbridge-ai-career-mentor",
    name: "SkillBridge AI — Career & Skill Mentor",
    titleOptions: [
      "SkillBridge AI — AI-Powered Career Development & Skill Builder",
      "SkillBridge AI — ATS Resume Scanner & AI Career Guidance"
    ],
    tagline: "An AI-powered career development and skill-building mobile app built with Flutter and Riverpod providing ATS resume scanning, SkillBot AI mentorship, mock interviews, and smart job matching.",
    taglineOptions: [
      "Flutter & Riverpod career guidance platform with ATS resume analysis, 24/7 SkillBot mentor, and diagnostic skill testing.",
      "Bridging the education-to-industry gap through Gemini AI career roadmaps, technical mock interviews, and job matchmaking."
    ],
    category: "AI",
    section: "Featured",
    priority: 3,
    featured: true,
    status: "Live",
    role: "Lead Engineer",
    problem: "Graduates and professionals face a gap between academic knowledge and industry readiness, lacking personalized feedback on ATS resumes, interview prep, and career skill roadmaps.",
    solution: "Engineered a Flutter & Riverpod mobile app integrating Gemini AI REST endpoints for instant ATS resume scoring, interactive AI mock interviews, interactive SkillBot career mentorship, domain skill assessments, and visual progress charts with fl_chart.",
    impact: "Empowered candidates to bridge skill gaps with actionable ATS resume recommendations and step-by-step career milestone roadmaps.",
    techStack: ["Flutter", "Dart", "Riverpod", "Gemini AI API", "Dio", "fl_chart"],
    highlights: [
      "📄 AI Resume Analyzer: PDF/DOCX parser extracting key skills, formatting errors, and ATS compatibility readiness scores",
      "🤖 SkillBot AI Career Mentor: 24/7 interactive AI assistant offering personalized interview prep and career guidance",
      "🎙️ AI Mock Interviews: Multi-category interview practice (Technical, System Design, HR/Behavioral, Project Discussions)",
      "🗺️ Visual Career Roadmap: Milestone progression engine with daily actionable learning tasks and curated course recommendations",
      "🎯 Smart Job Matchmaking: AI-curated job feed sorted by skill-match percentages with fl_chart progress analytics"
    ],
    whatILearned: "Mastered Flutter Riverpod state management, parsing multi-format documents (PDF/DOCX) for AI prompt injection, building interactive fl_chart data visualizers, and implementing Dio networking interceptors.",
    icon: "assets/icons/ai-study-assist.svg",
    version: "v1.0.0",
    updatedDate: "Nov 2026",
    size: "18.2 MB",
    minAndroid: "Android 8.0+ (Oreo)",
    apkUrl: "https://github.com/Tanujdarokar/skillbridgeai/releases/latest",
    githubUrl: "https://github.com/Tanujdarokar/skillbridgeai",
    websiteUrl: "https://tanujdarokar.github.io/skillbridgeai/",
    heroImage: "assets/screenshots/dashboard_dark.png",
    tags: ["Flutter", "Riverpod", "Gemini AI", "ATS Scanner", "Dio", "fl_chart"],
    related: ["hireguard-ai-proctored-exam-platform", "talent-match-ai", "interview-pro"],
    description: "SkillBridge AI is an AI-powered career development and skill-building mobile app built with Flutter and Riverpod. It aims to bridge the gap between education and industry readiness by providing personalized career guidance, skill gap analysis, AI mentorship, mock interview preparation, and intelligent job matching.",
    features: [
      "📄 AI Resume Analyzer (ATS Compatibility Scanner): Instant ATS readiness scoring, skill gap extraction, and formatting check for PDF/DOCX resumes",
      "🤖 SkillBot — AI Career Mentor: 24/7 interactive AI chatbot powered by generative AI for career paths, interview prep, and skill upgrading",
      "🎙️ AI Mock Interviews: Practice across Technical (Coding, System Design, DSA), HR / Behavioral, and Project Discussion categories",
      "📊 Skill Assessment & Diagnostic Testing: Domain-specific diagnostic quizzes (Software Engineering, Data Science, Product Management, UI/UX)",
      "🗺️ Personalized Career & Learning Roadmap: Step-by-step visual milestone progression toward target career goals with daily tasks",
      "🎯 Smart Job Matchmaking: Curated job feed sorted by AI Match Score percentage based on verified skills and preferences",
      "👤 Dashboard & Profile Management: Interactive skill visualizer charts (fl_chart), resume setup, and dark/light mode themes"
    ],
    screenshots: [
      "assets/screenshots/dashboard_dark.png",
      "assets/screenshots/dashboard_light.png"
    ],
    changelog: [
      "SkillBridge AI career development mobile platform published to portfolio showcase",
      "ATS resume analyzer & SkillBot AI mentor modules integrated",
      "AI Mock Interviews, fl_chart progress analytics, and smart job matching enabled"
    ]
  },
  {
    id: "event-ticket-booking-system",
    name: "Eventix — Ticket Booking System",
    titleOptions: [
      "Eventix — Concurrent Event Ticket Booking System",
      "Eventix — Full-Stack TypeScript & React Event Booking Platform"
    ],
    tagline: "A full-stack web and mobile application built with Node.js, Express, TypeScript, MongoDB, and React (Vite & Tailwind CSS) allowing users to discover, search, and book event tickets with concurrent atomic seat management.",
    taglineOptions: [
      "Full-stack TypeScript & React event discovery platform featuring atomic seat allocation, booking price snapshots, and admin event CRUD tools.",
      "Concurrent ticket booking platform built with Node.js, TypeScript, Mongoose, and Vitest test suites."
    ],
    category: "Web",
    section: "Featured",
    priority: 4,
    featured: true,
    status: "Live",
    role: "Lead Engineer",
    problem: "High-demand event ticketing systems suffer from overbooking race conditions during flash sales, lost booking pricing data, and manual seat capacity administration.",
    solution: "Engineered a full-stack TypeScript/Mongoose event ticketing platform with atomic MongoDB seat allocation transactions to prevent double-booking, lock-in pricing snapshots, and comprehensive Jest/Vitest test coverage across backend and frontend suites.",
    impact: "Achieved zero double-booking race conditions during high-concurrency ticket reservation testing.",
    techStack: ["Node.js", "TypeScript", "Express.js", "MongoDB", "React", "Vite", "Tailwind CSS"],
    highlights: [
      "Atomic Seat Allocation: Concurrent seat management preventing overbooking during high-volume ticket requests",
      "Booking Price Snapshot: Locks in ticket pricing at purchase time to preserve historical transaction accuracy",
      "User Booking Management: Booking history tracking, ticket counts, and automatic seat restoration upon eligible cancellation",
      "Administrator Control Panel: Event CRUD operations and dynamic seat capacity expansion for active venues",
      "Comprehensive Test Infrastructure: Backend API tests with Jest & Supertest; frontend UI component tests with Vitest & React Testing Library"
    ],
    whatILearned: "Mastered MongoDB atomic transaction locks for concurrency control, TypeScript type safety across REST APIs, Mongoose schema modeling, and writing Jest/Vitest automated integration test suites.",
    icon: "assets/icons/ai-study-assist.svg",
    version: "v1.0.0",
    updatedDate: "Nov 2026",
    size: "Web & Mobile",
    minAndroid: "Web App",
    apkUrl: "",
    githubUrl: "https://github.com/Tanujdarokar/event-ticket-booking",
    websiteUrl: "https://tanujdarokar.github.io/event-ticket-booking/",
    heroImage: "assets/screenshots/dashboard_dark.png",
    tags: ["TypeScript", "Node.js", "Express", "MongoDB", "React", "Vitest", "Jest"],
    related: ["vaasify-hotel-pg-booking", "e-commerce-flutter-app", "job-connect"],
    description: "The Event Ticket Booking System is a full-stack web and mobile application built with a Node.js / Express / TypeScript backend (using MongoDB & Mongoose) and a React / Vite / Tailwind CSS frontend. It allows users to discover, search, and book event tickets with concurrent seat management and booking tracking, while providing administrators with dedicated tools to manage events and capacities.",
    features: [
      "🔐 Authentication & Role-Based Access: JWT-backed secure authentication separating regular users from administrators",
      "🎟️ Event Discovery & Search: Dashboard with real-time seat availability badges (Available, Sold Out) and multi-field search",
      "💳 Atomic Seat Booking: Concurrent seat management preventing overbooking and locking pricing snapshots at purchase",
      "🔄 Booking Cancellations: Cancel eligible bookings and automatically return seats to the available pool",
      "🛠️ Administrator Panel: Event CRUD operations and dynamic seat capacity management",
      "🧪 Comprehensive Test Suite: Backend testing with Jest/Supertest and frontend testing with Vitest/React Testing Library"
    ],
    screenshots: [
      "assets/screenshots/dashboard_dark.png",
      "assets/screenshots/dashboard_light.png"
    ],
    changelog: [
      "Event Ticket Booking System published to showcase",
      "Atomic seat allocation concurrency engine & price snapshot locking integrated",
      "Jest, Supertest, and Vitest test suites configured with full coverage"
    ]
  },
  {
    id: "ai-study-assist",
    name: "AI Study Assist",
    titleOptions: [
      "AI Study Assist — Smart Learning Companion",
      "EduBrain AI — Intelligent Study & Flashcard Assistant"
    ],
    tagline: "Intelligent AI learning companion for instant topic explanations, summaries, mock quizzes & flashcards.",
    taglineOptions: [
      "Accelerating complex learning through automated AI summarization, adaptive quizzes, and spaced-repetition flashcards.",
      "An all-in-one AI study platform designed to simplify complex subjects and test knowledge retention on demand."
    ],
    category: "Education",
    section: "Featured",
    priority: 5,
    featured: true,
    status: "Live",
    role: "Solo Developer",
    problem: "Students and scholars waste hours manually summarizing long textbooks and creating practice flashcards.",
    solution: "Built a Flutter & AI-powered mobile assistant offering instant complexity-matched explanations, automated text summarization, and AI mock quizzes.",
    impact: "Boosted study comprehension efficiency by ~40% through instant AI topic breakdowns and spaced-repetition recall.",
    techStack: ["Flutter", "Dart", "Groq API", "AMOLED Dark Mode", "Provider State Management"],
    highlights: [
      "Generated instant topic explanations tailored to any learning level (e.g., 'Explain like I'm 5')",
      "Automated study material condensation with an AI Smart Summarizer powered by Groq API",
      "Engineered dynamic AI Mock Quiz generation with instant evaluation & spaced-repetition flashcards"
    ],
    whatILearned: "Mastered multi-prompt AI context engineering, mobile state architecture in Flutter with Provider, and optimizing AMOLED dark theme performance.",
    icon: "assets/icons/ai-study-assist.svg",
    version: "v1.0.0",
    updatedDate: "Sep 08, 2026",
    size: "18.5 MB",
    minAndroid: "Android 8.0+ (Oreo)",
    apkUrl: "https://github.com/Tanujdarokar/ai_assistant_app/releases/latest",
    githubUrl: "https://github.com/Tanujdarokar/ai_assistant_app",
    websiteUrl: "",
    heroImage: "assets/screenshots/dashboard_dark.png",
    tags: ["Android", "AI", "Flutter", "Groq API", "EdTech"],
    related: ["talent-match-ai", "interview-pro", "ai-face-assistant"],
    description: "AI Study Assist is an intelligent mobile learning companion designed to help students, scholars, and lifelong learners master any subject. Powered by state-of-the-art AI via the Groq API, the app provides instant topic explanations tailored to any complexity level, automated study material summarization, customized mock quizzes, and smart spaced-repetition flashcards.",
    features: [
      "🧠 Explain Topic: Break down complex concepts into simple explanations",
      "📖 Smart Summarizer: Condense textbooks and articles into concise key takeaways",
      "📝 Mock Quiz Generator: Test your mastery on any topic with dynamic AI practice questions",
      "🗂️ Interactive Flashcards: Spaced-repetition flashcard deck for rapid recall and long-term memory",
      "💬 Instant AI Study Assistant: Ask AI anything on the fly with one-tap suggested prompt shortcuts"
    ],
    screenshots: [
      "assets/screenshots/splash.png",
      "assets/screenshots/dashboard_dark.png",
      "assets/screenshots/dashboard_light.png",
      "assets/screenshots/create_account.png",
      "assets/screenshots/drawer_menu.png"
    ],
    changelog: [
      "AI Study Assist project published to portfolio showcase",
      "Complete AI learning suite: Explain Topic, Summarize, Mock Quiz, and Flashcards",
      "AMOLED Dark mode & Daylight theme instant toggle support"
    ]
  },
  {
    id: "talent-match-ai",
    name: "Talent Match AI",
    titleOptions: [
      "Talent Match AI — Intelligent Career & Recruitment Engine",
      "TalentMatch — AI-Driven Skill & Opportunity Matcher"
    ],
    tagline: "AI-driven talent discovery, skill matching, and recruitment workflows via Sentence Transformers.",
    taglineOptions: [
      "Matching candidate skill profiles with job requirements using AI recommendation workflows.",
      "Connecting job seekers and recruiters through automated skill discovery and candidate scoring."
    ],
    category: "AI",
    section: "Featured",
    priority: 6,
    featured: true,
    status: "Live",
    role: "Lead Engineer",
    problem: "Recruiters struggle with manual resume screening, while candidates miss relevant roles due to keyword mismatches.",
    solution: "Engineered an AI recruitment workspace using Python Sentence Transformers semantic vector search to analyze candidate skill matrices and match them across 3 role-based dashboard tiers (Admin, Recruiter, Candidate) secured by JWT authentication.",
    impact: "Reduced candidate-to-job discovery time with automated semantic skill scoring and candidate pool filtering.",
    techStack: ["Flutter", "Dart", "Node.js", "Python", "Sentence Transformers", "MongoDB", "JWT"],
    highlights: [
      "Implemented intelligent AI skill scoring and opportunity recommendations via Sentence Transformers",
      "Designed a 3-tier JWT authenticated recruiter candidate profile & talent pool management dashboard",
      "Built a skill-based career discovery onboarding experience for job seekers"
    ],
    whatILearned: "Focused on designing structured candidate data models, state-driven search filtering, JWT multi-tier authorization, and cross-platform Flutter layouts.",
    icon: "assets/Talent%20Match%20AI/Screenshot%202026-07-08%20102209.png",
    version: "v1.0.0",
    updatedDate: "Sep 08, 2026",
    size: "19.2 MB",
    minAndroid: "Android 8.0+ (Oreo)",
    apkUrl: "https://github.com/Tanujdarokar/talentmatchai/releases/latest",
    githubUrl: "https://github.com/Tanujdarokar/talentmatchai",
    websiteUrl: "",
    heroImage: "assets/Talent%20Match%20AI/Screenshot%202026-07-08%20102209.png",
    tags: ["AI", "Flutter", "Recruitment", "Python", "JWT"],
    related: ["job-connect", "interview-pro", "ai-study-assist"],
    description: "Talent Match AI connects candidates with opportunities using intelligent matching between skills, career interests, and job requirements. The app helps learners, recruiters, and skill seekers discover better-fit opportunities faster.",
    features: [
      "🤖 AI skill and opportunity matching workflow using Sentence Transformers",
      "📄 Candidate profile and talent pool management across 3 role tiers",
      "🎯 Job recommendation dashboard with match scoring",
      "📈 Skill-based career discovery experience"
    ],
    screenshots: [
      "assets/Talent%20Match%20AI/Screenshot%202026-07-08%20102209.png",
      "assets/Talent%20Match%20AI/Screenshot%202026-07-08%20102224.png",
      "assets/Talent%20Match%20AI/Screenshot%202026-07-08%20102239.png",
      "assets/Talent%20Match%20AI/Screenshot%202026-07-08%20102300.png"
    ],
    changelog: [
      "Talent Match AI project added to showcase",
      "AI-based skill recommendation and career matching flow",
      "Recruitment profile and talent dashboard experience"
    ]
  },
  {
    id: "meetlith-ai",
    name: "MeetLith AI — Video Meetings & AI Notes",
    titleOptions: ["MeetMind", "HuddleAI"],
    tagline: "Video meetings with AI built in for real-time transcription, summaries, and action item follow-ups.",
    taglineOptions: ["Meet, talk, follow up", "A Zoom-style web meeting space"],
    category: "AI",
    section: "Showcase",
    priority: 7,
    featured: false,
    status: "Beta",
    role: "Solo Developer",
    problem: "Meetings are hard to run, record, and follow up on without manual note-taking and lost action items.",
    solution: "A Zoom-style web meeting application incorporating real-time WebRTC video calls with AI transcription and automated meeting summaries.",
    impact: "Brings calls, real-time video, and AI meeting assistance into one single browser tab.",
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "WebRTC", "AI Summarizer"],
    highlights: [
      "📹 WebRTC Video Meetings: Multi-user video calls with screen sharing and room creation",
      "🤖 Built-in AI Assistant: Real-time transcriptions, action items, and follow-up summaries",
      "💬 Interactive Chat & Notes: In-call text messaging, participant management, and meeting logs"
    ],
    whatILearned: "Mastered handling real-time WebRTC video/audio peer connections, socket events, and streaming AI audio transcripts.",
    icon: "assets/icons/ai-study-assist.svg",
    version: "1.0.0",
    updatedDate: "Nov 2026",
    size: "Web App",
    minAndroid: "Web App",
    apkUrl: "",
    githubUrl: "https://github.com/Tanujdarokar/meetlith-ai",
    websiteUrl: "https://tanujdarokar.github.io/meetlith-ai/",
    heroImage: "assets/screenshots/dashboard_dark.png",
    tags: ["React", "WebRTC", "Node.js", "MongoDB", "AI"],
    related: ["smart-management-web", "job-connect", "skillbridge-ai-career-mentor"],
    description: "MeetLith AI is a Zoom-style web video meeting application featuring integrated AI assistance for real-time call transcription, automatic meeting summaries, and action item follow-ups.",
    features: [
      "📹 Real-time WebRTC video calls and room creation",
      "🤖 AI meeting assistant for live transcription & action items",
      "💬 In-call chat, participant controls & meeting notes logging"
    ],
    screenshots: [
      "assets/screenshots/dashboard_dark.png",
      "assets/screenshots/dashboard_light.png"
    ],
    changelog: [
      "MeetLith AI web video meeting platform added to portfolio showcase",
      "WebRTC video calling and AI assistant integrated"
    ]
  },
  {
    id: "women-sos",
    name: "Women SOS",
    tagline: "One-tap emergency SOS alerts, background notifications, and live GPS location sharing.",
    titleOptions: [
      "Women SOS — Personal Safety & Emergency Response",
      "SafeGuard SOS — One-Tap Emergency & GPS Location Alert"
    ],
    taglineOptions: [
      "A safety-critical mobile application providing instant SOS triggers and live GPS location sharing.",
      "Empowering personal safety through real-time location tracking and rapid emergency contact alerts."
    ],
    category: "Safety",
    section: "Featured",
    priority: 8,
    featured: true,
    status: "Live",
    role: "Solo Developer",
    problem: "During urgent security situations, individuals need a zero-friction method to trigger emergency alerts and share live location.",
    solution: "Developed a Flutter safety app featuring a one-tap SOS emergency trigger with background notifications, automated alerts to trusted contacts, and real-time GPS coordinate sync via OpenStreetMap REST APIs.",
    impact: "Delivered a rapid response emergency alert workflow capable of notifying emergency contacts in under 10 seconds.",
    techStack: ["Flutter", "Dart", "Node.js", "Express", "MongoDB", "OpenStreetMap API"],
    highlights: [
      "Built a prominent one-tap emergency SOS button for instant alert dispatch with background push notifications",
      "Integrated real-time GPS location sharing and OpenStreetMap coordinate sync",
      "Designed a clean emergency contact management dashboard and quick-call workflow"
    ],
    whatILearned: "Gained deep experience in mobile location services APIs, permission handling, background notification workers, and high-contrast UI design.",
    icon: "assets/Women%20SOS/Screenshot%202026-01-18%20060245.png",
    version: "v1.0.0",
    updatedDate: "Sep 08, 2026",
    size: "16.4 MB",
    minAndroid: "Android 8.0+ (Oreo)",
    apkUrl: "https://github.com/Tanujdarokar/Women-SOS/releases/latest",
    githubUrl: "https://github.com/Tanujdarokar/Women-SOS",
    websiteUrl: "",
    heroImage: "assets/Women%20SOS/Screenshot%202026-01-18%20060245.png",
    tags: ["Android", "Safety", "Flutter", "GPS Tracker", "Node.js"],
    related: ["carbon-footprint", "ai-study-assist"],
    description: "Women SOS is a safety-focused mobile experience designed to help women send emergency help quickly, share live location, and contact trusted people during urgent situations. The app focuses on fast response, confidence, and safety awareness.",
    features: [
      "🚨 One-tap emergency SOS trigger with background notifications",
      "📍 Live GPS location sharing & OpenStreetMap coordinate sync",
      "📞 Quick-call and message safety support flow",
      "🛡️ Emergency contact management dashboard"
    ],
    screenshots: [
      "assets/Women%20SOS/Screenshot%202026-01-18%20060245.png",
      "assets/Women%20SOS/Screenshot%202026-01-18%20060311.png",
      "assets/Women%20SOS/Screenshot%202026-01-18%20060338.png"
    ],
    changelog: [
      "Women SOS app project added to showcase",
      "Emergency SOS and trusted contact flow included",
      "Live safety location sharing and dashboard flow"
    ]
  },
  {
    id: "e-commerce-flutter-app",
    name: "E-commerce (VK Kirana)",
    titleOptions: [
      "VK Kirana — Cross-Platform E-Commerce Shopping App",
      "E-Commerce Mobile — Flutter Shopping & Store Platform"
    ],
    tagline: "A clean Flutter shopping experience with product browsing, categories, and order-ready screens.",
    taglineOptions: [
      "Modern Flutter shopping app showcasing product discovery, category browsing, cart interactions, and checkout flows.",
      "A cross-platform e-commerce storefront engineered with Flutter for seamless product catalog management."
    ],
    category: "Mobile",
    section: "Showcase",
    priority: 9,
    featured: false,
    status: "Live",
    role: "Lead Engineer",
    problem: "Small local stores require fast, modern mobile commerce apps to display inventory and manage digital orders.",
    solution: "Created a responsive Flutter shopping app featuring visual store categories, dynamic product grids, shopping cart state management, and checkout screens.",
    impact: "Deployed live web storefront demo on GitHub Pages for instant product catalog demonstration.",
    techStack: ["Flutter", "Dart", "State Management", "GitHub Pages", "Responsive Commerce"],
    highlights: [
      "Engineered clean product catalog layouts and store category navigation",
      "Implemented dynamic cart state management with real-time price calculations",
      "Deployed responsive web shopping experience alongside mobile app builds"
    ],
    whatILearned: "Mastered Flutter state management patterns, shopping cart data persistence, and cross-platform web deployment.",
    icon: "assets/E-commerce/Screenshot%202026-09-11%20102231.png",
    version: "v1.0.0",
    updatedDate: "Sep 11, 2026",
    size: "Flutter App",
    minAndroid: "Android 8.0+",
    apkUrl: "https://github.com/Tanujdarokar/E-Commerce/releases/latest",
    githubUrl: "https://github.com/Tanujdarokar/E-Commerce",
    websiteUrl: "https://tanujdarokar.github.io/VK_kirana/",
    heroImage: "assets/E-commerce/Screenshot%202026-09-11%20102231.png",
    tags: ["Flutter", "Dart", "E-Commerce", "Mobile UI"],
    related: ["job-connect", "smart-management-web"],
    description: "E-commerce is a Flutter shopping UI experience showcasing product discovery, store categories, visual product cards, cart interactions, and checkout flows.",
    features: [
      "🛍️ Product browsing and category layout",
      "📦 Shopping cart and checkout-ready UI",
      "📱 Responsive mobile & web shopping experience"
    ],
    screenshots: [
      "assets/E-commerce/Screenshot%202026-09-11%20102231.png",
      "assets/E-commerce/Screenshot%202026-09-11%20102256.png"
    ],
    changelog: ["E-commerce Flutter UI showcase added"]
  },
  {
    id: "ai-face-assistant",
    name: "AI Face Assistant",
    titleOptions: [
      "AI Face Assistant — Visual Recognition Companion",
      "VisionAssist AI — Face-First Smart Guidance App"
    ],
    tagline: "A face-first AI assistant experience for visual recognition, prompts, and smart guidance.",
    taglineOptions: [
      "Combining computer vision face recognition with interactive AI prompts for personal assistance.",
      "A visual AI personal assistant built around facial profile matching and conversational action workflows."
    ],
    category: "AI",
    section: "Showcase",
    priority: 10,
    featured: false,
    status: "Beta",
    role: "Solo Developer",
    problem: "Traditional text assistants lack face-to-face visual recognition capabilities for customized personal interactions.",
    solution: "Designed a face-first assistant application integrating facial profile detection with AI prompts and guided productivity actions.",
    impact: "Created an interactive visual assistant interface for customized face-driven guidance.",
    techStack: ["Mobile AI", "Computer Vision", "Flutter", "Prompt Engineering"],
    highlights: [
      "Developed face-based profile recognition and matching UI screens",
      "Implemented fast prompt shortcuts and conversational AI action workflows",
      "Designed a modern assistant interface for daily personal productivity"
    ],
    whatILearned: "Explored visual recognition UX flows, camera preview overlays, and state-driven prompt guidance.",
    icon: "assets/AI%20face%20Assistant/Screenshot%202026-09-11%20105500.png",
    version: "v1.0.0",
    updatedDate: "Sep 11, 2026",
    size: "22.1 MB",
    minAndroid: "Android 8.0+ (Oreo)",
    apkUrl: "https://github.com/Tanujdarokar/AI_face_Assistant/releases/latest",
    githubUrl: "https://github.com/Tanujdarokar/AI_face_Assistant",
    heroImage: "assets/AI%20face%20Assistant/Screenshot%202026-09-11%20105500.png",
    tags: ["AI", "Vision", "Android", "Assistant"],
    related: ["talent-match-ai", "ai-study-assist"],
    description: "AI Face Assistant is a visual AI experience built around face recognition, smart prompts, and interactive guidance for everyday assistant workflows.",
    features: [
      "🤖 AI face-based interactive assistant",
      "📷 Visual recognition and profile matching UI",
      "⚡ Fast prompt and action assistance"
    ],
    screenshots: [
      "assets/AI%20face%20Assistant/Screenshot%202026-09-11%20105500.png",
      "assets/AI%20face%20Assistant/Screenshot%202026-09-11%20105531.png"
    ],
    changelog: ["AI Face Assistant project added to showcase"]
  },
  {
    id: "carbon-footprint",
    name: "Carbon Foot Print",
    tagline: "A carbon awareness app for tracking emissions, smart sustainability goals, and eco daily actions.",
    titleOptions: [
      "Carbon Foot Print — Sustainability Tracker & Habit Builder",
      "EcoTrace — Personal Carbon Footprint & Action Dashboard"
    ],
    taglineOptions: [
      "Empowering individuals to measure, track, and reduce daily carbon emissions through smart habit goals.",
      "A sustainability dashboard application calculating daily environmental impact and suggesting eco actions."
    ],
    category: "Mobile",
    section: "Showcase",
    priority: 11,
    featured: false,
    status: "Live",
    role: "Solo Developer",
    problem: "Individuals want to reduce their carbon footprint but lack visual tools to calculate daily emissions and track eco habits.",
    solution: "Built a sustainability mobile application featuring carbon emission calculators, habit recommendations, and impact analytics dashboards.",
    impact: "Provided daily emission calculation models encouraging actionable eco-friendly lifestyle choices.",
    techStack: ["Android", "Flutter", "Dart", "Data Visualization", "Local Analytics"],
    highlights: [
      "Created an intuitive carbon impact and sustainability dashboard",
      "Implemented daily emission activity logging and progress visualization",
      "Designed eco-friendly habit recommendation routines and goal planning"
    ],
    whatILearned: "Mastered data visualization charts in Flutter, daily habit tracking algorithms, and green tech product design.",
    icon: "assets/carbon%20foot%20print/Screenshot%202026-09-11%20111007.png",
    version: "v1.0.0",
    updatedDate: "Sep 11, 2026",
    size: "24.6 MB",
    minAndroid: "Android 8.0+ (Oreo)",
    apkUrl: "https://github.com/Tanujdarokar/carbanFootPrint/releases/latest",
    githubUrl: "https://github.com/Tanujdarokar/carbanFootPrint",
    heroImage: "assets/carbon%20foot%20print/Screenshot%202026-09-11%20111007.png",
    tags: ["Android", "Sustainability", "Eco Analytics", "Dart"],
    related: ["women-sos", "ai-study-assist"],
    description: "Carbon Foot Print is a sustainability-focused mobile experience designed to help people understand their personal environmental impact through daily activity logging and emission awareness.",
    features: [
      "🌍 Carbon impact and sustainability dashboard",
      "📉 Emission tracking and activity awareness",
      "🌱 Eco-friendly habit recommendations"
    ],
    screenshots: [
      "assets/carbon%20foot%20print/Screenshot%202026-09-11%20111007.png",
      "assets/carbon%20foot%20print/Screenshot%202026-09-11%20111035.png"
    ],
    changelog: ["Sustainability workflow and impact dashboard included"]
  },
  {
    id: "job-connect",
    name: "Job Connect",
    titleOptions: [
      "Job Connect — Candidate & Hiring Discovery Web Platform",
      "JobConnect Web — Responsive Role Search Portal"
    ],
    tagline: "A modern job discovery and hiring platform connecting candidates with opportunities.",
    taglineOptions: [
      "A responsive web portal enabling candidates to explore opportunities and connect with hiring employers.",
      "Streamlining modern web job search and talent visibility through a clean, search-first interface."
    ],
    category: "Web",
    section: "Showcase",
    priority: 12,
    featured: false,
    status: "Live",
    role: "Lead Engineer",
    problem: "Job seekers need simple, responsive web platforms to browse roles without clutter or slow portals.",
    solution: "Developed a modern, web-first job discovery platform featuring instant keyword filtering, candidate profile landing layouts, and role details.",
    impact: "Deployed live web platform on GitHub Pages with instant mobile and desktop responsiveness.",
    techStack: ["HTML5", "CSS3", "JavaScript ES6+", "GitHub Pages", "Responsive Design"],
    highlights: [
      "Built a search-first job discovery interface with instant role filtering",
      "Designed clean candidate visibility landing layouts and employer presentation screens",
      "Optimized frontend web performance for instant page loading on mobile and desktop"
    ],
    whatILearned: "Refined responsive Web CSS Grid layouts, semantic HTML page structure, and client-side web search performance.",
    icon: "assets/icons/ai-study-assist.svg",
    version: "v1.0.0",
    updatedDate: "Nov 03, 2026",
    size: "Web App",
    minAndroid: "Web App",
    apkUrl: "",
    githubUrl: "https://github.com/Tanujdarokar/job-connect",
    websiteUrl: "https://tanujdarokar.github.io/job-connect/",
    heroImage: "assets/screenshots/dashboard_dark.png",
    tags: ["Web App", "Career", "Hiring Platform", "HTML/JS"],
    related: ["smart-management-web", "talent-match-ai"],
    description: "Job Connect is a web platform experience focused on helping users discover opportunities, explore roles, and connect with employers efficiently.",
    features: [
      "💼 Job discovery and opportunity browsing",
      "🌐 Clean responsive web experience for hiring workflows",
      "🔎 Modern search-first experience for relevant roles"
    ],
    screenshots: ["assets/screenshots/dashboard_dark.png"],
    changelog: ["Job Connect website added to project portfolio"]
  },
  {
    id: "interview-pro",
    name: "Interview Pro",
    titleOptions: [
      "Interview Pro — Interview Preparation & Practice Workspace",
      "InterviewPro — Career Readiness & Mock Question Coach"
    ],
    tagline: "Interview preparation, practice, and performance coaching workspace.",
    taglineOptions: [
      "Turning interview readiness into a daily practice habit with structured topic-wise practice questions.",
      "A career coaching mobile workspace offering mock questions, answer guidance, and readiness tracking."
    ],
    category: "Mobile",
    section: "Showcase",
    priority: 13,
    featured: false,
    status: "Beta",
    role: "Solo Developer",
    problem: "Job applicants often feel unprepared during technical and behavioral interviews due to lack of structured practice.",
    solution: "Created an interview preparation workspace providing topic-wise question banks, answer quality frameworks, and readiness tracking.",
    impact: "Structured daily mock practice workflows to increase candidate interview confidence.",
    techStack: ["Android", "Flutter", "Career Prep", "UX Design"],
    highlights: [
      "Built structured practice question flows for technical and soft-skill interviews",
      "Designed interview readiness and performance scoring visual layouts",
      "Provided answer quality guidance and confidence improvement prompts"
    ],
    whatILearned: "Gained insights into career coaching UX design, topic category structuring, and daily study habit reminders.",
    icon: "assets/Interview%20Pro/WhatsApp%20Image%202026-05-30%20at%209.42.05%20AM.jpeg",
    version: "v1.0.0",
    updatedDate: "Sep 08, 2026",
    size: "17.8 MB",
    minAndroid: "Android 8.0+ (Oreo)",
    apkUrl: "https://github.com/Tanujdarokar/Interview_Pro/releases/latest",
    githubUrl: "https://github.com/Tanujdarokar/Interview_Pro",
    heroImage: "assets/Interview%20Pro/WhatsApp%20Image%202026-05-30%20at%209.42.05%20AM.jpeg",
    tags: ["Career", "Android", "Interview Prep"],
    related: ["talent-match-ai", "job-connect"],
    description: "Interview Pro helps learners prepare for interviews with guided practice, structured question sets, and performance feedback.",
    features: [
      "🗣️ Practice interview question flows",
      "📚 Topic-wise preparation and mock questions",
      "📊 Interview performance tracking"
    ],
    screenshots: ["assets/Interview%20Pro/WhatsApp%20Image%202026-05-30%20at%209.42.05%20AM.jpeg"],
    changelog: ["Interview preparation flow and question experience"]
  },
  {
    id: "feedback-website",
    name: "Feedback Website & Chatbot",
    titleOptions: ["VoiceBox", "ReplyBot"],
    tagline: "Collect user feedback with an interactive conversational chat bot.",
    taglineOptions: ["Tell us, we're listening", "Feedback made conversational"],
    category: "Web",
    section: "Experiments",
    priority: 14,
    featured: false,
    status: "Beta",
    role: "Solo Developer",
    platforms: ["Web"],
    problem: "Plain, static feedback forms are easy to ignore and yield low user engagement.",
    solution: "A feedback web platform featuring a companion chatbot that turns feedback collection into an engaging conversation.",
    impact: "Makes giving user feedback conversational, structured, and easy to analyze.",
    techStack: ["React", "Node.js", "Express.js", "MongoDB"],
    highlights: ["Interactive chatbot feedback collection", "Stored conversation responses & analytics", "Clean responsive web UI"],
    whatILearned: "Designing conversational state trees, socket message handling, and feedback data aggregation.",
    icon: "assets/icons/ai-study-assist.svg",
    version: "1.0.0",
    updatedDate: "Nov 2026",
    size: "Web App",
    minAndroid: "Web App",
    apkUrl: "",
    githubUrl: "https://github.com/Tanujdarokar/feedback-website",
    websiteUrl: "https://tanujdarokar.github.io/feedback-website/",
    heroImage: "assets/screenshots/dashboard_light.png",
    tags: ["React", "Node.js", "Express", "MongoDB", "Chatbot"],
    related: ["smart-management-web", "job-connect"],
    description: "Feedback Website is an interactive feedback collection web app powered by a companion chatbot. It replaces static forms with conversational dialog flows to increase user engagement and aggregate structured responses.",
    features: [
      "💬 Conversational Feedback Chatbot: Interactive dialog flows for rating & suggestions",
      "📊 Response Storage & Analytics: Structured MongoDB persistence for team review",
      "📱 Responsive Web Interface: Smooth experience across desktop and mobile browsers"
    ],
    screenshots: ["assets/screenshots/dashboard_light.png"],
    changelog: ["Feedback website and chatbot project added to showcase"]
  },
  {
    id: "apple-support",
    name: "Apple Support (Hiver)",
    titleOptions: ["HelpHive", "SupportDesk"],
    tagline: "A support desk experience inspired by Apple support and Hiver shared inbox workflows.",
    taglineOptions: ["Help, organised", "Raise it, track it"],
    category: "Web",
    section: "Experiments",
    priority: 15,
    featured: false,
    status: "Beta",
    role: "Solo Developer",
    platforms: ["Web"],
    problem: "Customer support requests get lost or delayed without a clear ticket queue and lifecycle tracking.",
    solution: "A support web application inspired by Apple Support and Hiver providing an organized shared inbox ticket lifecycle management system.",
    impact: "Demonstrates an organized support workflow for tracking customer tickets from submission to resolution.",
    techStack: ["React", "Node.js", "Express.js", "MongoDB"],
    highlights: ["Support request management", "Real-time ticket status tracking", "Responsive Apple-style UI"],
    whatILearned: "Modeling ticket lifecycle state machines, role authorization, and queue management.",
    icon: "assets/icons/ai-study-assist.svg",
    version: "1.0.0",
    updatedDate: "Nov 2026",
    size: "Web App",
    minAndroid: "Web App",
    apkUrl: "",
    githubUrl: "https://github.com/Tanujdarokar/apple-support",
    websiteUrl: "https://tanujdarokar.github.io/apple-support/",
    heroImage: "assets/screenshots/dashboard_dark.png",
    tags: ["React", "Node.js", "Express", "MongoDB", "SupportDesk"],
    related: ["smart-management-web", "job-connect"],
    description: "Apple Support (Hiver) is a web-based customer support desk application inspired by Apple Support and Hiver shared inbox. It provides ticket submission, status tracking, queue management, and support agent workflows.",
    features: [
      "🎫 Support Ticket Lifecycle: Submit, assign, update, and resolve support requests",
      "📊 Status Tracking: Real-time ticket status indicators (Open, In Progress, Resolved)",
      "🖥️ Apple-Inspired UI: Clean, responsive interface modeled on Apple support aesthetics"
    ],
    screenshots: ["assets/screenshots/dashboard_dark.png"],
    changelog: ["Apple Support Hiver project added to showcase"]
  },
  {
    id: "smart-management-web",
    name: "Smart Management Web",
    titleOptions: [
      "Smart Management Web — Operations & Workflow Dashboard",
      "SmartOps Web — Business Operations Monitoring UI"
    ],
    tagline: "A smart web dashboard for management, operations, and business visibility.",
    taglineOptions: [
      "A modern web management dashboard for monitoring operations, tasks, and business workflows.",
      "Visualizing business metrics, process coordination, and team planning in a web dashboard."
    ],
    category: "Frontend UI",
    section: "Experiments",
    priority: 16,
    featured: false,
    status: "Prototype",
    role: "Solo Developer",
    problem: "Business managers require clear, intuitive dashboards to monitor ongoing projects, operations, and task statuses.",
    solution: "Built a web management dashboard showcasing operation activity cards, planning layouts, and process coordination UI.",
    impact: "Deployed live operational dashboard preview on GitHub Pages.",
    techStack: ["JavaScript", "HTML5", "CSS Grid", "Dashboard UI"],
    highlights: [
      "Designed structured business management dashboard cards and metrics",
      "Implemented task coordination and activity monitoring web interface",
      "Deployed live web dashboard on GitHub Pages"
    ],
    whatILearned: "Practiced complex CSS Grid layout structuring, dashboard metric visualization, and clean UI components.",
    icon: "assets/icons/ai-study-assist.svg",
    version: "v1.0.0",
    updatedDate: "Sep 11, 2026",
    size: "Web App",
    minAndroid: "Web App",
    apkUrl: "",
    githubUrl: "https://github.com/Tanujdarokar/smart_management_web",
    websiteUrl: "https://tanujdarokar.github.io/smart_management_web/",
    heroImage: "assets/screenshots/dashboard_light.png",
    tags: ["Web Dashboard", "JavaScript", "Operations"],
    related: ["job-connect", "login-signup-clone"],
    description: "Smart Management Web is a management dashboard project for business operations, workflow visibility, and smarter planning.",
    features: [
      "📊 Management dashboard interface",
      "🌐 Smart web experience for business workflows"
    ],
    screenshots: ["assets/screenshots/dashboard_light.png"],
    changelog: ["Smart Management Web project added to showcase"]
  },
  {
    id: "login-signup-clone",
    name: "Login Signup Clone",
    titleOptions: [
      "Login Signup Clone — Responsive Authentication UI",
      "AuthUI Showcase — Modern Sign-In & Registration Screens"
    ],
    tagline: "A polished login and signup interface with responsive screens and a clean user flow.",
    taglineOptions: [
      "A frontend UI project showcasing responsive login and registration form layouts with clean UX polish.",
      "Responsive web authentication UI template with visual form hierarchy and smooth field interactions."
    ],
    category: "Frontend UI",
    section: "Experiments",
    priority: 17,
    featured: false,
    status: "Prototype",
    role: "Solo Developer",
    problem: "Web products need clean, accessible, and responsive authentication screens for sign-in and sign-up flows.",
    solution: "Created a responsive web authentication UI component showcasing state-driven form interactions and visual hierarchy.",
    impact: "Provided a reusable responsive login/signup template deployed live on GitHub Pages.",
    techStack: ["HTML5", "CSS3", "JavaScript", "UI Design"],
    highlights: [
      "Built responsive web login and signup UI screens",
      "Designed clean state-driven form interaction styling",
      "Deployed live demo on GitHub Pages"
    ],
    whatILearned: "Focused on form accessibility, input validation styling, and CSS micro-interactions.",
    icon: "assets/screenshots/create_account.png",
    version: "v1.0.0",
    updatedDate: "Sep 11, 2026",
    size: "Web Demo",
    minAndroid: "Web UI",
    apkUrl: "",
    githubUrl: "https://github.com/Tanujdarokar/login_signup_clone",
    websiteUrl: "https://tanujdarokar.github.io/login_signup_clone/",
    heroImage: "assets/screenshots/create_account.png",
    tags: ["Frontend UI", "HTML/CSS", "Mockup"],
    related: ["e-commerce-flutter-app", "job-connect"],
    description: "Login Signup Clone is a clean frontend UI project showcasing responsive login and signup screens with modern form structure.",
    features: [
      "🔐 Login and signup UI screens",
      "📱 Responsive web authentication UI"
    ],
    screenshots: ["assets/screenshots/create_account.png"],
    changelog: ["Frontend UI mockup added to catalog"]
  }
];

const SITE_CONFIG = {
  authorName: "Tanuj Darokar",
  authorBio: "Product-minded software developer specializing in Flutter, Android, AI-driven experiences, and full-stack MERN engineering.",
  githubUrl: "https://github.com/Tanujdarokar",
  linkedinUrl: "https://www.linkedin.com/in/tanuj-darokar/",
  email: "tanujdarokar@gmail.com"
};
