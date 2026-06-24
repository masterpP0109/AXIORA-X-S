import { SectorData, Quote } from './types';

export const BRAND_QUOTES: Quote[] = [
  {
    text: "Complex problems deserve simple solutions.",
    author: "AXIORA X Philosophy"
  },
  {
    text: "Simplicity is not the absence of complexity. It is the mastery of it.",
    author: "AXIORA X Philosophy"
  },
  {
    text: "The best solutions are the ones that make difficult things feel effortless.",
    author: "AXIORA X Philosophy"
  },
  {
    text: "Innovation begins when complexity ends.",
    author: "AXIORA X Philosophy"
  },
  {
    text: "True progress happens when technology becomes simple enough to disappear.",
    author: "AXIORA X Philosophy"
  },
  {
    text: "We don't add complexity. We remove it.",
    author: "AXIORA X Philosophy"
  },
  {
    text: "Every challenge has a solution. The best ones are simple.",
    author: "AXIORA X Philosophy"
  },
  {
    text: "The future belongs to businesses that simplify what others complicate.",
    author: "AXIORA X Philosophy"
  },
  {
    text: "Simplicity creates clarity. Clarity creates growth.",
    author: "AXIORA X Philosophy"
  },
  {
    text: "At AXIORA X, we believe the most powerful solutions are often the simplest.",
    author: "AXIORA X Philosophy"
  }
];

export const METHODOLOGY_STEPS = [
  {
    step: "01",
    name: "Research",
    description: "Understand the client, users, pain points, competitors, and goals."
  },
  {
    step: "02",
    name: "Positioning",
    description: "Clarify the message, offer, and value proposition so the organization stands out."
  },
  {
    step: "03",
    name: "Traffic & Reach",
    description: "Attract the right audience through ads, search, social media, referrals, and partnerships."
  },
  {
    step: "04",
    name: "Conversion & Experience",
    description: "Build the website or system so users can take action easily and confidently."
  },
  {
    step: "05",
    name: "Automation & Efficiency",
    description: "Reduce manual work through workflows, integrations, and digital processes."
  },
  {
    step: "06",
    name: "Measurement & Optimization",
    description: "Track performance, identify drop-offs, and improve results continuously."
  }
];

export const SERVICE_SOLUTIONS = [
  {
    title: "Need a stronger online presence?",
    sub: "Web Development",
    problem: "Many websites are static digital brochures that fail to engage visitors, establish real trust, or capture business opportunities.",
    solution: "We design high-performance websites that help businesses build trust, attract customers, and grow online by guiding users toward action.",
    outcome: "An elegant, high-converting digital flagship that serves as a continuous customer acquisition engine and builds immediate credibility.",
    features: ["Conversion-Optimized Landing Pages", "Responsive High-Performance UI", "Search-Engine Ready Frameworks", "Interactive Customer Journeys"]
  },
  {
    title: "Struggling with inefficient processes?",
    sub: "Software Development",
    problem: "Teams often waste valuable hours juggling disconnected spreadsheets, manual checklists, and rigid tools that slow operations down.",
    solution: "We create custom software that simplifies operations, unites data, and helps your business run smoothly with zero friction.",
    outcome: "A single, streamlined digital portal where operations flow automatically, allowing your team to focus on growth instead of administration.",
    features: ["Custom Database Portals", "Actionable Performance Dashboards", "Operational Workflows", "API Integrations & Syncing"]
  },
  {
    title: "Spending too much time on repetitive tasks?",
    sub: "AI & Intelligent Automation",
    problem: "Highly skilled employees are frequently bogged down by routine administrative tasks—drafting notifications, updating databases, or routing emails.",
    solution: "We implement intelligent automation and workflows that handle high-volume repetitive tasks seamlessly behind the scenes.",
    outcome: "A highly automated operational structure that saves 15+ hours weekly per team member and eliminates human entry errors completely.",
    features: ["Automated Customer Follow-ups", "AI-Powered Status Categorization", "Cross-Platform Data Synchronization", "Smart Document Processing"]
  }
];

