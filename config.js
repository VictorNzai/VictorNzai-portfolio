import { FaGithub, FaLinkedin, FaMapPin } from "react-icons/fa";
import { HiCode, HiCube, HiDatabase, HiMail, HiBriefcase, HiChartBar } from "react-icons/hi";

export const config = {
    developer: {
        name: "Victor",
    },
    social: {
        github: "VictorNzai",
        linkedin: "https://www.linkedin.com/in/victor-musembi-nzai/",
    },
    // Repos shown in "Open Source Projects", in this order. Mirrors the pins on github.com/VictorNzai;
    // GitHub's public API can't read pins, so update this list when you change them.
    githubRepos: [
        "admobihq-cell/AdmobiHQ",
        "VictorNzai/FoodShare-Nairobi",
        "VictorNzai/Recipe-Website",
        "VictorNzai/Victor_Nzai-ProfileCard",
        "EthanBwibo/Software-Engineering-Project",
        "VictorNzai/COVID-19-Global-Data-Tracker-Project",
    ],
    NAV_ITEMS: [
        { href: '/projects', label: 'Projects' },
        { href: '/competitions', label: 'Competitions' },
        { href: '/contact', label: 'Contact' }
    ],
    projects: [
        {
            id: 1,
            title: "Admobi — GPS-Verified Digital Advertising Platform",
            description:
                "April 2026 – Present. A DOOH advertising platform for Nairobi, Mombasa, and Kisumu, placing verified ads on taxi tops and delivery bikes. Grew a Turborepo TypeScript monorepo from a single marketing site into an 8-app platform (5 Next.js apps, 3 Expo apps, 9 shared packages), designed a versioned REST API (108 endpoints) with Zod contracts shared across web and mobile, built a 34-model Prisma/Postgres schema with multi-tenant data isolation, and set up CI/CD on GitHub Actions with Vitest/Playwright gates across Vercel and Expo/EAS.",
            image: "/projects/project-4.webp",
            technologies: ["Next.js", "Expo", "TypeScript", "Turborepo", "Prisma", "PostgreSQL", "Zod", "GitHub Actions"],
            github: null,
            demo: "https://admobihq.com/"
        },
        {
            id: 2,
            title: "FinAccess 2024 Predictor — Financial Resilience Classification",
            description:
                "January 2026 – Present. An end-to-end multiclass classification pipeline forecasting financial trajectory (worsened, stayed the same, improved) for 19,745 Kenyan adults, from data curation through model deployment. Tuned XGBoost via 3-fold RandomizedSearchCV to a weighted F1 of 0.5310, outperforming Logistic Regression, Random Forest and LightGBM baselines, handled a 53.7% class imbalance, and used SHAP to show household resilience indicators predict financial decline better than raw income.",
            image: "/projects/project-5.webp",
            technologies: ["Python", "scikit-learn", "XGBoost", "LightGBM", "SHAP", "pandas"],
            // ponytail: the CV links this project; add its URL here
            github: null,
            demo: null
        },
        {
            id: 6,
            title: "Rythm Folio — Photobook Editor for Urban Rythm",
            description:
                "A multi-page photobook canvas editor for Urban Rythm, a Nairobi-based personalised gifting brand. Customers arrange photos on A4 pages using curated editorial collage templates, then export a print-ready CMYK PDF. Includes auto-built books, shareable previews, Google Photos import, checkout with Paystack payments, a customer dashboard, and an MCP server so Claude can build and order books.",
            image: "/projects/project-6.webp",
            technologies: ["Next.js", "TypeScript", "TailwindCSS", "Playwright", "Sentry", "Vercel"],
            github: null,
            demo: "https://rythm-folio.vercel.app/"
        },
        {
            id: 7,
            title: "JobGuard — Fake Job Ad Detector",
            description:
                "A web app that checks a pasted job ad or link and returns a fraud score, the words that raised it, and the warning signs behind it. Trained a stacked ensemble (Naive Bayes, Logistic Regression, Random Forest, Gradient Boosting) on the 17,880-ad EMSCAD dataset, where under 5% of ads are fake. On 2,640 held-out ads with full details it reached 90% precision and 79% recall. A rule layer covers local scams the data predates, such as registration fees paid over M-Pesa.",
            image: "/projects/project-7.webp",
            technologies: ["Python", "scikit-learn", "pandas", "Streamlit"],
            github: "https://github.com/VictorNzai/JobGuard",
            demo: "https://jobguard-ai.streamlit.app/"
        },
        {
            id: 8,
            title: "Kalpha — X-Ray Baggage Detector",
            description:
                "A learning project, not a screening tool: a CenterNet-style object detector written from scratch in PyTorch and trained from random weights to find 12 kinds of prohibited item in X-ray scans. On 18,220 unseen PIDray test scans it scored 50.0 AP, against 59.7 for the pretrained FCOS model I benchmarked it with. It still misses most guns.",
            image: "/projects/project-8.webp",
            technologies: ["Python", "PyTorch", "torchvision", "Gradio"],
            github: null,
            demo: "https://huggingface.co/spaces/VictorMnz/kalpha"
        },
        {
            id: 9,
            title: "Msimu — Fruit Seasons and Market Prices in Kenya",
            description:
                "Shows when each fruit is in season across Kenya's 47 counties, so people can plan when to buy, plant and sell. Combines government market prices with rainfall data, estimates seasons from several years of prices, and shows the source and date behind its figures. Works in English and Kiswahili, and is built for phones on patchy data.",
            image: "/projects/project-9.webp",
            technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "TailwindCSS", "Playwright"],
            github: null,
            demo: "https://msimu-tan.vercel.app/"
        },
        {
            id: 3,
            title: "FoodShare Nairobi — Food Donation Platform",
            description:
                "April – August 2025, rebuilt October – December 2026. Connects food donors with verified charities in Nairobi. First led as a team project on Express and static pages, then rebuilt as one Next.js and TypeScript app on Neon Postgres, with server-side sessions, private document storage and an admin audit log. Donors can offer food to one charity or all of them, repeat donations weekly and pledge part of a request; charities confirm collection with a pickup code.",
            image: "/projects/project-1.webp",
            technologies: ["Next.js", "TypeScript", "PostgreSQL", "Neon", "Drizzle ORM", "Zod", "Vitest"],
            github: "https://github.com/VictorNzai/FoodShare-Nairobi",
            demo: "https://foodshare-nairobi.vercel.app/"
        },
        {
            id: 4,
            title: "CheapThrills — Travel Booking System",
            description:
                "Apr–Aug 2024. Team-built web app for booking budget-friendly travel packages. Focused on UX and integrated the MPESA Daraja API so travelers could search, select, and pay without leaving the platform.",
            image: "/projects/project-2.webp",
            technologies: ["React", "TailwindCSS", "MPESA Daraja API"],
            github: "https://github.com/VictorNzai/Software-Engineering-Project",
            demo: "https://cheapthrillsse.vercel.app/"
        },
        {
            id: 5,
            title: "Recipe Website - Restaurant Platform",
            description:
                "A restaurant platform featuring digital menus, elegant UI, smooth navigation, and a modern food-themed experience for customers.",
            image: "/projects/project-3.webp",
            technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
            github: "https://github.com/VictorNzai/Recipe-Website",
            demo: "https://culinaryhaven.vercel.app/"
        },
    ],
    competitions: [
        {
            id: 1,
            title: "Marketing OS",
            result: "3rd place",
            event: "The Crucible 2026, Inter-Universities Marketing Competition",
            date: "September – November 2026",
            role: "Lead developer, team of two (The Underdogs)",
            team: [
                { name: "Ryan Moturi", href: "https://www.linkedin.com/in/ryan-moturi-onkoba-828a39283/" },
            ],
            image: "/projects/competition-1.webp",
            imageAlt: "Marketing OS campaign board, with campaigns moving through stages from Plan to Measure",
            brief:
                "Design an automated marketing operating system for Naivas, the Kenyan supermarket chain and the competition's official partner. It had to connect three marketing departments, their stores and outside agencies, and come with a rollout plan, costs, governance and a way to measure success.",
            solution:
                "We proposed a layer on top of the tools a retailer already pays for, and I built it as a working prototype. Every campaign gets one record and one ID that follows it from plan to results, so head office can see a late approval or an empty shelf while there is still time to fix it.",
            highlightsTitle: "What the prototype does",
            highlights: [
                "Seven campaign stages with owners, deadlines and gates: a campaign can't move on until what it needs is in place, and the app says what is missing",
                "A store pack for each branch, showing what goes where and when, with problems reported straight back to a named person",
                "Approval queues with time limits, stand-ins for absent approvers and an audit log",
                "A leadership dashboard where every number links back to its campaign",
                "An investment case with a gated rollout: quick wins, a ten-store pilot, then national scale",
            ],
            technologies: ["Next.js", "TypeScript", "TailwindCSS"],
            link: { label: "Try the prototype", href: "https://marketing-os-seven-omega.vercel.app/" },
            note: "Student competition prototype. All data is fictional, and it is not a Naivas product.",
        },
        {
            id: 2,
            title: "Testing a bank's back-office portal",
            event: "JengaSec 2026, Strathmore University",
            date: "14 – 16 October 2026",
            role: "Application Red track, Team Jaguar",
            team: [
                { name: "Sharlet Kirui", href: "https://www.linkedin.com/in/sharlet-kirui-12bb3029b/" },
                { name: "Quinta Mellisa", href: "https://www.linkedin.com/in/quinta-mellisa-93a384310/" },
            ],
            brief:
                "A live attack-and-defence competition built around a fictional bank. Our track was given one of the bank's applications and had to find weaknesses in it, within strict rules on what could be touched.",
            solution:
                "We tested the staff back-office portal by hand, looking at how it handled logins and what it revealed to someone who hadn't signed in. We then wrote up each weakness so the team that built it could reproduce it and fix it.",
            highlightsTitle: "How we worked",
            highlights: [
                "Mapped the application before testing anything",
                "Ran the main login test with and without the bypass, to show the weakness was real",
                "Reported each one with evidence, a severity rating and a recommended fix",
                "Stayed in scope, with no automated scanners or denial-of-service techniques",
            ],
            technologies: ["Web application security", "API testing", "curl", "Bash"],
            note: "Authorised testing on a competition system. The findings themselves are left out.",
        },
        {
            id: 3,
            title: "Predicting who is falling behind financially",
            event: "DataSprint 2026, Strathmore Data Community",
            date: "June 2026",
            team: [
                { name: "Michelle Chambira", href: "https://www.linkedin.com/in/michelle-chambira/" },
            ],
            image: "/projects/competition-3.webp",
            imageSize: [1200, 840],
            imageAlt: "Stacked bar chart. About 64% of adults who went short of food said their finances had worsened, against about 44% of those who had not",
            brief:
                "Use the 2024 FinAccess survey of 20,871 Kenyans to predict whether a person's finances improved, stayed the same or worsened, then say what policymakers, banks and NGOs should do about it.",
            solution:
                "We cleaned the data down to 19,745 adults, compared several models and looked at what drove the best one. Going short of food, struggling with everyday costs, debt stress and sudden shocks were the strongest signs of decline, often more telling than income.",
            highlightsTitle: "How it turned out",
            highlights: [
                "A tuned XGBoost model scored 0.53 weighted F1 on held-out data, against 0.38 for always guessing the most common answer",
                "It is better at spotting people whose finances worsened than those whose finances improved, so it suits finding broad patterns, not judging individuals",
                "We recommended putting food security, debt support and insurance against shocks ahead of income alone",
            ],
            technologies: ["Python", "pandas", "scikit-learn", "XGBoost", "LightGBM", "SHAP"],
            link: { label: "View the code", href: "https://github.com/VictorNzai/DataSprint" },
        },
    ],
    skills: [
        {
            title: "Frontend",
            icon: <HiCode />,
            description: "Modern web interfaces",
            bgClass: "bg-blue-500/10",
            iconClass: "text-blue-500",
            skills: [
                { name: "Next.js", level: "Advanced", hot: true },
                { name: "React", level: "Advanced" },
                { name: "TailwindCSS", level: "Expert" },
                { name: "JavaScript", level: "Advanced" },
                { name: "Framer Motion", level: "Intermediate" },
                { name: "TypeScript", level: "Master" },
                { name: "ShadCN", level: "Master" }
            ]
        },
        {
            title: "Backend",
            icon: <HiDatabase />,
            description: "Server & Database",
            bgClass: "bg-emerald-500/10",
            iconClass: "text-emerald-500",
            skills: [
                { name: "Node.js", level: "Advanced", hot: true },
                { name: "MongoDB", level: "Advanced" },
                { name: "Express.js", level: "Advanced", hot: true },
                { name: "MySQL", level: "Advanced" },
                { name: "PHP", level: "Intermediate" },
                { name: "Supabase", level: "Intermediate" },
                { name: "Firebase", level: "Intermediate" },
                { name: "REST API Design", level: "Advanced" }
            ]
        },
        {
            title: "Programs & Tools",
            icon: <HiCube />,
            description: "Development & Productivity Tools",
            bgClass: "bg-orange-500/10",
            iconClass: "text-orange-500",
            skills: [
                { name: "VS Code", level: "Expert", hot: true },
                { name: "Postman", level: "Advanced" },
                // { name: "Photoshop", level: "Intermediate" },
                { name: "Git", level: "Advanced" },
                { name: "Figma", level: "Intermediate" }
            ]
        },

    {
        title: "Cloud & DevOps",
        icon: <HiBriefcase />,
        description: "Deployment, hosting & scaling",
        bgClass: "bg-purple-500/10",
        iconClass: "text-purple-500",
        skills: [
            { name: "AWS", level: "Intermediate", hot: true },
            { name: "Docker", level: "Intermediate" },
            { name: "Vercel", level: "Expert" },
            { name: "Cloudflare", level: "Intermediate" },
            { name: "CI/CD", level: "Advanced" },
            { name: "GitHub Actions", level: "Intermediate" },
            { name: "Turborepo", level: "Master" }
        ]
    },
        {
            title: "Data Science",
            icon: <HiChartBar />,
            description: "Machine learning & analysis",
            bgClass: "bg-pink-500/10",
            iconClass: "text-pink-500",
            skills: [
                { name: "scikit-learn", level: "Master" },
                { name: "XGBoost", level: "Master" },
                { name: "LightGBM", level: "Master" },
                { name: "SHAP", level: "Master" },
                { name: "pandas", level: "Master" }
            ]
        },
    ],
    experiences: [
        {
            position: "Full Stack Engineer",
            company: "Foundly Inc",
            period: "June 2025 - Present",
            location: "New York, United States (Remote)",
            description:
                "Primary frontend engineer on a two-person founding engineering team, joining before the MVP to build the product surface of a lost-and-found platform for institutions. Authored roughly half of the code across three production Next.js apps (customer web app, admin console, marketing site) in a Turborepo monorepo.",
            responsibilities: [
                "Designed and shipped app-wide English and Spanish localisation: an English-keyed translation architecture with fallback, a language preference shared across subdomains, and automatic translation of toasts and validation messages. It is now the team's documented convention",
                "Built the institution admin portal end to end, including tenant white-label branding with secure logo uploads, locations, agents, and team and role management, plus the internal admin console covering support ticketing, waitlist and application management, and analytics dashboards",
                "Owned the claims review workflow, bulk CSV/XLSX import and export of lost items, the end-user reporting experience, and a role-based onboarding tour for four user types",
                "Led frontend delivery of the pivot from campus lost-and-found to aviation property recovery: planned the sprint, documented backend gaps, wrote the QA checklist, and built the staff invitation, organisation hierarchy and role-assignment flows",
                "Extended the backend where product work required it, including claims service changes and a scheduled job that notifies users before items are archived",
            ],
            technologies: ["Next.js", "TypeScript", "Turborepo", "TailwindCSS", "ShadCN/UI", "Supabase", "Node.js"],
            links: [
                { label: "LinkedIn", href: "https://www.linkedin.com/company/foundlyhq/" },
                { label: "Foundly", href: "https://foundlyhq.com/" },
            ],
        },
        {
            position: "Front-End Developer",
            company: "Sazara",
            period: "January 2026 - September 2026",
            location: "Nairobi, Kenya (Remote)",
            description:
                "Full-time frontend engineer across Sazara's two flagship products, FleetOS and the multi-tenant POS and inventory platform, and the team's informal go-to for frontend fundamentals and architecture questions.",
            responsibilities: [
                "FleetOS: Principal author of the React and TypeScript web frontend, writing about half of the application and most of its test code, and taking it from a prototype with no automated tests to a tested, production-grade product",
                "FleetOS: Built real-time fleet tracking on MapLibre GL, leading the move away from Google Maps and a later security upgrade for a known XSS vulnerability, with GPS telemetry streamed over authenticated WebSockets and a Live Ops dashboard with an activity feed",
                "FleetOS: Engineered the routing layer on Google Routes and Places with traffic-aware timing and an OSRM fallback, and a multi-stop trip builder with validation, draft persistence and unit tests",
                "FleetOS: Built the design system behind the Sazara Fleet rebrand (semantic colour tokens, dark mode, shared form components) and the marketing landing page, and set up frontend CI with linting and build checks on every pull request",
                "FleetOS: Implemented JWT cookie authentication with token refresh across the Django middleware and the frontend, including WebSocket authentication",
                "POS: Largest frontend contributor on a mature multi-tenant POS product with a large engineering team, creating close to half of the frontend files as the interface more than doubled in size over six months",
                "POS: Built multi-branch support end to end: a new backend app with migrations and tests, branch scoping across sales, stock and reports, plan-based branch limits, audit logging, and the React interface",
                "POS: Rebuilt procurement as a Kanban workflow as sole author, released behind a feature flag with a parity checklist against the legacy flow and backend notifications",
                "POS: Created the frontend design system (tokens, component library, documentation page), introduced feature-based folder structure, and selected shared libraries including Radix UI, dnd-kit and sonner",
                "POS: Migrated frontend authentication from bearer tokens to cookie sessions with CSRF protection across every API client, route guard and OAuth flow",
                "POS: Delivered analytics dashboards on a widget registry, the audit log, settings and receipt designer, and the marketing site redesign with demo booking, supported by Lighthouse performance audits",
            ],
            // Lines above that start with "<name>:" get that name linked.
            productLinks: {
                FleetOS: "https://fleet.sazara.co.ke/",
                POS: "https://pos.sazara.co.ke/",
            },
            technologies: ["React", "TypeScript", "MapLibre GL", "WebSockets", "Django", "Radix UI", "dnd-kit"],
            links: [
                { label: "LinkedIn", href: "https://www.linkedin.com/company/synthahub/" },
                { label: "Sazara", href: "https://sazara.co.ke/" },
                { label: "FleetOS", href: "https://fleet.sazara.co.ke/" },
                { label: "Sazara POS", href: "https://pos.sazara.co.ke/" },
                { label: "Sazara Afya", href: "https://afya.sazara.co.ke/" },
            ],
        },
        {
            position: "Software Engineering Intern",
            company: "Jackal Tech Ltd",
            period: "May 2025 - August 2025",
            location: "Kigali, Rwanda (Remote)",
            description:
                "Led cross-functional development teams building JackalCare, a comprehensive digital health platform serving hospitals and patients in Rwanda.",
            responsibilities: [
                "Architected and developed core platform features, including a smart medical card system for real-time patient records, insurance verification and AI-powered health recommendations",
                "Delivered full-stack solutions using React, TailwindCSS, Node.js and MongoDB, integrating secure authentication and payment systems, and enforcing code quality through reviews and mentorship",
            ],
            technologies: ["React", "TailwindCSS", "Node.js", "MongoDB", "Agile/Scrum"],
            links: [
                { label: "Jackal Tech", href: "https://www.jackaltechltd.com/" },
            ],
        },
    ],
    contactInfo: [

        {
            icon: <FaGithub className="w-5 h-5" />,
            label: "GitHub",
            value: "@VictorNzai",
            link: `https://github.com/VictorNzai`
        },
        {
            icon: <FaLinkedin className="w-5 h-5" />,
            label: "LinkedIn",
            value: "victor-musembi-nzai",
            link: "https://www.linkedin.com/in/victor-musembi-nzai/"
        },
        {
            icon: <HiMail className="w-5 h-5" />,
            label: "Email",
            value: "victormusembi5@gmail.com",
            link: "mailto:victormusembi5@gmail.com"
        },
        {
            icon: <FaMapPin className="w-5 h-5" />,
            label: "Location",
            value: "Nairobi, Kenya",
            link: null
        }
    ]
}
