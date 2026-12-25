export interface Social {
  github: string;
  linkedin: string;
  fiverr: string;
  upwork: string;
}

export interface HeroData {
  heading: string;
  subHeading: string;
  tags: string[];
  socials: Social;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ProjectLink {
  apple?: string;
  google?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  squareImage?: string;
  cover?: string;
  description: string;
  fullDescription: string;
  isLive: boolean;
  links: ProjectLink;
  featured: boolean;
  technologies: string[];
  year: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  year?: string;
}

export interface AboutData {
  name: string;
  title: string;
  bio: string[];
  image: string;
  resumeUrl: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  availability: string;
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  stats: Stat[];
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  achievements: Achievement[];
  contact: ContactInfo;
}

export const portfolioData: PortfolioData = {
  hero: {
    heading: "MOBILE APP DEVELOPMENT",
    subHeading: "Turning Ideas Into Vision",
    tags: ["React Native", "Expo", "iOS", "Android"],
    socials: {
      github: "https://github.com/basit321",
      linkedin: "https://www.linkedin.com/in/abdul-basit-628297244/",
      fiverr: "https://www.fiverr.com/s/EgZ0LQq",
      upwork: "https://www.upwork.com/freelancers/~018808e5c3eb387fab",
    },
  },
  about: {
    name: "Abdul Basit",
    title: "Senior React Native Engineer",
    bio: [
      "Hi, I'm Abdul Basit, a Senior React Native Engineer. I have over 5 years of experience building iOS and Android apps with React Native, Expo and TypeScript, and shipping them to production.",
      "I also have 1.5 years of hands-on full stack experience with Node.js, Express.js, MongoDB and PostgreSQL, so I can build the API as well as the app that calls it.",
      "Right now I'm working on an education SaaS platform used by 15K–20K people. It has an AI assistant, integrated with OpenAI, that gives insights into attendance, exams and class performance.",
      "My work also covers REST API integration, performance optimization, CI/CD and automated testing. I use Codex and Claude Code every day.",
    ],
    image: "/profile.jpeg",
    resumeUrl: "/resume.pdf",
  },
  stats: [
    { label: "Years Mobile Development", value: "5+" },
    { label: "Years Full Stack", value: "1.5" },
    { label: "Users on Current Platform", value: "15K–20K" },
    { label: "Projects Delivered", value: "25+" },
    { label: "App Downloads", value: "10K+" },
  ],
  skills: [
    { name: "JavaScript", level: 90 },
    { name: "TypeScript", level: 85 },
    { name: "React Native", level: 95 },
    { name: "Expo", level: 95 },
    { name: "React.js", level: 88 },
    { name: "Node.js", level: 80 },
    { name: "PostgreSQL", level: 80 },
    { name: "Firebase", level: 85 },
    { name: "Supabase", level: 80 },
    { name: "Redux", level: 82 },
    { name: "GraphQL", level: 75 },
  ],
  experience: [
    {
      role: "Senior Software Engineer, React Native",
      company: "Ilmversity (by Da1ilmverse)",
      period: "Dec 2025 – Present",
      location: "Lahore, Pakistan · Hybrid",
      highlights: [
        "Work on the main React Native app and about 30 white-label school apps that share one codebase, used by around 15K–20K people.",
        "Moved the app to the New Architecture (Fabric) and upgraded React Native from 0.72 to 0.84. Cold start got 20% faster and crash-free sessions went up to 99.5%.",
        "Set up CI/CD with GitHub Actions and Fastlane for all the school apps, cutting releases from 2 days to about 6 hours.",
        "Integrated an AI chat assistant with the OpenAI API. Teachers and parents use it to look up attendance and student reports.",
        "Integrated the Zoom SDK, with backend authentication, for live classes that 10K+ students attend.",
        "Wrote Maestro E2E tests for login, attendance and homework, which run in CI before every release.",
      ],
    },
    {
      role: "Software Engineer, React Native",
      company: "Ropstam Solutions Inc.",
      period: "Apr 2023 – Dec 2025",
      location: "Lahore, Pakistan · Hybrid",
      highlights: [
        "Built and maintained 5+ React Native apps in TypeScript and JavaScript for international clients, mostly fintech, fitness and location-based apps.",
        "Developed VetEye, an AI-powered veterinary eye-health app that uses Gemini for image analysis, and its backend with Node.js, Express and MongoDB.",
        "Integrated iDenfy KYC, a native SDK for identity verification, on iOS and Android using Swift and Kotlin.",
        "Added in-app purchases and subscriptions to Calonic, a calorie tracking app with 200+ subscribers.",
        "Connected apps to REST APIs, Supabase and Firebase for login, real-time data and storage.",
        "Wrote unit tests in Jest and E2E tests in Detox, which brought test coverage up to 50%.",
      ],
    },
    {
      role: "Associate Software Engineer, React Native",
      company: "DoWell Research India",
      period: "Dec 2021 – Apr 2023",
      location: "Remote",
      highlights: [
        "Joined as a Junior React Native Developer and was promoted to Associate Software Engineer within 6 months.",
        "Built iOS and Android screens with React Native and JavaScript, with Redux for global state.",
        "Worked in a fully remote team with designers, QA and product managers (Agile/Scrum, Jira).",
        "Handled native setup in Xcode and Android Studio, added multi-language support, and helped with App Store and Play Store releases.",
      ],
    },
  ],
  projects: [
    {
      id: "1",
      slug: "vet-eye-app",
      title: "VetEye",
      category: "Education",
      image: "/images/veteye.png",
      squareImage: "/images/veteye-square.png",
      cover: "/images/veteye-cover.png",
      description:
        "VetEye is the most advanced AI-powered veterinary ophthalmology app, designed for veterinarians, students, and professionals.",
      fullDescription:
        "VetEye is the most advanced AI-powered veterinary ophthalmology app, designed for veterinarians, students, and professionals. With its revolutionary AI Diagnosis Tool, users can upload animal eye images, enter medical details, and receive instant AI-generated disease predictions along with a diagnostic path. This feature allows for real-time learning, enabling users to ask follow-up questions and refine their understanding.\n\nKey Features:\n• AI Diagnosis & Insights – Upload eye images and get AI-powered disease analysis.\n• Multilingual Support – Translate texts and lectures into your preferred language.\n• Photo & Video Library – Explore real surgical cases and rare ophthalmic diseases.\n• Expert-Led Video Lectures – Learn from top veterinary ophthalmologists.\n• Interactive Quizzes – Test your knowledge and prepare for board exams.\n• User-Friendly Interface – Intuitive design for effortless learning.\n\nVetEye is your all-in-one platform to diagnose, learn, and excel in veterinary ophthalmology. Download now and experience the future of veterinary eye care!",
      isLive: true,
      links: {
        apple: "https://apps.apple.com/fi/app/veteye/id6593688499",
        google:
          "https://play.google.com/store/apps/details?id=com.veteye.android",
      },
      featured: true,
      technologies: [
        "React Native (Expo)",
        "Firebase",
        "Node.js",

        "Redux",
        "TypeScript",
        "RevenueCat",
        "Gemini API",
      ],
      year: "2024",
    },
    {
      id: "2",
      slug: "calonic-app",
      title: "Calonic",
      category: "Healthcare",
      image: "/images/calonic.png",
      cover: "/images/calonic_cover.png",
      description:
        "A calorie-tracking app to manage daily intake and make healthier choices.",
      fullDescription:
        "With Calonic's smart AI system, users can simply type in their meals, and the app automatically calculates the calories for them. No more guesswork or wasted time.\n\nWhether your goal is to lose weight, maintain it, or build muscle, Calonic helps you track your calorie intake and stay on top of your fitness journey. The app offers both free and premium features, allowing users to access tools like Food Diary, Weight Diary, and Tracker for complete health monitoring.\n\nCalonic makes achieving your dietary goals easier and more enjoyable than ever before.\n\nKey Features:\n• Food Diary – Record all your meals and monitor your daily calorie intake with ease.\n• Tracker – Keep track of your activity and calorie balance to stay aligned with your goals.\n• AI Calorie Estimator – Automatically estimate your daily calorie target based on your age, height, weight, and activity level.\n• Weight Diary – Log your weight changes over time and analyze your progress.\n• User-Friendly Interface – Clean, simple design that makes calorie tracking quick and effortless for everyone.",
      isLive: true,
      links: {
        apple: "https://apps.apple.com/de/app/calonic/id6448844605",
        google:
          "https://play.google.com/store/apps/details?id=com.certyfactug.calonic&hl=en",
      },
      featured: true,
      technologies: [
        "React Native",
        "Firebase",
        "Redux",
        "TypeScript",
        "In-app Purchases",
        "OpenAI API",
      ],
      year: "2023",
    },
    {
      id: "3",
      slug: "mind_nourishment_app",
      title: "Mind Nourishment",
      category: "Healthcare",
      image: "/images/mindnourishment.png",
      cover: "/images/mindnourishment_cover.png",
      description:
        "A meditation app for daily mental wellness and mindfulness tracking.",
      fullDescription:
        "Mind Nourishment offers affordable, guided self-help through weekly insights, daily challenges, meditation, and journaling—empowering users to take control of their mental wellness.\n\nMind Nourishment is a Mental Health app designed for personal transformation. Features include weekly insights, daily self-growth challenges, a private journal, guided meditations, helpful blogs, and customizable alerts.\n\nKey Features:\n• Weekly Insights – Receive personalized, actionable mental wellness tips every week.\n• Daily Self-Growth Challenges – Engage in practical daily challenges to build positive habits.\n• Guided Meditations – Access a library of calming, guided meditation sessions.\n• Private Journal – Reflect and track your thoughts securely in your personal journal.\n• Helpful Blogs – Read expert-written articles on mental health and wellness.\n• Customizable Alerts – Set reminders that work with your schedule.\n• Coach & Therapist Connection – Connect with professionals if you need additional support.\n\nEnjoy a 2-week free trial, then continue for just $6.99/month. Start your mental wellness journey today!",
      isLive: true,
      links: {
        apple: "https://apps.apple.com/pk/app/mind-nourishment/id6463170850",
        google:
          "https://play.google.com/store/apps/details?id=com.mindnourishmentapp&hl=en",
      },
      featured: true,
      technologies: [
        "React Native",
        "Node.js",
        "Firebase",
        "Redux",
        "TypeScript",
        "In-app Purchases",
      ],
      year: "2024",
    },
    {
      id: "4",
      slug: "askjaqq-app",
      title: "AskJaQQ",
      category: "Legal Tech",
      image: "/images/askjaqq.png",
      cover: "/images/askjaqq_cover.png",
      description:
        "An affordable legal help app connecting users with verified lawyers for clear, trusted answers — all for just $5.99 per question.",
      fullDescription:
        "AskJAQQ makes legal help simple and affordable. Need legal advice but don't know where to start? AskJAQQ connects you with real, verified lawyers who provide clear, trustworthy answers — all for just $5.99 per question. No hidden fees, no confusion, just the clarity and confidence you need to take the next step.\n\nHow It Works:\n• Ask your question – Describe your legal issue and choose the area of law that applies — family, contracts, real estate, employment, or more.\n• Get your answers – Verified lawyers reply directly in the app, providing clear guidance you can actually understand.\n• Pay once – Each question costs a flat $5.99 — no subscriptions, no hourly rates.\n• Move forward – Use the advice to make informed decisions and take your next step with confidence.\n\nKey Features:\n• Affordable Clarity – Reliable legal answers for $5.99, less than your morning coffee.\n• Verified Lawyers – Every response comes from a licensed, trusted professional.\n• Fast & Easy – Get legal help from anywhere, anytime — no appointments needed.\n• Transparent Pricing – No hidden fees, retainers, or surprises.\n• Purpose-Driven – 100% of your payment is donated to Sagesse, a Canadian charity supporting individuals affected by domestic violence.\n\nAskJAQQ is built for anyone who needs quick legal guidance without expensive consultations, wants to understand their rights before taking action, or is dealing with personal, family, employment, or property issues.",
      isLive: true,
      links: {
        apple: "https://apps.apple.com/app/askjaqq/id6753747516",
        google: "https://play.google.com/store/apps/details?id=com.askjaqq.v2",
      },
      featured: true,
      technologies: [
        "React Native",
        "Redux",
        "REST API",
        "WebRTC",
        "In-app Purchases",
        "RevenueCat",
      ],
      year: "2025",
    },
    {
      id: "5",
      slug: "base-reward-wallet",
      title: "Base Reward Wallet",
      category: "Blockchain & Fintech",
      image: "/images/baseReward.png",
      cover: "/images/baseReward_cover.png",
      description:
        "A blockchain-powered mobile wallet integrating Shop, Play, Trade, and Earn features to drive cryptocurrency adoption across Africa.",
      fullDescription:
        "Base Reward is transforming the blockchain landscape in Africa with a mobile app that integrates Shop, Play, Trade, and Earn features, promoting the adoption of cryptocurrency. The app offers both custodial and non-custodial wallet services, allowing users to securely manage and trade cryptocurrencies like BRW, Bitcoin, and Ethereum, along with prepaid card options for daily transactions.\n\nBeyond typical wallet functions, Base Reward includes a buyback and burn program to increase token value and rewards. It also connects users to various online services, enabling them to earn tokens and make secure purchases within the BRW ecosystem. By merging blockchain with gaming and building Africa's largest P2P marketplace, Base Reward drives innovation and growth in the continent's digital economy.\n\nKey Features:\n• Custodial & Non-Custodial Wallets – Securely manage your crypto with full flexibility over custody.\n• Shop, Play, Trade & Earn – An all-in-one ecosystem for real-world and digital transactions.\n• Multi-Currency Support – Supports BRW, Bitcoin, and Ethereum in a single wallet.\n• Prepaid Card – Use your crypto balance for everyday transactions seamlessly.\n• Buyback & Burn Program – Token rewards program designed to increase long-term value.\n• Integrated P2P Marketplace – Africa's largest peer-to-peer trading platform built in.\n• Gaming Integration – Earn tokens through in-app gaming mechanics and challenges.\n• Secure In-App Purchases – Make trusted purchases and access services within the BRW ecosystem.",
      isLive: false,
      links: {},
      featured: false,
      technologies: [
        "React Native (Expo)",
        "Socket.io",
        "ethers.js",
        "Redux",
        "TypeScript",
        "Secure Storage",
        "REST API",
        "Firebase",
      ],
      year: "2023",
    },
    {
      id: "6",
      slug: "slo-speed-camera-nyc",
      title: "SLO: Speed Camera NYC",
      category: "Navigation & Safety",
      image: "/images/slo.png",
      cover: "/images/slo_cover.png",
      description:
        "A smart driving companion for New York City that alerts drivers to speed cameras in real time, helping them avoid fines and drive smarter.",
      fullDescription:
        "Driving in New York City can be stressful. With more than 2,000 speed cameras watching the roads, drivers lose millions in fines every year. SLO helps you stay safe, save money, and drive smarter — before you even reach a camera.\n\nKey Features:\n• Real-Time Speed Camera Alerts – Get notified of speed cameras ahead so you can drive without surprises and avoid tickets. SLO keeps working in the background even when you're not looking at the screen.\n• Customizable Alerts – Choose how SLO communicates with you — a soft voice, a loud sound, or a gentle vibration. Set your preferred alert distance and notification style.\n• Savings Tracker – See exactly how much money you've saved by avoiding tickets. Every safe camera pass adds to your running total.\n• Community-Driven Data – Report missing cameras or update locations to help the entire SLO community stay accurate and up to date.\n• Flexible Subscriptions – Choose a weekly plan for short-term access or a yearly plan with a free trial. Manage or cancel anytime through your App Store account settings.\n\nSLO is built for NYC drivers who want peace of mind on every trip. Stay alert, save money, and enjoy a smarter drive.",
      isLive: true,
      links: {
        apple:
          "https://apps.apple.com/us/app/slo-speed-cameras-nyc/id6751276246",
        google:
          "https://play.google.com/store/apps/details?id=com.slo.speedcamerasnyc",
      },
      featured: false,
      technologies: [
        "React Native",
        "Redux",
        "REST API",
        "WebRTC",
        "In-app Purchases",
        "RevenueCat",
        "Google Maps SDK",
      ],
      year: "2024",
    },
  ],
  achievements: [
    {
      id: "7",
      title: "30+ Apps Published",
      description:
        "Published 30+ apps on the App Store and Google Play, including white-label school apps at Ilmversity.",
      icon: "smartphone",
    },
    {
      id: "8",
      title: "Best Team Player Award",
      description:
        "Recognized as Best Team Player for collaboration and contribution to project success.",
      icon: "users",
    },
    {
      id: "1",
      title: "Top Rated on Upwork",
      description:
        "Achieved Top Rated Plus status with 100% job success score on Upwork.",
      icon: "award",
      year: "2024",
    },
    {
      id: "2",
      title: "Level 2 Seller on Fiverr",
      description: "Promoted to Level 2 Seller with consistent 5-star ratings.",
      icon: "star",
      year: "2025",
    },
    {
      id: "3",
      title: "Award-Winning App",
      description:
        "Mind Nourishment received a regional award in the Health & Care category",
      icon: "trophy",
      year: "2024",
    },
    {
      id: "5",
      title: "React Native – Udemy Certification",
      description:
        "Completed Udemy’s React Native Unveiled: From Basics to Mobile Mastery course.",
      icon: "badge",
      year: "2022",
    },
    {
      id: "6",
      title: "10K+ App Downloads",
      description:
        "Collectively, apps developed have surpassed 10,000 downloads across platforms.",
      icon: "download",
      year: "2024",
    },
  ],
  contact: {
    email: "tech.basit23@gmail.com",
    phone: "+92 334 4909558",
    location: "Lahore, Pakistan",
    availability: "Open to remote , relocation and on-site opportunities",
  },
};