export const SECTOR_Blueprints: Record<string, SectorData> = {
  business: {
    name: "Businesses & Enterprises",
    description: "Accelerate revenue pipelines, sync operations, and turn visitors into active clients.",
    oneLiner: "Create customer acquisition engines and frictionless operational workflows.",
    painPoints: [
      {
        id: "biz-leads",
        label: "Low Lead Conversion",
        problem: "Wasting budget attracting traffic that leaves without taking action, and missing follow-ups because of manual pipelines.",
        systemName: "Customer Acquisition Engine",
        solutionTitle: "Conversion-Focused Pipeline System",
        solutionDesc: "Deploy high-converting landing funnels integrated directly with automatic CRM workflows, calendar scheduling, and instant lead notification triggers.",
        outcome: "Turn cold visitors into booked meetings. Real-time CRM sync ensures no contact cools down.",
        metric: "+45% lead-to-meeting conversion rate",
        keyFeatures: ["Conversion-Optimized Funnels", "Automatic CRM & Slack Syncing", "Frictionless Booking Calendar", "Instant Auto-Responder Sequences"]
      },
      {
        id: "biz-manual",
        label: "Repetitive Operational Overhead",
        problem: "Team spends half their day manually copying client data from forms, emails, and invoicing tools.",
        systemName: "Operational Sync Hub",
        solutionTitle: "Custom Integrated Workflow Engine",
        solutionDesc: "Create custom automation connectors to seamlessly pass information between your front-end, internal client directories, invoicing software, and messaging apps.",
        outcome: "Information moves instantly. Data errors are eliminated, and employees save hours of work every day.",
        metric: "Save 12-18 hours per week per staff member",
        keyFeatures: ["Multi-App Automated Pipelines", "Centralized Client Dashboard", "Unified Database", "Automated Invoice Generation"]
      },
      {
        id: "biz-analytics",
        label: "Lack of Decision-Making Clarity",
        problem: "Executives make growth decisions blindly because visual insights and core performance data are scattered across multiple tools.",
        systemName: "Analytical Decision Center",
        solutionTitle: "Real-Time Operational Dashboard",
        solutionDesc: "Develop a bespoke analytical portal pulling real-time performance indicators, customer lifecycle metrics, and financial progress into interactive visual graphs.",
        outcome: "Instantly see what drives revenue and operations. Make confident, data-backed strategy moves.",
        metric: "100% unified executive visibility in a single click",
        keyFeatures: ["D3/Recharts Interactive Graphs", "Multi-Source API Aggregation", "Exportable PDF/Excel Reports", "Anomaly & Trend Alerts"]
      }
    ]
  },
  school: {
    name: "Schools & Educational Institutions",
    description: "Simplify enrollment, streamline communications, organize student files, and manage financial workflows.",
    oneLiner: "Replace heavy administrative friction with a modern, clear student-parent ecosystem.",
    painPoints: [
      {
        id: "school-enroll",
        label: "Paper-Heavy, Complex Enrollment",
        problem: "Registrars are buried in paper enrollment forms, missing documents, and slow manual status confirmations.",
        systemName: "Digital Enrollment Portal",
        solutionTitle: "End-to-End Online Registrar System",
        solutionDesc: "Implement a digital student enrollment gateway with step-by-step forms, secure document uploading, and an administrative dashboard to verify applications instantly.",
        outcome: "Families apply stress-free in minutes. Administrative staff processes submissions with single-click approvals.",
        metric: "Reduce enrollment processing time by 75%",
        keyFeatures: ["Multi-Step Application Gateway", "Secure Cloud Document Uploads", "Automated Application Checklists", "Parent Email/SMS Progress Alerts"]
      },
      {
        id: "school-comms",
        label: "Disconnected Parent-School Comms",
        problem: "Important updates, student progress, and urgent circulars are lost in scattered chat groups or unread emails.",
        systemName: "School Community Portal",
        solutionTitle: "Unified Parent-Teacher-Student Hub",
        solutionDesc: "Build a responsive administrative platform where schools publish official announcements, coordinate parent-teacher meetings, and securely display student achievements.",
        outcome: "Parents stay beautifully aligned, school administrative friction drops, and trust in the institution rises.",
        metric: "+90% active parent engagement rate",
        keyFeatures: ["Broadcast Center & Alerts", "Interactive Events Calendar", "Safe Parent Portal Access", "Classroom Activity Feeds"]
      },
      {
        id: "school-fees",
        label: "Time-Consuming Fee Collections",
        problem: "Reconciling bank transfers manually against student accounts is a constant operational bottleneck, leading to billing disputes.",
        systemName: "Smart Ledger & Payment System",
        solutionTitle: "Automated Tuition Ledger Platform",
        solutionDesc: "Set up a clean, secure billing engine allowing parents to view balances, settle fees online, and immediately receive digital receipts with automated ledger updating.",
        outcome: "Tuitions are collected on time automatically. Finance teams reconcile hundreds of accounts instantly.",
        metric: "98% on-time fee collections with zero manual ledger entry",
        keyFeatures: ["Secure Online Tuition gateway", "Interactive Parent Statement History", "Automatic Overdue Notifications", "Visual Financial Reconciliation graphs"]
      }
    ]
  },
  ngo: {
    name: "NGOs, Non-Profits & Institutions",
    description: "Enhance volunteer coordination, track donor relationships securely, and automate impact reports.",
    oneLiner: "Empower your mission by replacing administration with smooth digital structures.",
    painPoints: [
      {
        id: "ngo-donors",
        label: "Scattered Donor Records",
        problem: "Valuable donor contributions, historic relationships, and tax-receipt actions are stored across disorganized spreadsheets.",
        systemName: "Donor Stewardship Ledger",
        solutionTitle: "Centralized Donor Relationship Hub",
        solutionDesc: "Build a streamlined database focusing on donor profiles, historical contributions, targeted message dispatch, and automatic tax receipt distribution.",
        outcome: "Develop deeper donor relationships, speed up fundraising campaigns, and guarantee financial audit compliance.",
        metric: "+35% recurring donor retention rate",
        keyFeatures: ["Secure Donor Profile Databases", "Automatic Visual Receipt Issuance", "Campaign Contribution Analytics", "Stewardship Communication Tools"]
      },
      {
        id: "ngo-volunteers",
        label: "Chaotic Volunteer Management",
        problem: "Coordinating shifts, skill alignments, and attendance across hundreds of volunteers is a spreadsheet nightmare.",
        systemName: "Volunteer Dispatch System",
        solutionTitle: "Interactive Volunteer Portal & Matcher",
        solutionDesc: "Launch a custom volunteer platform where individuals select their skills, apply for open shifts, and coordinates check-ins dynamically.",
        outcome: "Program coordinators schedule projects in seconds, ensuring shifts are fully staffed with zero manual emails.",
        metric: "Save 15 hours per week on volunteer coordination",
        keyFeatures: ["Interactive Shift Scheduling", "Skill & Location Search Matcher", "Check-In & Hours Tracker", "Automated Event Reminders"]
      },
      {
        id: "ngo-impact",
        label: "Difficult Impact Reporting",
        problem: "Compiling field data to prove project impact for board members and institutional donors takes weeks of manual work.",
        systemName: "Impact Analytics Engine",
        solutionTitle: "Field Data & Impact Visualizer",
        solutionDesc: "Implement a lightweight field-data capture platform that feeds directly into visually striking, public or private impact dashboards showing progress metrics.",
        outcome: "Share real-time project results with transparency, building immediate trust with major foundation donors.",
        metric: "Generate standard compliant donor-ready reports in 10 seconds",
        keyFeatures: ["Offline-Friendly Field Entry Form", "Dynamic Geographic/Recharts Maps", "Instantly Generated Impact PDFs", "Target vs Actual Progress Gauges"]
      }
    ]
  }
};
